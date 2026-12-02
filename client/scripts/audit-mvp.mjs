import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Read-only export: active exercises, their options, and skill OA; no family/account data.
// Run from client: bun scripts/audit-mvp.mjs /path/to/mvp.json /path/to/report
const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error('Provide an active MVP bank JSON and an output directory.');
const bank = JSON.parse(readFileSync(input, 'utf8'));
mkdirSync(output, { recursive: true });
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
try {
  const { ExerciseIllustration } = await server.ssrLoadModule('/src/components/ExerciseIllustration.tsx');
  const { AnswerOption } = await server.ssrLoadModule('/src/components/AnswerOption.tsx');
  const { FeedbackSolution } = await server.ssrLoadModule('/src/components/FeedbackSolution.tsx');
  const { LangReactContext } = await server.ssrLoadModule('/src/lib/i18n.ts');
  const { exerciseQuestionText } = await server.ssrLoadModule('/src/lib/exerciseQuestionText.ts');
  const rows = [];
  for (const e of bank) {
    const row = { id: e.id, oa: e.skill.oaCode, languages: {} };
    for (const lang of ['es', 'en']) {
      const localized = child => React.createElement(LangReactContext.Provider, { value: { lang, setLang: () => {} } }, child);
      try {
        const illustration = renderToStaticMarkup(localized(React.createElement(ExerciseIllustration, { exerciseId: e.id, image: e.image, visual: e.visual, options: e.options })));
        const options = e.options.map(o => renderToStaticMarkup(localized(React.createElement(AnswerOption, { exerciseId: e.id, optionId: o.id }, lang === 'en' ? o.labelEn ?? o.label : o.label))));
        const feedback = renderToStaticMarkup(localized(React.createElement(FeedbackSolution, { exerciseId: e.id, image: e.image, visual: e.visual, steps: e.solution, lang })));
        const paths = [...(illustration + options.join('')).matchAll(/<img[^>]*src="([^"]+)"/g)].map(m => m[1]);
        const missingAssets = paths.filter(path => path.startsWith('/') && !existsSync(resolve(path.startsWith('/src/') ? '.' : 'public', `.${path}`)));
        row.languages[lang] = { hasAid: Boolean(illustration || options.some(html => html.includes('sum-pair-drawing'))), hasSteps: Boolean(feedback), missingAssets, illustration, options, feedback, question: exerciseQuestionText(lang, e) };
      } catch (error) { row.languages[lang] = { error: String(error) }; }
    }
    rows.push(row);
  }
  const summary = { total: rows.length, languages: {} };
  for (const lang of ['es', 'en']) {
    summary.languages[lang] = {
      missingAid: rows.filter(r => !r.languages[lang].hasAid).map(r => r.id),
      missingSteps: rows.filter(r => !r.languages[lang].hasSteps).map(r => r.id),
      errors: rows.filter(r => r.languages[lang].error).map(r => ({ id: r.id, error: r.languages[lang].error })),
      missingAssets: rows.filter(r => r.languages[lang].missingAssets?.length).map(r => ({ id: r.id, paths: r.languages[lang].missingAssets })),
    };
    const cards = rows.map(row => {
      const r = row.languages[lang];
      return `<article class="audit-question" data-id="${escape(row.id)}"><small>${escape(row.oa)} · ${escape(row.id)}</small><h2>${escape(r.question)}</h2><div class="audit-art">${r.illustration ?? ''}</div><div class="audit-options">${(r.options ?? []).join('')}</div><section>${r.feedback ?? ''}</section></article>`;
    }).join('');
    writeFileSync(resolve(output, `${lang}.html`), `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><base href="http://localhost:5173/"><link rel="stylesheet" href="/src/index.css"><link rel="stylesheet" href="/src/App.css"><link rel="stylesheet" href="/src/eureka.css"><link rel="stylesheet" href="/src/unify.css"><link rel="stylesheet" href="/src/drawings.css"><style>.audit-question{max-width:760px;margin:24px auto;padding:16px;border-bottom:1px solid var(--border)}.audit-question h2{font-size:20px}.audit-options{display:grid;gap:8px}.audit-art{margin:16px 0}*{animation:none!important;transition:none!important}</style></head><body>${cards}</body></html>`);
  }
  writeFileSync(resolve(output, 'audit.json'), JSON.stringify({ summary, rows }, null, 2));
  console.log(JSON.stringify(summary, null, 2));
} finally { await server.close(); }
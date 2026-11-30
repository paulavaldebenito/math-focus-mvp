// Presentation only: existing billing service, prices and adult authorization remain authoritative.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import * as endpoints from '../api/endpoints.js';
import type { BillingStatus } from '../api/endpoints.js';
import { ApiError } from '../api/client.js';
import { PlanTeaser } from './FamilyWeek.js';
import { Button } from './ui/Button.js';
import { annualSavings } from '../lib/billingPresentation.js';
import { t, type Lang } from '../lib/i18n.js';
import '../billing.css';
interface Props {
  lang: Lang;
  unlocked: boolean;
  onRequestUnlock?: () => void;
  onChanged?: () => void;
}
const COPY = {
  es: { loading: 'Consultando tu plan…', loadError: 'No pudimos consultar tu plan.', retry: 'Volver a intentar', summary: 'Total a pagar', annual: 'Un pago por el año completo', monthly: 'Pago mensual', currency: 'Pesos chilenos · CLP', opening: 'Abriendo el pago…', applying: 'Activando…', cancelling: 'Cancelando…', cancelError: 'No pudimos cancelar la renovación. Tu plan no ha cambiado; vuelve a intentarlo.', confirm: '¿Cancelar la próxima renovación?', confirmNote: 'Conservas el acceso hasta la fecha indicada. Después vuelves al plan gratis.', keep: 'Conservar renovación', confirmCancel: 'Confirmar cancelación', savings: 'Ahorras {percent} %: equivale a {monthly} al mes.', best: 'Más conveniente', active: 'Plan activo', cancelled: 'Renovación cancelada' },
  en: { loading: 'Checking your plan…', loadError: 'We could not check your plan.', retry: 'Try again', summary: 'Total to pay', annual: 'One payment for the full year', monthly: 'Monthly payment', currency: 'Chilean pesos · CLP', opening: 'Opening payment…', applying: 'Applying…', cancelling: 'Cancelling…', cancelError: 'We could not cancel the renewal. Your plan has not changed; please try again.', confirm: 'Cancel the next renewal?', confirmNote: 'You keep access until the date shown. Then you return to the free plan.', keep: 'Keep renewal', confirmCancel: 'Confirm cancellation', savings: 'Save {percent}%: that is {monthly} per month.', best: 'Best value', active: 'Plan active', cancelled: 'Renewal cancelled' },
};
const clp = (n: number) => `$${n.toLocaleString('es-CL')}`;
const fmtDate = (iso: string, lang: Lang) => new Date(iso).toLocaleDateString(lang === 'en' ? 'en-US' : 'es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
export function PlanPanel({ lang, unlocked, onRequestUnlock, onChanged }: Props) {
  const c = COPY[lang];
  const [st, setSt] = useState<BillingStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [cycle, setCycle] = useState<'mensual' | 'anual'>('anual');
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState<'pay' | 'code' | 'cancel' | null>(null);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const operation = useRef(false);
  const load = useCallback(async () => {
    setLoading(true); setLoadError(false);
    try { setSt(await endpoints.getBilling()); }
    catch { setLoadError(true); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const update = (next: BillingStatus) => {
    const changed = next.plan !== st?.plan;
    setSt(next);
    if (changed) onChanged?.();
  };
  const begin = (action: 'pay' | 'code' | 'cancel') => {
    if (!unlocked || operation.current) return false;
    operation.current = true; setBusy(action); setMsg(null); setError(false); return true;
  };
  const end = () => { operation.current = false; setBusy(null); };
  async function pay() {
    if (!st || st.provider === 'desactivado' || !begin('pay')) return;
    try { const { url } = await endpoints.startCheckout(cycle); window.location.assign(url); }
    catch (err) { setError(true); setMsg(t(lang, err instanceof ApiError && err.status === 409 ? 'billAlreadyActive' : 'billError')); end(); }
  }
  async function applyCode() {
    if (!code.trim() || !begin('code')) return;
    try { update(await endpoints.redeemCode(code)); setMsg(t(lang, 'billCodeOk')); setCode(''); }
    catch (err) {
      const status = err instanceof ApiError ? err.status : 0;
      const body = err instanceof ApiError ? err.body : null;
      const alreadyActive = typeof body === 'object' && body !== null && 'error' in body && body.error === 'already_active';
      setError(true); setMsg(t(lang, status === 409 ? alreadyActive ? 'billAlreadyActive' : 'billCodeUsed' : 'billCodeInvalid'));
    } finally { end(); }
  }
  async function cancel() {
    if (!confirmCancel || !begin('cancel')) return;
    try { update(await endpoints.cancelSubscription()); setConfirmCancel(false); }
    catch { setError(true); setMsg(c.cancelError); }
    finally { end(); }
  }
  const lock = (children: ReactNode) => unlocked ? children : <div className="consent-lock"><p className="hint-text">{t(lang, 'billLockNote')}</p><Button className="btn-secondary" disabled={!onRequestUnlock} onClick={onRequestUnlock}>{t(lang, 'billLockButton')}</Button></div>;
  const message = msg && <p className={`billing-message${error ? ' error' : ''}`} role={error ? 'alert' : 'status'}>{msg}</p>;
  if (loading || loadError || !st) return <section className="dash-section plan-panel" aria-label={t(lang, 'billTitle')} aria-busy={loading}><h2 className="dash-section-title">{t(lang, 'billTitle')}</h2>{loading ? <p role="status">{c.loading}</p> : <><p role="alert">{c.loadError}</p><Button className="btn-secondary" onClick={() => void load()}>{c.retry}</Button></>}</section>;
  const sub = st.subscription;
  if (st.plan === 'familia') return <section className="dash-section plan-panel" aria-labelledby="plan-panel-title" aria-busy={busy !== null}>
    <h2 id="plan-panel-title" className="dash-section-title">{t(lang, 'billTitle')}</h2>
    <p className="billing-status"><span aria-hidden="true">✓</span>{sub?.status === 'cancelada' ? c.cancelled : c.active}</p>
    {!sub && <p>{t(lang, 'billGranted')}</p>}
    {sub?.status === 'activa' && sub.cycle === 'codigo' && <p>{t(lang, 'billActiveCode').replace('{date}', fmtDate(sub.currentPeriodEnd, lang))}</p>}
    {sub?.status === 'activa' && sub.cycle !== 'codigo' && <><p><strong>{t(lang, sub.cycle === 'anual' ? 'billCycleAnual' : 'billCycleMensual')}</strong> · {t(lang, 'billActiveUntil').replace('{date}', fmtDate(sub.currentPeriodEnd, lang))}</p>{lock(confirmCancel ? <div className="billing-confirm"><h3>{c.confirm}</h3><p>{c.confirmNote}</p><div className="billing-confirm-actions"><Button className="btn-secondary" disabled={busy !== null} onClick={() => setConfirmCancel(false)}>{c.keep}</Button><Button className="btn-primary" disabled={busy !== null} onClick={() => void cancel()}>{busy === 'cancel' ? c.cancelling : c.confirmCancel}</Button></div></div> : <Button className="btn-link" disabled={busy !== null} onClick={() => setConfirmCancel(true)}>{t(lang, 'billCancel')}</Button>)}</>}
    {sub?.status === 'cancelada' && <p>{t(lang, 'billCancelled').replace('{date}', fmtDate(sub.currentPeriodEnd, lang))}</p>}
    {message}
  </section>;
  const saving = annualSavings(st.prices);
  return <div className="plan-panel-wrap"><PlanTeaser lang={lang}/><section className="dash-section plan-panel" aria-label={t(lang, 'billTitle')} aria-busy={busy !== null}>
    <div className="plan-options" role="radiogroup" aria-label={t(lang, 'billTitle')}>
      {(['mensual', 'anual'] as const).map(option => <label key={option} className={`plan-option${cycle === option ? ' selected' : ''}`}>
        <input type="radio" name="plan-cycle" value={option} checked={cycle === option} disabled={busy !== null} onChange={() => setCycle(option)}/>
        {option === 'anual' && saving.amount > 0 && <span className="plan-option-badge">{c.best}</span>}
        <span className="plan-option-name">{t(lang, option === 'anual' ? 'billAnnual' : 'billMonthly')}</span>
        <span className="plan-option-price"><span>{clp(st.prices[option])}</span><small>{t(lang, option === 'anual' ? 'billPerYear' : 'billPerMonth')}</small></span>
        {option === 'anual' && saving.amount > 0 && <span className="plan-option-save">{c.savings.replace('{percent}', String(saving.percent)).replace('{monthly}', clp(saving.monthlyEquivalent))}</span>}
      </label>)}
    </div>
    <div className="billing-summary" aria-live="polite"><div>{c.summary}<small>{cycle === 'anual' ? c.annual : c.monthly}</small></div><div><strong>{clp(st.prices[cycle])}</strong><small>{c.currency}</small></div></div>
    {st.provider === 'desactivado' ? <p className="hint-text">{t(lang, 'billDisabled')}</p> : lock(<Button className="btn-primary" disabled={busy !== null} onClick={() => void pay()}>{busy === 'pay' ? c.opening : t(lang, 'billPay')}</Button>)}
    <p className="hint-text">{t(lang, 'billSafe')}</p>
    {st.provider === 'simulado' && <p className="hint-text family-email-test">{t(lang, 'billTestMode')}</p>}
    {unlocked && <div className="plan-code"><label htmlFor="plan-code-input">{t(lang, 'billCodeLabel')}</label>{lock(<form className="plan-code-row" onSubmit={e => { e.preventDefault(); void applyCode(); }}><input id="plan-code-input" type="text" autoComplete="off" disabled={busy !== null} value={code} onChange={e => setCode(e.target.value)}/><Button type="submit" className="btn-secondary" disabled={busy !== null || !code.trim()}>{busy === 'code' ? c.applying : t(lang, 'billCodeApply')}</Button></form>)}</div>}
    {message}
  </section></div>;
}

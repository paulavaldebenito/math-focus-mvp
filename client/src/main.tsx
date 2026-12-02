import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/nunito/400.css'
import '@fontsource/nunito/600.css'
import '@fontsource/nunito/700.css'
import '@fontsource/nunito/800.css'
import '@fontsource/fredoka/400.css'
import '@fontsource/fredoka/500.css'
import '@fontsource/fredoka/600.css'
import './index.css'
import App from './App.tsx'
import './gamification.css'
import { registerServiceWorker } from './lib/push.ts'

const root = createRoot(document.getElementById('root')!)

// Guía de estilos (openspec/changes/guia-estilos): solo con `npm run dev`. En el build,
// import.meta.env.DEV es `false` y Vite elimina esta rama completa junto con el import().
if (import.meta.env.DEV && window.location.pathname.replace(/\/$/, '') === '/guia-estilos') {
  void import('./styleguide/StyleGuide.tsx').then(({ default: StyleGuide }) =>
    root.render(
      <StrictMode>
        <StyleGuide />
      </StrictMode>,
    ),
  )
} else {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )

  // Avisos en el celular para la familia (specs/032).
  registerServiceWorker()
}

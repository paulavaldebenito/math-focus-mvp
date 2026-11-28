import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/comic-neue/400.css'
import '@fontsource/comic-neue/700.css'
import './index.css'
import App from './App.tsx'
import { registerServiceWorker } from './lib/push.ts'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Avisos en el celular para la familia (specs/032).
registerServiceWorker()

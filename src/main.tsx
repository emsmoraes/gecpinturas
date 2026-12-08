import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { LegalPage } from './components/legal-page'
import { LanguageProvider } from './i18n/language'
import { legalSlugFromPath } from './lib/legal'
import { langFromPath } from './lib/site'

const root = document.getElementById('root')!
const legal = legalSlugFromPath(window.location.pathname)
// Las páginas legales están en español y se prerenderizan así
const app = (
  <StrictMode>
    <LanguageProvider initialLang={legal ? 'es' : langFromPath(window.location.pathname)} syncMeta={!legal}>
      {legal ? <LegalPage slug={legal} /> : <App />}
    </LanguageProvider>
  </StrictMode>
)

// En producción el HTML viene prerenderizado (scripts/prerender.mjs); en desarrollo se monta desde cero.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

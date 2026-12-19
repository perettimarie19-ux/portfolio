import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import './index.css'
import App from './App.tsx'
import { ui } from './data'

document.documentElement.lang = ui.lang

// Version française : un visiteur dont le navigateur n’est pas en français
// (par ex. un recruteur australien) est envoyé vers la version anglaise,
// sauf s’il a choisi « FR » avec le bouton de langue.
if (ui.lang === 'fr') {
  let saved: string | null = null
  try {
    saved = localStorage.getItem('lang')
  } catch {
    // stockage indisponible : on se fie à la langue du navigateur
  }
  const prefersFrench = (navigator.languages ?? [navigator.language]).some((l) => l.toLowerCase().startsWith('fr'))
  if (saved === 'en' || (!saved && !prefersFrench)) {
    window.location.replace('./en/' + window.location.hash)
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
)

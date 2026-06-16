import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { LangProvider } from './i18n/LangContext'
import { SoundProvider } from './audio/SoundContext'

// Vite's BASE_URL ends with "/"; React Router wants a basename without it.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <LangProvider>
        <SoundProvider>
          <App />
        </SoundProvider>
      </LangProvider>
    </BrowserRouter>
  </StrictMode>,
)

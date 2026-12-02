import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TranslatorPanel } from '../features/translator/index.ts'
import './popup.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TranslatorPanel />
  </StrictMode>,
)

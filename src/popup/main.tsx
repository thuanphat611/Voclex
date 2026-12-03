import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { DictionaryPanel } from '../features/dictionary/index.ts'
import { TranslatorPanel } from '../features/translator/index.ts'
import './popup.css'

export function Popup() {
  const [view, setView] = useState<'translator' | 'dictionary'>('translator')
  const [lookupWord, setLookupWord] = useState('')

  useEffect(() => {
    if (typeof chrome === 'undefined' || !chrome.storage) return

    void chrome.storage.local
      .get(['voclexView', 'voclexLookupWord'])
      .then((data) => {
        if (
          data.voclexView === 'dictionary' &&
          typeof data.voclexLookupWord === 'string'
        ) {
          setView('dictionary')
          setLookupWord(data.voclexLookupWord)
        }
      })
  }, [])

  async function backToTranslator() {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      await chrome.storage.local.remove(['voclexView', 'voclexLookupWord'])
    }
    setView('translator')
    setLookupWord('')
  }

  async function closeDictionary() {
    if (typeof chrome !== 'undefined' && chrome.storage) {
      await chrome.storage.local.remove(['voclexView', 'voclexLookupWord'])
    }

    if (typeof chrome !== 'undefined' && chrome.runtime) {
      window.close()
    }
  }

  return view === 'dictionary' && lookupWord ? (
    <DictionaryPanel
      initialWord={lookupWord}
      onBack={() => void backToTranslator()}
      onClose={() => void closeDictionary()}
    />
  ) : (
    <TranslatorPanel />
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Popup />
  </StrictMode>,
)

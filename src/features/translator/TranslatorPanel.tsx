import { useEffect, useRef, useState } from 'react'
import { CheckIcon, SwapIcon } from '../../shared/icons.tsx'
import { translateText } from '../../services/translation/index.ts'
import { CopyButton } from './CopyButton.tsx'
import { LanguageSelect } from './LanguageSelect.tsx'
import { languages } from './languages.ts'
import './TranslatorPanel.css'

type OpenMenu = 'source' | 'target' | null

export function TranslatorPanel() {
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguage, setTargetLanguage] = useState('vi')
  const [sourceText, setSourceText] = useState('')
  const [outputText, setOutputText] = useState('')
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [statusText, setStatusText] = useState('Enter text to translate')
  const requestIdRef = useRef(0)

  useEffect(() => {
    const requestId = ++requestIdRef.current

    if (!sourceText.trim()) {
      const timeoutId = window.setTimeout(() => {
        if (requestId !== requestIdRef.current) return
        setIsLoading(false)
        setOutputText('')
        setStatusText('Enter text to translate')
      }, 0)
      return () => window.clearTimeout(timeoutId)
    }

    const timeoutId = window.setTimeout(() => {
      setIsLoading(true)
      setStatusText('Loading translation')

      void translateText({
        text: sourceText,
        sourceLanguage,
        targetLanguage,
      })
        .then((result) => {
          if (requestId === requestIdRef.current) {
            setOutputText(result.text)
            setStatusText('Translated automatically')
          }
        })
        .catch(() => {
          if (requestId === requestIdRef.current) {
            setStatusText('Translation failed')
          }
        })
        .finally(() => {
          if (requestId === requestIdRef.current) setIsLoading(false)
        })
    }, 500)

    return () => window.clearTimeout(timeoutId)
  }, [sourceText, sourceLanguage, targetLanguage])

  function changeSourceLanguage(code: string) {
    if (code === targetLanguage) setTargetLanguage(sourceLanguage)
    setSourceLanguage(code)
  }

  function changeTargetLanguage(code: string) {
    if (code === sourceLanguage) setSourceLanguage(targetLanguage)
    setTargetLanguage(code)
  }

  function swapLanguages() {
    setSourceLanguage(targetLanguage)
    setTargetLanguage(sourceLanguage)
    setSourceText(outputText)
    setOutputText(sourceText)
    setOpenMenu(null)
  }

  return (
    <section className="translator" aria-label="Translator">
      <div className="lang-row">
        <LanguageSelect
          label="Source language"
          value={sourceLanguage}
          languages={languages}
          open={openMenu === 'source'}
          onOpenChange={(open) => setOpenMenu(open ? 'source' : null)}
          onChange={changeSourceLanguage}
        />
        <button
          type="button"
          className="swap-button"
          aria-label="Swap languages"
          onClick={swapLanguages}
        >
          <SwapIcon />
        </button>
        <LanguageSelect
          label="Target language"
          value={targetLanguage}
          languages={languages}
          open={openMenu === 'target'}
          onOpenChange={(open) => setOpenMenu(open ? 'target' : null)}
          onChange={changeTargetLanguage}
        />
      </div>

      <div className="source-field-wrap">
        <div className="field">
          <textarea
            className="field-text"
            value={sourceText}
            aria-label="Text to translate"
            placeholder="Enter text"
            spellCheck={false}
            maxLength={250}
            onChange={(event) => setSourceText(event.target.value)}
          />
          <CopyButton text={sourceText} label="Copy source text" />
        </div>
        <span
          className="character-count"
          aria-label={`${sourceText.length} of 250 characters`}
        >
          {sourceText.length}/250
        </span>
      </div>

      <p className="status" aria-live="polite">
        {isLoading ? (
          <span className="status-spinner" aria-hidden="true" />
        ) : (
          <CheckIcon className="status-check" />
        )}
        <span>{statusText}</span>
      </p>

      <div className="field field-output">
        <textarea
          className="field-text output-text"
          value={outputText}
          aria-label="Translation"
          readOnly
          spellCheck={false}
        />
        <CopyButton text={outputText} label="Copy translation" />
      </div>
    </section>
  )
}

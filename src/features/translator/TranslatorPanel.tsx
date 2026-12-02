import { useState } from 'react'
import { CheckIcon, SwapIcon } from '../../shared/icons.tsx'
import { CopyButton } from './CopyButton.tsx'
import { LanguageSelect } from './LanguageSelect.tsx'
import { languages } from './languages.ts'
import './TranslatorPanel.css'

const sampleSource = 'Hello, how are you today?'
const sampleOutput = 'Xin chào, hôm nay bạn thế nào?'

type OpenMenu = 'source' | 'target' | null

export function TranslatorPanel() {
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguage, setTargetLanguage] = useState('vi')
  const [sourceText, setSourceText] = useState(sampleSource)
  const [outputText, setOutputText] = useState(sampleOutput)
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null)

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

      <div className="field">
        <textarea
          className="field-text"
          value={sourceText}
          aria-label="Text to translate"
          placeholder="Enter text"
          spellCheck={false}
          onChange={(event) => setSourceText(event.target.value)}
        />
        <CopyButton text={sourceText} label="Copy source text" />
      </div>

      <p className="status">
        <CheckIcon className="status-check" />
        <span>Translated automatically</span>
      </p>

      <div className="field field-output">
        <div className="field-text output-text" aria-label="Translation">
          {outputText}
        </div>
        <CopyButton text={outputText} label="Copy translation" />
      </div>
    </section>
  )
}

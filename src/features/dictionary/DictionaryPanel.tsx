import { useEffect, useState } from 'react'
import { lookupDictionaryWord } from '../../services/dictionary/index.ts'
import type { DictionaryResult } from '../../services/dictionary/types.ts'
import './DictionaryPanel.css'

type DictionaryPanelProps = {
  initialWord: string
  onBack: () => void
  onClose: () => void
}

export function DictionaryPanel({
  initialWord,
  onBack,
  onClose,
}: DictionaryPanelProps) {
  const [result, setResult] = useState<DictionaryResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function load() {
      setIsLoading(true)
      setError('')

      try {
        const data = await lookupDictionaryWord(initialWord)
        if (active) setResult(data)
      } catch {
        if (active) setError('No dictionary result found.')
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void load()
    return () => {
      active = false
    }
  }, [initialWord])

  return (
    <section className="dictionary-panel" aria-label="Dictionary">
      <header className="dictionary-header">
        <div>
          <p className="dictionary-eyebrow">Dictionary</p>
          <h1 className="dictionary-word">{initialWord}</h1>
        </div>
        <div className="dictionary-actions">
          <button
            type="button"
            className="dictionary-back"
            aria-label="Back to translator"
            onClick={onBack}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M15 9H3M7.5 4.5 3 9l4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="dictionary-close"
            aria-label="Close dictionary"
            onClick={onClose}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M4 4l8 8M12 4l-8 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      {isLoading ? (
        <div className="dictionary-loading" role="status">
          <span className="dictionary-spinner" aria-hidden="true" />
          <span>Looking up “{initialWord}”</span>
        </div>
      ) : null}

      {error ? <p className="dictionary-error">{error}</p> : null}

      {result ? (
        <div className="dictionary-results">
          {result.entries.map((entry, entryIndex) => (
            <article
              className="dictionary-entry"
              key={`${entry.partOfSpeech}-${entryIndex}`}
            >
              <div className="dictionary-entry-heading">
                <span className="dictionary-pos">{entry.partOfSpeech}</span>
                {entry.pronunciations[0] ? (
                  <span className="dictionary-ipa">
                    {entry.pronunciations[0].text}
                  </span>
                ) : null}
              </div>

              {entry.forms.length ? (
                <p className="dictionary-forms">
                  <strong>Forms:</strong>{' '}
                  {entry.forms.map((form) => form.word).join(', ')}
                </p>
              ) : null}

              <ol className="dictionary-senses">
                {entry.senses.map((sense, senseIndex) => (
                  <li key={`${sense.definition}-${senseIndex}`}>
                    <p>{sense.definition}</p>
                    {sense.examples.map((example, exampleIndex) => (
                      <p className="dictionary-example" key={exampleIndex}>
                        “{example}”
                      </p>
                    ))}
                    {sense.quotes.slice(0, 2).map((quote, quoteIndex) => (
                      <blockquote key={quoteIndex}>
                        <p>“{quote.text}”</p>
                        {quote.reference ? (
                          <cite>{quote.reference}</cite>
                        ) : null}
                      </blockquote>
                    ))}
                  </li>
                ))}
              </ol>

              {entry.synonyms.length ? (
                <p className="dictionary-tags">
                  <strong>Synonyms:</strong> {entry.synonyms.join(', ')}
                </p>
              ) : null}
              {entry.antonyms.length ? (
                <p className="dictionary-tags">
                  <strong>Antonyms:</strong> {entry.antonyms.join(', ')}
                </p>
              ) : null}
            </article>
          ))}

          {result.source ? (
            <footer className="dictionary-source">
              Source:{' '}
              <a href={result.source.url} target="_blank" rel="noreferrer">
                Wiktionary
              </a>
              {' · '}
              {result.source.license.name}
            </footer>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

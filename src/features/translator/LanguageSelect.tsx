import { useEffect, useRef } from 'react'
import { CircleFlag } from 'react-circle-flags'
import { ChevronIcon } from '../../shared/icons.tsx'
import { languageByCode, type Language } from './languages.ts'

const flagCdnUrl = './flags/'

type LanguageSelectProps = {
  label: string
  value: string
  languages: Language[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onChange: (code: string) => void
}

export function LanguageSelect({
  label,
  value,
  languages,
  open,
  onOpenChange,
  onChange,
}: LanguageSelectProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const listId = `${label.replace(/\s+/g, '-').toLowerCase()}-languages`
  const selectedLanguage = languageByCode(value)

  useEffect(() => {
    if (!open) return

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        onOpenChange(false)
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onOpenChange(false)
    }

    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  return (
    <div className="lang-select" ref={rootRef}>
      <button
        type="button"
        className="lang-trigger"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => onOpenChange(!open)}
      >
        {selectedLanguage ? (
          <CircleFlag
            countryCode={selectedLanguage.countryCode}
            cdnUrl={flagCdnUrl}
            height="24"
            className="lang-country-icon"
            alt=""
          />
        ) : null}
        <span className="lang-name">{selectedLanguage?.label ?? value}</span>
        <ChevronIcon className="lang-chevron" />
      </button>
      {open ? (
        <ul className="lang-menu" id={listId} role="listbox" aria-label={label}>
          {languages.map((language) => {
            const selected = language.code === value
            return (
              <li key={language.code} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={
                    selected ? 'lang-option is-selected' : 'lang-option'
                  }
                  onClick={() => {
                    onChange(language.code)
                    onOpenChange(false)
                  }}
                >
                  <CircleFlag
                    countryCode={language.countryCode}
                    cdnUrl={flagCdnUrl}
                    height="20"
                    className="lang-country-icon"
                    alt=""
                  />
                  <span>{language.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

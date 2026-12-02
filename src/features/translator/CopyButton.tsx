import { useEffect, useState } from 'react'
import { CheckIcon, CopyIcon } from '../../shared/icons.tsx'

type CopyButtonProps = {
  text: string
  label: string
}

export function CopyButton({ text, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const empty = text.trim().length === 0

  useEffect(() => {
    if (!copied) return
    const timeoutId = window.setTimeout(() => setCopied(false), 1200)
    return () => window.clearTimeout(timeoutId)
  }, [copied])

  async function copy() {
    if (empty) return
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      className={copied ? 'copy-button is-copied' : 'copy-button'}
      aria-label={copied ? `${label} copied` : label}
      disabled={empty}
      onClick={() => void copy()}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </button>
  )
}

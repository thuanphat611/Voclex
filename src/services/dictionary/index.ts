import type { DictionaryResult } from './types.ts'

function normalizeStandardResponse(
  word: string,
  payload: unknown,
): DictionaryResult | null {
  if (!Array.isArray(payload) || payload.length === 0) return null

  const entries = payload.flatMap((item) => {
    if (!item || typeof item !== 'object') return []
    const value = item as {
      word?: string
      phonetic?: string
      meanings?: Array<{
        partOfSpeech?: string
        definitions?: Array<{
          definition?: string
          synonyms?: string[]
          antonyms?: string[]
        }>
        synonyms?: string[]
        antonyms?: string[]
      }>
      sourceUrls?: string[]
      license?: { name?: string; url?: string }
    }

    return (value.meanings ?? []).map((meaning) => ({
      language: { code: 'en', name: 'English' },
      partOfSpeech: meaning.partOfSpeech ?? 'other',
      pronunciations: value.phonetic
        ? [{ type: 'ipa', text: value.phonetic, tags: [] }]
        : [],
      forms: [],
      senses: (meaning.definitions ?? []).map((sense) => ({
        definition: sense.definition ?? '',
        tags: [],
        examples: [],
        quotes: [],
        synonyms: sense.synonyms ?? [],
        antonyms: sense.antonyms ?? [],
        subsenses: [],
      })),
      synonyms: meaning.synonyms ?? [],
      antonyms: meaning.antonyms ?? [],
    }))
  })

  if (!entries.length) return null

  const first = payload[0] as {
    sourceUrls?: string[]
    license?: { name?: string; url?: string }
  }
  return {
    word,
    entries,
    source: {
      url:
        first.sourceUrls?.[0] ??
        `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`,
      license: {
        name: first.license?.name ?? 'CC BY-SA 4.0',
        url:
          first.license?.url ??
          'https://creativecommons.org/licenses/by-sa/4.0/',
      },
    },
  }
}

export async function lookupDictionaryWord(
  word: string,
): Promise<DictionaryResult> {
  const normalizedWord = word.trim()
  if (!normalizedWord) throw new Error('A word is required')

  const standardResponse = await fetch(
    `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(normalizedWord)}`,
  )

  if (standardResponse.ok) {
    const normalized = normalizeStandardResponse(
      normalizedWord,
      await standardResponse.json(),
    )
    if (normalized) return normalized
  }

  const wiktionaryResponse = await fetch(
    `https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(normalizedWord)}`,
  )

  if (!wiktionaryResponse.ok) {
    throw new Error(`Dictionary lookup failed: ${wiktionaryResponse.status}`)
  }

  const payload = await wiktionaryResponse.json()
  if (payload && typeof payload === 'object' && 'entries' in payload) {
    return payload as DictionaryResult
  }

  throw new Error('No dictionary result found')
}

export type {
  DictionaryEntry,
  DictionaryForm,
  DictionaryLanguage,
  DictionaryPronunciation,
  DictionaryQuote,
  DictionaryResult,
  DictionarySense,
} from './types.ts'

export type DictionaryLanguage = {
  code: string
  name: string
}

export type DictionaryPronunciation = {
  type: string
  text: string
  tags: string[]
}

export type DictionaryForm = {
  word: string
  tags: string[]
}

export type DictionaryQuote = {
  text: string
  reference: string
}

export type DictionarySense = {
  definition: string
  tags: string[]
  examples: string[]
  quotes: DictionaryQuote[]
  synonyms: string[]
  antonyms: string[]
  translations?: string[]
  subsenses?: DictionarySense[]
}

export type DictionaryEntry = {
  language: DictionaryLanguage
  partOfSpeech: string
  pronunciations: DictionaryPronunciation[]
  forms: DictionaryForm[]
  senses: DictionarySense[]
  synonyms: string[]
  antonyms: string[]
}

export type DictionaryResult = {
  word: string
  entries: DictionaryEntry[]
  source: {
    url: string
    license: {
      name: string
      url: string
    }
  }
}

export type DictionarySense = {
  partOfSpeech?: string
  definition: string
}

export type DictionaryEntry = {
  word: string
  language: string
  phonetic?: string
  senses: DictionarySense[]
}

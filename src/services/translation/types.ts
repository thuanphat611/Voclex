export type TranslationRequest = {
  text: string
  sourceLanguage: string
  targetLanguage: string
}

export type TranslationResult = {
  text: string
  automatic: boolean
}

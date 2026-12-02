export type Language = {
  code: string
  label: string
  countryCode: string
}

export const languages: Language[] = [
  { code: 'en', label: 'English', countryCode: 'gb' },
  { code: 'vi', label: 'Vietnamese', countryCode: 'vn' },
  { code: 'zh', label: 'Chinese', countryCode: 'cn' },
  { code: 'fr', label: 'French', countryCode: 'fr' },
  { code: 'de', label: 'German', countryCode: 'de' },
  { code: 'it', label: 'Italian', countryCode: 'it' },
  { code: 'ja', label: 'Japanese', countryCode: 'jp' },
  { code: 'ko', label: 'Korean', countryCode: 'kr' },
  { code: 'pt', label: 'Portuguese', countryCode: 'pt' },
  { code: 'es', label: 'Spanish', countryCode: 'es' },
]

export function languageByCode(code: string) {
  return languages.find((language) => language.code === code)
}

export function languageLabel(code: string) {
  return languageByCode(code)?.label ?? code
}

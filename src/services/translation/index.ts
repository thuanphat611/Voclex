import { puter } from '@heyputer/puter.js'
import { languages } from '../../features/translator/languages.ts'
import type { TranslationRequest, TranslationResult } from './types.ts'

function languageLabel(code: string) {
  return languages.find((language) => language.code === code)?.label ?? code
}

function responseText(response: unknown): string {
  if (typeof response === 'string') return response
  if (response && typeof response === 'object') {
    const chatResponse = response as {
      message?: { content?: unknown }
      text?: unknown
    }
    const content = chatResponse.message?.content
    if (typeof content === 'string') return content
    if (Array.isArray(content)) {
      return content
        .map((part) =>
          typeof part === 'string'
            ? part
            : part && typeof part === 'object' && 'text' in part
              ? String((part as { text?: unknown }).text ?? '')
              : '',
        )
        .join('')
    }
    if (typeof chatResponse.text === 'string') return chatResponse.text
  }
  return String(response ?? '')
}

export async function translateText(
  request: TranslationRequest,
): Promise<TranslationResult> {
  if (!request.text.trim()) {
    return { text: '', automatic: true }
  }

  const prompt = `Translate the following text from ${languageLabel(request.sourceLanguage)} to ${languageLabel(request.targetLanguage)}. Output only the translation, with no explanations or extra text:\n\n${request.text}`
  const response = await puter.ai.chat(prompt, { model: 'gpt-5.4-nano' })

  return {
    text: responseText(response).trim(),
    automatic: true,
  }
}

export type { TranslationRequest, TranslationResult } from './types.ts'

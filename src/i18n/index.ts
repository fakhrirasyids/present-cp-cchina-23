import { type Ref } from 'vue'
import { createI18n } from 'vue-i18n'
import en from './messages/en'
import zh from './messages/zh'

export type SupportedLocale = 'en' | 'zh'
export type MessageSchema = typeof en

const STORAGE_KEY = 'ecoember_locale'
const DEFAULT_LOCALE: SupportedLocale = 'en'

export const messages: Record<SupportedLocale, MessageSchema> = {
  en,
  zh,
}

function isSupportedLocale(value: string | null): value is SupportedLocale {
  return value === 'en' || value === 'zh'
}

function detectInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (isSupportedLocale(saved)) return saved

  const browserLanguage = window.navigator.language.toLowerCase()
  return browserLanguage.startsWith('zh') ? 'zh' : 'en'
}

export function persistLocale(locale: SupportedLocale) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, locale)
  }
}

export function setLocale(next: SupportedLocale) {
  i18n.global.locale.value = next
  persistLocale(next)
}

export function setLocaleRef(localeRef: Ref<string>, next: SupportedLocale) {
  localeRef.value = next
  persistLocale(next)
}

const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: detectInitialLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages,
})

export default i18n
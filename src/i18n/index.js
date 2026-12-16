import en from './en.js'
import ar from './ar.js'
import zh from './zh.js'

export const LANGUAGES = [
  { code: 'en', label: 'English', locale: 'en-US' },
  { code: 'ar', label: 'العربية', locale: 'ar-EG' },
  { code: 'zh', label: '简体中文', locale: 'zh-CN' },
]

export const SUPPORTED_LANGUAGES = LANGUAGES.map(language => language.code)

export const translations = { en, ar, zh }

// Category ids in the order they appear in the documentation filter row.
export const FAQ_CATEGORIES = [
  'security',
  'after',
  'jailbreak',
  'cellular',
  'apps',
  'compatibility',
  'gettingStarted',
  'troubleshooting',
]

export function detectLanguage() {
  try {
    const saved = window.localStorage.getItem('omni-lang')
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) return saved
  } catch {
    // Storage might be unavailable (private mode); fall back to the browser language.
  }
  const browserLanguage = (navigator.languages?.[0] || navigator.language || '').toLowerCase()
  if (browserLanguage.startsWith('ar')) return 'ar'
  if (browserLanguage.startsWith('zh')) return 'zh'
  return 'en'
}

export function interpolate(template, values = {}) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match))
}

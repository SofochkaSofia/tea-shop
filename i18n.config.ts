// Отдельный файл для SSR-совместимости
import { defineI18nConfig } from '#i18n'
import ru from '~/locales/ru.json'
import en from '~/locales/en.json'
import de from '~/locales/de.json'
import tr from '~/locales/tr.json'

export default defineI18nConfig(() => ({
  legacy: false,
  locale: 'ru',
  fallbackLocale: 'ru',
  messages: { ru, en, de, tr }
}))
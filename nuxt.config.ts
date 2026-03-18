// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2026-03-17',
  srcDir: 'app/',

  modules: [
    '@nuxtjs/i18n',
    '@nuxt/image'
  ],

  // Явно указываем PostCSS
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  // CSS путь
  css: ['~/assets/css/main.css'],

  i18n: {
    vueI18n: './i18n.config.ts',
    locales: [
      { code: 'ru', language: 'ru-RU', name: 'Русский' },
      { code: 'en', language: 'en-US', name: 'English' },
      { code: 'de', language: 'de-DE', name: 'Deutsch' },
      { code: 'tr', language: 'tr-TR', name: 'Türkçe'}
    ],
    defaultLocale: 'ru',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    },
    seo: true,
    baseUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  },

  image: {
    provider: 'ipx',
    domains: ['your-cms.com', 'images.unsplash.com'],
    screens: { xs: 320, sm: 640, md: 768, lg: 1024, xl: 1280 }
  },

  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL,
    name: 'Corporate Site',
    description: 'Multilingual corporate website with blog'
  },

  typescript: { strict: true },
  devtools: { enabled: true },

  // Добавляем экспериментальную функцию
  experimental: {
    scanPageMeta: true
  }
})
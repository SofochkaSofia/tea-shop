// composables/useSEO.ts
export const useSEO = (options: {
  title?: string
  description?: string
  image?: string
  path?: string
}) => {
  const { t, locale } = useI18n()
  const config = useRuntimeConfig()

  const url = computed(() =>
    `${config.public.siteUrl}${options.path || ''}`
  )

  useHead({
    title: options.title ? `${options.title} | ${t('site.name')}` : t('site.name'),
    meta: [
      { name: 'description', content: options.description || t('site.description') },
      { property: 'og:title', content: options.title || t('site.name') },
      { property: 'og:description', content: options.description || t('site.description') },
      { property: 'og:image', content: options.image || '/og-default.jpg' },
      { property: 'og:url', content: url.value },
      { property: 'og:locale', content: locale.value },
      { name: 'twitter:card', content: 'summary_large_image' }
    ],
    link: [
      { rel: 'canonical', href: url.value }
    ]
  })

  // Автоматические hreflang добавляются модулем @nuxtjs/i18n при seo: true
}
// server/api/posts/[slug].ts
export default defineEventHandler(async (event) => {
  const slug = event.context.params?.slug
  const { locale } = getQuery(event) as { locale?: string }
  const lang = locale || 'ru'

  // Здесь должна быть логика загрузки из БД/CMS
  // Для примера возвращаем моковые данные
  return {
    slug,
    title: `Пост ${slug}`,
    excerpt: 'Краткое описание...',
    content: '<p>Полный контент поста...</p>',
    image: '/images/blog/default.jpg',
    publishedAt: '2024-01-15',
    author: 'Автор'
  }
})
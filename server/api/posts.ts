interface Post {
  slug: string
  title: Record<string, string> // { ru: '...', en: '...' }
  excerpt: Record<string, string>
  content: Record<string, string>
  image: string
  publishedAt: string
  author: string
}

// Моковые данные (замените на реальную БД)
const posts: Post[] = [
  {
    slug: 'first-post',
    title: {
      ru: 'Первый пост в блоге',
      en: 'First Blog Post',
      de: 'Erster Blogbeitrag',
      tr: 'İlk gönderi'
    },
    excerpt: {
      ru: 'Краткое описание первого поста...',
      en: 'Short description of the first post...',
      de: 'Kurze Beschreibung des ersten Beitrags...',
      tr:'ilk yazarak konusma ...'
    },
    content: {
      ru: '<p>Полный контент поста на русском...</p>',
      en: '<p>Full post content in English...</p>',
      de: '<p>Vollständiger Inhalt auf Deutsch...</p>',
      tr:'<p>Tam içerik metnin Türkçe</p>'
    },
    image: '/images/blog/first-post.jpg',
    publishedAt: '2024-01-15',
    author: 'Иван Иванов'
  }
]

export default defineEventHandler((event) => {
  const { locale } = getQuery(event) as { locale?: string }
  const lang = locale || 'ru'

  // Маппинг постов под текущий язык
  return posts.map(post => ({
    slug: post.slug,
    title: post.title[lang] || post.title.ru,
    excerpt: post.excerpt[lang] || post.excerpt.ru,
    content: post.content[lang] || post.content.ru,
    image: post.image,
    publishedAt: post.publishedAt,
    author: post.author
  }))
})
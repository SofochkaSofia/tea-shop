<!-- blog/[slug].vue -->
<script setup lang="ts">
interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  publishedAt: string
  author: string
  tags?: string[]
}

const route = useRoute()
const { t, locale } = useI18n()
const slug = route.params.slug as string

const { data: post, error } = await useAsyncData<BlogPost>(
  `blog-post-${slug}-${locale.value}`,
  () => $fetch(`/api/posts/${slug}`, {
    query: { locale: locale.value }
  }),
  {
    getCachedData: (key) => {
      if (process.server) return undefined
      return useNuxtData(key).data.value
    }
  }
)

if (error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Post not found',
    fatal: true
  })
}

useHead({
  title: `${post.value?.title} | Чайная история`,
  meta: [
    { name: 'description', content: post.value?.excerpt },
    { property: 'og:image', content: post.value?.image }
  ]
})

// Форматирование даты
const formattedDate = computed(() => {
  if (!post.value?.publishedAt) return ''
  return new Date(post.value.publishedAt).toLocaleDateString(locale.value, {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<template>
  <div v-if="post" class="bg-pattern-leaves min-h-screen py-12">
    <article class="max-w-4xl mx-auto px-4">
      <!-- Навигация назад -->
      <NuxtLink
        to="/blog"
        class="inline-flex items-center gap-2 text-amber-700 hover:text-amber-900 mb-8 group"
      >
        <span class="text-xl group-hover:-translate-x-1 transition-transform">←</span>
        <span>Назад к блогу</span>
      </NuxtLink>

      <!-- Hero изображение -->
      <div class="relative rounded-2xl overflow-hidden mb-8 shadow-xl">
        <NuxtImg
          :src="post.image"
          :alt="post.title"
          class="w-full h-96 object-cover"
          sizes="sm:100vw md:800px"
        />
        <!-- Декоративный элемент поверх изображения -->
        <div class="absolute inset-0 bg-gradient-to-t from-amber-900/50 to-transparent"></div>
        <div class="absolute bottom-6 left-6 right-6 text-white">
          <h1 class="text-4xl md:text-5xl font-serif font-bold mb-4 text-shadow-lg">
            {{ post.title }}
          </h1>

          <!-- Мета-информация -->
          <div class="flex flex-wrap items-center gap-4 text-sm text-amber-100">
            <time :datetime="post.publishedAt" class="flex items-center gap-1">
              <span>📅</span> {{ formattedDate }}
            </time>
            <span class="w-1 h-1 bg-amber-100/50 rounded-full"></span>
            <span class="flex items-center gap-1">
              <span>✍️</span> {{ post.author }}
            </span>
            <span v-if="post.tags?.length" class="w-1 h-1 bg-amber-100/50 rounded-full"></span>
            <div v-if="post.tags?.length" class="flex gap-2">
              <span
                v-for="tag in post.tags"
                :key="tag"
                class="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs"
              >
                #{{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Чайная пауза (декоративный элемент) -->
      <div class="flex justify-center my-8">
        <div class="steam-animation text-4xl">🍵</div>
      </div>

      <!-- Содержание статьи -->
      <div class="tea-card p-8 md:p-12">
        <!-- Краткое описание -->
        <div class="text-lg text-amber-800 italic border-l-4 border-amber-600 pl-6 mb-8">
          {{ post.excerpt }}
        </div>

        <!-- Основной контент -->
        <div
          class="prose prose-lg max-w-none
            prose-headings:font-serif prose-headings:text-amber-900
            prose-a:text-amber-700 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-amber-800
            prose-img:rounded-lg prose-img:shadow-md
            prose-blockquote:border-l-4 prose-blockquote:border-amber-600 prose-blockquote:bg-amber-50/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:not-italic
            prose-pre:bg-amber-900 prose-pre:text-amber-100
            prose-code:text-amber-800 prose-code:bg-amber-100 prose-code:px-1 prose-code:rounded"
          v-html="post.content"
        />

        <!-- Футер статьи -->
        <div class="mt-12 pt-8 border-t border-amber-200">
          <div class="flex flex-wrap items-center justify-between gap-4">
            <!-- Поделиться (опционально) -->
            <div class="flex items-center gap-4">
              <span class="text-sm text-gray-600">Поделиться:</span>
              <button class="text-amber-700 hover:text-amber-900 text-xl">📘</button>
              <button class="text-amber-700 hover:text-amber-900 text-xl">📷</button>
              <button class="text-amber-700 hover:text-amber-900 text-xl">📱</button>
            </div>

            <!-- Ссылка на каталог -->
            <NuxtLink
              to="/catalog"
              class="inline-flex items-center gap-2 text-amber-700 hover:text-amber-900 group"
            >
              <span>Выбрать чай к прочтению</span>
              <span class="text-2xl group-hover:rotate-12 transition-transform">🍃</span>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Рекомендуемые посты (опционально) -->
      <div class="mt-16">
        <h2 class="text-2xl font-serif font-bold text-amber-900 mb-8 tea-leaf-decoration">
          Вам также может понравиться
        </h2>
        <div class="grid md:grid-cols-2 gap-6">
          <!-- Здесь можно добавить логику для похожих постов -->
          <div class="tea-card group p-4 flex gap-4">
            <div class="w-20 h-20 bg-amber-200 rounded-lg flex-shrink-0 overflow-hidden">
              <NuxtImg src="/images/tea-placeholder.jpg" alt="Чай" class="w-full h-full object-cover" />
            </div>
            <div>
              <h3 class="font-serif font-bold text-amber-800 group-hover:text-amber-700">
                Как правильно заваривать пуэр
              </h3>
              <p class="text-sm text-gray-600 line-clamp-2">Секреты древнего напитка...</p>
            </div>
          </div>
          <div class="tea-card group p-4 flex gap-4">
            <div class="w-20 h-20 bg-amber-200 rounded-lg flex-shrink-0 overflow-hidden">
              <NuxtImg src="/images/tea-placeholder.jpg" alt="Чай" class="w-full h-full object-cover" />
            </div>
            <div>
              <h3 class="font-serif font-bold text-amber-800 group-hover:text-amber-700">
                Чайные традиции Японии
              </h3>
              <p class="text-sm text-gray-600 line-clamp-2">Путь чая...</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>

<style scoped>
/* Стили для красивого отображения контента */
.prose {
  color: #374151;
}

.prose p {
  @apply mb-6 leading-relaxed;
}

.prose h2 {
  @apply text-2xl font-serif font-bold text-amber-900 mt-10 mb-4;
}

.prose h3 {
  @apply text-xl font-serif font-bold text-amber-800 mt-8 mb-3;
}

.prose ul, .prose ol {
  @apply my-6 pl-6;
}

.prose li {
  @apply mb-2;
}

.prose blockquote {
  @apply my-8;
}

.prose img {
  @apply my-8;
}
</style>
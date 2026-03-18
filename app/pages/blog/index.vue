<!-- blog/index.vue -->
<script setup lang="ts">
const { t, locale } = useI18n()

// Загрузка постов
const { posts, error } = await useFetch('/api/posts', {
  query: { locale: locale.value },
  key: `blog-posts-${locale.value}`
})

useHead({
  title: `${t('blog.title')} | Чайная история`,
  meta: [
    { name: 'description', content: 'Блог о чае, традициях чаепития и культуре' }
  ]
})
</script>

<template>
  <div class="bg-pattern-leaves min-h-screen">
    <!-- Hero секция блога -->
    <section class="hero-section mb-12">
      <div class="max-w-7xl mx-auto relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-5xl md:text-6xl font-serif font-bold text-amber-900 mb-6 text-shadow-lg">
            {{ t('blog.title') }}
          </h1>
          <p class="text-xl text-gray-700 leading-relaxed">
            Погрузитесь в мир чайных традиций, узнайте истории с плантаций
            и откройте для себя секреты идеального чаепития
          </p>
        </div>
      </div>
    </section>

    <!-- Основной контент -->
    <section class="py-12 px-4 max-w-7xl mx-auto">
      <!-- Состояние ошибки -->
      <div v-if="error" class="tea-card p-12 text-center">
        <div class="text-6xl mb-4">😕</div>
        <h2 class="text-2xl font-serif font-bold text-amber-800 mb-2">Что-то пошло не так</h2>
        <p class="text-gray-600">Тут могут быть посты, но пока их нет</p>
      </div>

      <!-- Нет постов -->
      <div v-else-if="!posts || posts.length === 0" class="tea-card p-12 text-center">
        <div class="text-6xl mb-4">🍃</div>
        <h2 class="text-2xl font-serif font-bold text-amber-800 mb-2">Посты скоро появятся</h2>
        <p class="text-gray-600">{{ t('blog.noPosts') }}</p>
      </div>

      <!-- Сетка постов -->
      <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <NuxtLink
          v-for="post in posts"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="tea-card group"
        >
          <!-- Изображение -->
          <div class="relative overflow-hidden h-52">
            <NuxtImg
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="sm:100vw md:400px"
            />
            <!-- Декоративный элемент -->
            <div class="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-amber-800 font-medium">
              {{ new Date(post.publishedAt).toLocaleDateString(locale, { month: 'short', day: 'numeric' }) }}
            </div>
          </div>

          <!-- Контент -->
          <div class="p-6">
            <h3 class="tea-card-title group-hover:text-amber-700 transition-colors">
              {{ post.title }}
            </h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">{{ post.excerpt }}</p>

            <!-- Мета-информация -->
            <div class="flex items-center justify-between text-xs text-gray-500 border-t border-amber-100 pt-4 mt-2">
              <span class="flex items-center gap-1">
                <span>📖</span> {{ post.author }}
              </span>
              <span class="flex items-center gap-1">
                <span>🍃</span> {{ t('blog.readMore') }}
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Декоративная секция подписки на новости (опционально) -->
    <section class="max-w-4xl mx-auto px-4 py-16">
      <div class="testimonial-card text-center p-12">
        <h2 class="text-3xl font-serif font-bold text-amber-800 mb-4">
          Хотите узнавать о новых статьях?
        </h2>
        <p class="text-gray-600 mb-8">
          Подпишитесь на нашу чайную рассылку и получайте свежие истории прямо в чашку ☕
        </p>
        <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Ваш email"
            class="flex-1 px-4 py-3 border border-amber-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
          >
          <button type="submit" class="btn-primary whitespace-nowrap">
            Подписаться
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Дополнительные стили для линий в карточках */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
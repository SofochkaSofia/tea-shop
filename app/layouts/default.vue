<!-- default.vue -->
<script setup lang="ts">
const { t, locales, setLocale, locale } = useI18n()
const route = useRoute()

const switchLocale = (newLocale: string) => {
  setLocale(newLocale)
  navigateTo({ path: route.path, query: route.query }, { external: true })
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-pattern-leaves">
    <!-- Header в стилях чайной истории -->
    <header class="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-amber-100">
      <nav class="max-w-7xl mx-auto px-4 py-4">
        <div class="flex items-center justify-between">
          <!-- Logo в стиле чайной истории -->
          <NuxtLink to="/" class="text-2xl font-serif font-bold text-amber-800 hover:text-amber-600 transition-colors duration-300">
            <span class="text-amber-600">🍃</span> Чайная история
          </NuxtLink>

          <!-- Navigation в стиле чайной истории -->
          <div class="hidden md:flex items-center gap-8">
            <NuxtLink to="/" class="nav-link" :class="{ 'text-amber-800 font-bold': $route.path === '/' }">
              {{ t('nav.home') }}
            </NuxtLink>
            <NuxtLink to="/about" class="nav-link" :class="{ 'text-amber-800 font-bold': $route.path === '/about' }">
              {{ t('nav.about') }}
            </NuxtLink>
            <NuxtLink to="/blog" class="nav-link" :class="{ 'text-amber-800 font-bold': $route.path === '/blog' }">
              {{ t('nav.blog') }}
            </NuxtLink>
            <NuxtLink to="/contact" class="nav-link" :class="{ 'text-amber-800 font-bold': $route.path === '/contact' }">
              {{ t('nav.contact') }}
            </NuxtLink>
          </div>

          <!-- Language Switcher в стиле чайной истории -->
          <div class="flex items-center gap-2">
            <button
              v-for="loc in locales"
              :key="loc.code"
              @click="switchLocale(loc.code)"
              :class="[
                'px-3 py-1 rounded text-sm transition-all duration-300 font-medium',
                locale === loc.code
                  ? 'bg-amber-700 text-white hover:bg-amber-800'
                  : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
              ]"
            >
              {{ loc.code.toUpperCase() }}
            </button>
          </div>
        </div>
      </nav>
    </header>

    <!-- Main Content -->
    <main class="flex-1">
      <slot />
    </main>

 <!-- Футер (тот же, что на главной) -->
    <footer class="footer">
      <div class="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <h3 class="text-2xl font-serif font-bold mb-4">Чайная история</h3>
          <p class="text-amber-200">Откройте мир настоящего чая вместе с нами</p>
        </div>
        <div>
          <h4 class="font-bold mb-4">Контакты</h4>
          <p class="text-amber-200">📞 +7 (999) 123-45-67</p>
          <p class="text-amber-200">✉️ info@teahistory.ru</p>
        </div>
        <div>
          <h4 class="font-bold mb-4">Мы в соцсетях</h4>
          <div class="flex space-x-4">
            <a href="#" class="text-amber-200 hover:text-white">📘</a>
            <a href="#" class="text-amber-200 hover:text-white">📷</a>
            <a href="#" class="text-amber-200 hover:text-white">📱</a>
          </div>
        </div>
      </div>
      <div class="text-center mt-8 pt-8 border-t border-amber-800 text-amber-300">
        <p>&copy; 2024 Чайная история. Все права защищены.</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Дополнительные стили для активных ссылок */
.nav-link.router-link-exact-active {
  @apply text-amber-800 font-bold;
}

.nav-link.router-link-exact-active::after {
  @apply w-full;
}
</style>
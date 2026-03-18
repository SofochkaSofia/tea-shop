<!-- components/base/LanguageSwitcher.vue -->
<script setup lang="ts">
const { locales, setLocale, locale } = useI18n()
const route = useRoute()

const switchLocale = (newLocale: string) => {
  setLocale(newLocale)
  // Сохраняем текущий путь при смене языка
  navigateTo({ path: route.path, query: route.query }, { external: true })
}
</script>

<template>
  <div class="flex gap-2">
    <button
      v-for="loc in locales"
      :key="loc.code"
      @click="switchLocale(loc.code)"
      :class="[
        'px-3 py-1 rounded text-sm transition',
        locale === loc.code
          ? 'bg-blue-600 text-white'
          : 'bg-gray-100 hover:bg-gray-200'
      ]"
      :aria-current="locale === loc.code ? 'true' : undefined"
    >
      {{ loc.code.toUpperCase() }}
    </button>
  </div>
</template>
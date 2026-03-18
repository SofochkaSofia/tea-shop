<script setup lang="ts">
const { t } = useI18n()

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const submitting = ref(false)
const submitted = ref(false)
const buttonColor = ref('primary') // для отслеживания цвета кнопки

const handleSubmit = async () => {
  submitting.value = true
  buttonColor.value = 'green' // меняем на зеленый при отправке
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: form
    })
    submitted.value = true
    form.name = ''
    form.email = ''
    form.message = ''
  } catch (e) {
    console.error(e)
    buttonColor.value = 'primary' // возвращаем синий при ошибке
  } finally {
    submitting.value = false
    // Не сбрасываем цвет сразу, чтобы показать зеленый
    setTimeout(() => {
      if (!submitted.value) {
        buttonColor.value = 'primary'
      }
    }, 1000)
  }
}

useHead({
  title: `${t('nav.contact')} | ${t('site.name')}`,
  meta: [
    { name: 'description', content: 'Свяжитесь с нами' }
  ]
})
</script>

<template>
  <section class="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 min-h-screen flex items-center">
    <div class="container mx-auto px-4 max-w-md">
      <!-- Заголовок -->
      <h1 class="text-4xl md:text-5xl font-heading font-bold text-center mb-8 text-primary-600">
        {{ t('nav.contact') }}
      </h1>

      <!-- Сообщение об успехе -->
      <div v-if="submitted"
           class="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl text-center animate-pulse">
        <div class="text-4xl mb-3">✓</div>
        <p class="text-lg font-medium">Спасибо! Ваше сообщение отправлено.</p>
        <p class="text-sm mt-2 text-green-600">Мы свяжемся с вами в ближайшее время</p>
      </div>

      <!-- Форма -->
      <form v-else @submit.prevent="handleSubmit" class="space-y-5">
        <!-- Поле Имя -->
        <div>
          <label for="name" class="block text-sm font-medium text-gray-700 mb-1">
            Имя
          </label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            required
            placeholder="Введите ваше имя"
            class="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg
                   focus:ring-2 focus:ring-primary-500 focus:border-transparent
                   transition-all duration-200 hover:border-primary-400"
          />
        </div>

        <!-- Поле Email -->
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            placeholder="example@mail.com"
            class="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg
                   focus:ring-2 focus:ring-primary-500 focus:border-transparent
                   transition-all duration-200 hover:border-primary-400"
          />
        </div>

        <!-- Поле Сообщение -->
        <div>
          <label for="message" class="block text-sm font-medium text-gray-700 mb-1">
            Сообщение
          </label>
          <textarea
            id="message"
            v-model="form.message"
            rows="4"
            required
            placeholder="Введите ваше сообщение..."
            class="w-full px-4 py-2.5 text-sm border border-gray-300 rounded-lg
                   focus:ring-2 focus:ring-primary-500 focus:border-transparent
                   transition-all duration-200 hover:border-primary-400 resize-none"
          ></textarea>
        </div>

        <!-- Кнопка отправки -->
        <button
          type="submit"
          :disabled="submitting"
          class="w-full py-3 px-4 rounded-lg font-medium text-base
                 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]
                 border-2 shadow-md hover:shadow-lg
                 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          :class="[
            buttonColor === 'primary'
              ? 'bg-primary-600 border-primary-600 text-white hover:bg-primary-700 hover:border-primary-700'
              : 'bg-green-600 border-green-600 text-white hover:bg-green-700 hover:border-green-700'
          ]"
        >
          <span class="flex items-center justify-center gap-2">
            <svg v-if="submitting" class="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
            </svg>
            {{ submitting ? 'Отправка...' : 'Отправить сообщение' }}
          </span>
        </button>

        <!-- Дополнительная информация -->
        <p class="text-xs text-center text-gray-500 mt-4">
          Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
/* Плавные переходы для полей ввода */
input, textarea {
  transition: all 0.2s ease;
}

/* Стили для автозаполнения браузера */
input:-webkit-autofill,
input:-webkit-autofill:hover,
input:-webkit-autofill:focus,
textarea:-webkit-autofill,
textarea:-webkit-autofill:hover,
textarea:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0px 1000px white inset;
  transition: background-color 5000s ease-in-out 0s;
}

/* Анимация для сообщения об успехе */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.bg-green-50 {
  animation: fadeInUp 0.5s ease-out;
}
</style>
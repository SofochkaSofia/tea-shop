<!-- index.vue -->
<template>
  <div>
    <!-- Hero секция -->
    <section class="hero-section">
      <div class="max-w-6xl mx-auto relative z-10">
        <div class="max-w-3xl">
          <h1 class="text-5xl md:text-6xl font-serif font-bold text-amber-900 mb-6 text-shadow-lg">
            Откройте мир<br>настоящего чая
          </h1>
          <p class="text-xl text-gray-700 mb-8 leading-relaxed">
            Добро пожаловать в <span class="font-serif font-bold text-amber-800">Чайную историю</span> — место,
            где каждая чашка рассказывает свою историю. Мы отбираем лучшие сорта чая со всего мира:
            от нежных белых чаёв китайских высокогорий до насыщенного пуэра с вековой выдержкой.
          </p>
          <div class="flex gap-4">
            <NuxtLink to="/catalog" class="btn-primary">Выбрать чай</NuxtLink>
            <NuxtLink to="/about" class="btn-secondary">Наша история</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Преимущества -->
    <section class="py-20 px-4 max-w-7xl mx-auto">
      <h2 class="text-4xl font-serif font-bold text-center text-amber-900 mb-16 tea-leaf-decoration">
        Почему выбирают нас
      </h2>

      <div class="benefits-list max-w-4xl mx-auto">
        <!-- Аутентичность -->
        <div class="benefit-item">
          <div class="benefit-marker">1</div>
          <div class="benefit-content">
            <h3 class="benefit-title">Аутентичность</h3>
            <p class="text-gray-600">Прямые поставки с плантаций Индии, Китая, Шри‑Ланки и Японии.</p>
          </div>
        </div>

        <!-- Качество -->
        <div class="benefit-item">
          <div class="benefit-marker">2</div>
          <div class="benefit-content">
            <h3 class="benefit-title">Качество</h3>
            <p class="text-gray-600">Тщательная проверка каждой партии: аромат, цвет настоя, форма листа.</p>
          </div>
        </div>

        <!-- Традиции -->
        <div class="benefit-item">
          <div class="benefit-marker">3</div>
          <div class="benefit-content">
            <h3 class="benefit-title">Традиции</h3>
            <p class="text-gray-600">Мы чтим древние чайные церемонии и делимся их мудростью с вами.</p>
          </div>
        </div>

        <!-- Забота -->
        <div class="benefit-item">
          <div class="benefit-marker">4</div>
          <div class="benefit-content">
            <h3 class="benefit-title">Забота</h3>
            <p class="text-gray-600">Экологичная упаковка и поддержка фермерских сообществ.</p>
          </div>
        </div>
      </div>

      <!-- Призыв к действию -->
      <div class="text-center mt-16">
        <p class="text-xl text-gray-700 mb-6">
          Начните своё чаепитие прямо сейчас — выберите идеальный сорт в нашем каталоге.
        </p>
        <NuxtLink to="/catalog" class="btn-primary text-lg">🍃 Перейти в каталог</NuxtLink>
      </div>
    </section>
  </div>
</template>
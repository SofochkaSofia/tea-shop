<!-- about.vue -->
<template>
  <div class="min-h-screen bg-pattern-leaves">


    <!-- Заголовок страницы -->
    <section class="bg-amber-800 text-white py-16">
      <div class="max-w-7xl mx-auto px-4 text-center">
        <h1 class="text-5xl font-serif font-bold mb-4 text-shadow-lg">
          Наша история: страсть к чаю,<br>проверенная годами
        </h1>
        <div class="w-24 h-1 bg-amber-400 mx-auto mt-6"></div>
      </div>
    </section>

    <!-- История основания -->
    <section class="py-20 px-4 max-w-4xl mx-auto">
      <div class="tea-card mb-16">
        <div class="tea-card-image"></div>
        <div class="tea-card-content">
          <h2 class="tea-card-title">Как всё начиналось</h2>
          <p class="text-gray-600 leading-relaxed text-lg">
            <span class="font-serif font-bold text-amber-800">Чайная история</span> родилась из любви
            к настоящему чаю и желания делиться им с миром. Всё началось в 20XX году с небольшой
            партии улуна, привезённого основателем из путешествия по Фуцзяни. Очарованный глубиной
            вкуса и философией чайной культуры, он решил познакомить с этим чудом и других.
          </p>
        </div>
      </div>

      <!-- Статистика -->
      <div class="stats-grid my-20">
        <div class="stat-item">
          <div class="stat-number">100+</div>
          <div class="stat-label">сортов чая</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">5</div>
          <div class="stat-label">стран</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">30+</div>
          <div class="stat-label">плантаций</div>
        </div>
        <div class="stat-item">
          <div class="stat-number">12</div>
          <div class="stat-label">лет опыта</div>
        </div>
      </div>

      <!-- Что мы делаем -->
      <div class="feature-grid mt-20">
        <div class="feature-item">
          <div class="feature-icon">🌍</div>
          <h3 class="feature-title">Более 100 сортов</h3>
          <p class="feature-text">поставляем более 100 сортов чая из 5 стран</p>
        </div>

        <div class="feature-item">
          <div class="feature-icon">🤝</div>
          <h3 class="feature-title">Семейные плантации</h3>
          <p class="feature-text">сотрудничаем с 30+ семейными плантациями, работающими по традиционным методам</p>
        </div>

        <div class="feature-item">
          <div class="feature-icon">🍵</div>
          <h3 class="feature-title">Дегустации</h3>
          <p class="feature-text">проводим ежемесячные чайные дегустации и мастер‑классы в наших шоурумах</p>
        </div>

        <div class="feature-item">
          <div class="feature-icon">📚</div>
          <h3 class="feature-title">Чай без границ</h3>
          <p class="feature-text">развиваем проект «Чай без границ» — обучаем бариста и популяризируем культуру осознанного чаепития</p>
        </div>
      </div>

      <!-- Наши принципы -->
      <div class="mt-20">
        <h2 class="text-4xl font-serif font-bold text-center text-amber-900 mb-12">
          Наши принципы
        </h2>

        <div class="space-y-8">
          <div class="testimonial-card">
            <h3 class="text-2xl font-serif font-bold text-amber-800 mb-3">Чистота</h3>
            <p class="text-gray-600 text-lg">
              Никаких ароматизаторов «идентичных натуральному» — только натуральные добавки:
              цветы, ягоды, травы.
            </p>
          </div>

          <div class="testimonial-card">
            <h3 class="text-2xl font-serif font-bold text-amber-800 mb-3">Прозрачность</h3>
            <p class="text-gray-600 text-lg">
              Вы можете узнать историю любого чая: откуда лист, когда собран, кто его вырастил.
            </p>
          </div>

          <div class="testimonial-card">
            <h3 class="text-2xl font-serif font-bold text-amber-800 mb-3">Развитие</h3>
            <p class="text-gray-600 text-lg">
              Мы постоянно ищем новые терруары и редкие сорта, чтобы удивлять вас.
            </p>
          </div>
        </div>
      </div>

      <!-- Философия -->
      <div class="mt-20 p-8 bg-amber-100 rounded-2xl text-center">
        <p class="text-2xl font-serif italic text-amber-900">
          "Мы верим, что чай — это не просто напиток, а повод замедлиться,<br>
          прислушаться к себе и разделить момент с близкими."
        </p>
        <p class="mt-4 text-amber-700 font-bold">
          Присоединяйтесь к нашему чаепитию!
        </p>
        <div class="mt-6">
          <a href="/catalog" class="btn-primary">🍃 Выбрать свой чай</a>
        </div>
      </div>
    </section>
  </div>
</template>
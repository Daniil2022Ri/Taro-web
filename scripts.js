
    // ===== ЗВЁЗДНЫЙ ФОН =====
    function createStars() {
      const container = document.getElementById('starsBg');
      const count = 100;
      for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
        star.style.setProperty('--max-opacity', Math.random() * 0.8 + 0.2);
        star.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(star);
      }
    }
    createStars();

    // ===== КАРТА ДНЯ (спойлер) =====

      document.addEventListener('DOMContentLoaded', () => {
      if (typeof GLightbox !== 'undefined') {
        GLightbox({
          selector: '.tarot-card-img',
          touchNavigation: true,
          loop: false,
          zoomable: true,
          draggable: true
        });
      }
    });

    function toggleSpoiler() {
      const spoiler = document.getElementById('cardSpoiler');
      spoiler.classList.toggle('open');
    }

    // ===== КАРТА ДНЯ (случайная карта) =====
    const tarotCards = [
      {
        name: "Шут",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/RWS_Tarot_00_Fool.jpg/220px-RWS_Tarot_00_Fool.jpg",
        meaning: "Новое начало, спонтанность, свобода духа. Сегодня откройтесь новым возможностям и не бойтесь рисковать.",
        advice: "Доверьтесь своей интуиции и сделайте шаг в неизвестность — Вселенная поддержит вас."
      },
      {
        name: "Маг",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/RWS_Tarot_01_Magician.jpg/220px-RWS_Tarot_01_Magician.jpg",
        meaning: "Сила воли, мастерство, проявление. У вас есть все ресурсы для достижения цели.",
        advice: "Используйте свои таланты — сегодня вы способны на всё."
      },
      {
        name: "Верховная Жрица",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/RWS_Tarot_02_High_Priestess.jpg/220px-RWS_Tarot_02_High_Priestess.jpg",
        meaning: "Интуиция, тайны, внутренняя мудрость. Прислушайтесь к своему внутреннему голосу.",
        advice: "Не спешите с выводами — ответ придёт изнутри."
      },
      {
        name: "Императрица",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/RWS_Tarot_03_Empress.jpg/220px-RWS_Tarot_03_Empress.jpg",
        meaning: "Изобилие, творчество, плодородие. День для творческих начинаний и заботы о себе.",
        advice: "Радуйтесь жизни и позвольте себе получать удовольствие."
      },
      {
        name: "Император",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/RWS_Tarot_04_Emperor.jpg/220px-RWS_Tarot_04_Emperor.jpg",
        meaning: "Власть, структура, стабильность. Сегодня важна дисциплина и твёрдость решений.",
        advice: "Будьте решительны — ваш авторитет поможет достичь цели."
      },
      {
        name: "Верховный Жрец",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/RWS_Tarot_05_Hierophant.jpg/220px-RWS_Tarot_05_Hierophant.jpg",
        meaning: "Традиции, духовность, наставничество. День для обучения и поиска мудрости.",
        advice: "Обратитесь к опыту старших или древним знаниям."
      },
      {
        name: "Влюблённые",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/TheLovers.jpg/220px-TheLovers.jpg",
        meaning: "Любовь, выбор, гармония. Важный выбор, связанный с сердцем.",
        advice: "Следуйте своему сердцу, но не забывайте о разуме."
      },
      {
        name: "Колесница",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/RWS_Tarot_07_Chariot.jpg/220px-RWS_Tarot_07_Chariot.jpg",
        meaning: "Движение вперёд, победа, контроль. Сегодня вы неудержимы.",
        advice: "Направьте энергию в нужное русло — успех гарантирован."
      },
      {
        name: "Сила",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/RWS_Tarot_08_Strength.jpg/220px-RWS_Tarot_08_Strength.jpg",
        meaning: "Внутренняя сила, мужество, терпение. Ваша мягкость сильнее грубой силы.",
        advice: "Проявите сострадание — это ваше настоящее оружие."
      },
      {
        name: "Отшельник",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/RWS_Tarot_09_Hermit.jpg/220px-RWS_Tarot_09_Hermit.jpg",
        meaning: "Уединение, поиск истины, внутренний свет. Время для размышлений.",
        advice: "Проведите время наедине с собой — ответы внутри."
      },
      {
        name: "Колесо Фортуны",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/RWS_Tarot_10_Wheel_of_Fortune.jpg/220px-RWS_Tarot_10_Wheel_of_Fortune.jpg",
        meaning: "Судьба, циклы, перемены. Жизнь крутит колесо — будьте готовы к повороту.",
        advice: "Примите перемены — они ведут к лучшему."
      },
      {
        name: "Справедливость",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/RWS_Tarot_11_Justice.jpg/220px-RWS_Tarot_11_Justice.jpg",
        meaning: "Баланс, закон, честность. Всё получит справедливое решение.",
        advice: "Действуйте честно — карма всё видит."
      },
      {
        name: "Повешенный",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/RWS_Tarot_12_Hanged_Man.jpg/220px-RWS_Tarot_12_Hanged_Man.jpg",
        meaning: "Жертва, новый взгляд, пауза. Иногда нужно остановиться, чтобы увидеть.",
        advice: "Посмотрите на ситуацию с другой стороны — откроется истина."
      },
      {
        name: "Смерть",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/RWS_Tarot_13_Death.jpg/220px-RWS_Tarot_13_Death.jpg",
        meaning: "Трансформация, конец цикла, возрождение. Старое уходит — новое приходит.",
        advice: "Отпустите прошлое — оно больше не служит вам."
      },
      {
        name: "Умеренность",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/RWS_Tarot_14_Temperance.jpg/220px-RWS_Tarot_14_Temperance.jpg",
        meaning: "Баланс, терпение, гармония. Найдите золотую середину.",
        advice: "Не спешите — всё придёт в своё время."
      },
      {
        name: "Дьявол",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/RWS_Tarot_15_Devil.jpg/220px-RWS_Tarot_15_Devil.jpg",
        meaning: "Искушение, зависимости, теневая сторона. Освободитесь от оков.",
        advice: "Посмотрите, что держит вас в плену — и разорвите цепи."
      },
      {
        name: "Башня",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/RWS_Tarot_16_Tower.jpg/220px-RWS_Tarot_16_Tower.jpg",
        meaning: "Разрушение, потрясение, пробуждение. Иллюзии рушатся — истина всплывает.",
        advice: "Не сопротивляйтесь переменам — они необходимы для роста."
      },
      {
        name: "Звезда",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/RWS_Tarot_17_Star.jpg/220px-RWS_Tarot_17_Star.jpg",
        meaning: "Надежда, вдохновение, духовное руководство. Свет в конце тоннеля.",
        advice: "Верьте в свои мечты — Вселенная слышит вас."
      },
      {
        name: "Луна",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/RWS_Tarot_18_Moon.jpg/220px-RWS_Tarot_18_Moon.jpg",
        meaning: "Иллюзии, интуиция, подсознание. Не всё так, как кажется.",
        advice: "Доверяйте интуиции — она видит то, что скрыто от глаз."
      },
      {
        name: "Солнце",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/RWS_Tarot_19_Sun.jpg/220px-RWS_Tarot_19_Sun.jpg",
        meaning: "Радость, успех, ясность. Самый светлый день!",
        advice: "Наслаждайтесь жизнью — счастье рядом."
      },
      {
        name: "Суд",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/RWS_Tarot_20_Judgement.jpg/220px-RWS_Tarot_20_Judgement.jpg",
        meaning: "Возрождение, прощение, призвание. Время пробудиться к новой жизни.",
        advice: "Ответьте на зов своей души — она знает путь."
      },
      {
        name: "Мир",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/ff/RWS_Tarot_21_World.jpg/220px-RWS_Tarot_21_World.jpg",
        meaning: "Завершение, целостность, достижение. Вы на вершине — насладитесь моментом.",
        advice: "Вы достигли цели — теперь откройтесь новому циклу."
      }
    ];

    // Выбираем карту дня (основано на дате, чтобы была одна на весь день)
    function getDailyCard() {
      const today = new Date();
      const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
      const index = dayOfYear % tarotCards.length;
      return tarotCards[index];
    }

    function setDailyCard() {
      const card = getDailyCard();
      document.getElementById('cardName').textContent = card.name;
      document.getElementById('cardImage').src = card.image;
      document.getElementById('cardMeaning').textContent = card.meaning;
      document.getElementById('cardAdvice').textContent = 'Совет дня: ' + card.advice;
    }
    setDailyCard();

    // ===== TELEGRAM ССЫЛКА =====
    // ЗАМЕНИТЕ 'YOUR_USERNAME' на ваш ник в Telegram (без @)
    const TELEGRAM_USERNAME = 'ValeriaGadanie';

    function openTelegram(serviceName) {
      const hour = new Date().getHours();
      let greeting = 'Добрый день';
      if (hour >= 18 || hour < 5) greeting = 'Добрый вечер';
      else if (hour < 12) greeting = 'Доброе утро';

      const type = serviceName.includes('Ритуал') ? 'ритуал' : 'расклад';
      const message = `${greeting}, интересует ${type} — ${serviceName}`;
      const encodedMessage = encodeURIComponent(message);
      const url = `https://t.me/${TELEGRAM_USERNAME}?text=${encodedMessage}`;
      window.open(url, '_blank');
    }

    // ===== ПЛАВНАЯ ПРОКРУТКА =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // ===== АНИМАЦИЯ ПРИ СКРОЛЛЕ =====
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

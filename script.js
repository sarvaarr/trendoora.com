document.addEventListener('DOMContentLoaded', () => {
  const langToggleBtn = document.getElementById('langToggle');
  let currentLang = 'ru';

  // Секции для показа/скрытия
  const sections = {
    orderSection: document.getElementById('orderSection'),
    adviceSection: document.getElementById('adviceSection'),
    interactiveSection: document.getElementById('interactiveSection'),
    tipsSection: document.getElementById('tips') // твоя секция с советами
  };

  // Элементы hero-блока
  const heroName = document.getElementById('name');
  const heroTagline = document.getElementById('tagline');

  // Тексты hero на двух языках
  const heroTexts = {
    ru: {
      name: 'Умирзаков Сарвар',
      tagline: 'Создаю уверенные и современные сайты для роста вашего бизнеса'
    },
    uz: {
      name: 'Umirzakov Sarvar',
      tagline: 'Ishingiz o‘sishi uchun zamonaviy va ishonchli saytlar yarataman'
    }
  };

  // Функция переключения языка на странице
  function switchLanguage(lang) {
    document.querySelectorAll('[data-ru]').forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) el.textContent = text;
    });
    // Меняем hero
    heroName.textContent = heroTexts[lang].name;
    heroTagline.textContent = heroTexts[lang].tagline;

    // Меняем текст кнопки переключения
    langToggleBtn.textContent = lang === 'ru' ? 'Uzb' : 'Rus';

    currentLang = lang;
  }

  // Функция скрыть все секции
  function hideAllSections() {
    Object.values(sections).forEach(section => {
      if (section) {
        section.style.display = 'none';
        section.classList.remove('show');
      }
    });
  }

  // Показать выбранную секцию с плавным появлением
  function showSection(id) {
    hideAllSections();

    const section = sections[id];
    if (section) {
      section.style.display = 'block';
      setTimeout(() => section.classList.add('show'), 20);
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Обработчик для кнопок показа секций
  document.querySelectorAll('.buttons-row .btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');

      // Если нажали "Советы", показываем tipsSection, а не adviceSection
      if (targetId === 'adviceSection' && sections.tipsSection) {
        showSection('tipsSection');
      } else {
        showSection(targetId);
      }
    });
  });

  // Переключение языка по кнопке
  langToggleBtn.addEventListener('click', () => {
    const newLang = currentLang === 'ru' ? 'uz' : 'ru';
    switchLanguage(newLang);
  });

  // Инициализация начального состояния
  switchLanguage(currentLang);
  hideAllSections();
});
document.querySelectorAll('.back-btn').forEach(button => {
  button.addEventListener('click', () => {
    // Показываем главный контент (герой + aboutSection)
    document.querySelector('.hero').style.display = 'block';
    document.getElementById('aboutSection').style.display = 'block';
    // Скрываем все скрытые секции
    document.querySelectorAll('.hidden-section').forEach(section => {
      section.style.display = 'none';
    });
  });
});
const buttons = document.querySelectorAll('.buttons-row .btn');
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    // Скрываем герой и aboutSection
    document.querySelector('.hero').style.display = 'none';
    document.getElementById('aboutSection').style.display = 'none';

    // Показываем все скрытые секции
    document.querySelectorAll('.hidden-section').forEach(section => {
      section.style.display = 'none';
    });

    // Показываем нужную секцию
    document.getElementById(targetId).style.display = 'block';
  });
});
const translations = {
  ru: {
    "achievements-title": "Мои достижения",
    "projects-completed": "завершённых проектов",
    "happy-clients": "довольных клиентов",
    "dedication": "отдача и страсть",
  },
  uz: {
    "achievements-title": "Yutuqlarim",
    "projects-completed": "bajarilgan loyihalar",
    "happy-clients": "mamnunmijozlar",
          "dedication": "bag'ishlanish va ishtiyoq",
        }
      };
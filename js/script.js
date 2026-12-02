document.documentElement.classList.add('js');

// Находим элементы на странице
var header = document.getElementById('header');
var burger = document.getElementById('burger');
var nav = document.getElementById('nav');
var toTop = document.getElementById('toTop');

// Год в футере
document.getElementById('year').textContent = new Date().getFullYear();


// 1. Меню-бургер: по клику открываем и закрываем
burger.addEventListener('click', function () {
  burger.classList.toggle('is-open');
  nav.classList.toggle('is-open');
});

// Клик по ссылке в меню закрывает его
nav.addEventListener('click', function (event) {
  if (event.target.closest('a')) {
    burger.classList.remove('is-open');
    nav.classList.remove('is-open');
  }
});


// 2. Эффекты наведения: добавляем и убираем класс is-hover
var hoverItems = document.querySelectorAll('.btn, .card, .plan, .step');

hoverItems.forEach(function (item) {
  item.addEventListener('mouseenter', function () {
    item.classList.add('is-hover');
  });
  item.addEventListener('mouseleave', function () {
    item.classList.remove('is-hover');
    item.classList.remove('is-pressed');
  });
  item.addEventListener('mousedown', function () {
    item.classList.add('is-pressed');
  });
  item.addEventListener('mouseup', function () {
    item.classList.remove('is-pressed');
  });
});


// 3. Счётчики цифр (150+, 5 лет, 24/7)
var counters = document.querySelectorAll('.stats__num');
var countersStarted = false;

function startCounters() {
  countersStarted = true;

  counters.forEach(function (counter) {
    var target = Number(counter.dataset.target);
    var suffix = counter.dataset.suffix;
    var current = 0;

    var timer = setInterval(function () {
      current = current + Math.ceil(target / 30);
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = current + suffix;
    }, 40);
  });
}


// 4. Прокрутка страницы
var blocks = document.querySelectorAll('.reveal');
var sections = document.querySelectorAll('main section');
var links = document.querySelectorAll('.nav__link');

function onScroll() {
  var y = window.scrollY;

  // Тень у шапки и кнопка «Наверх»
  header.classList.toggle('is-scrolled', y > 10);
  toTop.classList.toggle('is-visible', y > 500);

  // Плавное появление блоков
  blocks.forEach(function (block) {
    if (block.getBoundingClientRect().top < window.innerHeight - 60) {
      block.classList.add('is-visible');
    }
  });

  // Запуск счётчиков, когда они видны
  var statsTop = document.getElementById('stats').getBoundingClientRect().top;
  if (!countersStarted && statsTop < window.innerHeight) {
    startCounters();
  }

  // Подсветка пункта меню
  var currentId = 'hero';
  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) {
      currentId = section.id;
    }
  });
  links.forEach(function (link) {
    link.classList.toggle('is-active', link.getAttribute('href') === '#' + currentId);
  });
}

window.addEventListener('scroll', onScroll);
onScroll();

toTop.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


// 5. Кнопки «Выбрать» подставляют пакет в форму
document.querySelectorAll('[data-plan]').forEach(function (button) {
  button.addEventListener('click', function () {
    document.getElementById('plan').value = button.dataset.plan;
  });
});


// 6. Форма заявки
var form = document.getElementById('orderForm');
var formOk = document.getElementById('formOk');

// Показать (или убрать) текст ошибки под полем
function showError(id, text) {
  document.getElementById(id + 'Error').textContent = text;
}

form.addEventListener('submit', function (event) {
  event.preventDefault(); // не перезагружаем страницу
  formOk.hidden = true;

  var name = document.getElementById('name').value.trim();
  var phone = document.getElementById('phone').value.replace(/\D/g, ''); // только цифры
  var house = document.getElementById('house').value;
  var agree = document.getElementById('agree').checked;

  // Проверяем поля: если всё хорошо — текст ошибки пустой
  showError('name', name.length < 2 ? 'Введите имя' : '');
  showError('phone', phone.length < 10 ? 'Введите номер телефона' : '');
  showError('house', house === '' ? 'Выберите тип дома' : '');
  showError('agree', agree ? '' : 'Нужно согласие на обработку данных');

  // Если хоть одна ошибка — останавливаемся
  if (name.length < 2 || phone.length < 10 || house === '' || !agree) {
    return;
  }

  form.reset();
  formOk.hidden = false;
});


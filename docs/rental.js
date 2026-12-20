/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/javascripts/mobile-menu.js
function setupMobileMenu(header) {
  var button = header.querySelector('#toggle,.toggle');
  var panel = header.querySelector('#menu');
  button.textContent = '';
  var mobile = matchMedia('(max-width:980px)');
  function setOpen(open) {
    panel.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню');
  }
  setOpen(false);
  button.addEventListener('click', function () {
    return setOpen(!panel.classList.contains('open'));
  });
  function closeOutside(event) {
    if (header.isConnected && panel.classList.contains('open') && !button.contains(event.target)) setOpen(false);
  }
  document.addEventListener('click', closeOutside, true);
  document.addEventListener('keydown', function (e) {
    if (header.isConnected && e.key === 'Escape' && panel.classList.contains('open')) {
      setOpen(false);
      button.focus();
    }
  });
  header.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) setOpen(false);
  });
  mobile.addEventListener('change', function () {
    return setOpen(false);
  });
  window.addEventListener('pageshow', function () {
    return setOpen(false);
  });
  header.closeMenu = function () {
    return setOpen(false);
  };
}
;// ./src/javascripts/rental.js



var $ = function $(selector) {
  return document.querySelector(selector);
};
var motion = matchMedia('(prefers-reduced-motion: reduce)');

setupMobileMenu(document.querySelector('header'));
var dialog = $('dialog');
var content = $('#content');
function teploThanks() {
  openModal('Спасибо, что');
  var secondLine = document.createElement('span');
  secondLine.textContent = 'выбрали «Тепло»!';
  dialog.querySelector('#modalTitle').append(' ', secondLine);
  content.innerHTML = '<div class="thanks"><button type="button" class="pill">Вернуться на главную</button></div>';
  dialog.scrollTop = 0;
  var done = content.querySelector('button');
  done.onclick = function () {
    dialog.close();
    location.assign('./home/index.html');
  };
  done.focus({
    preventScroll: true
  });
}
function openModal(title) {
  var photo = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  dialog.classList.toggle('photo', photo);
  $('#modalTitle').textContent = title;
  content.replaceChildren();
  if (!dialog.open) dialog.showModal();
  $('.close').focus({
    preventScroll: true
  });
}
$('.close').onclick = function () {
  return dialog.close();
};
dialog.onclick = function (event) {
  if (event.target === dialog) dialog.close();
};
document.querySelectorAll('[data-info]').forEach(function (button) {
  button.onclick = function () {
    openModal(button.textContent);
    content.textContent = 'Этот раздел пока не подключён.';
  };
});
var format = 0;
var titles = (/* unused pure expression or super */ null && (['Аренда помещения', 'Коворкинг']));
function choose(value) {
  format = Number(value);
  document.querySelectorAll('.switch button').forEach(function (el, i) {
    return el.setAttribute('aria-pressed', i === format);
  });
  document.querySelectorAll('.room img').forEach(function (el, i) {
    return el.hidden = i !== format;
  });
  $('#rent').hidden = !!format;
  $('#cowork').hidden = !format;
}
document.querySelectorAll('[data-format]').forEach(function (btn) {
  return btn.onclick = function () {
    choose(btn.dataset.format);
    if (btn.closest('.options')) $('#formats').scrollIntoView();
  };
});
document.querySelectorAll('[data-apply]').forEach(function (button) {
  return button.onclick = function () {
    openModal('Оставить заявку');
    content.innerHTML = "<form>\n  <label>\u0424\u043E\u0440\u043C\u0430\u0442<select name=\"type\"><option>\u0410\u0440\u0435\u043D\u0434\u0430 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u044F</option><option>\u041A\u043E\u0432\u043E\u0440\u043A\u0438\u043D\u0433</option></select></label>\n  <label>\u041C\u0435\u0440\u043E\u043F\u0440\u0438\u044F\u0442\u0438\u0435 \u0438\u043B\u0438 \u0437\u0430\u043D\u044F\u0442\u0438\u0435<input name=\"event\" required></label>\n  <label>\u0414\u0430\u0442\u0430, \u0432\u0440\u0435\u043C\u044F \u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C<input name=\"when\" required></label>\n  <label>\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0433\u043E\u0441\u0442\u0435\u0439<input name=\"guests\" type=\"number\" min=\"1\" value=\"1\" required></label>\n  <label>\u041C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435<textarea name=\"tools\" rows=\"2\"></textarea></label>\n  <button class=\"pill\">\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C</button></form>";
    var form = content.querySelector('form');
    form.elements.type.selectedIndex = format;
    form.onsubmit = function (e) {
      e.preventDefault();
      teploThanks();
    };
  };
});

/******/ })()
;
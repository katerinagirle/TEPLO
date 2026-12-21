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
;// ./src/javascripts/plate.js
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }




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
var thumbs = Array.from(document.querySelectorAll('.thumbs button'));
var photo = $('#mainPhoto');
var selected = 0;
function showPhoto(index) {
  selected = (index + thumbs.length) % thumbs.length;
  var source = thumbs[selected].firstElementChild;
  photo.style.objectPosition = selected === 1 ? '50% 69%' : 'center';
  photo.src = source.src;
  photo.alt = source.alt;
  thumbs.forEach(function (b, i) {
    return b.setAttribute('aria-pressed', String(i === selected));
  });
  if (!motion.matches) photo.animate([{
    opacity: 0.55
  }, {
    opacity: 1
  }], {
    duration: 220
  });
}
thumbs.forEach(function (b, i) {
  return b.onclick = function () {
    return showPhoto(i);
  };
});
$('#next').onclick = function () {
  return showPhoto(selected + 1);
};
$('#prev').onclick = function () {
  return showPhoto(selected - 1);
};
$('.gallery').onkeydown = function (e) {
  if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault();
    showPhoto(selected + (e.key === 'ArrowRight' ? 1 : -1));
  }
};
var start;
$('.stage').ontouchstart = function (e) {
  return start = e.touches[0].clientX;
};
$('.stage').ontouchend = function (e) {
  var delta = e.changedTouches[0].clientX - start;
  if (Math.abs(delta) > 50) showPhoto(selected + (delta < 0 ? 1 : -1));
};
document.querySelectorAll('[data-product]').forEach(function (b) {
  return b.onclick = function () {
    openModal(b.querySelector('strong').textContent);
    var img = b.querySelector('img').cloneNode();
    img.className = 'product';
    content.append(img, b.querySelector('small').cloneNode(true));
  };
});
$('#buy').onclick = function () {
  openModal('Тарелочка керамика');
  content.innerHTML = "<div class=\"order\"><img src=\"".concat(photo.src, "\" alt=\"\"><div>\n    <p>\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E</p>\n    <div class=\"quantity\"><button aria-label=\"\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E\">\u2212</button><output>1</output><button aria-label=\"\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E\">+</button></div>\n    <p aria-live=\"polite\" id=\"total\"></p></div></div>\n    <button class=\"pill\">\u041E\u0444\u043E\u0440\u043C\u0438\u0442\u044C \u0437\u0430\u043A\u0430\u0437</button>");
  var count = 1;
  var _content$querySelecto = content.querySelectorAll('button'),
    _content$querySelecto2 = _slicedToArray(_content$querySelecto, 3),
    less = _content$querySelecto2[0],
    more = _content$querySelecto2[1],
    close = _content$querySelecto2[2];
  function refresh() {
    less.disabled = count === 1;
    content.querySelector('output').value = count;
    content.querySelector('#total').textContent = 'Итого ' + (count * 2000).toLocaleString('ru-RU') + ' ₽';
  }
  less.onclick = function () {
    count--;
    refresh();
  };
  more.onclick = function () {
    count++;
    refresh();
  };
  close.onclick = teploThanks;
  refresh();
};

/******/ })()
;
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
;// ./src/javascripts/shop.js
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }





var $ = function $(selector) {
  return document.querySelector(selector);
};
var motion = matchMedia('(prefers-reduced-motion: reduce)');

setupMobileMenu(document.querySelector('header'));
var dialog = $('dialog');
var content = $('#content');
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
(function () {
  var goods = [].concat(_toConsumableArray([[146, 222, 281, 319], [284, 222, 420, 319], [145, 319, 281, 428], [284, 319, 419, 428]].map(function (rect) {
    return ['Кружка «Вместе»', 1800].concat(_toConsumableArray(rect));
  })), [['Кружка «Синий кот»', 1800, 441, 236, 583, 324], ['Кружка «Миру мур»', 1800, 420, 324, 565, 429], ['Тарелка «Русалки»', 2600, 587, 170, 837, 418, 1], ['Тарелка «Девушка в цветах»', 2200, 837, 170, 1088, 418, 1], ['Лошадка', 2300, 1092, 236, 1256, 426], ['Пиала', 1400, 1296, 297, 1426, 363], ['Птичка', 1100, 1272, 352, 1381, 429], ['Пиала на ножках', 1600, 1401, 340, 1527, 427], ['Ваза «Тюльпаны»', 2900, 124, 482, 282, 773], ['Ваза «Солнце»', 2400, 319, 478, 466, 767], ['Стаканчик «Город»', 1200, 239, 711, 307, 782], ['Чашка «Калина»', 1500, 303, 700, 368, 778], ['Набор открыток', 650, 465, 537, 762, 773], ['Серьги', 1300, 795, 682, 866, 741], ['Брошь «Птица»', 950, 866, 685, 922, 740], ['Брошь «Тюльпан»', 950, 922, 685, 963, 741], ['Брошь «Цветок»', 950, 963, 687, 1006, 741], ['Тарелка «Курочки»', 2500, 1121, 526, 1336, 743, 1], ['Тарелка «Коты»', 2500, 1336, 529, 1551, 749, 1], ['Домик', 2800, 1017, 603, 1151, 771]]);
  var scene = document.querySelector('#scene'),
    tip = document.querySelector('#tip'),
    box = document.querySelector('#scroll');
  function center() {
    box.scrollLeft = (box.scrollWidth - box.clientWidth) / 2;
    box.scrollTop = (box.scrollHeight - box.clientHeight) / 2;
  }
  center();
  var active;
  function hide() {
    active = null;
    tip.hidden = true;
  }
  function show(b, price) {
    if (active === b) return;
    hide();
    active = b;
    tip.textContent = price.toLocaleString('ru-RU') + ' ₽';
    tip.hidden = false;
    var r = b.getBoundingClientRect(),
      x = (Math.max(0, r.left) + Math.min(innerWidth, r.right)) / 2,
      w = tip.offsetWidth,
      h = tip.offsetHeight;
    var left = Math.max(8, Math.min(x - w / 2, innerWidth - w - 8));
    tip.style.left = left + 'px';
    tip.style.setProperty('--pin', Math.max(10, Math.min(w - 10, x - left)) + 'px');
    var down = r.top < h + 105;
    tip.classList.toggle('down', down);
    tip.style.top = Math.max(8, Math.min(innerHeight - h - 8, down ? r.bottom + 12 : r.top - h - 12)) + 'px';
  }
  var _iterator = _createForOfIteratorHelper(goods),
    _step;
  try {
    var _loop = function _loop() {
      var _step$value = _slicedToArray(_step.value, 7),
        name = _step$value[0],
        price = _step$value[1],
        x = _step$value[2],
        y = _step$value[3],
        r = _step$value[4],
        d = _step$value[5],
        round = _step$value[6];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'hit';
      b.setAttribute('aria-label', name + ', ' + price + ' ₽');
      b.style.cssText = 'left:' + x / 16.72 + '%;top:' + y / 9.41 + '%;width:' + (r - x) / 16.72 + '%;height:' + (d - y) / 9.41 + '%';
      if (round) b.style.clipPath = 'circle(50%)';
      scene.append(b);
      b.onpointerenter = function (e) {
        if (e.pointerType !== 'touch') show(b, price);
      };
      b.onpointerleave = function (e) {
        if (e.pointerType !== 'touch' && active === b) hide();
      };
      b.onfocus = function () {
        if (b.matches(':focus-visible')) show(b, price);
      };
      b.onblur = function () {
        if (active === b) hide();
      };
      b.onclick = function () {
        return show(b, price);
      };
    };
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      _loop();
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  box.onscroll = hide;
  window.addEventListener('resize', function () {
    hide();
    center();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') hide();
  });
  document.addEventListener('pointerdown', function (e) {
    if (!e.target.closest('.hit')) hide();
  });
  var intro = document.querySelector('#intro'),
    go = document.querySelector('#go'),
    story = document.querySelector('#story'),
    stage = document.querySelector('#stage');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function render() {
    if (!story.isConnected) return;
    var bar = document.querySelector('header').offsetHeight;
    var p = Math.min(1, Math.max(0, (bar - story.getBoundingClientRect().top) / (story.offsetHeight - stage.offsetHeight)));
    var t = Math.min(1, p / 0.92);
    intro.style.opacity = reduced ? +(p < 0.5) : 1 - t * t * (3 - 2 * t);
    go.style.opacity = Math.max(0, 1 - p * 4);
    go.hidden = p >= 0.25;
    var ready = reduced ? p >= 0.5 : t >= 1;
    scene.classList.toggle('ready', ready);
    if (!ready || stage.getBoundingClientRect().top < bar - 1) hide();
  }
  window.addEventListener('scroll', render, {
    passive: true
  });
  window.addEventListener('resize', render);
  go.onclick = function () {
    return window.scrollTo({
      top: story.offsetTop - document.querySelector('header').offsetHeight + story.offsetHeight - stage.offsetHeight,
      behavior: reduced ? 'instant' : 'smooth'
    });
  };
  render();
})();
var grid = $('.wares');
var products = Array.from(grid.children);
var categories = Array.from(document.querySelectorAll('.types button'));
var sorting = Array.from(document.querySelectorAll('.sort button'));
var category = 0,
  sort = 0;
function refresh() {
  categories.forEach(function (b, i) {
    return b.setAttribute('aria-pressed', String(i === category));
  });
  sorting.forEach(function (b, i) {
    return b.setAttribute('aria-pressed', String(i === sort));
  });
  var list = products.filter(function (el) {
    return !category || (category === 7 ? [0, 1, 5, 6, 7, 8, 11].includes(products.indexOf(el)) : +el.dataset.cat === category);
  });
  if (sort) list.sort(function (a, b) {
    return (a.dataset.price - b.dataset.price) * (sort === 1 ? 1 : -1);
  });
  grid.replaceChildren.apply(grid, _toConsumableArray(list));
  $('#count').textContent = list.length + ' ' + (list.length === 1 ? 'изделие' : list.length < 5 ? 'изделия' : 'изделий');
  if (!motion.matches) list.forEach(function (el, i) {
    return el.animate([{
      opacity: 0,
      transform: 'translateY(12px)'
    }, {
      opacity: 1,
      transform: 'none'
    }], {
      duration: 320,
      delay: i * 28,
      fill: 'backwards'
    });
  });
}
categories.forEach(function (b, i) {
  return b.onclick = function () {
    category = i;
    refresh();
  };
});
sorting.forEach(function (b, i) {
  return b.onclick = function () {
    sort = i;
    refresh();
  };
});
function footerCategory(id) {
  if (!grid.isConnected || !['ceramics', 'jewelry'].includes(id)) return;
  category = id === 'jewelry' ? 3 : 7;
  refresh();
  $('#store').scrollIntoView();
}
window.addEventListener('hashchange', function () {
  return footerCategory(location.hash.slice(1));
});
window.addEventListener('storefilter', function (e) {
  return footerCategory(e.detail);
});
footerCategory(location.hash.slice(1));
products.slice(1).forEach(function (item) {
  return item.onclick = function () {
    openModal(item.querySelector('strong').textContent);
    var image = item.querySelector('img').cloneNode();
    image.className = 'preview';
    content.append(image);
    var row = document.createElement('div');
    row.className = 'amount';
    row.innerHTML = '<button aria-label="Уменьшить количество">−</button><output></output><button aria-label="Увеличить количество">+</button><strong></strong>';
    var n = 1;
    var _row$querySelectorAll = row.querySelectorAll('button'),
      _row$querySelectorAll2 = _slicedToArray(_row$querySelectorAll, 2),
      minus = _row$querySelectorAll2[0],
      plus = _row$querySelectorAll2[1];
    function total() {
      minus.disabled = n === 1;
      row.querySelector('output').value = n;
      row.querySelector('strong').textContent = (n * item.dataset.price).toLocaleString('ru-RU') + ' ₽';
    }
    minus.onclick = function () {
      n--;
      total();
    };
    plus.onclick = function () {
      n++;
      total();
    };
    total();
    var note = document.createElement('p');
    note.textContent = 'Онлайн-оплата пока не подключена.';
    content.append(row, note);
  };
});
var authors = $('.authors');
var makers = Array.from(authors.querySelectorAll('button'));
function portrait(n) {
  authors.dataset.active = n;
  makers.forEach(function (el, i) {
    return el.setAttribute('aria-pressed', String(n === i));
  });
}
makers.forEach(function (btn, i) {
  btn.onpointerenter = function (e) {
    if (e.pointerType === 'mouse') portrait(i);
  };
  btn.onpointerleave = function (e) {
    if (e.pointerType === 'mouse') portrait(-1);
  };
  btn.onfocus = function () {
    if (btn.matches(':focus-visible')) portrait(i);
  };
  btn.onblur = function () {
    return portrait(-1);
  };
  btn.onclick = function (e) {
    if (e.pointerType !== 'mouse') portrait(btn.getAttribute('aria-pressed') === 'true' ? -1 : i);
  };
});
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') portrait(-1);
});

/******/ })()
;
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
;// ./src/javascripts/gifts.js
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
(function () {
  var root = document.querySelector('.journey'),
    bar = function bar() {
      return document.querySelector('header').offsetHeight;
    };
  var $ = function $(s) {
      return root.querySelector(s);
    },
    buttons = _toConsumableArray(root.querySelectorAll('button')),
    images = _toConsumableArray(root.querySelectorAll('img')),
    motion = matchMedia('(prefers-reduced-motion:reduce)'),
    mobile = matchMedia('(max-aspect-ratio: 1/1)'),
    line = $('#line'),
    flight = $('#flight'),
    stage = $('.stage'),
    len = line.getTotalLength();
  $('#thread').setAttribute('d', line.getAttribute('d'));
  var clamp = function clamp(x) {
      return Math.min(1, Math.max(0, x));
    },
    ease = function ease(x) {
      return x = clamp(x), x * x * (3 - 2 * x);
    },
    range = function range() {
      return root.offsetHeight - $('section').offsetHeight;
    };
  var pending = 0,
    t0 = performance.now(),
    active = -1;
  function render() {
    if (!root.isConnected) return;
    var p = clamp((bar() - root.getBoundingClientRect().top) / range()),
      step = p < 0.245 ? 0 : p < 0.72 ? 1 : 2;
    // Update the denomination before the reduced-motion position snaps to a step.
    var amount = $('#flight strong');
    var value = (p < 0.41 ? 1 : p < 0.495 ? 2 : 3) + ' 000 ₽';
    if (amount.textContent !== value) amount.textContent = value;
    if (motion.matches) p = [0, 0.5, 1][step];
    if (active !== step) {
      active = step;
      buttons.forEach(function (b, i) {
        return b.setAttribute('aria-current', i === step);
      });
    }
    var intro = motion.matches ? 1 : ease((performance.now() - t0) / 850),
      fan = intro * (1 - ease(p / 0.14)),
      a = ease((p - 0.11) / 0.285),
      b = ease((p - 0.58) / 0.28),
      flip = ease((p - 0.17) / 0.205),
      write = ease((p - 0.86) / 0.1);
    var mid = 0.5,
      progress = mid * a + (1 - mid) * b,
      pt = line.getPointAtLength(progress * len),
      narrow = mobile.matches;
    line.style.strokeDashoffset = 1 - progress;
    $('.track').style.opacity = narrow ? 0.55 : 1;
    var x = narrow ? 50 + 8 * Math.sin(progress * 2 * Math.PI) : pt.x / 10,
      y = narrow ? 52 - 10 * Math.pow(Math.sin(progress * 2 * Math.PI), 2) : Math.max(37, pt.y / 2.4);
    flight.style.left = x + '%';
    flight.style.top = y + '%';
    flight.style.transform = 'translate(-50%,-50%) rotateZ(' + (-13 * Math.sin(a * Math.PI) + 11 * Math.sin(b * Math.PI)) + 'deg) rotateY(' + 180 * flip + 'deg)';
    images.forEach(function (el, i) {
      var k = [-1, 1, 0][i];
      el.style.transform = 'translate(' + k * 14 * fan + '%,' + (k ? 2 : -5) * fan + '%) rotate(' + k * 15 * fan + 'deg) translateZ(' + i + 'px)';
      el.style.visibility = flip > 0.55 ? 'hidden' : 'visible';
    });
    var shrink = ease((p - 0.58) / 0.24);
    $('strong').style.fontSize = (narrow ? 14 : 5.45) * (1 - 0.48 * shrink) + 'cqw';
    $('strong').style.top = 50 - 18 * shrink + '%';
    $('em').style.clipPath = 'inset(0 ' + 100 * (1 - write) + '% 0 0)';
    $('#heart path').style.strokeDashoffset = 1 - ease((p - 0.955) / 0.045);
    if (intro < 1 && !pending) pending = requestAnimationFrame(function () {
      pending = 0;
      render();
    });
  }
  buttons.forEach(function (el, i) {
    return el.onclick = function () {
      return scrollTo({
        top: scrollY + root.getBoundingClientRect().top - bar() + range() * i / 2,
        behavior: motion.matches ? 'instant' : 'smooth'
      });
    };
  });
  addEventListener('scroll', render, {
    passive: true
  });
  addEventListener('resize', render);
  motion.onchange = render;
  render();
})();
(function () {
  var sky = document.querySelector('.tgSky');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('.choices .pick').forEach(function (pick) {
    pick.onclick = function () {
      var front = pick.closest('article').querySelector('.turn img');
      openModal('Бумажный сертификат');
      content.innerHTML = "<form class=\"request\">\n   <div class=\"preview\"><img alt=\"\"><strong></strong></div>\n   <label>\u041D\u043E\u043C\u0438\u043D\u0430\u043B<select name=\"amount\">".concat([1, 2, 3, 4, 5, 6, 7, 8, 10].map(function (v) {
        return '<option>' + v + ' 000 ₽</option>';
      }).join(''), "</select></label>\n   <label>\u041F\u043E\u0436\u0435\u043B\u0430\u043D\u0438\u0435 \u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044E<textarea name=\"wish\" rows=\"2\" maxlength=\"160\" placeholder=\"\u041F\u043E \u0436\u0435\u043B\u0430\u043D\u0438\u044E\"></textarea></label>\n   <label>\u0412\u0430\u0448\u0435 \u0438\u043C\u044F<input name=\"name\" autocomplete=\"name\" required pattern=\".*[^ ]+.*\"></label><label>\u0422\u0435\u043B\u0435\u0444\u043E\u043D<input type=\"tel\" name=\"phone\" autocomplete=\"tel\" placeholder=\"+7 (___) ___-__-__\" required pattern=\"(?:[^0-9]*[0-9]){10,15}[^0-9]*\"></label>\n   <button class=\"pill\">\u041E\u0444\u043E\u0440\u043C\u0438\u0442\u044C \u0437\u0430\u043A\u0430\u0437</button></form>");
      content.querySelector('img').src = front.src;
      content.querySelector('strong').textContent = pick.querySelector('strong').textContent;
      content.querySelector('form').onsubmit = function (e) {
        e.preventDefault();
        teploThanks();
      };
    };
  });
  sky.querySelector('button').onclick = function () {
    return document.querySelector('.giftpage .collection').scrollIntoView({
      behavior: reduced.matches ? 'instant' : 'smooth'
    });
  };
  sky.querySelectorAll('a,button').forEach(function (el) {
    el.onpointermove = function (e) {
      if (e.pointerType === 'touch' || reduced.matches) return;
      var r = el.getBoundingClientRect();
      el.classList.add('over');
      el.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 29 + 'deg');
      el.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 24 + 'deg');
    };
    el.onpointercancel = el.onpointerleave = function () {
      el.classList.remove('over');
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    };
  });
})();
document.querySelectorAll('.swipe').forEach(function (el) {
  var start = 0,
    ready = 0,
    swiped = false;
  var turn = function turn(on) {
    return el.setAttribute('aria-pressed', String(on));
  };
  el.onpointerenter = function (e) {
    if (e.pointerType !== 'mouse') return;
    start = e.clientX;
    ready = performance.now() + 430;
  };
  el.onpointermove = function (e) {
    if (e.pointerType !== 'mouse') return;
    if (performance.now() < ready) {
      start = e.clientX;
      return;
    }
    if (Math.abs(e.clientX - start) > el.clientWidth * 0.14) turn(true);
  };
  el.onpointerleave = function (e) {
    if (e.pointerType === 'mouse') turn(false);
  };
  el.onpointerdown = function (e) {
    start = e.clientX;
    swiped = false;
  };
  el.onpointerup = function (e) {
    if (e.pointerType === 'touch' && Math.abs(e.clientX - start) > 32) {
      swiped = true;
      el.classList.add('flat');
      turn(el.getAttribute('aria-pressed') !== 'true');
    }
  };
  el.onclick = function (e) {
    if (swiped) {
      swiped = false;
      return;
    }
    if (e.pointerType === 'touch' && !el.classList.contains('flat')) el.classList.add('flat');else turn(el.getAttribute('aria-pressed') !== 'true');
  };
  el.onblur = function () {
    el.classList.remove('flat');
    turn(false);
  };
});

/******/ })()
;
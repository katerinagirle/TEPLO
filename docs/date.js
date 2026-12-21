/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 4655:
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

module.exports = __webpack_require__.p + "images/702afd286769010f909e.webp";

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/************************************************************************/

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
;// ./src/javascripts/date.js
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
var thumbs = Array.from(document.querySelectorAll('.thumbs button'));
var photo = $('#mainPhoto');
var selected = 0;
function showPhoto(index) {
  selected = (index + thumbs.length) % thumbs.length;
  var source = thumbs[selected].firstElementChild;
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
(function (_reduced$addEventList) {
  var story = document.querySelector('.story'),
    stage = document.querySelector('.pin'),
    words = _toConsumableArray(document.querySelectorAll('.keyword')),
    scenes = _toConsumableArray(document.querySelectorAll('.scene')),
    sentences = _toConsumableArray(document.querySelectorAll('.sentence')),
    reduced = matchMedia('(prefers-reduced-motion: reduce)');
  var queued = false;
  var clamp = function clamp(x) {
    return Math.min(1, Math.max(0, x));
  };
  function draw() {
    queued = false;
    if (!story.isConnected) return;
    var travel = Math.max(1, story.offsetHeight - stage.offsetHeight),
      p = clamp((parseFloat(getComputedStyle(stage).top) - story.getBoundingClientRect().top) / travel),
      raw = clamp(p) * 5;
    var nearest = Math.min(4, Math.floor(raw));
    var weights = [0, 0, 0, 0, 0];
    weights[nearest] = 1;
    var boundary = Math.round(raw);
    if (!reduced.matches && boundary > 0 && boundary < 5 && Math.abs(raw - boundary) < 0.36) {
      var t = clamp((raw - boundary + 0.36) / 0.72);
      t = t * t * (3 - 2 * t);
      weights.fill(0);
      weights[boundary - 1] = 1 - t;
      weights[boundary] = t;
    }
    var active = weights.indexOf(Math.max.apply(Math, weights));
    words.forEach(function (w, i) {
      return w.style.setProperty('--em', weights[i].toFixed(4));
    });
    scenes.forEach(function (img, i) {
      img.style.opacity = weights[i].toFixed(4);
      img.setAttribute('aria-hidden', i === active ? 'false' : 'true');
    });
    sentences.forEach(function (el) {
      var i = Number(el.dataset.reveal),
        delay = Number(el.dataset.delay || 0);
      var r = i === 0 || reduced.matches ? 1 : clamp((raw - i + 0.36 - delay) / 0.72);
      r = r * r * (3 - 2 * r);
      el.style.opacity = r.toFixed(4);
    });
    story.dataset.active = active;
  }
  function request() {
    if (!queued) {
      queued = true;
      requestAnimationFrame(draw);
    }
  }
  addEventListener('scroll', request, {
    passive: true
  });
  addEventListener('resize', request);
  (_reduced$addEventList = reduced.addEventListener) === null || _reduced$addEventList === void 0 || _reduced$addEventList.call(reduced, 'change', request);
  draw();
})();
document.querySelectorAll('[data-book]').forEach(function (b) {
  return b.onclick = function () {
    openModal('Гончарное свидание');
    var now = new Date();
    var today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    content.innerHTML = "<form class=\"request\">\n <p>5 600 \u20BD \u0437\u0430 \u0434\u0432\u043E\u0438\u0445 \xB7 2 \u0447\u0430\u0441\u0430</p>\n <div class=\"pair\"><label>\u0416\u0435\u043B\u0430\u0435\u043C\u0430\u044F \u0434\u0430\u0442\u0430<input type=\"date\" name=\"day\" min=\"".concat(today, "\" required></label><label>\u0412\u0440\u0435\u043C\u044F<input type=\"time\" name=\"time\" required></label></div>\n <label>\u0412\u0430\u0448\u0435 \u0438\u043C\u044F<input name=\"name\" autocomplete=\"name\" required pattern=\".*[^ ]+.*\"></label><label>\u0422\u0435\u043B\u0435\u0444\u043E\u043D<input type=\"tel\" name=\"phone\" autocomplete=\"tel\" placeholder=\"+7 (___) ___-__-__\" required pattern=\"(?:[^0-9]*[0-9]){10,15}[^0-9]*\"></label>\n <label>\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439<textarea name=\"comment\" rows=\"2\" placeholder=\"\u041F\u043E \u0436\u0435\u043B\u0430\u043D\u0438\u044E\"></textarea></label>\n <button class=\"pill\">\u0417\u0430\u043F\u0438\u0441\u0430\u0442\u044C\u0441\u044F</button></form>");
    var form = content.querySelector('form');
    form.oninput = function () {
      return form.elements.time.setCustomValidity('');
    };
    form.onsubmit = function (e) {
      e.preventDefault();
      var t = form.elements.time;
      if (new Date(form.elements.day.value + 'T' + t.value) <= new Date()) {
        t.setCustomValidity('Выберите время позже текущего');
        t.reportValidity();
        return;
      }
      teploThanks();
    };
  };
});
document.querySelector('#wheelTime').onclick = function () {
  openModal('Расписание — Гончарный круг', true);
  var img = new Image();
  img.className = 'wheel';
  img.alt = 'Расписание занятий «Гончарный круг»';
  img.src = __webpack_require__(4655);
  content.append(img);
};
document.querySelectorAll('[data-product]').forEach(function (b) {
  return b.onclick = function () {
    openModal(b.querySelector('strong').textContent);
    var img = b.querySelector('img').cloneNode();
    img.className = 'product';
    content.append(img, b.querySelector('small').cloneNode(true));
  };
});

/******/ })()
;
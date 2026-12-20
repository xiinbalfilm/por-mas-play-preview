/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/css/style.css"
/*!**********************************!*\
  !*** ./src/assets/css/style.css ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/assets/js/navigation.mjs"
/*!**************************************!*\
  !*** ./src/assets/js/navigation.mjs ***!
  \**************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   mountNavigation: () => (/* binding */ mountNavigation)
/* harmony export */ });
/**
 * @param {Document} doc
 * @param {Window} win
 */
function mountNavigation(doc, win) {
  const languageLinks = [...doc.querySelectorAll(".language-switch a")]
    .filter((link) => link instanceof HTMLAnchorElement);
  function syncLanguageLinks() {
    for (const link of languageLinks) {
      const target = new URL(link.href);
      target.hash = win.location.hash;
      link.href = target.href;
    }
  }
  syncLanguageLinks();
  win.addEventListener("hashchange", syncLanguageLinks);
  const masthead = doc.querySelector(".masthead-inner");
  const menuButton = doc.querySelector(".menu-toggle");
  const navigation = doc.querySelector("#navigation");
  if (masthead instanceof HTMLElement && menuButton instanceof HTMLButtonElement && navigation instanceof HTMLElement) {
    mountMenu(masthead, menuButton, navigation, win);
  }
}
/**
 * @param {HTMLElement} masthead
 * @param {HTMLButtonElement} menuButton
 * @param {HTMLElement} navigation
 * @param {Window} win
 */
function mountMenu(masthead, menuButton, navigation, win) {
  const smallScreen = win.matchMedia("(max-width: 991px)");
  function updateMenu(open = false) {
    menuButton.hidden = !smallScreen.matches;
    menuButton.setAttribute("aria-expanded", String(open && smallScreen.matches));
    navigation.hidden = smallScreen.matches && !open;
  }
  masthead.dataset.enhanced = "";
  updateMenu();
  smallScreen.addEventListener("change", () => updateMenu());
  menuButton.addEventListener("click", () => updateMenu(!!navigation.hidden));
  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) updateMenu();
  });
  masthead.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && smallScreen.matches && !navigation.hidden) {
      updateMenu();
      menuButton.focus();
    }
  });
}


/***/ },

/***/ "./src/assets/js/page-motion.mjs"
/*!***************************************!*\
  !*** ./src/assets/js/page-motion.mjs ***!
  \***************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   mountPageMotion: () => (/* binding */ mountPageMotion)
/* harmony export */ });
/* harmony import */ var _scroll_tone_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./scroll-tone.mjs */ "./src/assets/js/scroll-tone.mjs");


const easeOut = "cubic-bezier(0.23, 1, 0.32, 1)";
/** @type {[string, number, number, number?, number?][]} */
const revealGroups = [
  ["#estudio .about-pre-title", 0, 22],
  ["#estudio .studio-intro > p", 65, 16],
  ["#estudio .studio-portrait-frame", 85, 20],
  ["#estudio .studio-profile-info", 100, 16],
  ["#servicios .section-title", 0, 22],
  ["#servicios .service-item", 45, 18],
  ["#portafolio .portfolio-heading", 0, 18, 420],
  ["#portafolio .filters", 35, 8, 320, 0],
  ["#portafolio .work", 105, 18, 460, 45],
  [".brands-heading h2", 0, 22],
  [".brands-copy", 45, 16],
  ["#brand-track", 70, 12],
  [".workshops-heading", 0, 22],
  [".workshops-poster", 45, 18],
  [".workshops-copy", 95, 18],
  ["#contacto .section-title", 0, 22],
  ["#contacto .contact-content-part", 45, 16],
  ["#contacto .contact-form-area", 85, 14],
  [".footer-top", 0, 20],
  [".footer-bottom", 40, 10],
];

/** @param {Document} doc
 *  * @param {Window & typeof globalThis} win
 *  * @param {MediaQueryList} preference
 *  */
function mountPageMotion(doc, win, preference) {
  const canvas = doc.querySelector("main");
  const config = /** @type {Map<Element, [number, number, number, number, string, number]>} */ (new Map());
  for (const [selector, delay, distance, duration = 520, stagger] of revealGroups) {
    doc.querySelectorAll(selector).forEach((el, index) => {
      const offset = stagger === undefined ? (index % 2) * 55 : Math.min(index, 2) * stagger;
      config.set(el, [delay + offset, distance, duration, 1, selector, index]);
    });
  }
  const played = new WeakSet();
  const active = new Map();
  /** @type {IntersectionObserver | undefined} */
  let observer;
  const tone = (0,_scroll_tone_mjs__WEBPACK_IMPORTED_MODULE_0__.mountScrollTone)(canvas, doc, win, preference);
  let heroDone = false;

  /** @param {Element | null} el
   *  * @param {number} delay
   *  * @param {number} y
   *  */
  function enter(el, delay, y, duration = 420, scale = 1, selector = "", index = 0) {
    if (!el?.animate || preference.matches || played.has(el)) return;
    played.add(el);
    const isService = selector === "#servicios .service-item";
    const isWork = selector === "#portafolio .work";
    let x = 0;
    let startScale = scale;
    let rotation = 0;
    if (isService || isWork) x = index % 2 === 0 ? -24 : 24;
    if (selector.includes(".studio-portrait-frame") || selector.includes(".workshops-poster") || selector.includes(".contact-content-part")) x = -24;
    if (selector.includes(".studio-profile-info") || selector.includes(".workshops-copy") || selector.includes(".contact-form-area")) x = 24;
    if (isWork || selector.includes(".studio-portrait-frame") || selector.includes(".workshops-poster")) startScale = 0.96;
    if (isService) rotation = index % 2 === 0 ? -1 : 1;
    if (selector.includes(".workshops-poster")) rotation = -1;
    const effect = el.animate(
      [{ opacity: 0, transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${startScale})` },
       { opacity: 1, transform: "none" }],
      { duration, delay, easing: easeOut, fill: "backwards" }
    );
    active.set(el, effect);
    const clear = () => active.delete(el);
    effect.addEventListener("finish", clear, { once: true });
    effect.addEventListener("cancel", clear, { once: true });
  }

  function sync() {
    observer?.disconnect();
    tone.stop();
    for (const [el, effect] of active) if (config.has(el) || preference.matches) { effect.cancel(); active.delete(el); }
    for (const el of config.keys()) el.classList.remove("reveal-pending");
    if (!canvas || preference.matches || !win.IntersectionObserver) return;
    observer = new win.IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer?.unobserve(target);
        target.classList.remove("reveal-pending");
        const settings = config.get(target); if (settings && !target.contains(doc.activeElement)) enter(target, ...settings);
      }
    }, { rootMargin: "0px 0px -80px 0px" });
    for (const el of config.keys()) {
      if (played.has(el) || el.contains(doc.activeElement)) continue;
      if (el.getBoundingClientRect().bottom <= 0) { played.add(el); continue; }
      el.classList.add("reveal-pending");
      observer.observe(el);
    }
    tone.start();
  }

  doc.addEventListener("focusin", ({ target }) => {
    if (!(target instanceof win.Node)) return;
    for (const [el, effect] of active) if (el.contains(target)) effect.cancel();
    for (const el of config.keys()) {
      if (!el.classList.contains("reveal-pending") || !el.contains(target)) continue;
      el.classList.remove("reveal-pending");
      played.add(el);
      observer?.unobserve(el);
    }
  });
    let revealsStarted = false;
    const startReveals = () => { if (!revealsStarted) { revealsStarted = true; sync(); } };
    preference.addEventListener("change", () => { if (revealsStarted || preference.matches) sync(); });
    // On reload, wait for index.js to reset scroll unless the visitor interacts first.
  const isReload = /** @type {PerformanceNavigationTiming | undefined} */ (win.performance.getEntriesByType("navigation")?.[0])?.type === "reload";
    if (isReload) win.addEventListener("pageshow", () => win.requestAnimationFrame(startReveals), { once: true });
    if (isReload) ["wheel", "touchstart", "pointerdown", "keydown"].forEach((type) => win.addEventListener(type, startReveals, { once: true, passive: true }));
    if (!isReload) startReveals();

  return (/** @type {boolean} */ animate) => {
    if (heroDone) return;
    heroDone = true;
    if (!animate || preference.matches || (win.location.hash && win.location.hash !== "#inicio")) return;
    enter(doc.querySelector("#home-title"), 0, 24, 520);
    enter(doc.querySelector(".hero-visual"), 65, 22, 540, .97);
    enter(doc.querySelector(".hero-context"), 120, 14, 430);
    enter(doc.querySelector(".hero-action"), 175, 14, 430);
  };
}


/***/ },

/***/ "./src/assets/js/reload-curtain.mjs"
/*!******************************************!*\
  !*** ./src/assets/js/reload-curtain.mjs ***!
  \******************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   mountReloadCurtain: () => (/* binding */ mountReloadCurtain)
/* harmony export */ });
/**
 * @param {Document} doc
 * @param {Performance | null | undefined} performance
 * @param {boolean} reducedMotion
 * @param {(animate: boolean) => void} [onReady]
 */
function mountReloadCurtain(doc, performance, reducedMotion, onReady = () => {}) {
  /** @type {HTMLElement | null} */
  const curtain = doc.querySelector(".page-curtain");
  const isReload = /** @type {PerformanceNavigationTiming | undefined} */ (performance?.getEntriesByType?.("navigation")?.[0])?.type === "reload";
  if (!curtain || reducedMotion || !isReload) {
    curtain?.remove();
    onReady(!reducedMotion);
    return;
  }

  const inputs = ["focusin", "wheel", "touchmove"];
  /** @param {boolean} animate */
  const finish = (animate) => {
    curtain.remove();
    curtain.removeEventListener("animationend", onAnimationEnd);
    curtain.removeEventListener("animationcancel", onAnimationEnd);
    for (const type of inputs) doc.removeEventListener(type, interrupt);
    onReady(animate);
  };
  const interrupt = () => finish(false);
  /** @param {AnimationEvent} event */
  const onAnimationEnd = (event) => {
    if (event.target === curtain && event.animationName === "page-curtain-exit") {
      finish(event.type === "animationend");
    }
  };
  curtain.addEventListener("animationend", onAnimationEnd);
  curtain.addEventListener("animationcancel", onAnimationEnd);
  for (const type of inputs) doc.addEventListener(type, interrupt, { once: true, passive: true });
  curtain.classList.add("is-reloading");
}


/***/ },

/***/ "./src/assets/js/scroll-tone.mjs"
/*!***************************************!*\
  !*** ./src/assets/js/scroll-tone.mjs ***!
  \***************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   mountScrollTone: () => (/* binding */ mountScrollTone)
/* harmony export */ });
const openingTone = [244, 243, 237];
/** @type {[string, number[]][]} */
const sectionTones = [
  ["home", openingTone],
  ["estudio", [19, 19, 19]],
  ["servicios", [249, 247, 240]],
  ["portafolio", [11, 11, 11]],
  ["marcas", openingTone],
  ["talleres", [7, 7, 7]],
  ["contacto", [248, 247, 242]],
];
const inkBoundary = Math.sqrt(1.05 * 0.05) - 0.05;
/** @param {number} color */
function linear(color) {
  return color <= 10 ? color / 3294.6 : ((color / 255 + .055) / 1.055) ** 2.4;
}

/** @param {HTMLElement | null} canvas
 * @param {Document} doc
  * @param {Window & typeof globalThis} win
   * @param {MediaQueryList} preference
    */
    function mountScrollTone(canvas, doc, win, preference) {
  /** @type {[HTMLElement, number[]][]} */
  const sections = [];
  for (const [id, color] of sectionTones) {
  const el = doc.getElementById(id);
  if (el) sections.push([el, color]);
  }
  const transitions = sections.slice(1);
  let frame = 0, lastColor = "";
  /** @type {ResizeObserver | undefined} */
  let resize;

  function update() {
    frame = 0;
    if (!canvas || !sections.length || preference.matches) return;
    const vh = Math.max(win.innerHeight, 1);
    let current = sections[0][1];
    for (const [el, color] of transitions) {
      // Hold the studio's dark tone until Services is further into view.
      const start = vh * (el.id === "servicios" ? .48 : .73);
      const span = vh * (el.id === "servicios" ? .35 : .48);
      const top = el.getBoundingClientRect().top;
      if (top >= start) break;
      const ratio = Math.max(0, Math.min(1, (start - top) / span));
      const step = Math.round(ratio * ratio * (3 - 2 * ratio) * 60) / 60;
      current = current.map((v, i) => Math.round(v + (color[i] - v) * step));
    }
    const css = "rgb(" + current.join(" ") + ")";
    if (css === lastColor) return;
    lastColor = css;
    const [r, g, b] = current.map(linear);
    const mode = .2126 * r + .7152 * g + .0722 * b < inkBoundary ? "dark" : "light";
    canvas.style.setProperty("--scroll-canvas", css);
    if (canvas.dataset.scrollTone !== mode) canvas.dataset.scrollTone = mode;
  }

  function schedule() {
    if (!frame) frame = win.requestAnimationFrame(update);
  }

  return {
    start() {
      if (!canvas || preference.matches) return;
      update();
      canvas.classList.add("scroll-canvas");
      win.addEventListener("scroll", schedule, { passive: true });
      win.addEventListener("resize", schedule, { passive: true });
      win.addEventListener("pageshow", schedule);
      if (win.ResizeObserver) {
        resize = new win.ResizeObserver(schedule);
        resize.observe(canvas);
      }
    },
    stop() {
      if (frame) win.cancelAnimationFrame(frame);
      frame = 0;
      lastColor = "";
      resize?.disconnect();
      win.removeEventListener("scroll", schedule);
      win.removeEventListener("resize", schedule);
      win.removeEventListener("pageshow", schedule);
      canvas?.classList.remove("scroll-canvas");
      canvas?.style.removeProperty("--scroll-canvas");
      if (canvas) delete canvas.dataset.scrollTone;
    },
  };
}


/***/ }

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
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!********************************!*\
  !*** ./src/assets/js/index.js ***!
  \********************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _css_style_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../css/style.css */ "./src/assets/css/style.css");
/* harmony import */ var _reload_curtain_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./reload-curtain.mjs */ "./src/assets/js/reload-curtain.mjs");
/* harmony import */ var _page_motion_mjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./page-motion.mjs */ "./src/assets/js/page-motion.mjs");
/* harmony import */ var _navigation_mjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./navigation.mjs */ "./src/assets/js/navigation.mjs");






// Return to the beginning on reload without affecting section links.
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  const goToStart = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  goToStart();
  let interacted = false;
  window.addEventListener("pageshow", () => requestAnimationFrame(() => { if (!interacted) goToStart(); }), { once: true });
  const restoreScroll = () => { interacted = true; history.scrollRestoration = "auto"; };
  ["wheel", "touchstart", "pointerdown", "keydown", "pagehide"].forEach((type) => window.addEventListener(type, restoreScroll, { once: true, passive: true }));
}

const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const playHero = (0,_page_motion_mjs__WEBPACK_IMPORTED_MODULE_2__.mountPageMotion)(document, window, motionPreference);
(0,_reload_curtain_mjs__WEBPACK_IMPORTED_MODULE_1__.mountReloadCurtain)(document, window.performance, motionPreference.matches, playHero);

const english = document.documentElement.lang === "en";

(0,_navigation_mjs__WEBPACK_IMPORTED_MODULE_3__.mountNavigation)(document, window);
// Clear the masthead when the Contact title is about to reach it, or at the footer.
const mainHeader = document.querySelector(".main-header");
const contactTitle = document.querySelector("#contacto .section-title h2");
if (mainHeader && contactTitle) {
  let footerFrame = 0;
  let atPageEnd = false;
  function updateFooterClearance() {
    footerFrame = 0;
    const { scrollTop, scrollHeight, clientHeight } = document.scrollingElement || document.documentElement;
    const remaining = scrollHeight - clientHeight - scrollTop;
    const titleGap = contactTitle.getBoundingClientRect().top - mainHeader.offsetHeight;
    const titleReached = titleGap <= (atPageEnd ? 26 : 12);
    const scrolledToEnd = scrollHeight > clientHeight + 2 && remaining <= (atPageEnd ? 12 : 2);
    const next = titleReached || scrolledToEnd;
    if (next === atPageEnd) return;
    atPageEnd = next;
    mainHeader.classList.toggle("clears-page-end", next);
  }
  function scheduleFooterClearance() {
    if (!footerFrame) footerFrame = requestAnimationFrame(updateFooterClearance);
  }
  window.addEventListener("scroll", scheduleFooterClearance, { passive: true });
  window.addEventListener("resize", scheduleFooterClearance, { passive: true });
  window.addEventListener("pageshow", scheduleFooterClearance);
  if ("ResizeObserver" in window) new ResizeObserver(scheduleFooterClearance).observe(document.body);
  scheduleFooterClearance();
}

const filters = document.querySelector(".filters");
const works = [...document.querySelectorAll(".work")];
const filterButtons = [...filters.querySelectorAll("button")];
const filterStatus = document.querySelector("#filter-status");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("[data-filter]");
  if (!selected) return;

  const category = selected.dataset.filter;
  filterButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button === selected));
  });
  let visible = 0;
  works.forEach((work) => {
    work.hidden = category !== "todas" && work.dataset.category !== category;
    if (!work.hidden) visible += 1;
  });
  filterStatus.textContent =
    english ? (visible === 1 ? "1 sample visible" : `${visible} samples visible`)
      : (visible === 1 ? "1 muestra visible" : `${visible} muestras visibles`);
});

document.querySelector(".service-grid").addEventListener("click", (event) => {
  const service = event.target.closest("[data-show-category]");
  if (
    !service ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;

  const category = filterButtons.find(
    (button) => button.dataset.filter === service.dataset.showCategory,
  );
  category?.click();
});

const projectDialog = document.querySelector("#project-dialog");
const projectTitle = document.querySelector("#project-title");
const projectCategory = document.querySelector("#project-category");
const projectDescription = document.querySelector("#project-description");
const projectMedia = document.querySelector("#project-media");
const closeDialog = document.querySelector(".close-dialog");
let projectOpener;
const galleryLabels = english ? { bodas: "Weddings", moda: "Fashion", video: "Video", marcas: "Brands" } : { bodas: "Bodas", moda: "Moda", video: "Video", marcas: "Marcas" };
document.querySelectorAll(".portfolio-item").forEach((item) => {
const category = item.dataset.category;
const link = item.querySelector(".work-link");
if (!link || !galleryLabels[category]) return;
link.href = `./${english ? "gallery" : "galeria"}.html#${category}`;
link.querySelector(".portfolio-category")?.remove();
link.querySelector(".portfolio-caption h3").textContent = galleryLabels[category];
});

if (typeof projectDialog.showModal === "function") {
  document.querySelector(".work-grid").addEventListener("click", (event) => {
    const link = event.target.closest(".work-link[data-modal]");
    if (
      !link ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;

    event.preventDefault();
    projectOpener = link;
    projectTitle.textContent = link.querySelector("h3").textContent;
    projectCategory.textContent = link.querySelector(
      ".portfolio-category",
    ).textContent;
    projectDescription.textContent = link.dataset.description;

    const image = link.querySelector("img");
    if (link.dataset.video) {
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.poster = image.src;
      video.src = link.dataset.video;
      video.setAttribute("aria-label", english ? "Silent sample video" : "Muestra de video sin sonido");
      projectMedia.replaceChildren(video);
    } else {
      const fullImage = image.cloneNode();
      fullImage.loading = "eager";
      projectMedia.replaceChildren(fullImage);
    }
    projectDialog.showModal();
    closeDialog.focus();
  });
  closeDialog.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
  projectDialog.addEventListener("close", () => {
    projectMedia.replaceChildren();
    projectOpener?.focus();
  });
}

const brief = document.querySelector("#brief");
const briefResult = document.querySelector("#brief-result");
const briefStatus = document.querySelector("#brief-status");
const draftLabel = document.querySelector("#draft-label");
const draft = document.querySelector("#brief-draft");

brief.hidden = false;
brief.addEventListener("input", () => {
  briefResult.hidden = true;
  draftLabel.hidden = true;
  briefStatus.textContent = "";
});
brief.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(brief);
  const name = data.get("nombre").trim();
  const idea = data.get("idea").trim();
  const email = String(data.get("correo") || "").trim();

  if (!name || !idea) {
    const field = brief.elements.namedItem(name ? "idea" : "nombre");
    field.value = "";
    field.reportValidity();
    return;
  }

  const inquiry = english
    ? `Hi, Por Más Play. My name is ${name} and I’d like a quote for my project (${data.get("tipo")}).\n\n${idea}`
    : `Hola, Por Más Play. Soy ${name} y me gustaría cotizar un proyecto de ${data.get("tipo").toLowerCase()}.\n\n${idea}`;
  const message = email ? `${inquiry}\n\n${english ? "Email" : "Correo electrónico"}: ${email}` : inquiry;
  const whatsappNumber = "50241281647";
  if (whatsappNumber) { window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`; return; }
    briefResult.hidden = false;
  draftLabel.hidden = true;
  try {
    await navigator.clipboard.writeText(message);
    briefStatus.textContent =
      english ? "Inquiry copied. Paste it into your Instagram message."
        : "Consulta copiada. Pégala en el mensaje de Instagram.";
  } catch {
    draft.value = message;
    draftLabel.hidden = false;
    draft.focus();
    draft.select();
    briefStatus.textContent =
      english ? "Copy the selected text and paste it into Instagram."
        : "Copia el texto seleccionado y pégalo en Instagram.";
  }
});

const brandTrack = document.querySelector("#brand-track");
if (brandTrack) {
  const originalCards = [...brandTrack.children];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let duplicates = [];
  let visible = false;
  let paused = false;
  let cycleWidth = 0;
  let position = 0;
  let frame = 0;
  let last = 0;

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
  }

  function advance(now) {
    if (last) {
      position = (position + 54 * Math.min(now - last, 40) / 1000) % cycleWidth;
      brandTrack.scrollLeft = position;
    }
    last = now;
    frame = requestAnimationFrame(advance);
  }

  function sync() {
    stop();
    if (!cycleWidth || paused || !visible || document.hidden || reducedMotion.matches) return;
    position = brandTrack.scrollLeft % cycleWidth;
    frame = requestAnimationFrame(advance);
  }

  function sizeTrack() {
    stop();
    duplicates.forEach((card) => card.remove());
    duplicates = [];
    cycleWidth = 0;
    if (!reducedMotion.matches && brandTrack.scrollWidth > brandTrack.clientWidth + 2) {
      duplicates = originalCards.map((card) => {
        const copy = card.cloneNode(true);
        copy.setAttribute("aria-hidden", "true");
        copy.inert = true;
        copy.removeAttribute("id");
        copy.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
        brandTrack.append(copy);
        return copy;
      });
      cycleWidth = duplicates[0].offsetLeft - originalCards[0].offsetLeft;
    }
    brandTrack.classList.toggle("is-loopable", Boolean(cycleWidth));
    sync();
  }

  function togglePlayback() {
    if (!cycleWidth || reducedMotion.matches) return;
    paused = !paused;
    sync();
  }
  brandTrack.addEventListener("keydown", (event) => {
    if (event.target !== brandTrack || event.code !== "Space" || !cycleWidth) return;
    event.preventDefault();
    togglePlayback();
  });

  if ("ResizeObserver" in window) {
    const resizeTrack = new ResizeObserver(sizeTrack);
    resizeTrack.observe(brandTrack);
  } else {
    window.addEventListener("resize", sizeTrack, { passive: true });
  }
  document.addEventListener("visibilitychange", sync);
  reducedMotion.addEventListener("change", sizeTrack);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: .25 }).observe(brandTrack);
  } else {
    visible = true;
  }
  sizeTrack();
}

// Give each logo depth as it enters and leaves the strip.
if (brandTrack) {
  const depthMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let depthFrame = 0;
  const updateDepth = () => {
  depthFrame = 0;
  const trackBox = brandTrack.getBoundingClientRect();
  const active = brandTrack.classList.contains("is-loopable") && !depthMotion.matches;
  const values = [...brandTrack.children].map((card) => {
  const box = card.getBoundingClientRect();
  const center = box.left + box.width / 2 - trackBox.left;
  const edge = Math.max(1, box.width);
  const t = active ? Math.max(0, Math.min(1, center / edge, (trackBox.width - center) / edge)) : 1;
  return { image: card.querySelector("img"), t, side: center < trackBox.width / 2 ? -1 : 1 };
  });
  values.forEach(({ image, t, side }) => {
  if (!image) return;
  const eased = t * t * (3 - 2 * t);
  image.style.setProperty("--brand-rotate", `${side * (1 - eased) * 58}deg`);
  image.style.setProperty("--brand-scale", String(0.72 + 0.28 * eased));
  image.style.setProperty("--brand-opacity", String(eased));
  });
};
const scheduleDepth = () => { if (!depthFrame) depthFrame = requestAnimationFrame(updateDepth); };
brandTrack.addEventListener("scroll", scheduleDepth, { passive: true });
window.addEventListener("resize", scheduleDepth, { passive: true });
depthMotion.addEventListener("change", scheduleDepth);
new MutationObserver(scheduleDepth).observe(brandTrack, { childList: true });
scheduleDepth();
}


})();

/******/ })()
;
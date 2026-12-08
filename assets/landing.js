/**
 * pactia.io landing page.
 * Everything here is enhancement: without JS the page shows all three
 * altitudes stacked and both compile panes in full.
 */

const HEADER_SCROLL_PX = 8;

function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > HEADER_SCROLL_PX);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* Compile demo: pointing at a source line lights up the IR it produced. */
function initCompileTrace() {
  const figure = document.querySelector("[data-compile]");
  if (!figure) return;

  const irPre = figure.querySelector(".compile__pane--ir .compile__pre");
  const hint = figure.querySelector("[data-compile-hint]");
  const defaultHint = hint ? hint.textContent : "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const clear = () => {
    figure.classList.remove("is-tracing");
    for (const el of figure.querySelectorAll(".l.is-on")) {
      el.classList.remove("is-on");
    }
    if (hint) hint.textContent = defaultHint;
  };

  const trace = (sourceLine) => {
    const key = sourceLine.dataset.k;
    clear();
    figure.classList.add("is-tracing");

    const matches = figure.querySelectorAll(`.l[data-k="${key}"]`);
    for (const el of matches) el.classList.add("is-on");

    if (hint) hint.textContent = sourceLine.getAttribute("aria-label") ?? defaultHint;

    const firstIr = irPre?.querySelector(`.l[data-k="${key}"]`);
    if (irPre && firstIr) {
      const top = firstIr.offsetTop - irPre.clientHeight * 0.2;
      irPre.scrollTo({
        top: Math.max(0, top),
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    }
  };

  for (const line of figure.querySelectorAll(".l.is-linked")) {
    line.addEventListener("pointerenter", () => trace(line));
    line.addEventListener("focus", () => trace(line));
    line.addEventListener("blur", clear);
  }

  figure.querySelector(".compile__panes")?.addEventListener("pointerleave", clear);
}

/* Altitude tabs (WAI-ARIA tabs pattern, manual activation not needed). */
function initTabs() {
  for (const root of document.querySelectorAll("[data-tabs]")) {
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((tab) =>
      document.getElementById(tab.getAttribute("aria-controls") ?? "")
    );

    const select = (index, focus) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        const panel = panels[i];
        if (panel) panel.hidden = !on;
      });
      if (focus) tabs[index]?.focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i, false));
      tab.addEventListener("keydown", (event) => {
        const last = tabs.length - 1;
        const moves = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: last };
        if (!(event.key in moves)) return;
        event.preventDefault();
        const next = moves[event.key];
        select(next > last ? 0 : next < 0 ? last : next, true);
      });
    });

    select(0, false);
  }
}

document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initCompileTrace();
  initTabs();
});

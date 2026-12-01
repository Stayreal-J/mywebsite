"use strict";

(() => {
  const header = document.querySelector(".site-frame");
  const menu = document.getElementById("town-menu");
  const toggle = document.getElementById("town-menu-button");
  const index = document.getElementById("index-dialog");
  const pages = new Map(Array.from(document.querySelectorAll("[data-page]"), el => [el.id, el]));
  const links = Array.from(menu.querySelectorAll("a"));
  let current = "";
  let travelScroll = 0;

  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function displayPage(moveFocus) {
    const requested = window.location.hash.slice(1) || "home";
    const page = pages.has(requested) ? requested : "travel";
    const changed = page !== current;
    if (changed && reader.open) finishRefiling();
    if (changed && current === "travel") travelScroll = window.scrollY;
    for (const [key, section] of pages) section.hidden = key !== page;
    for (const link of links) {
      if (link.hash === "#" + page) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    current = page;
    document.body.classList.toggle("in-chapter", page !== "home");
    const label = links.find(link => link.hash === "#" + page).textContent;
    document.title = page === "home" ? "Jing Peng" : label + " · Jing Peng";
    setMenu(false);
    if (index.open) index.close();
    if (changed || page === "home") {
      window.scrollTo({top: page === "travel" ? travelScroll : 0, behavior: "instant"});
    }
    if (moveFocus) {
      const section = pages.get(page);
      section.setAttribute("tabindex", "-1");
      section.focus({preventScroll: true});
    }
    if (page === "travel") viewBox();
  }

  toggle.addEventListener("click", () => {
    if (index.open) index.close();
    setMenu(menu.hidden);
  });
  document.addEventListener("click", event => {
    const link = event.target.closest("a[href^='#']");
    if (link && pages.has(link.hash.slice(1)) && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      if (window.location.hash !== link.hash) history.pushState(null, "", link.hash);
      displayPage(true);
    } else if (!header.contains(event.target)) {
      setMenu(false);
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (!menu.hidden) { setMenu(false); toggle.focus(); }
    else if (index.open) index.close();
  });
  window.addEventListener("popstate", () => displayPage(false));
  window.addEventListener("hashchange", () => {
    if (window.location.hash.slice(1) !== current) displayPage(false);
  });

  function selectTab(tabs, selected) {
    for (const tab of tabs) {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    }
  }
  document.querySelectorAll("[role='tablist']").forEach(list => {
    const tabs = Array.from(list.querySelectorAll("[role='tab']"));
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => selectTab(tabs, tab));
      tab.addEventListener("keydown", event => {
        const last = tabs.length - 1;
        const next = {ArrowLeft: (i + last) % tabs.length, ArrowRight: (i + 1) % tabs.length, Home: 0, End: last}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        selectTab(tabs, tabs[next]);
        tabs[next].focus();
      });
    });
  });
  const reader = document.getElementById("project-reader");
  const sheet = reader.querySelector(".project-sheet");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let sourceTab;
  let activeCard;
  let motion;

  function extractionFrames() {
    const source = sourceTab.getBoundingClientRect();
    const destination = sheet.getBoundingClientRect();
    const x = source.left + source.width / 2 - destination.left - destination.width / 2;
    const y = source.bottom - destination.top;
    const scale = Math.min(.52, source.width / destination.width);
    const lift = Math.min(84, destination.height * .26);
    return [
      { transform: `translate(${x}px, ${y - 8}px) scale(${scale})`, clipPath: "inset(0 0 94% 0)", opacity: .55 },
      { transform: `translate(${x}px, ${y - lift}px) scale(${scale + .07}) rotate(-2deg)`, clipPath: "inset(0 0 45% 0)", opacity: 1, offset: .33 },
      { transform: "translate(0, 0) scale(1)", clipPath: "inset(0)", opacity: 1 }
    ];
  }

  function finishRefiling() {
    motion?.cancel();
    motion = null;
    reader.close();
    reader.classList.remove("returning");
    activeCard.hidden = true;
    sourceTab.setAttribute("aria-expanded", "false");
    sourceTab.focus({preventScroll: true});
    sourceTab = activeCard = null;
  }

  function refile() {
    if (!reader.open || reader.classList.contains("returning")) return;
    reader.classList.add("returning");
    if (reducedMotion.matches || !sheet.animate) { finishRefiling(); return; }
    if (motion && motion.playState !== "finished") {
      motion.reverse();
    } else {
      motion = sheet.animate(extractionFrames(), {duration: 390, direction: "reverse", easing: "ease-in-out", fill: "both"});
    }
    motion.onfinish = finishRefiling;
  }

  document.querySelectorAll(".project-tab").forEach(tab => {
    tab.setAttribute("aria-expanded", "false");
    tab.addEventListener("click", () => {
      if (reader.open) return;
      sourceTab = tab;
      activeCard = document.getElementById(tab.dataset.card);
      const folder = tab.closest(".project-folder");
      sheet.style.setProperty("--tab-color", getComputedStyle(folder).getPropertyValue("--tab-color"));
      sheet.querySelector(".sheet-label").textContent = folder.querySelector("h3").textContent;
      reader.setAttribute("aria-labelledby", activeCard.getAttribute("aria-labelledby"));
      activeCard.hidden = false;
      tab.setAttribute("aria-expanded", "true");
      reader.showModal();
      sheet.scrollTop = 0;
      if (!reducedMotion.matches && sheet.animate) {
        motion = sheet.animate(extractionFrames(), {duration: 530, easing: "cubic-bezier(.32,.03,.25,1)"});
      }
    });
  });
  reader.addEventListener("cancel", event => { event.preventDefault(); refile(); });
  reader.addEventListener("click", event => {
    if (event.target.closest("a")) return;
    if (event.target.closest("button") || !window.getSelection()?.toString()) refile();
  });
  displayPage(false);
})();

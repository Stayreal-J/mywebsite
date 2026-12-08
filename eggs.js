"use strict";

// Touch screens have no hover: a tap wakes the dog or pops the letter for a moment.
(() => {
  for (const egg of document.querySelectorAll(".town-eggs .egg")) {
    let timer = 0;
    egg.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse") return;
      egg.classList.add("poked");
      clearTimeout(timer);
      timer = setTimeout(() => egg.classList.remove("poked"), 2600);
    });
  }
})();

// Spotlight: dim the page around the entrance under the cursor, or the one
// whose name is under the cursor in the town menu.
(() => {
  const light = document.querySelector(".spotlight");
  if (!light) return;
  const home = document.getElementById("home");
  const spots = Array.from(home.querySelectorAll(".spot"));
  function show(spot) {
    if (!spot || home.hidden || !matchMedia("(hover: hover)").matches) return;
    const r = spot.getBoundingClientRect();
    light.style.setProperty("--cx", r.left + r.width / 2 + "px");
    light.style.setProperty("--cy", r.top + r.height / 2 + "px");
    light.style.setProperty("--rx", Math.max(70, r.width * .78) + "px");
    light.style.setProperty("--ry", Math.max(70, r.height * .78) + "px");
    light.classList.add("on");
  }
  const hide = () => light.classList.remove("on");
  for (const spot of spots) {
    spot.addEventListener("pointerenter", () => show(spot));
    spot.addEventListener("pointerleave", hide);
    spot.addEventListener("focus", () => show(spot));
    spot.addEventListener("blur", hide);
    spot.addEventListener("click", hide);
  }
  for (const link of document.querySelectorAll(".chapters a")) {
    const spot = spots.find(s => s.hash === link.hash);
    if (!spot) continue;
    link.addEventListener("pointerenter", () => show(spot));
    link.addEventListener("pointerleave", hide);
  }
  addEventListener("scroll", hide, {passive: true});
  addEventListener("resize", hide);
})();

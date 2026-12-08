"use strict";

(() => {
  const home = document.getElementById("home");
  const art = home.querySelector(".river-life");
  const course = art.querySelector("#duck-course");
  const length = course.getTotalLength();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const turn = Math.PI * 2;

  // The foremost duck leads across the pool; the other paddles a few lengths behind.
  const ducks = [...art.querySelectorAll(".duck")].map((group, i) => ({
    group, heading: group.querySelector(".duck-heading"), shape: group.querySelector(".duck-float"),
    wake: group.querySelector(".wake"), size: i ? .69 : .88, phase: i ? .36 : .54,
    lastDepth: 0,
  }));

  const routes = [
    [{x:741,y:182,rest:3.5,flight:3.3,arc:60}, {x:533,y:129,rest:6.3,flight:2.5,arc:38},
     {x:593,y:189,rest:5.1,flight:2.7,arc:44}],
    [{x:222,y:222,rest:7.1,flight:3.6,arc:64}, {x:447,y:155,rest:5.8,flight:2.2,arc:37},
     {x:391,y:185,rest:6.1,flight:3.1,arc:52}],
  ];
  const birds = [...art.querySelectorAll(".lovebird")].map((group, i) => ({
    group, pose: group.querySelector(".bird-pose"), feet: group.querySelector(".bird-legs"),
    tucked: group.querySelector(".resting-wing"), flying: group.querySelector(".flying-wing"),
    route: routes[i], duration: routes[i].reduce((sum, p) => sum + p.rest + p.flight, 0),
    size: i ? .8 : .87, phase: i ? .65 : 1.4, airborne: null,
  }));

  function streamPoint(distance) {
    return course.getPointAtLength((distance + length) % length);
  }
  function paddle(duck, t) {
    const d = ((t / 33 + duck.phase) % 1) * length;
    const p = streamPoint(d);
    const before = streamPoint(d - 1);
    const after = streamPoint(d + 1);
    const dx = after.x - before.x;
    const facing = Math.tanh(dx * 5);
    const sway = Math.sin(t * 3.3 + 21 * duck.phase);
    duck.group.setAttribute("transform", 'translate(' + p.x + ' ' + p.y + ') scale(' + duck.size + ')');
    // Round off the turn before changing profile at either end of the pool.
    const width = (dx >= 0 ? 1 : -1) * (.47 + .53 * Math.abs(facing));
    duck.heading.setAttribute("transform", 'scale(' + width + ' 1)');
    duck.shape.setAttribute("transform", 'translate(0 ' + (.36 * sway) + ') rotate(' + (1.5 * sway) + ')');
    duck.wake.setAttribute("opacity", String(.7 + .22 * sway));
    duck.lastDepth = p.y;
  }
  function birdPose(bird, x, y, angle, dir, airborne, flap) {
    bird.x = x; bird.y = y;
    bird.group.setAttribute("transform", 'translate(' + x + ' ' + y + ') scale(' + bird.size + ')');
    bird.pose.setAttribute("transform", 'scale(' + dir + ' 1) rotate(' + angle + ')');
    if (airborne !== bird.airborne) {
      bird.feet.setAttribute("visibility", airborne ? "hidden" : "visible");
      bird.tucked.setAttribute("visibility", airborne ? "hidden" : "visible");
      bird.flying.setAttribute("visibility", airborne ? "visible" : "hidden");
      bird.airborne = airborne;
    }
    if (airborne) bird.flying.setAttribute("transform", 'translate(0 -8) scale(1 ' + flap + ') translate(0 8)');
  }
  function visitPerches(bird, elapsed) {
    let t = (elapsed + bird.phase) % bird.duration;
    for (let i = 0; i < bird.route.length; i++) {
      const from = bird.route[i];
      const to = bird.route[(i + 1) % bird.route.length];
      const dir = Math.sign(to.x - from.x);
      if (t < from.rest) {
        bird.restLeft = from.rest - t;
        // Settle on both feet, then occasionally cock the head toward the next perch.
        const nod = Math.max(0, 1 - Math.abs(t - from.rest * .58) / .34);
        birdPose(bird, from.x, from.y, -5 * nod, dir, false, 0);
        return;
      }
      t -= from.rest;
      if (t < from.flight) {
        const u = t / from.flight;
        const along = u * u * (3 - 2 * u);
        const arc = Math.sin(Math.PI * u);
        const x = from.x + (to.x - from.x) * along;
        const y = from.y + (to.y - from.y) * along - from.arc * arc + 1.8 * Math.sin(5 * Math.PI * u) * arc;
        const tilt = 15 * (2 * u - 1);
        bird.restLeft = 0;
        const flap = .25 + .77 * Math.sin(t * turn * 4.2);
        birdPose(bird, x, y, tilt, dir, true, flap);
        return;
      }
      t -= from.flight;
    }
  }
  // Bend the original painted steam in place. Only this tiny patch gets redrawn.
  const steam = home.querySelector(".kitchen-steam");
  const paint = home.querySelector(".panorama");
  const steamInk = steam.getContext("2d");
  const steamPatch = document.createElement("canvas");
  const bleed = 10;
  steamPatch.width = steam.width + 2 * bleed;
  steamPatch.height = steam.height + 2 * bleed;
  let steamReady = false;
  let steamFrame = -1;

  function sampleSteam() {
    const source = steamPatch.getContext("2d");
    if (!source || !steamInk || !paint.naturalWidth) return;
    // Fit the full bitmap to the 1536 × 1024 scene. The canvas clips it to the pan
    // so the same patch is sampled from both the standard and Retina artwork.
    source.drawImage(paint, bleed - 440, bleed - 656, 1536, 1024);
    steamReady = true;
  }

  function curlSteam(t) {
    const frameNumber = Math.floor(t * 24);
    if (!steamReady || reduce.matches || frameNumber === steamFrame) return;
    steamFrame = frameNumber;
    const phase = t * 1.45;
    for (let y = 0; y < steam.height; y++) {
      // Hold the pan rim and the edge of the step still as each curl travels upward.
      const height = Math.max(0, Math.min(1, (74 - y) / 72));
      const envelope = Math.sin(Math.PI * height);
      const wave = phase - height * 6.7;
      const sway = envelope * (5.6 * Math.sin(wave) + 1.8 * Math.sin(wave * .7));
      const lift = envelope * (1.6 + 2.5 * Math.cos(wave));
      steamInk.drawImage(steamPatch, bleed - sway, bleed + y + lift, steam.width, 1,
        0, y, steam.width, 1);
    }
  }
  paint.addEventListener("load", sampleSteam);
  if (paint.complete) sampleSteam();

  const readingPage = art.querySelector(".reading-page");
  const leaf = readingPage.querySelector(".page-leaf");
  const leafShadow = readingPage.querySelector(".page-shadow");
  let turning = false;

  function turnPage(time) {
    const progress = ((time + 11) % 12.25) / 2.25;
    if (progress >= 1 || reduce.matches) {
      if (turning) readingPage.setAttribute("opacity", "0");
      turning = false;
      return;
    }
    turning = true;
    const angle = Math.PI * (1 - Math.cos(Math.PI * progress)) / 2;
    // Each control point moves between the two painted page stacks. The free
    // corner leads the fold, which stays pinned to the spine at (0, 0).
    function point(rightX, rightY, leftX, leftY, rise, lead) {
      const bend = angle + lead * Math.sin(angle);
      const across = (1 - Math.cos(bend)) / 2;
      const x = rightX + (leftX - rightX) * across;
      const y = rightY + (leftY - rightY) * across - rise * Math.sin(bend);
      return x.toFixed(2) + " " + y.toFixed(2);
    }
    leaf.setAttribute("d", "M0 0C" + [
      point(2.3, -3.5, -.5, -5.4, 1.8, -.2),
      point(9.8, -5.1, -4.5, -10.4, 5, -.24),
      point(14, -3.4, -7.5, -10.5, 6.7, .04),
    ].join(" ") + "Q" + [
      point(15.9, -2.5, -10, -9, 7.9, .2),
      point(17.3, -.4, -12.2, -7.9, 10.3, .3),
    ].join(" ") + "C" + [
      point(12, -.6, -8.4, -6.1, 4.7, -.06),
      point(4.4, .2, -3.2, -2.7, 1.6, -.18),
    ].join(" ") + " 0 0Z");
    leafShadow.setAttribute("opacity", (.18 * Math.max(0, Math.sin(2 * angle))).toFixed(2));
    readingPage.setAttribute("opacity", Math.min(1, progress * 9, (1 - progress) * 7).toFixed(2));
  }

  const family = art.querySelector(".duck-family");
  function draw(t) {
    turnPage(t);
    curlSteam(t);
    for (const duck of ducks) paddle(duck, t);
    const nearest = ducks[0].lastDepth > ducks[1].lastDepth ? ducks[0].group : ducks[1].group;
    if (family.lastElementChild !== nearest) family.appendChild(nearest);
    for (const bird of birds) visitPerches(bird, t);
  }

  // A cursor (or finger) that comes close sends a resting lovebird to its next perch.
  const map = home.querySelector(".paper-map");
  function startle(event) {
    if (reduce.matches) return;
    const box = map.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * 960;
    const y = (event.clientY - box.top) / box.height * 640;
    for (const bird of birds) {
      if (!bird.restLeft || bird.restLeft < .3) continue;
      if (Math.hypot(x - bird.x, y - bird.y + 8) < 26) {
        bird.phase += bird.restLeft - .05;
        bird.restLeft = 0;
      }
    }
  }
  map.addEventListener("pointermove", startle);
  map.addEventListener("pointerdown", startle);

  let frame = 0;
  let last = 0;
  let elapsed = 0;
  function tick(now) {
    if (last) elapsed += (now - last) / 1000;
    last = now;
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function updatePlayback() {
    cancelAnimationFrame(frame);
    last = 0;
    if (home.hidden || document.hidden) return;
    if (reduce.matches) { draw(0); return; }
    frame = requestAnimationFrame(tick);
  }
  draw(0);
  new MutationObserver(updatePlayback).observe(home, {attributes: true, attributeFilter: ["hidden"]});
  document.addEventListener("visibilitychange", updatePlayback);
  reduce.addEventListener("change", updatePlayback);
  updatePlayback();
})();

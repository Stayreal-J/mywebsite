"use strict";

(() => {
  const shelf = document.getElementById("shelf");
  const drawing = shelf.querySelector(".lines-drawing");
  const slider = document.getElementById("lines-range");
  const strokes = [...drawing.querySelectorAll(".lines-ink path")];
  const stops = [...shelf.querySelectorAll(".lines-stops button")];
  const notesLabel = shelf.querySelector(".shelf-notes summary span");
  const noteSections = [...shelf.querySelectorAll("[data-notes-title]")];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const music = drawing.querySelector(".lines-music");
  const detail = drawing.querySelector(".lines-detail");

  const filmColor = drawing.querySelector("#shelf-film-color");
  const [farHills, nearHills, sunColor] = filmColor.children;
  const gold = drawing.querySelector("#shelf-ink-gradient");
  const detailGold = "url(#shelf-gold-detail) var(--pencil)";

  function sketch(layer, stroke = "var(--foil)", weight = 1.7, fill = "none") {
    const path = document.createElementNS(drawing.namespaceURI, "path");
    path.setAttribute("fill", fill);
    path.setAttribute("stroke", stroke);
    path.setAttribute("stroke-width", String(weight));
    layer.appendChild(path);
    return path;
  }

  const clef = sketch(music, detailGold, 2.8);
  const notes = sketch(music, "none", 0, detailGold);
  const stems = sketch(music, "var(--foil)", 2.1);
  const beams = sketch(music, "none", 0, detailGold);
  const bookEdges = sketch(detail);
  const textLines = sketch(detail, "var(--light-pencil)", 1.6);
  const bookmark = sketch(detail, "none", 0, "#cb514f");
  const nearBank = sketch(detail, "var(--light-pencil)", 1.45);
  const sun = sketch(detail, "var(--warm-pencil)", 1.8);
  const filmBars = sketch(detail);
  const holes = sketch(detail, "var(--foil)", 1.4);
  strokes.forEach((path, i) => path.setAttribute("stroke-width", [2.1, 1.7, 1.95, 1.75, 2.2][i]));

  const clamp = value => Math.max(0, Math.min(1, value));
  const ease = value => value * value * (3 - 2 * value);
  const mix = (a, b, amount) => a + (b - a) * amount;
  const xy = ([x, y]) => x.toFixed(2) + "," + y.toFixed(2);
  const max = Number(slider.max);
  let width = 900;
  let progress = 0;
  let scene = -1;
  let animation = 0;
  let dragging = null;

  function curvePath(points) {
    return "M" + points.map(xy).join("L");
  }

  function render(value) {
    progress = clamp(value);
    slider.value = String(Math.round(progress * max));
    // Let the highlight follow the gesture, with a still finish at rest.
    const reflectionX = reduceMotion.matches ? 0 : width * (progress - .5) * .38;
    gold.setAttribute("gradientTransform", "translate(" + reflectionX.toFixed(2) + " 0)");
    const phase = progress * 2;
    const turningBook = ease(clamp(phase));
    const turningFilm = ease(clamp(phase - 1));
    const bookWeight = turningBook - turningFilm;
    const filmWeight = turningFilm;
    const noteWeight = 1 - turningBook;
    const wide = width > 610;
    const bookInset = wide ? .18 : .085;
    const leafBase = [65, 155, 161, 167, 174];
    const filmBase = [58, 75, 125, 159, 177];
    const crease = .465;
    const tau = 2 * Math.PI;

    // Keep the small pencil deviations attached to their place in the drawing.
    // A forward and backward drag retraces the exact same strokes.
    function point(line, u) {
      const lead = [.018,.029,.013,.024,.009][line];
      const tail = [.976,.989,.967,.982,.959][line];
      const flutter = 1.45 * Math.sin(tau * (u * 3.7 + .14 * line))
                    + .65 * Math.sin(tau * (u * 9.4 - .21 * line));
      const tune = 13 * Math.sin(tau * (u * 1.22 - .15))
                 + 5 * Math.sin(tau * (u * 2.37 + .09)) - 8 * u;
      const musicY = 86 + line * 15 + tune + flutter;

      const left = u < crease;
      const fraction = left ? u / crease : (1-u) / (1-crease);
      const arch = -(left ? 24 : 34) * Math.sin(Math.PI * fraction)
                  + 20 * fraction * fraction + (left ? 5 : -3) * (1-fraction);
      const bookY = leafBase[line] + arch + .46 * flutter;
      const bookX = width * mix(bookInset, 1-bookInset, u)
                  + (line === 0 ? 0 : 1) * (8 * (1-u) - 2 * u) + 3 * Math.sin(Math.PI * fraction);

      const filmBend = 14 * Math.sin(tau * (u * .91 - .12)) + 5 * Math.sin(tau * u * 1.9) - 8*u;
      const hills = line === 2 ? -12 * Math.sin(u * 4.8 * Math.PI + .4) - 4 * Math.sin(u * 9.3 * Math.PI) : 0;
      const filmX = width * mix(.031,.966,u) + (line-2) * (1 + 2 * Math.sin(tau*u));
      return [
        width * mix(lead,tail,u) * noteWeight + bookX * bookWeight + filmX * filmWeight,
        musicY * noteWeight + bookY * bookWeight + (filmBase[line] + filmBend + hills + flutter*.52) * filmWeight
      ];
    }

    function atDepth(top, bottom, u, depth) {
      const a = point(top, u), b = point(bottom, u);
      return [mix(a[0],b[0],depth), mix(a[1],b[1],depth)];
    }
    function paint(node, opacity, d) {
      node.setAttribute("opacity", opacity.toFixed(3));
      if (opacity > 0) node.setAttribute("d", d);
    }
    const contours = strokes.map((path, line) => {
      const points = Array.from({length: 121}, (_, i) => point(line, i / 120));
      path.setAttribute("d", curvePath(points));
      path.setAttribute("opacity", String(.91 + .07 * (1-noteWeight)));
      return points;
    });

    const scale = wide ? 1 : .71;
    const [clefX, clefY] = point(3,.075);
    clef.setAttribute("transform", "translate(" + clefX + " " + clefY + ") scale(" + scale + ") rotate(-5)");
    paint(clef, noteWeight ** 1.8, "M1 0 C-4 -8 4 -15 11 -11 C24 -3 14 14 -1 13 C-21 12 -26 -6 -15 -21 C-7 -33 12 -45 12 -63 C12 -80 5 -81 1 -67 C-6 -48 4 -15 10 11 C17 35 9 44 -1 39 C-8 35 -8 26 -3 25 Q2 24 3 30");

    const positions = [.17,.255,.314,.418,.477,.598,.712,.789,.902];
    const pitches = [2,1.5,.5,3,2.5,1,2,1,2.5];
    let heads = "", shafts = "", flags = "";
    const tips = [];
    positions.forEach((u, i) => {
      const pitch = pitches[i];
      const [x,y] = atDepth(Math.floor(pitch), Math.ceil(pitch), u, pitch % 1);
      const size = scale * (1 + .07 * Math.sin(i*2.4));
      const local = (dx,dy) => xy([x + dx*size, y + dy*size]);
      heads += "M"+local(-8.2,2.1)+"C"+local(-8,-2.5)+" "+local(.8,-7.4)+" "+local(6.3,-4.3)
            +"C"+local(12,1.8)+" "+local(1.7,7.3)+" "+local(-4.1,6)+"Q"+local(-9.8,5.4)+" "+local(-8.2,2.1)+"Z";
      const lift = (35 + 4*Math.cos(i*2.5))*scale;
      const tip = [x + (7 + 4*Math.sin(i*1.8))*scale, y-lift];
      tips.push(tip);
      shafts += "M"+local(6.5,-1)+"Q"+xy([tip[0]+1.1,y-lift*.54])+" "+xy(tip);
    });
    for (const [a,b] of [[1,2],[3,4],[6,7]]) {
      const l=tips[a], r=tips[b], middle=[mix(l[0],r[0],.52),mix(l[1],r[1],.52)-2];
      flags += "M"+xy(l)+"Q"+xy(middle)+" "+xy(r)+"l0,"+3*scale
             +"Q"+xy([middle[0],middle[1]+4*scale])+" "+xy([l[0],l[1]+4*scale])+"Z";
    }
    paint(notes, noteWeight ** 1.8, heads);
    paint(stems, noteWeight ** 1.8, shafts);
    paint(beams, noteWeight ** 1.8, flags);

    const bookDetails = bookWeight ** 1.7;
    let edges = "";
    for (const u of [0,crease,1]) {
      const a = point(0,u), b = point(4,u);
      edges += "M"+xy(a)+"Q"+xy([mix(a[0],b[0],.6) + (u === 1 ? -3 : 2),mix(a[1],b[1],.52)])+" "+xy(b);
    }
    paint(bookEdges, bookDetails, edges);

    // Short, interrupted marks suggest handwriting on the curved pages.
    const words = [[.073,.181,.195,.335],[.083,.217,.234,.378],[.068,.14,.155,.282],
                   [.545,.628,.646,.772],[.557,.69,.708,.897],[.54,.607,.623,.81]];
    let writing = "";
    words.forEach(([a,b,c,d], row) => {
      for (const [start,end] of [[a,b],[c,d]]) {
        const points = Array.from({length: 20}, (_,i) => {
          const u=mix(start,end,i/19);
          return atDepth(0,1,u,.30 + (row%3)*.153 + .017*Math.sin(u*245+row*1.8) + .012*Math.sin(u*117));
        });
        writing += curvePath(points);
      }
    });
    paint(textLines, bookDetails, writing);
    const tabLeft = .827, tabRight = tabLeft + Math.min(.04, 17 / width);
    paint(bookmark, bookDetails, curvePath([point(0,tabLeft), atDepth(0,1,tabLeft-.006,.33),
      atDepth(0,1,(tabLeft+tabRight)/2,.26), atDepth(0,1,tabRight-.002,.32), point(0,tabRight)]) + "Z");

    const filmDetails = filmWeight ** 1.6;
    let bars = "", holesPath = "";
    for (const u of (wide ? [0,.33,.663,1] : [0,.488,1])) {
      const a=point(u===0 || u===1 ? 0 : 1,u), b=point(u===0 || u===1 ? 4 : 3,u);
      bars += "M"+xy(a)+"Q"+xy([mix(a[0],b[0],.5)-2.5,mix(a[1],b[1],.5)])+" "+xy(b);
    }
    const perforations = Math.max(9, Math.round(width/38));
    for (let i=0; i<perforations; i++) {
      const from=(i+.27+.04*Math.sin(i*2))/perforations, to=from+.36/perforations;
      for (const [top,bottom] of [[0,1],[3,4]]) {
        holesPath += curvePath([atDepth(top,bottom,from,.33),atDepth(top,bottom,to,.29),
          atDepth(top,bottom,to+.0006,.65),atDepth(top,bottom,from+.001,.7)])+"Z";
      }
    }
    const hills = Array.from({length: 81}, (_,i) => {
      const u = i / 80;
      return atDepth(2,3,u,.45 + .15*Math.sin(Math.PI*6*u+.6));
    });
    paint(nearBank, filmDetails*.75, curvePath(hills));
    const [sx,sy] = atDepth(1,2,.77,.4);
    const radius = wide ? 8.5 : 5.5;
    const circle = Array.from({length: 31}, (_,i) => {
      const angle=tau*i/30;
      return [sx+radius*Math.cos(angle)*(1+.05*Math.sin(angle*3)), sy+radius*Math.sin(angle)*.94];
    });
    const sunOutline = curvePath(circle) + "Z";
    paint(sun, filmDetails, sunOutline);

    // Reveal the solid fills as the film settles.
    const pigment = ease(clamp((progress - .79) / .21));
    filmColor.setAttribute("opacity", pigment.toFixed(3));
    if (pigment > 0) {
      farHills.setAttribute("d", curvePath(contours[2].concat(hills.slice().reverse())) + "Z");
      nearHills.setAttribute("d", curvePath(hills.concat(contours[3].slice().reverse())) + "Z");
      sunColor.setAttribute("d", sunOutline);
    }
    paint(filmBars, filmDetails, bars);
    paint(holes, filmDetails*.85, holesPath);

    const next = Math.round(phase);
    if (next !== scene) {
      scene = next;
      notesLabel.textContent = noteSections[scene].dataset.notesTitle;
      noteSections.forEach((section, i) => { section.hidden = i !== scene; });
      stops.forEach((button, i) => button.setAttribute("aria-pressed", String(i === scene)));
    }
    slider.style.setProperty("--progress", (progress*100).toFixed(1) + "%");
    slider.setAttribute("aria-valuetext", stops[scene].textContent + ", " + Math.round(progress * 100) + "%");
  }

  function setProgress(value) {
    cancelAnimationFrame(animation);
    render(value);
  }

  function goTo(target) {
    cancelAnimationFrame(animation);
    if (reduceMotion.matches || target === progress) { render(target); return; }
    const from = progress;
    const start = performance.now();
    const duration = 260 + 620 * Math.abs(target - from);
    function slide(now) {
      const t = clamp((now - start) / duration);
      render(mix(from, target, ease(t)));
      if (t < 1) animation = requestAnimationFrame(slide);
    }
    animation = requestAnimationFrame(slide);
  }

  slider.addEventListener("input", () => setProgress(Number(slider.value) / max));
  slider.addEventListener("pointerdown", () => cancelAnimationFrame(animation));
  slider.addEventListener("keydown", event => {
    const step = event.shiftKey ? .1 : .02;
    const target = {ArrowLeft: progress-step, ArrowDown: progress-step, ArrowRight: progress+step,
      ArrowUp: progress+step, Home: 0, End: 1, PageDown: progress-.25, PageUp: progress+.25}[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setProgress(target);
  });
  stops.forEach((button,i) => button.addEventListener("click", () => goTo(i / 2)));

  drawing.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(animation);
    dragging = {id: event.pointerId, x: event.clientX, progress};
    drawing.setPointerCapture(event.pointerId);
  });
  drawing.addEventListener("pointermove", event => {
    if (!dragging || event.pointerId !== dragging.id) return;
    setProgress(dragging.progress + (event.clientX - dragging.x) / width);
  });
  drawing.addEventListener("lostpointercapture", () => { dragging = null; });
  shelf.querySelector(".lines-stage").addEventListener("wheel", event => {
    const delta = event.shiftKey && !event.deltaX ? event.deltaY : event.deltaX;
    if (event.ctrlKey || !delta || (!event.shiftKey && Math.abs(delta) <= Math.abs(event.deltaY))) return;
    const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? width : 1;
    event.preventDefault();
    setProgress(progress + delta * units / width);
  }, {passive: false});

  const observer = new ResizeObserver(() => {
    const next = Math.round(drawing.getBoundingClientRect().width);
    if (!next) return;
    width = next;
    drawing.setAttribute("viewBox", "0 0 " + width + " 230");
    render(progress);
  });
  observer.observe(drawing);
  render(0);
})();

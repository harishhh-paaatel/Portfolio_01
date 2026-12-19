/* The rope: every pull toggles light / dark through the central HPTheme provider. */
(function () {
  'use strict';
  var rope = document.getElementById('cord');
  var T = window.HPTheme;
  if (!rope || !T) return;
  var g = window.gsap;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function sync(theme) {
    var dark = theme === 'dark';
    rope.setAttribute('aria-pressed', String(dark));
    rope.setAttribute('aria-label', dark ? 'Pull the rope to switch to light mode' : 'Pull the rope to switch to dark mode');
    rope.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  sync(T.get());
  T.onChange(sync);

  /* ---- physics: the rope is a spring (stretch) plus a pendulum (swing about the ceiling pivot) ---- */
  var MAXP = 84, TRIG = 36;                 // max stretch (px) and the pull distance that clicks the switch
  var p = 0, vp = 0, target = 0;            // stretch, its velocity, where the hand holds it
  var a = 0, va = 0;                        // swing angle (deg) and angular velocity
  var held = false, clicked = false, startY = 0, startX = 0, moved = false, last = 0, t0 = 0;

  function paint() {
    rope.style.setProperty('--pull', p.toFixed(1) + 'px');
    rope.style.setProperty('--tilt', a.toFixed(2) + 'deg');
    rope.style.setProperty('--bead', (-a * 0.7 + vp * 0.004).toFixed(2) + 'deg');   // the bead lags behind the line
  }
  function fire() { if (!clicked) { clicked = true; T.toggle(); } }

  function step(now) {
    var dt = Math.min(0.032, (now - (last || now)) / 1000); last = now;
    if (dt > 0) {
      var prev = p;
      if (held) {                           // the hand drags the bead: it follows with a little lag
        var k = 520, c = 38;
        vp += (-k * (p - target) - c * vp) * dt;
      } else {                              // released: underdamped spring, so it bounces back up and settles
        var k2 = 150, c2 = 5.2;
        vp += (-k2 * p - c2 * vp) * dt;
      }
      p += vp * dt;
      if (p < 0) { p = 0; vp = Math.abs(vp) * 0.25; }      // cannot go above rest, small rebound at the ceiling
      // swing: gravity + air drag; a fast upward snap or sideways drag kicks the pendulum
      var wind = reduced ? 0 : Math.sin(now / 1900) * 2.2 + Math.sin(now / 770) * 0.7;
      va += (-34 * a - 1.6 * va + wind) * dt;
      a += va * dt;
      if (p > TRIG && held) fire();
      if (!held && p < TRIG * 0.5) clicked = false;
    }
    paint();
    requestAnimationFrame(step);
  }

  function release() {
    held = false; target = 0;
    va += (Math.random() < 0.5 ? -1 : 1) * 5 + (p / MAXP) * 4;     // letting go kicks the rope sideways
    rope.classList.remove('is-pulled');
  }

  rope.addEventListener('pointerdown', function (e) {
    if (e.button !== undefined && e.button !== 0) return;
    held = true; moved = false; startY = e.clientY; startX = e.clientX; target = 0;
    rope.classList.add('is-pulled');
    try { rope.setPointerCapture(e.pointerId); } catch (x) {}
    e.preventDefault();
  });
  rope.addEventListener('pointermove', function (e) {
    if (!held) return;
    var dy = e.clientY - startY, dx = e.clientX - startX;
    if (Math.abs(dy) > 3 || Math.abs(dx) > 3) moved = true;
    target = MAXP * Math.tanh(Math.max(0, dy) / MAXP);               // rubber-band: it resists the harder you pull
    va += (dx * 0.0015);                                              // dragging sideways swings it
  });
  function up() {
    if (!held) return;
    if (!moved) {                                                     // a plain click: give it a quick tug
      target = MAXP * 0.62;
      setTimeout(release, 170);
      return;
    }
    release();
  }
  rope.addEventListener('pointerup', up);
  rope.addEventListener('pointercancel', release);
  rope.addEventListener('keydown', function (e) {                     // keyboard: Enter / Space tug the rope
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    if (held) return;
    held = true; moved = false; target = MAXP * 0.62; rope.classList.add('is-pulled');
    setTimeout(release, 170);
  });

  if (!g && !window.requestAnimationFrame) { rope.addEventListener('click', function () { T.toggle(); }); return; }
  requestAnimationFrame(step);
})();

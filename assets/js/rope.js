/* The rope: every pull toggles light / dark through the central HPTheme provider. */
(function () {
  'use strict';
  var rope = document.getElementById('cord');
  var T = window.HPTheme;
  if (!rope || !T) return;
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
  var held = false, last = 0, tugTimer = 0;
  var pointerId = null, startY = 0, startX = 0, moved = false, toggled = false;

  function paint() {
    rope.style.setProperty('--pull', p.toFixed(1) + 'px');
    rope.style.setProperty('--tilt', a.toFixed(2) + 'deg');
    rope.style.setProperty('--bead', (-a * 0.7 + vp * 0.004).toFixed(2) + 'deg');   // the bead lags behind the line
  }
  function step(now) {
    var dt = Math.min(0.032, (now - (last || now)) / 1000); last = now;
    if (dt > 0) {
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
      var wind = Math.sin(now / 1900) * 2.2 + Math.sin(now / 770) * 0.7;
      va += (-34 * a - 1.6 * va + wind) * dt;
      a += va * dt;
    }
    paint();
    requestAnimationFrame(step);
  }

  function release() {
    held = false; target = 0;
    if (!reduced) va += (Math.random() < 0.5 ? -1 : 1) * 5 + (p / MAXP) * 4;
    rope.classList.remove('is-pulled');
  }

  rope.addEventListener('pointerdown', function (e) {
    if (!e.isPrimary || e.button !== 0 || pointerId !== null) return;
    clearTimeout(tugTimer);
    pointerId = e.pointerId;
    toggled = false;
    held = true; moved = false; startY = e.clientY; startX = e.clientX; target = 0;
    rope.classList.add('is-pulled');
    try { rope.setPointerCapture(e.pointerId); } catch (x) {}
  });
  rope.addEventListener('pointermove', function (e) {
    if (e.pointerId !== pointerId) return;
    var dy = e.clientY - startY, dx = e.clientX - startX;
    if (Math.abs(dy) > 3 || Math.abs(dx) > 3) moved = true;
    target = MAXP * Math.tanh(Math.max(0, dy) / MAXP);               // rubber-band: it resists the harder you pull
    if (!reduced) va += dx * 0.0015;
    if (!toggled && target >= TRIG) {
      toggled = true;
      T.toggle();
    }
  });
  function endPointer(e) {
    if (e.pointerId !== pointerId) return;
    pointerId = null;
    release();
  }
  rope.addEventListener('pointerup', endPointer);
  rope.addEventListener('pointercancel', endPointer);
  rope.addEventListener('lostpointercapture', endPointer);
  rope.addEventListener('click', function (e) {
    if (e.detail > 0 && moved) return;
    T.toggle();
    if (reduced || pointerId !== null) return;
    clearTimeout(tugTimer);
    held = true; target = MAXP * 0.62;
    rope.classList.add('is-pulled');
    tugTimer = setTimeout(release, 170);
  });
  rope.addEventListener('keydown', function (e) {
    if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault();
  });

  if (!reduced) requestAnimationFrame(step);
})();

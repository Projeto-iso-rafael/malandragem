/* Optional, fail-open intro. Never pause the exit or lock the portfolio. */
export function initIntro(getReduced) {
  const intro = document.getElementById('brand-intro');
  const skip = document.getElementById('intro-skip');
  if (!intro || !skip) return;

  let played = false;
  let playing = false;
  let deadline = 0;
  let timer;
  let previousFocus;

  function finish() {
    clearTimeout(timer);
    const restoreFocus = playing && intro.contains(document.activeElement);
    playing = false;
    intro.hidden = true;
    intro.classList.remove('is-playing');
    if (restoreFocus && previousFocus && previousFocus.isConnected &&
        typeof previousFocus.focus === 'function') {
      previousFocus.focus({preventScroll:true});
    }
    previousFocus = null;
  }

  function start(force = false) {
    if (playing || (!force && played) || document.hidden) return;
    played = true;
    playing = true;
    previousFocus = document.activeElement;
    const reduced = getReduced();
    // Always set an independent wall-clock timeout BEFORE showing the slate.
    // Do not cancel or restart the timeout when browser/iframe visibility changes.
    const maxDuration = reduced ? 1500 : 4000;
    deadline = Date.now() + maxDuration;
    timer = setTimeout(finish, maxDuration);

    intro.hidden = false;
    intro.classList.add('is-playing');
    if (force) skip.focus({preventScroll:true});
  }

  function onVisibility() {
    // If the browser suspends timers, clean up as soon as the page returns.
    if (playing && (document.hidden || Date.now() >= deadline)) finish();
    if (!document.hidden && !played) start();
  }

  intro.addEventListener('animationend', event => {
    if (event.target === intro && event.animationName === 'intro-cut') finish();
  });
  skip.addEventListener('click', finish);
  document.addEventListener('keydown', event => {
    if (playing && event.key === 'Escape') finish();
  });
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pageshow', onVisibility);
  window.addEventListener('malandragem:replay-intro', () => {
    finish();
    start(true);
  });

  if (!document.hidden) start();
}

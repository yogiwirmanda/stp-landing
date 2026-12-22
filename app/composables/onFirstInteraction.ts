/**
 * Runs `callback` once, when the visitor first scrolls, touches, clicks or types.
 * Scroll effects wait for this, so their setup never slows the first load.
 * Returns a function that cancels the wait.
 */
export function onFirstInteraction(callback: () => void) {
  const events = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'keydown']
  const cancel = () => events.forEach(name => removeEventListener(name, run))
  function run() {
    cancel()
    callback()
  }
  // the page may already be scrolled, after a reload or a link to a section
  if (scrollY > 0) callback()
  else events.forEach(name => addEventListener(name, run, { passive: true }))
  return cancel
}

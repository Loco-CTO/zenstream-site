// Ease discrete wheel steps. Leave continuous input and browser shortcuts alone.
const enabled = matchMedia(
  "(prefers-reduced-motion: no-preference) and (any-pointer: fine)",
);
let frame = 0;
let target = 0;
let lastY = 0;
let lastTime = 0;
let continuousUntil = 0;

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
}

function advance(time: number) {
  frame = 0;
  // A scrollbar drag, focus change or programmatic jump takes precedence.
  if (Math.abs(scrollY - lastY) > 1) return;
  const elapsed = Math.max(1, time - lastTime);
  const remaining = target - scrollY;
  const step = remaining * (1 - Math.exp(-elapsed / 88));
  const done = Math.abs(remaining) <= 1;
  const top = done
    ? target
    : scrollY + Math.sign(step) * Math.max(1, Math.abs(step));
  window.scrollTo({ top, behavior: "instant" });
  lastTime = time;
  if (done || scrollY === lastY) return;
  lastY = scrollY;
  frame = requestAnimationFrame(advance);
}

function wheel(event: WheelEvent) {
  const { deltaMode, deltaX, deltaY } = event;
  const now = performance.now();
  if (
    !event.cancelable ||
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.shiftKey ||
    deltaMode === WheelEvent.DOM_DELTA_PAGE ||
    deltaX ||
    !deltaY
  )
    return stop();
  // WheelEvent has no hardware identifier. Small or fractional pixel deltas
  // signal a precision device, including the start of a momentum gesture.
  if (
    deltaMode === WheelEvent.DOM_DELTA_PIXEL &&
    (Math.abs(deltaY) < 48 || !Number.isInteger(deltaY))
  )
    continuousUntil = now + 250;
  if (now < continuousUntil) return stop();
  for (const node of event.composedPath()) {
    if (node === document.body) break;
    if (
      node instanceof HTMLElement &&
      node.scrollHeight > node.clientHeight &&
      /auto|scroll/.test(getComputedStyle(node).overflowY)
    )
      return stop();
  }
  const delta = deltaMode === WheelEvent.DOM_DELTA_LINE ? deltaY * 32 : deltaY;
  const limit = document.documentElement.scrollHeight - innerHeight;
  if (
    !frame ||
    (target - scrollY) * delta <= 0 ||
    Math.abs(scrollY - lastY) > 1
  ) {
    stop();
    lastY = target = scrollY;
    lastTime = now;
  }
  target = Math.max(0, Math.min(limit, target + delta));
  if (target === scrollY) return stop();
  event.preventDefault();
  if (!frame) frame = requestAnimationFrame(advance);
}

function configure() {
  stop();
  if (enabled.matches)
    window.addEventListener("wheel", wheel, { passive: false });
  else window.removeEventListener("wheel", wheel);
}
enabled.addEventListener("change", configure);
for (const name of [
  "pointerdown",
  "keydown",
  "touchstart",
  "pagehide",
  "hashchange",
]) {
  window.addEventListener(name, stop, { passive: true, capture: true });
}
configure();

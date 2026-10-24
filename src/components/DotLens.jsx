import { useEffect, useRef } from "react";

// A small patch of dots appears around the pointer, then fades out.
export default function DotLens() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext("2d");
    const G = 26, R = 110;
    let mx = -999, my = -999, run = false, last = 0, W, H, D, sig;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const size = () => {
      D = window.devicePixelRatio || 1; W = innerWidth; H = innerHeight;
      cv.width = W * D; cv.height = H * D;
      sig = getComputedStyle(document.documentElement).getPropertyValue("--sig").trim();
    };
    const draw = () => {
      cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H);
      const f = Math.max(0, Math.min(1, 1 - (Date.now() - last - 400) / 700));
      if (!f) return false;
      cx.fillStyle = sig;
      for (let x = Math.ceil((mx - R - G / 2) / G) * G + G / 2; x < mx + R; x += G)
        for (let y = Math.ceil((my - R - G / 2) / G) * G + G / 2; y < my + R; y += G) {
          const d = Math.hypot(x - mx, y - my); if (d >= R) continue;
          const t = 1 - d / R;
          cx.globalAlpha = (0.15 + 0.75 * t) * f; cx.beginPath(); cx.arc(x, y, 1 + t * 2.6, 0, 6.283); cx.fill();
        }
      cx.globalAlpha = 1; return true;
    };
    const tick = () => { if (draw()) requestAnimationFrame(tick); else run = false; };
    const move = (e) => { mx = e.clientX; my = e.clientY; last = Date.now(); if (!run) { run = true; requestAnimationFrame(tick); } };
    const mq = matchMedia("(prefers-color-scheme:dark)");
    size();
    addEventListener("resize", size); mq.addEventListener("change", size);
    if (!reduce) addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("resize", size); mq.removeEventListener("change", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas id="dots" ref={ref} aria-hidden="true" />;
}

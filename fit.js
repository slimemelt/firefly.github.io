const stage = document.getElementById("stage");

function fit() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const portrait = w < h;
  const scale = portrait ? Math.max((w * 2.4) / 3840, (h * 0.7 * 16) / 9 / 3840) : Math.max(w / 3840, h / 2160);
  const x = portrait ? w / 2 - 3840 * 0.69 * scale : (w - 3840 * scale) / 2;
  const y = (h - 2160 * scale) / 2;
  stage.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
}

fit();
window.addEventListener("resize", fit);

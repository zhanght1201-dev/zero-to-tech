import { animate, stagger } from "https://cdn.jsdelivr.net/npm/animejs@4/+esm";

export function initCardsAnim() {
  animate(".card", {
    opacity: [0, 1],
    translateY: [24, 0],
    delay: stagger(120), // 每张卡错开 120ms，自动排好节奏
    duration: 700,
    ease: "outBack", // 弹性收尾，落地像有重量
  });
}

//原代码
// (function () {
//   var btn = document.querySelector(".primary-button");
//   var scoreEl = document.querySelector("[data-score]");
//   if (!btn || !scoreEl) return;

//   btn.addEventListener("click", function () {
//     var target = 0.86;
//     var frames = 20;
//     var step = target / frames;
//     var frame = 0;
//     scoreEl.textContent = "0.00";
//     var interval = setInterval(function () {
//       frame++;
//       var v = Math.min(target, frame * step);
//       scoreEl.textContent = v.toFixed(2);
//       if (frame >= frames) clearInterval(interval);
//     }, 50);
//   });
// })();

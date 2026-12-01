/* Shared numeric helpers used by game systems. */
window.XakerMath = Object.freeze({ clamp(value,min=0,max=100){ const number=Number(value)||0; return Math.max(min,Math.min(max,number)); } });

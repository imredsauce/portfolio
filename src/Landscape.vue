<script setup>
import { onMounted, onUnmounted, ref, watch } from "vue";
import { paint } from "./scene.js";

const props = defineProps({ night: Boolean });
const canvas = ref(null);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let visible = false,
  timer,
  resize,
  viewport;
function draw() {
  paint(
    canvas.value,
    props.night,
    reduced.matches ? 0 : performance.now() / 1000,
  );
}
function refresh() {
  clearInterval(timer);
  draw();
  if (visible && !reduced.matches && !document.hidden)
    timer = setInterval(draw, 160);
}
watch(() => props.night, draw);
onMounted(() => {
  resize = new ResizeObserver(draw);
  resize.observe(canvas.value);
  viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  });
  viewport.observe(canvas.value);
  reduced.addEventListener("change", refresh);
  document.addEventListener("visibilitychange", refresh);
});
onUnmounted(() => {
  clearInterval(timer);
  resize.disconnect();
  viewport.disconnect();
  reduced.removeEventListener("change", refresh);
  document.removeEventListener("visibilitychange", refresh);
});
</script>
<template><canvas ref="canvas" id="land" aria-hidden="true"></canvas></template>

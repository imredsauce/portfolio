<script setup>
import { ref, onMounted } from "vue";
const props = defineProps({ index: Number });
const canvas = ref(null);
onMounted(() => {
  const g = canvas.value.getContext("2d");
  const n = props.index;
  let seed = 12;
  const rand = (max) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * max);
  function rect(x, y, w, h, color) {
    g.fillStyle = color;
    g.fillRect(Math.floor(x), Math.floor(y), w, h);
  }
  function disk(x, y, r, color) {
    for (let j = -r; j <= r; j++) {
      const dx = Math.round(Math.sqrt(r * r - j * j));
      rect(x - dx, y + j, dx * 2 + 1, 1, color);
    }
  }
  const dark = ["#101d49", "#392949", "#24214e"][n],
    mid = ["#4053a5", "#b76964", "#7767be"][n];
  const light = ["#83deff", "#ffe197", "#fff2c1"][n];
  const sky = g.createLinearGradient(0, 0, 0, 68);
  sky.addColorStop(0, ["#3757c8", "#ff956d", "#8480ec"][n]);
  sky.addColorStop(1, ["#70e4fc", "#ffe5a7", "#ffcedd"][n]);
  rect(0, 0, 144, 88, sky);
  disk(104, 25, 14, light);
  for (let i = 0; i < 14; i++) {
    const x = rand(140),
      y = rand(38) + 5;
    rect(x, y, rand(22) + 4, 1, "#ffffff8c");
    rect(x + 4, y - 2, rand(9) + 2, 2, "#ffffff8c");
  }
  for (let x = 0; x < 144; x += 6) {
    const y = 40 + rand(18);
    rect(x, y, 7, 45, mid);
    for (let i = 0; i < 4; i++) rect(x + rand(5), y + rand(15), 1, 2, light);
  }
  if (n === 0) {
    for (let i = 0; i < 12; i++) {
      const x = rand(144),
        y = 35 + rand(21);
      rect(x, y, 12, 42, dark);
      for (let j = 0; j < 14; j++)
        rect(
          x + 2 + rand(3) * 3,
          y + 2 + rand(6) * 4,
          2,
          2,
          rand(2) ? mid : light,
        );
    }
    rect(0, 66, 144, 22, "#253569");
    for (let x = 0; x < 144; x += 23) rect(x, 80, 14, 2, light);
    rect(29, 26, 3, 44, "#c2e5ff");
    rect(16, 12, 29, 30, dark);
    rect(17, 13, 27, 27, "white");
    rect(19, 15, 23, 23, "#2153d6");
    rect(25, 19, 4, 15, "white");
    rect(29, 19, 6, 3, "white");
    rect(29, 26, 6, 3, "white");
    rect(34, 20, 3, 8, "white");
    rect(47, 60, 71, 13, dark);
    for (let j = 0; j < 14; j++) {
      rect(67 - j, 45 + j, 24 + j * 2, 2, "#ff5149");
      if (j > 2) {
        rect(68 - j, 45 + j, 11 + j, 2, dark);
        rect(82, 45 + j, 6 + j, 2, dark);
      }
    }
    rect(49, 58, 65, 11, "#d02648");
    rect(50, 58, 63, 5, "#ff5149");
    rect(54, 58, 51, 1, "#ffb892");
    rect(48, 61, 8, 4, light);
    rect(110, 60, 5, 4, "#ffbb45");
    for (const x of [62, 102]) {
      disk(x, 70, 7, dark);
      disk(x, 70, 3, "#adccff");
      disk(x, 70, 1, mid);
    }
  } else {
    rect(0, 59, 144, 29, n === 1 ? "#33899c" : "#486785");
    for (let i = 0; i < 80; i++)
      rect(rand(144), 60 + rand(28), rand(10) + 1, 1, "#ffffff55");
    const wall = n === 1 ? "#ffddaa" : "#c97c79";
    rect(32, 37, 80, 33, wall);
    for (let j = 0; j < 10; j++) rect(36 - j, 28 + j, 72 + 2 * j, 1, dark);
    for (const x of [37, 47, 57, 82, 92, 102]) {
      for (const y of [40, 54]) {
        rect(x, y, 6, 11, dark);
        rect(x + 1, y + 1, 4, 6, light);
        rect(x + 3, y + 1, 1, 6, mid);
      }
    }
    rect(59, 28, 26, 42, wall);
    for (let j = 0; j < 16; j++) rect(72 - j, 14 + j, 1 + j * 2, 1, dark);
    rect(65, 52, 14, 18, dark);
    rect(68, 54, 8, 16, light);
    rect(71, 54, 2, 16, mid);
    if (n === 2) {
      disk(72, 37, 8, dark);
      disk(72, 37, 6, light);
      rect(72, 33, 1, 5, dark);
      rect(72, 37, 4, 1, dark);
      rect(71, 5, 1, 11, dark);
      rect(72, 5, 9, 5, "#ff4857");
    } else {
      for (let j = 0; j < 3; j++) rect(66 + j * 5, 37, 3, 4, dark);
    }
    rect(0, 69, 144, 4, dark);
    for (const x of [14, 126]) {
      if (n === 1) {
        for (let i = 0; i < 54; i++)
          rect(x + Math.sin(i / 18) * 5, 24 + i, 4, 1, dark);
        for (let j = -17; j <= 17; j++) {
          rect(x + j, 17 + j * j * 0.05, 3, 4, dark);
          rect(x + j, 23 + j * j * 0.04, 2, 3, dark);
          rect(x + j * 0.5, 12 + j * j * 0.04, 2, 5, dark);
        }
      } else {
        rect(x, 33, 4, 40, dark);
        for (let i = 0; i < 48; i++) {
          const dx = rand(30) - 15;
          disk(
            x + dx,
            35 + rand(27) + Math.abs(dx) * 0.3,
            rand(6) + 3,
            ["#69457d", "#ce639b", "#ffa8cd"][rand(3)],
          );
        }
      }
    }
    for (let i = 0; i < 35; i++)
      disk(
        rand(2) ? rand(44) : 144 - rand(44),
        76 + rand(12),
        rand(6) + 2,
        dark,
      );
  }
});
</script>
<template>
  <span class="art"
    ><canvas ref="canvas" width="144" height="88" aria-hidden="true"></canvas
  ></span>
</template>

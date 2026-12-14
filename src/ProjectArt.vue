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
    // A payment card and a gold peso coin against the skyline.
    rect(33, 30, 68, 44, dark);
    rect(35, 28, 64, 44, dark);
    rect(36, 30, 62, 40, "#3868ea");
    rect(36, 30, 62, 2, "#b4edff");
    rect(36, 37, 62, 7, dark);
    rect(42, 49, 12, 8, "#ffce57");
    rect(42, 52, 12, 1, "#bb762a");
    for (let x = 42; x < 84; x += 12) rect(x, 62, 8, 2, "white");
    disk(97, 56, 20, dark);
    disk(97, 55, 18, "#ef8d2e");
    disk(97, 53, 16, "#ffe26a");
    disk(97, 53, 13, "#ffbc37");
    rect(91, 44, 3, 19, dark);
    rect(94, 44, 8, 3, dark);
    rect(94, 54, 8, 3, dark);
    rect(101, 46, 3, 9, dark);
    for (const y of [48, 51]) rect(87, y, 20, 1, dark);
  } else if (n === 2) {
    // Merchant storefront with striped awning and lit display windows.
    rect(0, 68, 144, 20, "#483979");
    rect(0, 74, 144, 2, mid);
    rect(28, 21, 88, 53, dark);
    rect(31, 24, 82, 47, "#ffb68c");
    rect(28, 18, 88, 5, dark);
    rect(33, 20, 78, 2, light);
    for (const x of [36, 83]) {
      rect(x, 43, 25, 23, dark);
      rect(x + 2, 45, 21, 19, "#8bdded");
      for (let i = 0; i < 3; i++)
        rect(
          x + 3 + i * 7,
          57 - i,
          5,
          7 + i,
          ["#fb7354", "#ffe07d", "#7954ad"][i],
        );
      rect(x + 11, 45, 2, 19, dark);
    }
    rect(64, 43, 16, 30, dark);
    rect(66, 45, 12, 25, light);
    rect(75, 57, 2, 3, dark);
    for (let i = 0; i < 11; i++) {
      const c = i % 2 ? light : "#e64368";
      for (let j = 0; j < 12; j++)
        rect(28 + i * 8 + Math.floor(((i - 5) * j) / 11), 27 + j, 9, 1, c);
      rect(24 + i * 9, 39, 7, 2, c);
    }
    for (const x of [19, 125]) {
      rect(x - 2, 51, 4, 17, dark);
      disk(x, 49, 9, dark);
      disk(x, 47, 8, "#21877e");
      disk(x - 2, 44, 5, "#60d799");
      rect(x - 5, 64, 10, 9, "#eb6a52");
      rect(x - 6, 63, 12, 3, light);
    }
  } else {
    rect(0, 59, 144, 29, "#33899c");
    for (let i = 0; i < 80; i++)
      rect(rand(144), 60 + rand(28), rand(10) + 1, 1, "#ffffff55");
    const wall = "#ffddaa";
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
    for (let j = 0; j < 3; j++) rect(66 + j * 5, 37, 3, 4, dark);
    rect(0, 69, 144, 4, dark);
    for (const x of [14, 126]) {
      for (let i = 0; i < 54; i++)
        rect(x + Math.sin(i / 18) * 5, 24 + i, 4, 1, dark);
      for (let j = -17; j <= 17; j++) {
        rect(x + j, 17 + j * j * 0.05, 3, 4, dark);
        rect(x + j, 23 + j * j * 0.04, 2, 3, dark);
        rect(x + j * 0.5, 12 + j * j * 0.04, 2, 5, dark);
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

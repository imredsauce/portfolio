// Draw on a small integer grid so the landscape stays crisp at any screen size.
export function paint(canvas, night, t = 0) {
  const mobile = innerWidth <= 740;
  const w = (canvas.width = mobile
    ? 212
    : Math.round((205 * canvas.clientWidth) / canvas.clientHeight));
  const h = (canvas.height = mobile
    ? Math.round((w * canvas.clientHeight) / canvas.clientWidth)
    : 205);
  const g = canvas.getContext("2d");
  g.translate(0, h - 205);
  let seed = 83;
  function rand(n) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed / 2147483647) * n);
  }
  function box(x, y, a, b, c) {
    g.fillStyle = c;
    g.fillRect(Math.floor(x), Math.floor(y), Math.floor(a), Math.floor(b));
  }
  const person = Math.round(w * (mobile ? 0.69 : 0.766));
  const ink = "#142341";
  function cloud(x, y, s) {
    const color = night ? "#526b9b" : "#ffffff",
      shade = night ? "#405785" : "#deefff";
    for (const [a, b, c, d] of [
      [0, 0, 58, 2],
      [5, -2, 46, 3],
      [10, -5, 34, 4],
      [14, -8, 17, 5],
      [18, -11, 10, 5],
      [33, -7, 7, 5],
      [48, -3, 6, 4],
      [-6, 1, 4, 1],
      [60, 0, 8, 1],
    ]) {
      box(x + a * s, y + b * s, c * s + 1, d * s + 1, color);
    }
    box(x + 6 * s, y + s, 44 * s, 2 * s, shade);
    box(x + 25 * s, y + 3 * s, 31 * s, s, shade);
  }
  const drift = Math.round(Math.sin(t / 9) * 6);
  if (night)
    for (let i = 0; i < 135; i++)
      box(rand(w), 205 - rand(h), 1, 1, "#ffffffab");
  cloud(w * 0.5 + drift, 68, 1);
  cloud(w * 0.82 + drift, 83, 1.6);
  cloud(w * 0.35 - drift, 128, 0.75);
  cloud(-32, 153, 1.5);
  if (!mobile) {
    cloud(w * 0.64 - drift, 43, 0.7);
    cloud(w * 0.94, 40, 1);
    cloud(w * 0.47, 103, 0.65);
  }
  function bird(x, y) {
    x += drift * 2;
    y += Math.round(Math.sin(t + y) * 1.5);
    for (let i = 0; i < 3; i++) {
      box(x + i * 2, y + i, 2, 1, ink);
      box(x + 8 - i * 2, y + i, 2, 1, ink);
    }
  }
  bird(person - 66, 84);
  bird(person - 52, 78);
  bird(person - 40, 85);
  // Distant ridges, with snow on the higher peaks.
  const peaks = [
    [0, 163],
    [0.23, 185],
    [0.4, 166],
    [0.47, 148],
    [0.5, 153],
    [0.59, 117],
    [0.615, 125],
    [0.68, 96],
    [0.74, 122],
    [0.85, 104],
    [1, 136],
  ];
  function ridge(x) {
    let i = 1;
    while (x / w > peaks[i][0]) i++;
    const [a, b] = peaks[i - 1],
      [c, d] = peaks[i];
    return (
      b + ((d - b) * (x / w - a)) / (c - a) + Math.sin(x * 0.38) * 1.6 + rand(3)
    );
  }
  function pine(x, y, t, colors) {
    box(x - 1, y - t, 2, t, colors[0]);
    for (let i = 0; i < 6; i++) {
      let a = Math.round(t * (0.055 + i * 0.026)),
        b = Math.round(t * 0.24);
      for (let k = 0; k < b; k++) {
        let r = Math.round((a * k) / b) + rand(2),
          p = y - t + Math.floor(i * t * 0.12) + k;
        box(x - r, p, 2 * r + 1, 1, colors[0]);
        box(x - r, p, r + rand(2), 1, colors[1]);
        if (colors[2] && k < b * 0.78)
          box(x - r, p, 1 + rand(Math.ceil(r * 0.7)), 1, colors[2]);
      }
    }
  }
  for (let x = 0; x < w; x++) {
    const y = ridge(x);
    box(x, y, 1, 205 - y, "#a5c9ef");
    if (y < 126)
      box(
        x,
        y,
        1,
        Math.max(1, (126 - y) * (0.32 + 0.24 * Math.sin(x * 0.56)) + rand(5)),
        "#effaff",
      );
  }
  for (let layer = 0; layer < 3; layer++) {
    const color = ["#80b1df", "#558dc4", "#30679c"][layer];
    for (let x = 0; x < w; x++) {
      const y = Math.round(
        184 +
          layer * 8 -
          Math.max(0, x / w - 0.34) * 99 +
          Math.sin(x * 0.049 + layer * 3) * 8 +
          Math.sin(x * 0.104 + layer) * 3 +
          rand(3),
      );
      box(x, y, 1, 205 - y, color);
      if (rand(4) == 0) pine(x, y + 3, rand(4 + layer * 4) + 3, [color, color]);
    }
  }
  box(0, 177, w, 28, "#77c8f4");
  for (let i = 0; i < 270; i++)
    box(
      rand(w) + Math.sin(t + i) * 2,
      177 + rand(28),
      2 + rand(16),
      1,
      ["#acdffc", "#509dd8", "#e6fcff"][rand(3)],
    );
  for (let x = 0; x < w; x++) {
    const depth = Math.max(w * 0.29 - x, x - w * 0.48);
    if (depth > 0) {
      const shore = 180 + Math.min(7, depth * 0.11) + Math.sin(x * 0.17);
      const y =
        shore -
        Math.min(
          depth * 0.48,
          13 + Math.sin(x * 0.071) * 4 + Math.sin(x * 0.024) * 6,
        );
      box(x, y, 1, Math.ceil(shore - y), "#285982");
      if (rand(3) == 0 && depth > 5)
        pine(x, y + 1, Math.min(depth * 0.5, 4 + rand(16)), [
          "#285982",
          "#326d95",
        ]);
      if (rand(5) == 0) box(x, shore + 1, rand(7) + 1, 1, "#4381b0");
    }
  }
  const near = ["#102b49", "#15455e", "#216479"];
  for (let i = 0; i < 24; i++)
    pine(w - rand(w * 0.16), 174, 35 + rand(64), near);
  for (let i = 0; i < 11; i++) pine(rand(w * 0.12), 210, 13 + rand(43), near);
  pine(w - 9, 158, 117, near);
  pine(w - 34, 159, 81, near);
  // Grassy ledge
  const start = person - 59;
  for (let x = start; x < w; x++) {
    let y =
      156 +
      Math.floor(Math.max(0, person - 25 - x) * 0.35) +
      Math.floor(Math.sin(x * 0.13) * 1.8) +
      rand(2);
    box(x, y, 1, 205 - y, "#142941");
    if (x % 5 == 0) {
      const length = rand(30) + 9;
      box(x - 4, y + 6, 5, length, ["#223654", "#293d57", "#374d65"][rand(3)]);
      box(x - 4, y + 6, 1, length + 4, "#42536a");
    }
    box(x, y, 1, 6 + rand(7), "#166257");
    box(x, y, 1, 4 + rand(4), "#3c9955");
    box(x, y, 1, 2 + rand(3), "#88cd52");
    box(x, y, 1, 2, "#c4ed6b");
    if (rand(3) == 0) box(x, y - rand(6), 1, 6, "#74bd43");
    if (rand(6) == 0) {
      let a = y - 3 - rand(6);
      box(x, a, 1, y - a, "#38824d");
      box(x - 1, a, 3, 2, ["#fffcec", "#ffba39", "#ff815c"][rand(3)]);
      box(x, a - 1, 1, 2, "#fff7af");
    }
  }
  for (let i = 0; i < 200; i++) {
    const x = rand(w),
      y = 204 - rand(5) - Math.max(0, 16 - x * 0.21);
    box(x, y, rand(6) + 1, 16, "#102a40");
  }
  if (night) {
    g.globalCompositeOperation = "source-atop";
    box(0, 0, w, 205, "#11165488");
    g.globalCompositeOperation = "source-over";
  }
  // Pixel sun or crescent moon
  const cx = person + 4,
    cy = mobile ? 70 : 62;
  for (let j = -13; j <= 13; j++) {
    const r = Math.round(Math.sqrt(172 - j * j));
    const cut =
      night && Math.abs(j + 4) < 12
        ? Math.round(Math.sqrt(144 - (j + 4) ** 2))
        : 0;
    box(
      cx - r,
      cy + j,
      cut ? Math.max(0, Math.min(2 * r, r + 7 - cut)) : 2 * r,
      1,
      night ? "#fff7ca" : "#ffcd54",
    );
  }
  const colors = {
    k: "#101b34",
    h: "#253453",
    l: "#3e5072",
    s: "#ffbf87",
    b: "#d9805f",
    w: "#fdf9e8",
    r: "#ed4837",
    o: "#ff7551",
    d: "#a52635",
    g: "#97b2d5",
    a: "#627fa6",
    p: "#315191",
  };
  function sprite(rows, x, y, scale = 1) {
    rows.forEach((row, j) =>
      [...row].forEach((c, i) => {
        if (colors[c])
          box(x + i * scale, y + j * scale, scale, scale, colors[c]);
      }),
    );
  }
  // Seated developer in a red hoodie
  sprite(
    [
      "..........kk..kkk.........",
      "........kkhhkkhhhkkk......",
      "......kkhhllhhhhhhhhk.....",
      ".....khhllhhhhhhhhhhk.....",
      "....kkhhhhhkkkkkkkhhhk....",
      ".....khhhkksbbbhhkkhhk....",
      "....khhksbssskbbhkhkhk....",
      "....kkkssssssskkkkhkhk....",
      "......kskssssklllkhlkk....",
      "......ksksssskgahkhlk.....",
      ".....kssssssskhhkhlkk.....",
      "......kbssssbbkkkhkk......",
      ".......kkkkbbbkkrddkk.....",
      ".........kkoooorrrrdk.....",
      ".........krrrrrrdddk......",
      "........krrrookrrrrdk.....",
      "...kkkk.krrorkorrkrdk.....",
      "..khhlhkkrrrkkorrkrdk.....",
      "..khhkhhkksskorrrkrdk.....",
      "..khhkkhkkkkrrrrdkddk.....",
      "..khhkkhhhhhkkddkdddk.....",
      "..khhkkhhhhhhhkkkkkk......",
      "..kkk..kkkkkkkkkkk........",
      ".kwwk.....................",
      "krrrk.....................",
      "kwwwk.....................",
      "kkkkk.....................",
    ],
    person - 26,
    111,
    2,
  );
  // Laptop
  sprite(
    [
      "kkkkkkkkkkkkk",
      "kgggggggggggk",
      "kgaaaaaaaaaagk",
      ".kgaaaaaaaaaak",
      ".kgaaaawwaaaagk",
      "..kgaawwwwaaaak",
      "..kgaaawwaaaaagk",
      "...kgaaaaaaaaaak",
      "...kgaaaaaaaaaagkkkkk",
      "....kgggggggggggggggk",
      "....kkkkkkkkkkkkkkkkk",
    ],
    person - 41,
    128,
    2,
  );
  // Cat
  sprite(
    [
      ".k.....k....",
      ".kk...kk....",
      ".kokkkok....",
      ".koooook....",
      ".kooooook...",
      "kokwwkowk..k",
      ".kwwwwwk..ko",
      ".koowwook.ko",
      ".krowwookko.",
      ".kkkkkkkkk..",
    ],
    person + 24,
    136,
    2,
  );
}

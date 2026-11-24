
(function () {

  const canvas = document.querySelector("#art");
  if (!canvas) return;

  const scene = document.body.dataset.scene;
  const c = canvas.getContext("2d");

  const W = 1200;
  const H = 760;

  canvas.width = W;
  canvas.height = H;

  let seed = 2416 + scene.length * 513;

  function rand() {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  }

  function range(a, b) {
    return a + rand() * (b - a);
  }

  function pick(arr) {
    return arr[Math.floor(rand() * arr.length)];
  }

  function fill(x, y, w, h, color, opacity = 1) {
    c.globalAlpha = opacity;
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
    c.globalAlpha = 1;
  }

  function curve(points, col = "#252642", width = 2, alpha = 1) {
    c.save();
    c.strokeStyle = col;
    c.lineWidth = width;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.globalAlpha = alpha;
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);

    for (let i = 1; i < points.length; i++) {
      c.lineTo(points[i][0], points[i][1]);
    }

    c.stroke();
    c.restore();
  }

  function ink(points, col = "#272542", w = 2) {
    for (let i = 0; i < 2; i++) {
      let jitter = i === 0 ? 1 : 2;

      let newPoints = points.map(p => [
        p[0] + range(-jitter, jitter),
        p[1] + range(-jitter, jitter)
      ]);

      curve(newPoints, col, i === 0 ? w : w * 0.4,
        i === 0 ? 0.8 : 0.35);
    }
  }

  function poly(points, color, stroke = "#312943", width = 2) {
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(...points[0]);

    for (let i = 1; i < points.length; i++) {
      c.lineTo(...points[i]);
    }

    c.closePath();
    c.fill();

    if (stroke) {
      ink([...points, points[0]], stroke, width);
    }
  }

  function blob(x, y, rx, ry, color, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    c.fillStyle = color;
    c.beginPath();

    for (let i = 0; i <= 20; i++) {
      let a = i / 20 * Math.PI * 2;
      let r = range(0.8, 1.16);

      let px = x + rx * Math.cos(a) * r;
      let py = y + ry * Math.sin(a) * r;

      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }

    c.closePath();
    c.fill();
    c.restore();
  }

  function brush(x1, y1, x2, y2, color, size = 12, alpha = 0.5) {
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineCap = "round";

    for (let i = 0; i < 3; i++) {
      c.lineWidth = size * range(0.45, 1.05);
      c.beginPath();
      c.moveTo(x1 + range(-5, 5), y1 + range(-5, 5));

      c.quadraticCurveTo(
        (x1 + x2) / 2 + range(-28, 28),
        (y1 + y2) / 2 + range(-11, 11),
        x2 + range(-4, 4),
        y2 + range(-4, 4)
      );

      c.stroke();
    }

    c.restore();
  }

  function ring(x, y, r, color = "#248fbe") {
    for (let i = 0; i < 2; i++) {
      c.beginPath();
      c.strokeStyle = color;
      c.lineWidth = 5 - i * 2;
      c.globalAlpha = i ? 0.45 : 0.8;

      c.ellipse(
        x + range(-2, 2),
        y + range(-2, 2),
        r + range(-4, 4),
        r * range(0.8, 1.04),
        range(-0.2, 0.2),
        -0.2,
        Math.PI * 1.75
      );

      c.stroke();
    }

    c.globalAlpha = 1;
  }

  function star(x, y, r, color = "#211c30") {
    for (let i = 0; i < 9; i++) {
      let a = i * Math.PI * 2 / 9;

      ink([
        [x, y],
        [x + Math.cos(a) * r, y + Math.sin(a) * r]
      ], color, range(3, 7));
    }
  }

  function scribble(x, y, r, color = "#303454") {
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.strokeStyle = color;
      c.lineWidth = 1.5 + i * 0.6;
      c.globalAlpha = 0.35 + i * 0.14;

      c.ellipse(
        x + range(-7, 7),
        y + range(-7, 7),
        r * range(0.65, 1.2),
        r * range(0.4, 0.95),
        range(-0.5, 0.5),
        0,
        Math.PI * 2
      );

      c.stroke();
    }

    c.globalAlpha = 1;
  }

  function paperTexture() {
    for (let i = 0; i < 19000; i++) {
      fill(
        rand() * W,
        rand() * H,
        range(0.3, 2.3),
        range(0.4, 3.2),
        pick(["#fff5e1", "#6b3965", "#43314b"]),
        rand() * 0.1
      );
    }
  }

  function pastel(x, y, w, h, colors, count = 1000) {
    for (let i = 0; i < count; i++) {
      let xx = x + rand() * w;
      let yy = y + rand() * h;

      brush(
        xx, yy,
        xx + range(2, 16),
        yy + range(-3, 3),
        pick(colors),
        range(0.5, 4),
        range(0.06, 0.3)
      );
    }
  }

  function sky() {
    let g = c.createLinearGradient(0, 0, 0, 760);

    g.addColorStop(0, "#40356f");
    g.addColorStop(0.2, "#7b5d9d");
    g.addColorStop(0.52, "#da78b1");
    g.addColorStop(0.76, "#f8a9b1");
    g.addColorStop(1, "#ffd4a2");

    fill(0, 0, W, H, g);

    for (let i = 0; i < 140; i++) {
      let x = range(-150, 1000);
      let y = range(-20, 530);

      brush(
        x, y,
        x + range(60, 340),
        y + range(-12, 16),
        pick([
          "#ffa5c0", "#ffd9c2",
          "#a87cb8", "#5c5086"
        ]),
        range(1, 7),
        range(0.03, 0.14)
      );
    }

    blob(610, 442, 105, 91, "#ffe5b4", 0.85);
  }

  function building(x, top, width, bottom, color, rows) {
    let lean = range(-16, 18);

    poly([
      [x, top],
      [x + width, top + lean],
      [x + width + range(-8, 15), bottom],
      [x + range(-15, 10), bottom + 5]
    ], color, "#29304e", 3);

    pastel(
      x + 4, top + 5,
      width - 8, bottom - top - 10,
      [color, "#f7c5d9", "#5d5980", "#fff6d7"],
      350
    );

    for (let r = 1; r <= rows; r++) {
      for (let col = 1; col <= 3; col++) {

        if (rand() < 0.16) continue;

        let xx = x + col * width / 4 + range(-5, 5);
        let yy = top + r * (bottom - top) / (rows + 1);

        let ww = Math.min(28, width / 7);
        let hh = 25;

        poly([
          [xx, yy],
          [xx + ww, yy - 2],
          [xx + ww + 2, yy + hh],
          [xx - 2, yy + hh]
        ], pick([
          "#ffdb9a",
          "#f2c9ba",
          "#677ba9",
          "#f7a7bc"
        ]), "#30334f", 1.5);

        ink([
          [xx + ww / 2, yy],
          [xx + ww / 2, yy + hh]
        ], "#394162", 1);
      }
    }

    for (let i = 0; i < 30; i++) {
      let xx = range(x + 10, x + width - 10);
      let yy = range(top + 20, bottom - 20);

      ink([
        [xx, yy],
        [xx + range(-8, 8), yy + range(-10, 10)]
      ], "#483c63", 1);
    }
  }

  function city() {
    sky();

    for (let i = 0; i < 25; i++) {
      let x = 320 + i * 24;
      let h = range(40, 130);

      poly([
        [x, 505],
        [x, 505 - h],
        [x + 22, 505 - h],
        [x + 22, 505]
      ], pick([
        "#9f74b2", "#ac7cae",
        "#7b6c9d", "#d391b5"
      ]), null);
    }

    building(0, 70, 290, 680, "#df8eb9", 8);
    building(275, 188, 166, 549, "#6e8fb3", 5);
    building(412, 286, 82, 517, "#b58ac5", 4);

    building(1050, 50, 185, 689, "#d78ab9", 8);
    building(866, 180, 185, 554, "#769aba", 5);
    building(741, 290, 122, 507, "#dd8fbb", 4);

    poly([
      [0, 760], [475, 486],
      [736, 487], [1200, 760]
    ], "#8c6fa4");

    poly([
      [0, 760], [485, 486],
      [520, 486], [374, 760]
    ], "#d089b8", null);

    poly([
      [760, 760], [657, 489],
      [704, 485], [1200, 760]
    ], "#c96da8", null);

    poly([
      [362, 760], [580, 485],
      [590, 487], [502, 760]
    ], "#f0ae98", null);

    poly([
      [700, 760], [616, 485],
      [630, 486], [839, 760]
    ], "#f5b48d", null);

    for (let i = 0; i < 110; i++) {
      let x = range(0, W);
      let y = range(520, 755);

      brush(
        x, y,
        x + range(12, 90),
        y + range(-7, 7),
        pick([
          "#ec96b7",
          "#a57cb7",
          "#73538d",
          "#f9b1b2",
          "#41598c"
        ]),
        range(1, 10),
        range(0.1, 0.3)
      );
    }

    pastel(0, 0, W, H, [
      "#f8bfba",
      "#d96daa",
      "#f5d7bf",
      "#294979"
    ], 4700);

    paperTexture();
  }

  function cat(x, y, s = 1, sad = false) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    c.beginPath();
    c.moveTo(-35, 90);
    c.bezierCurveTo(-97, 115, -100, 69, -67, 62);
    c.strokeStyle = "#3a2a47";
    c.lineWidth = 20;
    c.lineCap = "round";
    c.stroke();

    c.strokeStyle = "#f0d9cf";
    c.lineWidth = 13;
    c.stroke();

    c.fillStyle = "#f7eadc";
    c.strokeStyle = "#33304b";
    c.lineWidth = 3;

    c.beginPath();
    c.moveTo(-47, 90);
    c.bezierCurveTo(-64, 41, -41, -2, -2, 2);
    c.bezierCurveTo(37, 0, 56, 39, 48, 91);
    c.closePath();
    c.fill();
    c.stroke();

    blob(-17, 49, 25, 23, "#e7a5a0", 0.87);
    blob(32, 74, 12, 17, "#e5a1af", 0.8);

    poly([
      [-45, 0], [-46, -43],
      [-19, -22], [15, -23],
      [40, -44], [40, 2]
    ], "#f8e8dd", "#332f4c", 3);

    c.beginPath();
    c.moveTo(-45, 0);
    c.bezierCurveTo(-38, 27, 30, 31, 40, 1);
    c.fillStyle = "#f8e8dd";
    c.fill();
    c.stroke();

    if (sad) {
      ink([[-24, 7], [-15, 9]], "#312e43", 2);
      ink([[10, 9], [21, 6]], "#312e43", 2);
    } else {
      ink([[-20, 10], [-9, 8]], "#333048", 2);
      ink([[13, 9], [21, 10]], "#333048", 2);
    }

    ink([[-1, 21], [2, 23], [6, 21]], "#4a3851", 2);

    c.restore();
  }

  function box(x, y, s = 1) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    poly([
      [-80, -15], [40, -29],
      [80, 11], [-43, 27]
    ], "#d5a18b");

    poly([
      [-43, 27], [80, 11],
      [76, 95], [-47, 101]
    ], "#c89083");

    poly([
      [-80, -15], [-16, -60],
      [92, -42], [40, -29]
    ], "#efbfa6");

    ink([[-4, 55], [9, 45], [19, 58]], "#8d5b64", 2);

    c.restore();
  }

  function bowl(x, y, s = 1) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    c.beginPath();
    c.moveTo(-62, -12);
    c.lineTo(-51, 26);
    c.quadraticCurveTo(0, 49, 50, 24);
    c.lineTo(62, -12);
    c.closePath();

    c.fillStyle = "#f2c5c1";
    c.strokeStyle = "#313450";
    c.lineWidth = 3;
    c.fill();
    c.stroke();

    c.beginPath();
    c.ellipse(0, -12, 62, 19, 0, 0, Math.PI * 2);
    c.fillStyle = "#93c1d1";
    c.fill();
    c.stroke();

    c.restore();
  }

  function bird(x, y, s = 1) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    c.beginPath();
    c.ellipse(0, 0, 27, 24, 0, 0, Math.PI * 2);
    c.fillStyle = "#eee2db";
    c.strokeStyle = "#30324e";
    c.lineWidth = 3;
    c.fill();
    c.stroke();

    poly([
      [27, -7], [42, 0], [27, 5]
    ], "#f1b67b");

    blob(16, -10, 3, 3, "#2d3043");

    ink([[-6, 22], [-3, 32]], "#32334e", 2);
    ink([[8, 22], [11, 30]], "#32334e", 2);

    c.restore();
  }

  function person(x, y, s = 1) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);

    c.beginPath();
    c.arc(0, -51, 15, 0, Math.PI * 2);
    c.fillStyle = "#dcb0ac";
    c.fill();
    c.strokeStyle = "#34304a";
    c.lineWidth = 2;
    c.stroke();

    poly([
      [-12, -32], [11, -31],
      [25, 34], [-25, 34]
    ], "#6d547b");

    ink([[-15, -20], [-26, 14]], "#3d304d", 4);
    ink([[16, -20], [27, 12]], "#3d304d", 4);

    ink([[-12, 34], [-14, 81]], "#292d48", 5);
    ink([[14, 34], [20, 81]], "#292d48", 5);

    c.restore();
  }

  function streetScene() {
    city();

    box(176, 613, 0.8);
    bowl(985, 661, 0.75);
    bird(988, 230, 0.68);
    person(688, 534, 0.67);
    cat(556, 624, 0.9);
  }

  function collage(dark = false) {

    fill(
      0, 0, W, H,
      dark ? "#242e52" : "#f4b8d8"
    );

    for (let i = 0; i < 60; i++) {
      let x = range(0, W);
      let y = range(0, H);

      blob(
        x, y,
        range(25, 160),
        range(15, 80),
        pick(dark
          ? ["#724d7f", "#ab729c", "#283c6d"]
          : ["#e855a1", "#90aaca", "#64aabd", "#f3b5c6"]
        ),
        range(0.16, 0.44)
      );
    }

    pastel(0, 0, W, H, [
      "#f9d0d7",
      "#639cb9",
      "#cb87b4",
      "#fff5dd"
    ], 5500);

    paperTexture();
  }

  function cageScene() {
    collage(true);

    blob(593, 400, 460, 315, "#282c50", 0.85);

    cat(597, 511, 2.1, true);

    let bars = [300, 408, 505, 616, 722, 820, 909];

    bars.forEach(x => {
      ink([
        [x + range(-9, 7), 173],
        [x + range(-5, 6), 380],
        [x + range(-10, 10), 650]
      ], "#1b182d", 9);
    });

    ink([
      [260, 186], [640, 183], [952, 190]
    ], "#1f1a30", 11);

    ink([
      [260, 652], [638, 654], [955, 645]
    ], "#1e1a30", 10);
  }

  function careScene() {
    city();

    for (let i = 0; i < 25; i++) {
      blob(
        range(0, W),
        range(0, H),
        range(30, 110),
        range(15, 65),
        pick([
          "#e855a1",
          "#64aabd",
          "#f3b5c6",
          "#e7c160"
        ]),
        0.35
      );
    }
    cat(360, 600, 1.4);

    paperTexture();
  }

  if (
    scene === "home" ||
    scene === "street" ||
    scene === "choice"
  ) {
    streetScene();
  }

  if (scene === "cage") {
    cageScene();
  }

  if (scene === "care") {
    careScene();
  }

})();

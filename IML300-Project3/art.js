(function () {
  const canvas = document.querySelector("#art");
  if (!canvas) return;
  const scene = document.body.dataset.scene;
  const c = canvas.getContext("2d");
  canvas.width = 1200;
  canvas.height = 760;

  function city() {
    let sky = c.createLinearGradient(0, 0, 0, 760);
    sky.addColorStop(0, "#E5E8E2");
    sky.addColorStop(0.55, "#F0DFD3");
    sky.addColorStop(1, "#F7EDE0");
    
    c.fillStyle = sky;
    c.fillRect(0, 0, 1200, 760);

    function shape(points, color) {
      c.beginPath();
      c.moveTo(points[0][0], points[0][1]);
      
      for (let i = 1; i < points.length; i++) {
        c.lineTo(points[i][0], points[i][1]);
      }
        c.closePath();
        c.fillStyle = color;
        c.fill();
    }

    function house(x, y, w, h, color, rows) {
      let shade = c.createLinearGradient(x, y, x + w, y + h);
      shade.addColorStop(0, color);
      shade.addColorStop(1, "#DDD3CA");
      
      c.fillStyle = shade;
      c.fillRect(x, y, w, h);
      c.strokeStyle = "rgba(83, 92, 91, 0.28)";
      c.lineWidth = 1.5;
      c.strokeRect(x, y, w, h);
      
      for (let row = 1; row <= rows; row++) {
        for (let col = 1; col <= 3; col++) {
          let wx = x + col * w / 4 - 9;
          let wy = y + row * h / (rows + 1);
          
          c.fillStyle = "#F0E5CE";
          c.fillRect(wx, wy, 18, 25);
          
          c.strokeStyle = "rgba(79, 91, 94, 0.35)";
          c.lineWidth = 1;
          c.strokeRect(wx, wy, 18, 25);
        }
      }
    }

    //buildings
    house(450, 360, 85, 165, "#A9B8AE", 3);
    house(535, 395, 90, 130, "#C8B5A8", 2);
    house(625, 355, 95, 170, "#A0B7BA", 3);
    house(0, 70, 285, 620, "#C99A8F", 7);
    house(285, 185, 160, 370, "#91ADB0", 5);
    house(445, 290, 80, 240, "#C8B5A4", 3);
    house(1045, 65, 155, 625, "#C99A8F", 7);
    house(870, 175, 175, 390, "#8CA8AC", 5);
    house(750, 285, 120, 250, "#C8B6A2", 3);

    // Left sidewalk
    shape([
      [0, 760],
      [480, 505],
      [535, 505],
      [420, 760]
    ], "#D5B3A8");

    // Right sidewalk
    shape([
      [780, 760],
      [665, 505],
      [720, 505],
      [1200, 760]
    ], "#D5B3A8");

    // Street
    shape([
      [420, 760],
      [535, 505],
      [665, 505],
      [780, 760]
    ], "#B5AAA4");

    // Soft street lighting
    shape([
      [505, 760],
      [575, 505],
      [590, 505],
      [565, 760]
    ], "#DED0BA");

    shape([
      [655, 760],
      [610, 505],
      [625, 505],
      [705, 760]
    ], "#DED0BA");

  }

  function cageScene() {
    let bg = c.createLinearGradient(0, 0, 0, 760);
    bg.addColorStop(0, "#343D55");
    bg.addColorStop(1, "#20283F");
    
    c.fillStyle = bg;
    c.fillRect(0, 0, 1200, 760);
    
    let light = c.createRadialGradient(
      600, 400, 50,
      600, 400, 460
    );
    
    light.addColorStop(0, "rgba(163,160,180,0.28)");
    light.addColorStop(1, "rgba(163,160,180,0)");
    
    c.fillStyle = light;
    c.fillRect(0, 0, 1200, 760);
  }

if (["home", "street", "choice", "care"].includes(scene)) {
  city();
} else if (scene === "cage") {
  cageScene();
}
})();
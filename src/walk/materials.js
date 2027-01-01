// A single power-of-two atlas. Paint it once, then let the GPU filter mip levels.
export const M = {
  plain: 0,
  tile: 1,
  plaster: 2,
  wood: 3,
  floor: 4,
  rug: 5,
  screen: 6,
  glass: 7,
  sky: 8,
  labels: 9,
  poster: 10,
  grass: 11,
  lantern: 12,

  panels: 14,
  stone: 15,
};
export function makeAtlas(compact, { craft, face, player }) {
  const canvas = document.createElement("canvas");
  const ratio = compact ? 0.5 : 1;
  canvas.width = canvas.height = 2048 * ratio;
  const c = canvas.getContext("2d");
  let seed = 324;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const fill = (color, ...args) => {
    c.fillStyle = color;
    c.fillRect(...args);
  };
  const rect = (color, x, y, w, h, s = 3) => {
    c.strokeStyle = color;
    c.lineWidth = s;
    c.strokeRect(x, y, w, h);
  };
  const circle = (color, x, y, r) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  };
  function tile(id, color) {
    c.setTransform(ratio, 0, 0, ratio, 512 * ratio * (id % 4), 512 * ratio * Math.floor(id / 4));
    fill(color, 0, 0, 512, 512);
  }
  function star(x, y, r, color, points = 8) {
    c.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const a = (i * Math.PI) / points;
      const d = r * (i % 2 ? 0.56 : 1);
      c.lineTo(x + Math.sin(a) * d, y + Math.cos(a) * d);
    }
    c.closePath();
    c.fillStyle = color;
    c.fill();
  }
  function noise(n, w = 2, h = 2) {
    for (let i = 0; i < n * ratio * 0.5; i++)
      fill(
        rand() > 0.5 ? "#ffffff19" : "#23161912",
        rand() * 512,
        rand() * 512,
        w * rand() + 1,
        h * rand() + 1,
      );
  }
  tile(M.plain, "white");
  tile(M.tile, "#f8ebcb");
  for (let x = 32; x < 512; x += 64)
    for (let y = 32; y < 512; y += 64) {
      star(x, y, 32, "#132b55");
      star(x, y, 26, "#eff0d4");
      star(x, y, 23, (x + y) % 128 ? "#146466" : "#274c8e");
      star(x, y, 11, "#eca544", 4);
      if (x < 480 && y < 480) star(x + 32, y + 32, 19, "#186565", 4);
    }
  tile(M.plaster, "#fff8ee");
  noise(24500, 4, 4);
  tile(M.wood, "#e6c7a6");
  for (let i = 0; i < 900; i++) {
    c.strokeStyle = rand() > 0.5 ? "#5d270818" : "#ffeedc27";
    c.lineWidth = 1 + rand() * 3;
    const y = rand() * 512;
    c.beginPath();
    c.moveTo(0, y);
    c.bezierCurveTo(100, y + rand() * 19, 400, y - rand() * 15, 512, y);
    c.stroke();
  }
  for (let i = 0; i < 512; i += 128) {
    fill("#50250844", 0, i, 512, 3);
    fill("#fff1db77", 0, i + 3, 512, 2);
  }
  tile(M.floor, "#b49983");
  for (let x = 0; x < 512; x += 128)
    for (let y = 0; y < 512; y += 128) {
      fill(["#edd5bb", "#f7e7ce", "#f2ddc7"][Math.floor(rand() * 3)], x + 1, y + 1, 126, 126);
      rect("#b87d543b", x + 6, y + 6, 116, 116, 2);
      star(x + 64, y + 64, 10, "#be896955", 4);
    }
  noise(13500);
  tile(M.rug, "#8d3026");
  for (let i = 6; i < 53; i += 8)
    rect(i % 16 === 6 ? "#ebbc70" : "#1d4445", i, i, 512 - i * 2, 512 - i * 2, 4);
  for (let i = 64; i <= 448; i += 32) for (let j = 64; j <= 448; j += 32) star(i, j, 14, "#e589536c", 4);
  for (let i = 0; i < 512; i += 32) {
    star(i + 16, 30, 11, "#ffe8a0", 4);
    star(i + 16, 482, 11, "#ffe8a0", 4);
    star(31, i + 16, 11, "#ffe8a0", 4);
    star(481, i + 16, 11, "#ffe8a0", 4);
  }
  ["#e8a152", "#19394b", "#f1c882", "#a53d27", "#ef9e56", "#24525a"].forEach((color, i) =>
    star(256, 256, 193 - i * 31, color),
  );
  noise(13000);
  tile(M.screen, "#071226");
  fill("#263951", 0, 0, 512, 45);
  for (let i = 0; i < 3; i++) circle(["#ff7643", "#ffd872", "#54ceae"][i], 24 + i * 23, 21, 6);
  c.font = "bold 31px monospace";
  c.fillStyle = "#ff9445";
  c.fillText("> ISMAIL.M", 30, 111);
  for (let y = 155; y < 470; y += 22)
    for (let x = 35 + rand() * 70; x < 350;) {
      const w = rand() * 80 + 10;
      fill(["#48e8dc", "#ffa755", "#e3efeb", "#809bff"][Math.floor(rand() * 4)], x, y, w, 8);
      x += w + 13;
    }
  tile(M.glass, "#102751");
  for (let i = 0; i <= 512; i += 32) {
    fill("#2f5876", 0, i, 512, 1);
    fill("#2f5876", i, 0, 1, 512);
  }
  c.lineWidth = 4;
  c.strokeStyle = "#50fafa";
  for (let i = 1; i <= 8; i++) {
    c.beginPath();
    c.ellipse(256, 252, 21 * i, 168, 0, 0, 7);
    c.stroke();
    c.beginPath();
    c.ellipse(256, 252, 168, 21 * i, 0, 0, 7);
    c.stroke();
  }
  tile(M.sky, "#102346");
  const grad = c.createLinearGradient(0, 0, 0, 512);
  ["#081032", "#193262", "#985181", "#ffad68", "#382f56"].forEach((col, i) =>
    grad.addColorStop([0, 0.42, 0.66, 0.8, 1][i], col),
  );
  fill(grad, 0, 0, 512, 512);
  for (let i = 0; i < 150; i++) circle("#fff4cfac", rand() * 512, rand() * 302, rand() * 1.8);
  for (let i = 0; i < 22; i++) {
    const y = 381 + rand() * 43;
    fill("#292b48", i * 24, y, 25, 512 - y);
    for (let j = 0; j < 3; j++) fill("#ffc973", i * 24 + 6, y + 11 + j * 18, 6, 8);
  }
  tile(M.labels, "#0d242e");
  c.textAlign = "center";
  ["STUDIO", "SHOP", "CODE DESK", "AI LAB", "UPSTAIRS", "ROOFTOP", "SALAM", "ISMAIL  /  MA"].forEach(
    (t, i) => {
      rect("#eebb75", 6, i * 64 + 3, 500, 58, 3);
      c.fillStyle = "#fff0c6";
      c.font = "bold 39px monospace";
      c.fillText(t, 256, i * 64 + 46);
    },
  );
  tile(M.poster, "#fab966");
  circle("#ffdf8e", 297, 163, 90);
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.moveTo(0, 512);
    for (let x = 0; x <= 512; x += 8)
      c.lineTo(x, 262 + 48 * i + 32 * Math.sin(x / 79 + i * 3) + 15 * Math.cos(x / 36));
    c.lineTo(512, 512);
    c.fillStyle = ["#d57341", "#b34a35", "#472f43", "#172f37"][i];
    c.fill();
  }
  noise(18000);
  tile(M.grass, "#478561");
  fill("#38795d", 0, 0, 256, 512);
  noise(33000, 2, 5);
  tile(M.lantern, "#562706");
  for (let x = 32; x < 512; x += 64)
    for (let y = 32; y < 512; y += 64) {
      star(x, y, 32, "#ffbd43", 8);
      star(x, y, 25, "#fff7ad", 8);
      circle(x + 32, y + 32, 9, "#ffe393");
    }
  tile(M.panels, "#b66033");
  for (let x = 0; x < 512; x += 128)
    for (let i = 0; i < 7; i++)
      rect(i % 2 ? "#6e2f17" : "#d48c4c", x + i * 6, 6 + i * 6, 128 - i * 12, 500 - i * 12, 5);
  tile(M.stone, "#eee0ce");
  noise(24000, 4, 2);
  if (craft) {
    const half = craft.width / 2;
    for (const [i, id] of [M.tile, M.plaster, M.wood, M.rug].entries()) {
      c.setTransform(ratio, 0, 0, ratio, 512 * ratio * (id % 4), 512 * ratio * Math.floor(id / 4));
      c.globalAlpha = [1, 0.46, 0.65, 1][i];
      c.drawImage(
        craft,
        (i % 2) * half + 4,
        Math.floor(i / 2) * half + 4,
        half - 8,
        half - 8,
        0,
        0,
        512,
        512,
      );
    }
    c.globalAlpha = 1;
  }
  tile(13, "#11635d");
  if (face) c.drawImage(face, 0, 0, 512, 356);
  else {
    fill("#bc7855", 0, 0, 512, 356);
    for (const x of [185, 327]) circle("#281918", x, 164, 12);
  }
  c.fillStyle = "#ffe2a2";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold 35px sans-serif";
  c.fillText(player.name.toUpperCase(), 256, 389, 435);
  c.font = "bold 93px sans-serif";
  c.fillText(player.number, 256, 461);
  return canvas;
}

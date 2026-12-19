// Adapted from the owner's Mini PC Canvas renderer. Each face has its own
// orthographic plane; a second canvas carries only the emitted light.
export const initialAngle = -36;
export const viewWidth = 540;
export const viewHeight = 390;

const half = 152;
const radius = 16;
const height = 144;
const edge = half - radius;
const { sin, cos, PI } = Math;
const pitch = 31 * PI / 180;
const sp = sin(pitch);
const cp = cos(pitch);
const top = -height * cp / 2;
const amber = "#ff692e";
const warm = "#ffad6e";

type Pen = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;

function stops(gradient: CanvasGradient, colors: readonly string[]) {
  colors.forEach((color, i) => gradient.addColorStop(i / (colors.length - 1), color));
  return gradient;
}

function gradient(ctx: Pen, x: number, y: number, w: number, h: number, ...colors: string[]) {
  return stops(ctx.createLinearGradient(x, y, x + w, y + h), colors);
}

function box(ctx: Pen, x: number, y: number, w: number, h: number, r: number | number[], color: Paint) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

function disc(ctx: Pen, x: number, y: number, r: number, color: Paint) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 2 * PI);
  ctx.fillStyle = color;
  ctx.fill();
}

function glow(ctx: Pen, x: number, y: number, r: number, color: string, strength: number) {
  ctx.save();
  ctx.globalAlpha *= strength;
  disc(ctx, x, y, r, stops(ctx.createRadialGradient(x, y, 0, x, y, r), [color, "transparent"]));
  ctx.restore();
}

function grain(ctx: Pen) {
  const tile = ctx.canvas.ownerDocument.createElement("canvas");
  tile.width = tile.height = 192;
  const pen = tile.getContext("2d");
  if (!pen) return null;

  const pixels = pen.createImageData(tile.width, tile.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = Math.random() > .5 ? 255 : 0;
    pixels.data[i + 3] = 24 * Math.random();
  }
  pen.putImageData(pixels, 0, 0);
  return ctx.createPattern(tile, "repeat");
}

function shadow(ctx: Pen, yaw: number) {
  // The broad shadow stays in screen space; the contact shadow follows the
  // projected footprint so that the base remains grounded while it turns.
  ctx.save();
  ctx.translate(4, -top + 23);
  ctx.scale(1, .34);
  disc(ctx, 0, 0, 244, stops(ctx.createRadialGradient(0, 0, 0, 0, 0, 244), [
    "#050407b8", "#07050794", "#09060940", "transparent",
  ]));
  ctx.restore();

  ctx.save();
  ctx.transform(cos(yaw), sp * sin(yaw), -sin(yaw), sp * cos(yaw), 0, -top + 6);
  ctx.shadowColor = "#030204d9";
  const { a, c } = ctx.getTransform();
  ctx.shadowBlur = 12 * Math.hypot(a, c);
  box(ctx, -half, -half, 2 * half, 2 * half, radius, "#05040798");
  ctx.restore();
}

function chassis(ctx: Pen, yaw: number, texture: CanvasPattern | null) {
  // Sample the three visible corners. The highlights follow the normals.
  const quarter = PI / 2;
  const a = yaw - Math.ceil(yaw / quarter) * quarter;
  const wide = edge * (cos(a) - sin(a));
  const near = edge * (cos(a) + sin(a));
  const metal = ctx.createLinearGradient(-wide - radius, 0, wide + radius, 0);
  const rim: [number, number][] = [];

  function corner(cx: number, cy: number, from: number, to: number) {
    for (let i = 0; i <= 28; i++) {
      const t = from + (to - from) * i / 28;
      const x = cx - radius * sin(t);
      const y = (cy + radius * cos(t)) * sp;
      rim.push([x, y]);
      const light = (at: number, width: number) => Math.exp(-(((t - at) / width) ** 2));
      const v = 51 + 36 * cos(t) + 59 * light(1.38, .21) + 68 * light(.23, .19) +
        13 * light(-.54, .7) + 85 * light(-1.48, .12) - 30 * light(-1.16, .23);
      metal.addColorStop(Math.max(0, Math.min(1, .5 + x / (2 * (wide + radius)))),
        `rgb(${v},${v + 1},${v + 5})`);
    }
  }

  corner(-wide, -near, quarter, a + quarter);
  corner(-near, wide, a + quarter, a);
  corner(wide, near, a, -quarter);
  const h = -top;

  function wall(upper: number, lower: number, fill: Paint) {
    ctx.beginPath();
    for (const [x, y] of rim) ctx.lineTo(x, y + upper);
    for (let i = rim.length - 1; i >= 0; i--) ctx.lineTo(rim[i][0], rim[i][1] + lower);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  ctx.save();
  wall(h - 2, h + 4, "#090a0d");
  wall(h - 3, h + 1, "#454649");
  wall(-h, h, metal);
  ctx.clip();
  const extent = (wide + radius) * sp + h;
  ctx.fillStyle = gradient(ctx, -60, -extent * .65, 50, extent * 1.65,
    "#e1e6ff35", "#e7f0ff16", "#1316214a", "#08080b8f", "#08080bba");
  ctx.fillRect(-240, -210, 480, 420);
  if (texture) {
    ctx.scale(.54, .54);
    ctx.fillStyle = texture;
    ctx.fillRect(-460, -400, 920, 800);
  }
  ctx.restore();
  wall(h - 1.4, h, "#fff2");
  wall(-h, -h + 3, "#ffffff66");
  wall(-h + 4, -h + 5, "#03050a55");
}

function inscription(ctx: Pen, text: string, x: number, y: number) {
  ctx.font = "bold 7px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#111318ad";
  ctx.fillText(text, x, y);
}

function power(ctx: Pen) {
  ctx.save();
  ctx.translate(-82, 91);
  glow(ctx, 0, 3, 26, "#05060a", .66);
  disc(ctx, 0, 0, 18.5, gradient(ctx, 2, -16, -5, 33, "#17171a", "#515157", "#e6e9f1"));
  disc(ctx, 0, 0, 17.4, "#16171a");
  disc(ctx, 0, -.5, 15.8, gradient(ctx, -13, -10, 23, 21, "#fff", "#55575c", "#22242a", "#a9acb6"));
  disc(ctx, 0, -1.6, 14.4, gradient(ctx, 5, -12, -9, 23, "#a9acb4", "#555760", "#333741"));
  glow(ctx, 0, -1, 25, amber, .22);
  disc(ctx, 0, -1, 9.5, "#4e271b");
  disc(ctx, 0, -1, 8.6, amber);
  disc(ctx, 0, -1, 7.7, "#ffd2a9");
  disc(ctx, 0, -1, 5.9, "#401d12");
  ctx.restore();
}

function socket(ctx: Pen, x: number, y: number, w: number, h: number, r: number) {
  box(ctx, x - 1.5, y - 1, w + 3, h + 3, r + 1,
    gradient(ctx, x, y, 0, h + 1, "#16181c", "#797c82", "#c1c3c6"));
  box(ctx, x, y, w, h, r, "#030406");
}

function side(ctx: Pen, led: Pen, usb: boolean) {
  for (const pen of [ctx, led]) {
    pen.save();
    pen.transform(1, 0, usb ? .47 : -.47, 1, usb ? -19 : 19, 0);
  }
  const vent = gradient(led, 0, 31, 0, 22, "#351108", warm, amber, "#4b170b");
  for (let i = 0; i < 14; i++) {
    const x = i * 14 - 95;
    socket(ctx, x, 30, 8, 24, 4);
    glow(led, x + 5, 42, 26, amber, .24);
    box(led, x + 1.2, 31.7, 6, 21.3, 3, vent);
    box(led, x + 3, 36, 3.5, 16, 2, "#ffc5a35c");
  }
  ctx.restore();
  led.restore();

  for (const x of [-74, 0, 74]) {
    if (usb) {
      socket(ctx, x - 24, 82, 48, 22, 2);
      box(ctx, x - 21, 86, 42, 15, 1, "#17181d");
      box(ctx, x - 20, 86, 40, 13, 1, "#020408");
      box(ctx, x - 18, 92, 36, 6, .7, "#11489a");
      box(ctx, x - 18, 93, 36, 1.6, .5, "#2479db");
      for (let i = 0; i < 4; i++) box(ctx, x - 12 + i * 7, 91, 3, 3, .3, "#101c39");
      inscription(ctx, "SS ⎯", x, 118);
    } else {
      const dp = x === -74;
      socket(ctx, x - 26, 83, 52, 20, 2);
      box(ctx, x - 23, 85, 46, 16, 2, "#23252a");
      box(ctx, x - 21, 86, 42, 14, [dp ? 1 : 7, 7, 1, 1], "#020205");
      box(ctx, x - 15, 92, 30, 3, .5, "#49484a");
      for (let i = 0; i < 12; i++) box(ctx, x - 14 + i * 2.4, 92, 1.2, 1.6, 0, "#b39765");
      inscription(ctx, dp ? "DP" : "HDMI", x, 118);
    }
  }
}

function back(ctx: Pen) {
  socket(ctx, -96, 25, 192, 25, 7);
  for (let i = -10; i <= 10; i++) {
    const x = i * 8.6;
    box(ctx, x - 2, 25, 4, 25, 1, gradient(ctx, x - 2, 0, 4, 0, "#424448", "#91939a", "#26292c"));
  }
  for (const x of [-36, 36]) {
    socket(ctx, x - 30, 76, 60, 48, 2);
    box(ctx, x - 28, 79, 56, 44, 1, "#26272a");
    box(ctx, x - 25, 85, 50, 33, 1, "#060607");
    box(ctx, x - 10, 78, 20, 13, 1, "#060607");
    box(ctx, x - 28, 121, 56, 2, 0, "#d2d3d5");
    for (let i = 0; i < 8; i++) box(ctx, x - 17 + 4.5 * i, 110, 2, 7, .5, "#d2b178");
    box(ctx, x - 25, 80, 8, 3, 0, "#b88f3f");
    box(ctx, x + 17, 80, 8, 3, 0, "#3b9854");
    inscription(ctx, "LAN", x, 136);
  }
  socket(ctx, -104, 72, 21, 21, 11);
  disc(ctx, -93.5, 82, 8, "#17191d");
  disc(ctx, -93.5, 82, 7, "#020206");
  inscription(ctx, "AUDIO", -93, 107);
  socket(ctx, 76, 75, 35, 13, 7);
  box(ctx, 82, 81, 23, 2, 1, "#76777b");
  inscription(ctx, "DC IN", 93, 104);
}

function lid(ctx: Pen, led: Pen, yaw: number, logo: Path2D, lit: boolean) {
  const shell = (inset: number, color: Paint) => {
    const d = half - inset;
    box(ctx, -d, -d, 2 * d, 2 * d, radius - inset, color);
  };
  shell(0, gradient(ctx, -145, -134, 284, 256, "#fafbff", "#656773", "#e7e8eb", "#fff", "#858690", "#f7f8ff"));
  shell(2, "#f5f7ff");
  shell(3, "#08080a");
  shell(4, gradient(ctx, -115, -135, 205, 292, "#454650", "#08090e", "#020203", "#1a1b20"));
  shell(5.2, "#07070a");
  ctx.save();
  ctx.clip();
  // The moving reflection is projected onto the glass with the rest of the lid.
  const dx = cos(yaw + .21);
  const dy = -sin(yaw + .21);
  const sheen = ctx.createLinearGradient(-220 * dx, -220 * dy, 220 * dx, 220 * dy);
  const reflections: [number, string][] = [
    [0, "#14161b"], [.19, "#27292e"], [.445, "#0b0b0e"], [.45, "#070709"],
    [.74, "#050507"], [.93, "#191a20"], [1, "#4a4b50"],
  ];
  for (const [position, color] of reflections) sheen.addColorStop(position, color);
  ctx.fillStyle = sheen;
  ctx.fillRect(-half, -half, 304, 304);
  glow(ctx, -139, -115, 200, "#d8dfff", .09);
  ctx.restore();
  ctx.fillStyle = "#f3f4f6";
  ctx.font = "900 17px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AIOEXPC", 0, 124);
  ctx.fillStyle = "#ffffff0c";
  ctx.fill(logo);
  ctx.strokeStyle = "#ffffff16";
  ctx.stroke(logo);

  if (!lit) return;
  for (const t of [-.5, 0, .5]) {
    glow(led, t * 157, t * 150, 88, amber, .21);
    glow(led, t * 157, -t * 150, 80, amber, .14);
  }
  led.save();
  led.clip(logo);
  led.fillStyle = gradient(led, -106, -47, 214, 80, "#ff4f22", amber, warm, amber, "#ff4f22");
  led.globalAlpha = .42;
  led.fill(logo);
  led.globalAlpha = 1;
  for (let y = -101; y < 91; y += 3.3) led.fillRect(-102, y, 204, 2.45);
  led.restore();
}

export function createMiniPCRenderer(body: HTMLCanvasElement, light: HTMLCanvasElement) {
  const ctx = body.getContext("2d");
  const led = light.getContext("2d");
  if (!ctx || !led) return null;

  const texture = grain(ctx);
  const logo = new Path2D("M-97-101H-44L5-29 63-101H97L21-6 97 91H43L-10 18 -66 91H-99L-26-5Z");
  const pens = [ctx, led];

  return (angle: number, lit: boolean, width: number, viewportHeight: number) => {
    if (!width || !viewportHeight) return;
    const density = Math.min(3, Math.max(1.5, window.devicePixelRatio || 1));
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(viewportHeight * density);
    const yaw = angle * PI / 180;
    const scale = Math.min(pixelWidth / viewWidth, pixelHeight / viewHeight) * 1.06;
    for (const pen of pens) {
      if (pen.canvas.width !== pixelWidth || pen.canvas.height !== pixelHeight) {
        pen.canvas.width = pixelWidth;
        pen.canvas.height = pixelHeight;
      }
      pen.resetTransform();
      pen.clearRect(0, 0, pixelWidth, pixelHeight);
      pen.setTransform(scale, 0, 0, scale, pixelWidth / 2, pixelHeight * (190 / viewHeight));
    }

    shadow(ctx, yaw);
    chassis(ctx, yaw, texture);
    for (const [i, offset] of [0, 90, 180, 270].entries()) {
      const a = yaw + offset * PI / 180;
      if (cos(a) <= .002) continue;

      if (i === 1 || i === 3) {
        led.save();
        led.transform(cos(a), sp * sin(a), -sin(a), sp * cos(a), -half * sin(a), -top + half * sp * cos(a));
        led.beginPath();
        led.rect(-half, 0, 2 * half, 70);
        led.clip();
        led.scale(1, .6);
        for (const x of [-72, 0, 72]) glow(led, x, 0, 94, amber, .21);
        led.restore();
      }

      for (const pen of pens) {
        pen.save();
        pen.transform(cos(a), sp * sin(a), 0, cp, -half * sin(a), top + half * sp * cos(a));
      }
      if (i === 0) power(ctx);
      else if (i === 2) back(ctx);
      else side(ctx, led, i === 1);
      for (const pen of pens) pen.restore();
    }

    for (const pen of pens) pen.transform(cos(yaw), sp * sin(yaw), -sin(yaw), sp * cos(yaw), 0, top);
    lid(ctx, led, yaw, logo, lit);
  };
}

import Phaser from "phaser";
import { EventBus } from "./EventBus";

const TILE = 32;
const MAP_W = 40;
const MAP_H = 20;
const SIDEBAR_PX = 240; // sidebar width in pixels, used to offset camera

const BUILDINGS = [
  { id: "about", label: "About", tx: 10, ty: 4, kind: "cottage" },
  { id: "experience", label: "Experience", tx: 22, ty: 3, kind: "office" },
  { id: "education", label: "Education", tx: 32, ty: 4, kind: "school" },
  {
    id: "certifications",
    label: "Certifications",
    tx: 10,
    ty: 12,
    kind: "scroll",
  },
  { id: "projects", label: "Projects", tx: 22, ty: 12, kind: "workshop" },
  { id: "skills", label: "Skills", tx: 32, ty: 12, kind: "barn" },
  { id: "testimonials", label: "Testimonials", tx: 16, ty: 17, kind: "hut" },
  { id: "contact", label: "Contact", tx: 28, ty: 17, kind: "mailbox" },
];

// terrain map: 0=grass, 1=path, 2=water, 3=flower
function buildTerrain() {
  const grid = [];
  for (let y = 0; y < MAP_H; y++) {
    const row = [];
    for (let x = 0; x < MAP_W; x++) {
      row.push(0);
    }
    grid.push(row);
  }
  // water pond top-right corner
  for (let y = 0; y < 3; y++) {
    for (let x = MAP_W - 4; x < MAP_W; x++) {
      grid[y][x] = 2;
    }
  }
  // horizontal main paths connecting buildings rows
  for (let x = 2; x < MAP_W - 2; x++) {
    grid[6][x] = 1;
    grid[14][x] = 1;
  }
  // vertical spine path
  for (let y = 2; y < MAP_H - 1; y++) {
    grid[y][13] = 1;
    grid[y][14] = 1;
  }
  // building approach paths (square in front of each building)
  BUILDINGS.forEach((b) => {
    for (let dy = 2; dy <= 3; dy++) {
      for (let dx = 0; dx < 3; dx++) {
        const px = b.tx + dx;
        const py = b.ty + dy;
        if (py < MAP_H && px < MAP_W) grid[py][px] = 1;
      }
    }
  });
  // scatter flowers on grass
  const flowerSeeds = [
    [3, 8],
    [7, 9],
    [10, 7],
    [18, 8],
    [21, 9],
    [25, 8],
    [4, 16],
    [8, 15],
    [11, 15],
    [16, 16],
    [22, 15],
    [25, 16],
    [2, 10],
    [26, 10],
    [1, 6],
    [12, 18],
  ];
  flowerSeeds.forEach(([x, y]) => {
    if (grid[y] && grid[y][x] === 0) grid[y][x] = 3;
  });
  return grid;
}

export default class TownScene extends Phaser.Scene {
  constructor() {
    super("TownScene");
    this.player = null;
    this.cursors = null;
    this.wasd = null;
    this.targetTile = null;
    this.buildingSprites = [];
    this.terrain = null;
    this.locked = false;
  }

  preload() {
    this.generateTextures();
  }

  /* ============================================================ */
  /*  PROCEDURAL PIXEL ART — generate every texture in code        */
  /* ============================================================ */
  generateTextures() {
    // ----- terrain tiles -----
    this.makeGrassTile();
    this.makePathTile();
    this.makeWaterTile();
    this.makeFlowerTile();
    // ----- building sprites -----
    this.makeBuilding("cottage");
    this.makeBuilding("office");
    this.makeBuilding("school");
    this.makeBuilding("scroll");
    this.makeBuilding("workshop");
    this.makeBuilding("barn");
    this.makeBuilding("hut");
    this.makeBuilding("mailbox");
    // ----- player frames -----
    this.makePlayerFrames();
    // ----- decor -----
    this.makeTree();
    this.makeRock();
    this.makeSignpost();
  }

  // helper: draw a pixel into a graphics object
  px(g, x, y, color, w = 1, h = 1) {
    g.fillStyle(color, 1);
    g.fillRect(x, y, w, h);
  }

  makeGrassTile() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    // base
    g.fillStyle(0x7fb069, 1);
    g.fillRect(0, 0, TILE, TILE);
    // darker speckles
    const dark = 0x6ba055;
    const tufts = [
      [2, 4],
      [8, 2],
      [14, 6],
      [22, 3],
      [26, 8],
      [4, 12],
      [10, 14],
      [18, 12],
      [24, 16],
      [3, 20],
      [12, 22],
      [20, 24],
      [6, 28],
      [28, 26],
    ];
    tufts.forEach(([x, y]) => this.px(g, x, y, dark, 2, 1));
    // tiny highlights
    const light = 0x8fc079;
    [
      [6, 8],
      [16, 18],
      [24, 6],
      [10, 26],
    ].forEach(([x, y]) => this.px(g, x, y, light, 1, 1));
    g.generateTexture("tile_grass", TILE, TILE);
    g.destroy();
  }

  makePathTile() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    // dirt base
    g.fillStyle(0xd4b483, 1);
    g.fillRect(0, 0, TILE, TILE);
    // pebbles
    const stone = 0xb89968;
    [
      [4, 6],
      [12, 4],
      [20, 8],
      [26, 14],
      [8, 18],
      [16, 22],
      [24, 26],
      [6, 28],
    ].forEach(([x, y]) => this.px(g, x, y, stone, 2, 2));
    // lighter sand specks
    const light = 0xe4c89a;
    [
      [10, 12],
      [18, 16],
      [22, 6],
      [4, 22],
      [14, 28],
    ].forEach(([x, y]) => this.px(g, x, y, light, 1, 1));
    g.generateTexture("tile_path", TILE, TILE);
    g.destroy();
  }

  makeWaterTile() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x4a90b8, 1);
    g.fillRect(0, 0, TILE, TILE);
    // wave highlights
    const wave = 0x6fb0d4;
    g.fillStyle(wave, 1);
    g.fillRect(2, 6, 8, 1);
    g.fillRect(14, 10, 10, 1);
    g.fillRect(4, 18, 6, 1);
    g.fillRect(18, 22, 10, 1);
    g.fillRect(8, 26, 4, 1);
    // deep speckles
    const deep = 0x356d8d;
    [
      [6, 12],
      [20, 16],
      [12, 24],
      [26, 4],
    ].forEach(([x, y]) => this.px(g, x, y, deep, 1, 1));
    g.generateTexture("tile_water", TILE, TILE);
    g.destroy();
  }

  makeFlowerTile() {
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    // grass background
    g.fillStyle(0x7fb069, 1);
    g.fillRect(0, 0, TILE, TILE);
    const dark = 0x6ba055;
    [
      [2, 4],
      [22, 3],
      [4, 24],
    ].forEach(([x, y]) => this.px(g, x, y, dark, 2, 1));
    // flower cluster center
    const cx = 14,
      cy = 14;
    // pink flower
    g.fillStyle(0xe89cb8, 1);
    g.fillRect(cx, cy, 4, 4);
    g.fillStyle(0xc47896, 1);
    g.fillRect(cx, cy, 1, 1);
    g.fillRect(cx + 3, cy + 3, 1, 1);
    g.fillStyle(0xf4d35e, 1);
    g.fillRect(cx + 1, cy + 1, 2, 2);
    // yellow flower
    g.fillStyle(0xf4d35e, 1);
    g.fillRect(6, 18, 3, 3);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(7, 19, 1, 1);
    // stems
    g.fillStyle(0x4a7c3a, 1);
    g.fillRect(15, 18, 1, 4);
    g.fillRect(7, 21, 1, 3);
    g.generateTexture("tile_flower", TILE, TILE);
    g.destroy();
  }

  /* -------- BUILDINGS (96x96 sprites, 3x3 tiles) -------- */
  makeBuilding(kind) {
    const W = 96,
      H = 96;
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    switch (kind) {
      case "cottage":
        this.drawCottage(g, W, H);
        break;
      case "office":
        this.drawOffice(g, W, H);
        break;
      case "school":
        this.drawSchool(g, W, H);
        break;
      case "scroll":
        this.drawScrollHouse(g, W, H);
        break;
      case "workshop":
        this.drawWorkshop(g, W, H);
        break;
      case "barn":
        this.drawBarn(g, W, H);
        break;
      case "hut":
        this.drawHut(g, W, H);
        break;
      case "mailbox":
        this.drawMailbox(g, W, H);
        break;
    }
    g.generateTexture(`b_${kind}`, W, H);
    g.destroy();
  }

  drawCottage(g, W, H) {
    // roof triangle (filled triangle)
    g.fillStyle(0xa0522d, 1);
    g.fillTriangle(8, 36, 48, 8, 88, 36);
    g.fillStyle(0xc4664a, 1);
    g.fillTriangle(14, 36, 48, 14, 82, 36);
    // chimney
    g.fillStyle(0x6b3410, 1);
    g.fillRect(66, 14, 8, 16);
    g.fillStyle(0x8b4423, 1);
    g.fillRect(64, 14, 12, 4);
    // walls
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(14, 36, 68, 52);
    // timber frame
    g.fillStyle(0x6b3410, 1);
    g.fillRect(14, 36, 6, 52);
    g.fillRect(76, 36, 6, 52);
    g.fillRect(14, 56, 68, 4);
    g.fillRect(14, 84, 68, 4);
    // diagonal timbers
    g.fillStyle(0x6b3410, 1);
    for (let i = 0; i < 16; i++) {
      g.fillRect(20 + i * 2, 38 + i, 2, 2);
      g.fillRect(76 - i * 2, 38 + i, 2, 2);
    }
    // door
    g.fillStyle(0x6b3410, 1);
    g.fillRect(40, 64, 16, 24);
    g.fillStyle(0x4a2810, 1);
    g.fillRect(40, 64, 16, 4);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(52, 76, 2, 2);
    // windows
    g.fillStyle(0x4a90b8, 1);
    g.fillRect(22, 64, 12, 12);
    g.fillRect(62, 64, 12, 12);
    g.fillStyle(0x3d2817, 1);
    g.fillRect(27, 64, 2, 12);
    g.fillRect(22, 69, 12, 2);
    g.fillRect(67, 64, 2, 12);
    g.fillRect(62, 69, 12, 2);
    // heart sign on roof
    g.fillStyle(0xc0392b, 1);
    g.fillRect(44, 22, 8, 4);
    g.fillRect(42, 24, 12, 4);
    g.fillRect(44, 28, 8, 4);
    g.fillRect(46, 32, 4, 2);
  }

  drawOffice(g, W, H) {
    // flat roof
    g.fillStyle(0x3d2817, 1);
    g.fillRect(8, 18, 80, 10);
    g.fillStyle(0x5a3a1f, 1);
    g.fillRect(10, 14, 76, 4);
    // walls
    g.fillStyle(0xb8c4d4, 1);
    g.fillRect(12, 28, 72, 60);
    // window grid
    const winCol = 0x4a90b8;
    const litCol = 0xf4d35e;
    const wins = [
      [18, 34, winCol],
      [36, 34, litCol],
      [54, 34, winCol],
      [72, 34, winCol],
      [18, 50, litCol],
      [36, 50, winCol],
      [54, 50, winCol],
      [72, 50, litCol],
      [18, 66, winCol],
      [36, 66, winCol],
      [54, 66, litCol],
      [72, 66, winCol],
    ];
    wins.forEach(([x, y, c]) => {
      g.fillStyle(c, 1);
      g.fillRect(x, y, 10, 10);
      g.fillStyle(0x3d2817, 1);
      g.fillRect(x, y + 4, 10, 1);
      g.fillRect(x + 4, y, 1, 10);
    });
    // door
    g.fillStyle(0x3d2817, 1);
    g.fillRect(42, 76, 12, 12);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(50, 82, 2, 2);
  }

  drawSchool(g, W, H) {
    // bell tower
    g.fillStyle(0x8b1e10, 1);
    g.fillTriangle(38, 12, 48, 0, 58, 12);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(46, 2, 4, 4);
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(40, 12, 16, 16);
    g.fillStyle(0x3d2817, 1);
    g.fillRect(44, 18, 8, 8);
    // main roof
    g.fillStyle(0x8b1e10, 1);
    g.fillTriangle(4, 36, 48, 14, 92, 36);
    g.fillStyle(0xc0392b, 1);
    g.fillTriangle(10, 36, 48, 20, 86, 36);
    // walls
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(8, 36, 80, 52);
    // columns
    g.fillStyle(0xd4c8a0, 1);
    [12, 28, 60, 76].forEach((x) => g.fillRect(x, 40, 6, 48));
    g.fillStyle(0x3d2817, 1);
    [12, 28, 60, 76].forEach((x) => {
      g.fillRect(x, 40, 6, 2);
      g.fillRect(x, 86, 6, 2);
    });
    // clock
    g.fillStyle(0xfff8e0, 1);
    g.fillRect(38, 44, 20, 20);
    g.fillStyle(0x3d2817, 1);
    g.fillRect(38, 44, 20, 2);
    g.fillRect(38, 62, 20, 2);
    g.fillRect(38, 44, 2, 20);
    g.fillRect(56, 44, 2, 20);
    g.fillRect(46, 52, 6, 4);
    g.fillStyle(0xc0392b, 1);
    g.fillRect(47, 53, 2, 1);
    // door
    g.fillStyle(0x6b3410, 1);
    g.fillRect(40, 70, 16, 18);
    g.fillStyle(0x3d2817, 1);
    g.fillRect(40, 70, 16, 3);
  }

  drawScrollHouse(g, W, H) {
    // roof
    g.fillStyle(0x6b3410, 1);
    g.fillTriangle(10, 30, 48, 8, 86, 30);
    g.fillStyle(0x8b5a3c, 1);
    g.fillTriangle(16, 30, 48, 14, 80, 30);
    // walls
    g.fillStyle(0xf4d35e, 1);
    g.fillRect(12, 30, 72, 58);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(12, 30, 72, 4);
    g.fillRect(12, 84, 72, 4);
    // scroll on wall
    g.fillStyle(0x8b5a3c, 1);
    g.fillRect(22, 42, 4, 30);
    g.fillRect(70, 42, 4, 30);
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(26, 42, 44, 30);
    // scroll text lines
    g.fillStyle(0x3d2817, 1);
    g.fillRect(30, 48, 30, 2);
    g.fillRect(30, 54, 36, 2);
    g.fillRect(30, 60, 24, 2);
    g.fillRect(30, 66, 32, 2);
    // wax seal
    g.fillStyle(0xc0392b, 1);
    g.fillRect(44, 74, 8, 8);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(46, 76, 4, 4);
    // door
    g.fillStyle(0x6b3410, 1);
    g.fillRect(44, 80, 8, 8);
  }

  drawWorkshop(g, W, H) {
    // angled roof
    g.fillStyle(0x3d2817, 1);
    g.fillTriangle(0, 38, 48, 12, 96, 38);
    g.fillStyle(0x5a3a1f, 1);
    g.fillTriangle(8, 38, 48, 18, 88, 38);
    // wooden walls
    g.fillStyle(0x8b5a3c, 1);
    g.fillRect(8, 38, 80, 50);
    // wood planks horizontal lines
    g.fillStyle(0x6b3410, 1);
    g.fillRect(8, 50, 80, 2);
    g.fillRect(8, 64, 80, 2);
    g.fillRect(8, 78, 80, 2);
    // small windows
    g.fillStyle(0xf4d35e, 1);
    g.fillRect(14, 42, 10, 6);
    g.fillRect(72, 42, 10, 6);
    g.fillStyle(0x3d2817, 1);
    g.fillRect(18, 42, 2, 6);
    g.fillRect(76, 42, 2, 6);
    // big workshop opening
    g.fillStyle(0x2c1810, 1);
    g.fillRect(30, 52, 36, 36);
    g.fillStyle(0x4a90b8, 1);
    g.fillRect(32, 54, 32, 6);
    // tools in workshop
    g.fillStyle(0xd4a017, 1);
    g.fillRect(38, 72, 2, 14);
    g.fillStyle(0xa0a0a0, 1);
    g.fillRect(36, 70, 6, 4);
    g.fillRect(54, 76, 8, 4);
    g.fillRect(54, 76, 2, 12);
  }

  drawBarn(g, W, H) {
    // gambrel roof
    g.fillStyle(0xc0392b, 1);
    g.fillTriangle(2, 40, 48, 12, 94, 40);
    g.fillStyle(0xe85a4d, 1);
    g.fillTriangle(10, 40, 48, 20, 86, 40);
    // walls
    g.fillStyle(0xa0522d, 1);
    g.fillRect(8, 40, 80, 48);
    g.fillStyle(0x8b4423, 1);
    g.fillRect(8, 40, 80, 4);
    // big white barn doors
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(34, 52, 28, 36);
    g.fillStyle(0xd4c8a0, 1);
    g.fillRect(34, 52, 28, 4);
    g.fillStyle(0x8b5a3c, 1);
    g.fillRect(47, 52, 2, 36);
    // X pattern on doors
    g.fillStyle(0x8b5a3c, 1);
    g.fillRect(34, 54, 28, 2);
    g.fillRect(34, 86, 28, 2);
    // star on hayloft
    g.fillStyle(0xf4d35e, 1);
    g.fillTriangle(48, 22, 42, 36, 54, 36);
    g.fillTriangle(48, 32, 38, 26, 58, 26);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(46, 28, 4, 4);
  }

  drawHut(g, W, H) {
    // rounded green roof
    g.fillStyle(0x4a7c3a, 1);
    g.fillRect(8, 32, 80, 12);
    g.fillStyle(0x6fa356, 1);
    g.fillRect(14, 26, 68, 6);
    g.fillRect(20, 20, 56, 6);
    g.fillRect(28, 14, 40, 6);
    // walls pink
    g.fillStyle(0xe89cb8, 1);
    g.fillRect(10, 44, 76, 44);
    g.fillStyle(0xc47896, 1);
    g.fillRect(10, 44, 76, 4);
    // big window like speech bubble
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(16, 52, 64, 22);
    // dialog dots
    g.fillStyle(0x3d2817, 1);
    g.fillRect(24, 60, 4, 4);
    g.fillRect(36, 60, 4, 4);
    g.fillRect(48, 60, 4, 4);
    g.fillRect(60, 60, 4, 4);
    g.fillRect(20, 68, 56, 2);
    // door
    g.fillStyle(0x6b3410, 1);
    g.fillRect(42, 76, 12, 12);
  }

  drawMailbox(g, W, H) {
    // roof
    g.fillStyle(0x4a7c3a, 1);
    g.fillTriangle(10, 32, 48, 10, 86, 32);
    g.fillStyle(0x6fa356, 1);
    g.fillTriangle(16, 32, 48, 16, 80, 32);
    // walls
    g.fillStyle(0xc19a6b, 1);
    g.fillRect(12, 32, 72, 56);
    g.fillStyle(0x8b6f47, 1);
    g.fillRect(12, 32, 72, 4);
    // mailbox front
    g.fillStyle(0xc0392b, 1);
    g.fillRect(28, 46, 40, 28);
    g.fillStyle(0x8b1e10, 1);
    g.fillRect(28, 46, 40, 4);
    // mail slot
    g.fillStyle(0x3d2817, 1);
    g.fillRect(34, 54, 28, 6);
    // envelope peeking
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(36, 56, 24, 4);
    g.fillStyle(0x3d2817, 1);
    g.fillRect(36, 56, 12, 1);
    g.fillRect(60, 56, 1, 4);
    // flag
    g.fillStyle(0x3d2817, 1);
    g.fillRect(70, 36, 2, 16);
    g.fillStyle(0xd4a017, 1);
    g.fillRect(72, 36, 10, 6);
    // door
    g.fillStyle(0x6b3410, 1);
    g.fillRect(42, 76, 12, 12);
  }

  /* -------- PLAYER (4 directions, 2 walk frames each) -------- */
  makePlayerFrames() {
    const W = 32,
      H = 32;
    const dirs = ["down", "up", "left", "right"];
    dirs.forEach((dir) => {
      for (let frame = 0; frame < 2; frame++) {
        const g = this.make.graphics({ x: 0, y: 0, add: false });
        this.drawPlayerFrame(g, dir, frame);
        g.generateTexture(`player_${dir}_${frame}`, W, H);
        g.destroy();
      }
    });
  }

  drawPlayerFrame(g, dir, frame) {
    // baseline at y=32; sprite is 32x32, character ~12 wide
    const cx = 16; // center x
    const skin = 0xf4c8a0;
    const hair = 0x1a1a1a;
    const shirt = 0x1a1a1a;
    const shirtH = 0x2c2c2c;
    const pants = 0x3d2817;
    const shoe = 0x1a1a1a;
    const lens = 0xb8d8e8;
    const frame2 = 0x2c2c2c;

    const legOffset = frame === 0 ? 0 : 1;

    if (dir === "down") {
      // hair back
      g.fillStyle(hair, 1);
      g.fillRect(cx - 6, 6, 12, 6);
      // face
      g.fillStyle(skin, 1);
      g.fillRect(cx - 4, 8, 8, 8);
      // hair fringe
      g.fillStyle(hair, 1);
      g.fillRect(cx - 4, 8, 8, 3);
      // glasses
      g.fillStyle(frame2, 1);
      g.fillRect(cx - 4, 12, 3, 2);
      g.fillRect(cx + 1, 12, 3, 2);
      g.fillRect(cx - 1, 12, 2, 1);
      g.fillStyle(lens, 1);
      g.fillRect(cx - 3, 13, 1, 1);
      g.fillRect(cx + 2, 13, 1, 1);
      // mouth
      g.fillStyle(0xa0522d, 1);
      g.fillRect(cx - 1, 15, 2, 1);
      // neck
      g.fillStyle(skin, 1);
      g.fillRect(cx - 2, 16, 4, 1);
      // shirt
      g.fillStyle(shirt, 1);
      g.fillRect(cx - 6, 17, 12, 6);
      g.fillStyle(shirtH, 1);
      g.fillRect(cx - 5, 17, 10, 1);
      // arms
      g.fillStyle(skin, 1);
      g.fillRect(cx - 7, 19, 1, 4);
      g.fillRect(cx + 6, 19, 1, 4);
      // pants split
      g.fillStyle(pants, 1);
      g.fillRect(cx - 5, 23, 4, 6);
      g.fillRect(cx + 1, 23, 4, 6);
      // shoes alternating
      g.fillStyle(shoe, 1);
      g.fillRect(cx - 5, 29 - legOffset, 4, 2);
      g.fillRect(cx + 1, 29 + legOffset, 4, 2);
    } else if (dir === "up") {
      // back of head all hair
      g.fillStyle(hair, 1);
      g.fillRect(cx - 6, 6, 12, 10);
      // a little neck skin
      g.fillStyle(skin, 1);
      g.fillRect(cx - 2, 16, 4, 1);
      // shirt
      g.fillStyle(shirt, 1);
      g.fillRect(cx - 6, 17, 12, 6);
      g.fillStyle(shirtH, 1);
      g.fillRect(cx - 5, 22, 10, 1);
      // arms
      g.fillStyle(skin, 1);
      g.fillRect(cx - 7, 19, 1, 4);
      g.fillRect(cx + 6, 19, 1, 4);
      // pants
      g.fillStyle(pants, 1);
      g.fillRect(cx - 5, 23, 4, 6);
      g.fillRect(cx + 1, 23, 4, 6);
      // shoes
      g.fillStyle(shoe, 1);
      g.fillRect(cx - 5, 29 - legOffset, 4, 2);
      g.fillRect(cx + 1, 29 + legOffset, 4, 2);
    } else if (dir === "left" || dir === "right") {
      const flip = dir === "left" ? -1 : 1;
      const ox = dir === "left" ? cx + 3 : cx - 4;
      // face profile
      g.fillStyle(hair, 1);
      g.fillRect(cx - 4, 6, 8, 5);
      g.fillStyle(skin, 1);
      g.fillRect(cx - 3, 9, 6, 7);
      g.fillStyle(hair, 1);
      g.fillRect(cx - 3, 9, 6, 2);
      // single glasses lens visible
      g.fillStyle(frame2, 1);
      if (dir === "right") {
        g.fillRect(cx + 1, 12, 3, 2);
        g.fillStyle(lens, 1);
        g.fillRect(cx + 2, 13, 1, 1);
      } else {
        g.fillRect(cx - 4, 12, 3, 2);
        g.fillStyle(lens, 1);
        g.fillRect(cx - 3, 13, 1, 1);
      }
      // mouth dot
      g.fillStyle(0xa0522d, 1);
      if (dir === "right") g.fillRect(cx + 2, 15, 1, 1);
      else g.fillRect(cx - 3, 15, 1, 1);
      // neck
      g.fillStyle(skin, 1);
      g.fillRect(cx - 1, 16, 3, 1);
      // shirt narrower side view
      g.fillStyle(shirt, 1);
      g.fillRect(cx - 4, 17, 8, 6);
      // visible arm swinging
      g.fillStyle(skin, 1);
      const armX = dir === "right" ? cx + 4 : cx - 5;
      g.fillRect(armX, 19 + (frame === 0 ? 0 : -1), 1, 4);
      // pants
      g.fillStyle(pants, 1);
      g.fillRect(cx - 4, 23, 8, 6);
      // legs alternating
      g.fillStyle(shoe, 1);
      g.fillRect(cx - 4, 29 - legOffset, 3, 2);
      g.fillRect(cx + 1, 29 + legOffset, 3, 2);
    }
  }

  /* -------- DECOR -------- */
  makeTree() {
    const W = 48,
      H = 64;
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    // trunk
    g.fillStyle(0x6b3410, 1);
    g.fillRect(20, 44, 8, 18);
    g.fillStyle(0x4a2810, 1);
    g.fillRect(20, 44, 2, 18);
    // canopy
    g.fillStyle(0x4a7c3a, 1);
    g.fillRect(8, 16, 32, 28);
    g.fillRect(4, 22, 40, 16);
    g.fillRect(12, 10, 24, 8);
    // highlights
    g.fillStyle(0x6fa356, 1);
    g.fillRect(14, 18, 8, 4);
    g.fillRect(26, 24, 6, 4);
    g.fillRect(10, 30, 6, 4);
    // darker shadow
    g.fillStyle(0x355a2a, 1);
    g.fillRect(32, 34, 8, 8);
    g.fillRect(6, 36, 6, 4);
    g.generateTexture("tree", W, H);
    g.destroy();
  }

  makeRock() {
    const W = 32,
      H = 24;
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x8a8a8a, 1);
    g.fillRect(6, 10, 20, 12);
    g.fillRect(10, 6, 12, 6);
    g.fillStyle(0xa8a8a8, 1);
    g.fillRect(8, 8, 6, 4);
    g.fillRect(14, 12, 4, 2);
    g.fillStyle(0x5a5a5a, 1);
    g.fillRect(6, 20, 20, 2);
    g.generateTexture("rock", W, H);
    g.destroy();
  }

  makeSignpost() {
    const W = 24,
      H = 32;
    const g = this.make.graphics({ x: 0, y: 0, add: false });
    g.fillStyle(0x6b3410, 1);
    g.fillRect(10, 12, 4, 20);
    g.fillStyle(0x8b5a3c, 1);
    g.fillRect(4, 4, 16, 10);
    g.fillStyle(0x4a2810, 1);
    g.fillRect(4, 4, 16, 1);
    g.fillRect(4, 13, 16, 1);
    g.fillStyle(0xf4e8c1, 1);
    g.fillRect(8, 8, 8, 2);
    g.generateTexture("signpost", W, H);
    g.destroy();
  }

  /* ============================================================ */
  /*  SCENE CREATE                                                 */
  /* ============================================================ */
  create() {
    this.terrain = buildTerrain();

    // draw terrain
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const t = this.terrain[y][x];
        let key = "tile_grass";
        if (t === 1) key = "tile_path";
        else if (t === 2) key = "tile_water";
        else if (t === 3) key = "tile_flower";
        this.add.image(x * TILE, y * TILE, key).setOrigin(0, 0);
      }
    }

    // scatter trees and rocks around the edges
    const decor = [
      { tex: "tree", x: 2, y: 1 },
      { tex: "tree", x: 2, y: 9 },
      { tex: "tree", x: 33, y: 9 },
      { tex: "tree", x: 2, y: 19 },
      { tex: "tree", x: 33, y: 19 },
      { tex: "tree", x: 14, y: 19 },
      { tex: "tree", x: 20, y: 19 },
      { tex: "tree", x: 30, y: 8 },
      { tex: "tree", x: 6, y: 9 },
      { tex: "tree", x: 27, y: 19 },
      { tex: "rock", x: 1, y: 5 },
      { tex: "rock", x: 32, y: 15 },
      { tex: "rock", x: 7, y: 19 },
      { tex: "signpost", x: 5, y: 7 },
      { tex: "signpost", x: 31, y: 7 },
    ];
    decor.forEach((d) => {
      const img = this.add
        .image(d.x * TILE + TILE / 2, d.y * TILE + TILE, d.tex)
        .setOrigin(0.5, 1);
      img.setDepth(d.y * TILE + TILE);
    });

    // place buildings as interactive sprites
    this.buildingSprites = [];
    BUILDINGS.forEach((b) => {
      const px = b.tx * TILE + TILE * 1.5; // center on 3-tile footprint
      const py = b.ty * TILE + TILE * 1.5;
      const spr = this.add.image(px, py, `b_${b.kind}`).setOrigin(0.5, 0.5);
      spr.setInteractive({ useHandCursor: true });
      spr.setDepth(py + 48);

      // label sign under building
      const lblBg = this.add.rectangle(
        px,
        py + 56,
        b.label.length * 8 + 16,
        18,
        0xf4e8c1,
      );
      lblBg.setStrokeStyle(2, 0x3d2817);
      lblBg.setDepth(py + 48);
      const lbl = this.add
        .text(px, py + 56, b.label, {
          fontFamily: "VT323, monospace",
          fontSize: "16px",
          color: "#3d2817",
        })
        .setOrigin(0.5)
        .setDepth(py + 49);

      spr.on("pointerover", () => {
        spr.setTint(0xffffcc);
        lblBg.setFillStyle(0xf4d35e);
      });
      spr.on("pointerout", () => {
        spr.clearTint();
        lblBg.setFillStyle(0xf4e8c1);
      });
      spr.on("pointerdown", () => this.walkToBuilding(b));

      this.buildingSprites.push({
        ...b,
        sprite: spr,
        label: lbl,
        labelBg: lblBg,
        px,
        py,
      });
    });

    // player at center spawn (shifted right to account for sidebar)
    const spawnX = 17 * TILE;
    const spawnY = 10 * TILE;
    this.player = this.add.sprite(spawnX, spawnY, "player_down_0");
    this.player.setOrigin(0.5, 0.85);
    this.player.setDepth(spawnY + 1000);
    this.playerDir = "down";
    this.playerFrame = 0;
    this.lastFrameSwap = 0;

    // shadow under player
    this.playerShadow = this.add.ellipse(
      spawnX,
      spawnY + 2,
      18,
      6,
      0x000000,
      0.3,
    );
    this.playerShadow.setDepth(spawnY + 999);

    // input
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys("W,A,S,D");

    // click anywhere on terrain to walk there
    this.input.on("pointerdown", (pointer, currentlyOver) => {
      if (currentlyOver.length > 0) return; // building click handled separately
      if (this.locked) return;
      const wx = pointer.worldX;
      const wy = pointer.worldY;
      this.targetTile = { x: wx, y: wy };
    });

    // camera setup — offset follow so the sidebar doesn't cover buildings
    this.cameras.main.setBounds(0, 0, MAP_W * TILE, MAP_H * TILE);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setFollowOffset(-SIDEBAR_PX / 2, 0);
    this.cameras.main.setZoom(1.2);

    // round camera position to avoid sub-pixel jitter
    this.cameras.main.roundPixels = true;

    // listen for sidebar selection from React
    const onSelect = (id) => {
      const b = BUILDINGS.find((x) => x.id === id);
      if (b) this.walkToBuilding(b);
    };
    const onClosed = () => {
      this.locked = false;
    };
    EventBus.on("select-building", onSelect);
    EventBus.on("modal-closed", onClosed);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      EventBus.off("select-building", onSelect);
      EventBus.off("modal-closed", onClosed);
    });

    EventBus.emit("phaser-ready");
  }

  walkToBuilding(b) {
    if (this.locked) return;
    // walk to door (tile in front of building, at the bottom)
    const doorX = b.tx * TILE + TILE * 1.5;
    const doorY = b.ty * TILE + TILE * 3 + TILE * 0.4;
    this.targetTile = { x: doorX, y: doorY, buildingId: b.id };
  }

  update(time, delta) {
    if (!this.player) return;

    const speed = 110; // px/sec
    let vx = 0,
      vy = 0;

    if (!this.locked) {
      // keyboard
      const left = this.cursors.left.isDown || this.wasd.A.isDown;
      const right = this.cursors.right.isDown || this.wasd.D.isDown;
      const up = this.cursors.up.isDown || this.wasd.W.isDown;
      const down = this.cursors.down.isDown || this.wasd.S.isDown;

      if (left) vx -= 1;
      if (right) vx += 1;
      if (up) vy -= 1;
      if (down) vy += 1;

      const keyboardActive = vx !== 0 || vy !== 0;
      if (keyboardActive) this.targetTile = null;

      // click-to-walk
      if (!keyboardActive && this.targetTile) {
        const dx = this.targetTile.x - this.player.x;
        const dy = this.targetTile.y - this.player.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 4) {
          // arrived
          const reached = this.targetTile.buildingId;
          this.targetTile = null;
          if (reached) {
            this.locked = true;
            // brief pause then notify React
            this.time.delayedCall(180, () => {
              EventBus.emit("arrived-at-building", reached);
            });
          }
        } else {
          vx = dx / dist;
          vy = dy / dist;
        }
      }

      // normalize diagonal
      if (vx !== 0 && vy !== 0) {
        const k = 1 / Math.sqrt(2);
        vx *= k;
        vy *= k;
      }

      this.player.x += vx * speed * (delta / 1000);
      this.player.y += vy * speed * (delta / 1000);

      // clamp inside map
      this.player.x = Phaser.Math.Clamp(
        this.player.x,
        TILE / 2,
        MAP_W * TILE - TILE / 2,
      );
      this.player.y = Phaser.Math.Clamp(
        this.player.y,
        TILE / 2,
        MAP_H * TILE - TILE / 4,
      );
    }

    // direction
    const moving = vx !== 0 || vy !== 0;
    if (moving) {
      if (Math.abs(vx) > Math.abs(vy)) {
        this.playerDir = vx > 0 ? "right" : "left";
      } else {
        this.playerDir = vy > 0 ? "down" : "up";
      }
      if (time - this.lastFrameSwap > 180) {
        this.playerFrame = 1 - this.playerFrame;
        this.lastFrameSwap = time;
      }
    } else {
      this.playerFrame = 0;
    }

    this.player.setTexture(`player_${this.playerDir}_${this.playerFrame}`);
    this.player.setDepth(this.player.y + 1000);

    this.playerShadow.x = this.player.x;
    this.playerShadow.y = this.player.y + 2;
    this.playerShadow.setDepth(this.player.y + 999);
  }
}

export { BUILDINGS };

const ARTBOARD_W = 1080;
const ARTBOARD_H = 1350;
const STORAGE_KEY = "maqueteador-rc2-groups-v4";

const RECT_COLORS = ["#ff1800", "#0016cb", "#00b36f", "#ff00cb", "#ff1800", "#0016cb"];

const DEFAULT_GROUPS = {
  cerdo: {
    itemFontSize: 48,
    priceFontSize: 92,
    itemRight: 556,
    itemWidth: 548,
    priceLeft: 579,
    priceWidth: 477,
    rowHeight: 115,
    rows: [
      { y: 398, item: "Pechito 2kg", price: "$ 16.000", rectX: 579, rectY: 398, rectW: 477, rectH: 115, rectColor: RECT_COLORS[0] },
      { y: 586, item: "Carré 2kg", price: "$ 16.000", rectX: 579, rectY: 586, rectW: 477, rectH: 116, rectColor: RECT_COLORS[1] },
      { y: 785, item: "Milanesas Cerdo 2kg", price: "$ 18.000", rectX: 579, rectY: 785, rectW: 477, rectH: 115, rectColor: RECT_COLORS[2] },
      { y: 977, item: "Chorizos 2 kg", price: "$ 16.000", rectX: 576, rectY: 977, rectW: 484, rectH: 117, rectColor: RECT_COLORS[3] },
    ],
  },
  pollo: {
    itemFontSize: 42,
    priceFontSize: 76,
    itemRight: 536,
    itemWidth: 510,
    priceLeft: 551,
    priceWidth: 397,
    rowHeight: 96,
    rows: [
      { y: 410, item: "Pata y Muslo 3 kg", price: "$ 9.600", rectX: 551, rectY: 410, rectW: 397, rectH: 96, rectColor: RECT_COLORS[0] },
      { y: 533, item: "Supremas 2 kg", price: "$ 17.000", rectX: 551, rectY: 533, rectW: 397, rectH: 96, rectColor: RECT_COLORS[1] },
      { y: 654, item: "Menudos 3 kg", price: "$ 2.400", rectX: 551, rectY: 654, rectW: 397, rectH: 96, rectColor: RECT_COLORS[2] },
      { y: 769, item: "Pollo x kg", price: "$ 3.900", rectX: 548, rectY: 769, rectW: 404, rectH: 98, rectColor: RECT_COLORS[3] },
      { y: 889, item: "Alita 3 kg", price: "$ 7.500", rectX: 551, rectY: 889, rectW: 397, rectH: 96, rectColor: RECT_COLORS[4] },
      { y: 1006, item: "Milanesas Pollo 2 kg", price: "$ 11.500", rectX: 551, rectY: 1006, rectW: 397, rectH: 96, rectColor: RECT_COLORS[5] },
    ],
  },
  "falda-espinazo-osobuco": {
    itemFontSize: 50,
    priceFontSize: 92,
    itemRight: 516,
    itemWidth: 490,
    priceLeft: 539,
    priceWidth: 477,
    rowHeight: 115,
    rows: [
      { y: 502, item: "Falda 2 kg", price: "$ 16.000", rectX: 539, rectY: 502, rectW: 477, rectH: 115, rectColor: RECT_COLORS[0] },
      { y: 692, item: "Espinazo 2 kg", price: "$ 7.000", rectX: 539, rectY: 692, rectW: 477, rectH: 116, rectColor: RECT_COLORS[1] },
      { y: 894, item: "Osobuco 2 kg", price: "$ 16.000", rectX: 539, rectY: 894, rectW: 477, rectH: 115, rectColor: RECT_COLORS[2] },
    ],
  },
  "paleta-roast-beef": {
    itemFontSize: 48,
    priceFontSize: 92,
    itemRight: 522,
    itemWidth: 495,
    priceLeft: 539,
    priceWidth: 477,
    rowHeight: 115,
    rows: [
      { y: 504, item: "Paleta 1 kg", price: "$ 13.500", rectX: 539, rectY: 504, rectW: 477, rectH: 115, rectColor: RECT_COLORS[0] },
      { y: 692, item: "Roast Beef 1 kg", price: "$ 12.500", rectX: 539, rectY: 692, rectW: 477, rectH: 116, rectColor: RECT_COLORS[1] },
      { y: 900, item: "Tortuguita/\nPalomita 1 kg", price: "$ 13.500", rectX: 539, rectY: 900, rectW: 477, rectH: 115, rectColor: RECT_COLORS[2] },
    ],
  },
  "bola-cuadrada-bifes": {
    itemFontSize: 48,
    priceFontSize: 92,
    itemRight: 556,
    itemWidth: 535,
    priceLeft: 579,
    priceWidth: 477,
    rowHeight: 115,
    rows: [
      { y: 398, item: "Bola de Lomo 1 kg", price: "$ 15.500", rectX: 579, rectY: 398, rectW: 477, rectH: 115, rectColor: RECT_COLORS[0] },
      { y: 586, item: "Cuadrada 1 kg", price: "$ 15.500", rectX: 579, rectY: 586, rectW: 477, rectH: 116, rectColor: RECT_COLORS[1] },
      { y: 785, item: "Bifes Surtidos 1 kg", price: "$ 15.800", rectX: 579, rectY: 785, rectW: 477, rectH: 115, rectColor: RECT_COLORS[2] },
      { y: 977, item: "Carne Picada 2 kg", price: "$ 19.000", rectX: 576, rectY: 977, rectW: 484, rectH: 117, rectColor: RECT_COLORS[3] },
    ],
  },
};

function normalizeGroups(base) {
  const copy = structuredClone(base);
  for (const key of Object.keys(copy)) {
    const g = copy[key];
    g.rows.forEach((r) => {
      if (typeof r.itemX !== "number") r.itemX = g.itemRight - g.itemWidth;
      if (typeof r.itemY !== "number") r.itemY = r.y;
      if (typeof r.priceX !== "number") r.priceX = g.priceLeft;
      if (typeof r.priceY !== "number") r.priceY = r.y;
    });
  }
  return copy;
}

function loadGroupsState() {
  const merged = normalizeGroups(DEFAULT_GROUPS);
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      for (const key of Object.keys(merged)) {
        if (parsed[key] && Array.isArray(parsed[key].rows)) {
          parsed[key].rows.forEach((r, idx) => {
            if (merged[key].rows[idx]) {
              if (typeof r.item === "string") merged[key].rows[idx].item = r.item;
              if (typeof r.price === "string") merged[key].rows[idx].price = r.price;
              if (typeof r.itemX === "number") merged[key].rows[idx].itemX = r.itemX;
              if (typeof r.itemY === "number") merged[key].rows[idx].itemY = r.itemY;
              if (typeof r.priceX === "number") merged[key].rows[idx].priceX = r.priceX;
              if (typeof r.priceY === "number") merged[key].rows[idx].priceY = r.priceY;
              if (typeof r.rectX === "number") merged[key].rows[idx].rectX = r.rectX;
              if (typeof r.rectY === "number") merged[key].rows[idx].rectY = r.rectY;
            }
          });
        }
      }
    }
  } catch (e) {
    // ignore storage errors
  }
  return merged;
}

function saveGroupsState(stateToSave) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  } catch (e) {
    // ignore storage errors
  }
}

let groupsState = loadGroupsState();
let positionsSnapshot = null;

const workspace = document.getElementById("workspace");
const canvasWrapper = document.getElementById("canvas-wrapper");
const artboard = document.getElementById("artboard");
const artboardBase = document.getElementById("artboard-base");
const groupBanners = document.getElementById("group-banners");
const artboardOverlay = document.getElementById("artboard-overlay");
const zoomButtons = document.querySelectorAll(".btn-zoom");
const groupButtons = document.querySelectorAll(".btn-group");
const btnMoveMode = document.getElementById("btn-move-mode");
const moveActions = document.getElementById("move-actions");
const btnSavePos = document.getElementById("btn-save-pos");
const btnCancelPos = document.getElementById("btn-cancel-pos");
const btnUploadExcel = document.getElementById("btn-upload-excel");
const inputExcel = document.getElementById("input-excel");
const toastEl = document.getElementById("toast");
const btnExport = document.getElementById("btn-export");
const btnExportVideo = document.getElementById("btn-export-video");

let currentZoomMode = "fit";
let currentScale = 1;
let activeGroup = null;
let moveMode = false;

function applyZoom() {
  let scale = 1;

  if (currentZoomMode === "fit") {
    const pad = 48;
    const availW = workspace.clientWidth - pad;
    const availH = workspace.clientHeight - pad;
    scale = Math.min(availW / ARTBOARD_W, availH / ARTBOARD_H, 1);
  } else {
    scale = parseFloat(currentZoomMode);
  }

  currentScale = scale;
  artboard.style.transform = `scale(${scale})`;
  canvasWrapper.style.width = `${ARTBOARD_W * scale}px`;
  canvasWrapper.style.height = `${ARTBOARD_H * scale}px`;
}

// Arrastrar SIN guardar en localStorage (solo se guarda al tocar Guardar)
function makeDraggable(el, getPos, setPos) {
  el.addEventListener("pointerdown", (e) => {
    if (!moveMode) return;
    e.preventDefault();
    e.stopPropagation();
    el.setPointerCapture(e.pointerId);
    el.classList.add("dragging");

    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const startPos = getPos();

    function onMove(ev) {
      const dx = (ev.clientX - startClientX) / currentScale;
      const dy = (ev.clientY - startClientY) / currentScale;
      const newX = Math.round(startPos.x + dx);
      const newY = Math.round(startPos.y + dy);
      setPos(newX, newY);
      el.style.left = `${newX}px`;
      el.style.top = `${newY}px`;
    }

    function onUp(ev) {
      el.classList.remove("dragging");
      el.releasePointerCapture(ev.pointerId);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
  });
}

function renderEditableGroup(groupId) {
  artboardOverlay.innerHTML = "";
  if (!groupId || !groupsState[groupId]) {
    groupBanners.classList.add("hidden");
    return;
  }

  groupBanners.classList.remove("hidden");
  const group = groupsState[groupId];

  group.rows.forEach((row, index) => {
    // 1. Rectángulo de color debajo del precio (con pestaña superior para moverlo fácil)
    const rectEl = document.createElement("div");
    rectEl.className = "price-rect";
    rectEl.title = moveMode ? "Arrastrá para mover este rectángulo de color" : "";
    rectEl.style.left = `${row.rectX}px`;
    rectEl.style.top = `${row.rectY}px`;
    rectEl.style.width = `${row.rectW}px`;
    rectEl.style.height = `${row.rectH}px`;
    rectEl.style.backgroundColor = row.rectColor;

    const handle = document.createElement("span");
    handle.className = "rect-handle";
    handle.textContent = "⠿ Rectángulo";
    rectEl.appendChild(handle);

    makeDraggable(
      rectEl,
      () => ({
        x: groupsState[groupId].rows[index].rectX,
        y: groupsState[groupId].rows[index].rectY,
      }),
      (x, y) => {
        groupsState[groupId].rows[index].rectX = x;
        groupsState[groupId].rows[index].rectY = y;
      }
    );

    // 2. Ítem editable / movible
    const itemEl = document.createElement("div");
    itemEl.className = "editable-field editable-item";
    itemEl.contentEditable = moveMode ? "false" : "true";
    itemEl.spellcheck = false;
    itemEl.textContent = row.item;
    itemEl.title = moveMode
      ? "Arrastrá para mover este ítem"
      : "Hacé clic para editar este ítem";
    itemEl.style.left = `${row.itemX}px`;
    itemEl.style.top = `${row.itemY}px`;
    itemEl.style.width = `${group.itemWidth}px`;
    itemEl.style.height = `${group.rowHeight}px`;
    itemEl.style.fontSize = `${group.itemFontSize}px`;

    itemEl.addEventListener("input", () => {
      groupsState[groupId].rows[index].item = itemEl.innerText;
      saveGroupsState(groupsState);
    });

    makeDraggable(
      itemEl,
      () => ({
        x: groupsState[groupId].rows[index].itemX,
        y: groupsState[groupId].rows[index].itemY,
      }),
      (x, y) => {
        groupsState[groupId].rows[index].itemX = x;
        groupsState[groupId].rows[index].itemY = y;
      }
    );

    // 3. Precio editable / movible
    const priceEl = document.createElement("div");
    priceEl.className = "editable-field editable-price";
    priceEl.contentEditable = moveMode ? "false" : "true";
    priceEl.spellcheck = false;
    priceEl.textContent = row.price;
    priceEl.title = moveMode
      ? "Arrastrá para mover este precio"
      : "Hacé clic para editar este precio";
    priceEl.style.left = `${row.priceX}px`;
    priceEl.style.top = `${row.priceY}px`;
    priceEl.style.width = `${group.priceWidth}px`;
    priceEl.style.height = `${group.rowHeight}px`;
    priceEl.style.fontSize = `${group.priceFontSize}px`;

    priceEl.addEventListener("input", () => {
      groupsState[groupId].rows[index].price = priceEl.innerText;
      saveGroupsState(groupsState);
    });

    makeDraggable(
      priceEl,
      () => ({
        x: groupsState[groupId].rows[index].priceX,
        y: groupsState[groupId].rows[index].priceY,
      }),
      (x, y) => {
        groupsState[groupId].rows[index].priceX = x;
        groupsState[groupId].rows[index].priceY = y;
      }
    );

    artboardOverlay.appendChild(rectEl);
    artboardOverlay.appendChild(itemEl);
    artboardOverlay.appendChild(priceEl);
  });
}

function exitMoveMode() {
  moveMode = false;
  positionsSnapshot = null;
  btnMoveMode.classList.remove("hidden");
  moveActions.classList.add("hidden");
  artboard.classList.remove("move-mode");
  renderEditableGroup(activeGroup);
}

btnMoveMode.addEventListener("click", () => {
  moveMode = true;
  positionsSnapshot = structuredClone(groupsState);
  btnMoveMode.classList.add("hidden");
  moveActions.classList.remove("hidden");
  artboard.classList.add("move-mode");
  renderEditableGroup(activeGroup);
});

btnSavePos.addEventListener("click", () => {
  saveGroupsState(groupsState);
  exitMoveMode();
});

btnCancelPos.addEventListener("click", () => {
  if (positionsSnapshot) {
    groupsState = positionsSnapshot;
  }
  exitMoveMode();
});

zoomButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    zoomButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentZoomMode = btn.dataset.zoom;
    applyZoom();
  });
});

groupButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const groupId = btn.dataset.group;

    if (activeGroup === groupId) {
      activeGroup = null;
      btn.classList.remove("active");
      renderEditableGroup(null);
    } else {
      activeGroup = groupId;
      groupButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderEditableGroup(groupId);
    }
  });
});

window.addEventListener("resize", () => {
  if (currentZoomMode === "fit") {
    applyZoom();
  }
});

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawArtboardFrame(ctx, pillScale = 1) {
  ctx.clearRect(0, 0, ARTBOARD_W, ARTBOARD_H);

  // 1. Plantilla base SIEMPRE (fondo naranja + encabezado + pie)
  ctx.drawImage(artboardBase, 0, 0, ARTBOARD_W, ARTBOARD_H);

  if (activeGroup && groupsState[activeGroup]) {
    const group = groupsState[activeGroup];

    // 2. Banners del grupo activo
    ctx.save();
    ctx.font = "800 25px Montserrat, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Pastilla verde "efectivo o transferencia." (con animación de escala)
    const line1Prefix = "Abonando solo con ";
    const line1Green = "efectivo o transferencia.";
    const wPrefix = ctx.measureText(line1Prefix).width;
    const wGreen = ctx.measureText(line1Green).width;
    const totalW = wPrefix + wGreen + 20;
    const startX = 540 - totalW / 2;

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.fillText(line1Prefix, startX, 331);

    // Dibujar la pastilla verde + texto escalado desde su centro
    const pillX = startX + wPrefix;
    const pillY = 315;
    const pillW = wGreen + 20;
    const pillH = 30;
    const pillCx = pillX + pillW / 2;
    const pillCy = pillY + pillH / 2;

    ctx.save();
    ctx.translate(pillCx, pillCy);
    ctx.scale(pillScale, pillScale);
    ctx.fillStyle = "#00b31e";
    drawRoundedRect(ctx, -pillW / 2, -pillH / 2, pillW, pillH, 15);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(line1Green, 0, 1);
    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText("No acumulable con descuentos de día miércoles", 540, 364);

    // Pastilla azul inferior (con animación de pulso sincronizada)
    const ctaScale = 1 + ((pillScale - 1) / 0.3) * 0.12;
    ctx.save();
    ctx.translate(540, 1145);
    ctx.scale(ctaScale, ctaScale);
    ctx.fillStyle = "#0016cb";
    drawRoundedRect(ctx, -521, -19, 1042, 38, 19);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 25.5px Montserrat, sans-serif";
    ctx.fillText(
      "Comentá la palabra COMPRAR y hacé tu pedido de manera automática",
      0,
      1
    );
    ctx.restore();
    ctx.restore();

    // 3. Rectángulos de colores en sus posiciones actuales
    group.rows.forEach((row) => {
      ctx.save();
      ctx.fillStyle = row.rectColor;
      ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 4;
      drawRoundedRect(ctx, row.rectX, row.rectY, row.rectW, row.rectH, 18);
      ctx.fill();
      ctx.restore();
    });

    // 4. Ítems y precios en sus posiciones actuales
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    ctx.textBaseline = "middle";

    group.rows.forEach((row) => {
      const itemCenterY = row.itemY + group.rowHeight / 2;
      ctx.font = `800 ${group.itemFontSize}px Montserrat, sans-serif`;
      ctx.textAlign = "right";
      const itemLines = String(row.item || "").split("\n");
      const itemLineH = group.itemFontSize * 1.05;
      const itemStartY = itemCenterY - ((itemLines.length - 1) * itemLineH) / 2;
      itemLines.forEach((line, idx) => {
        ctx.fillText(
          line,
          row.itemX + group.itemWidth - 10,
          itemStartY + idx * itemLineH
        );
      });

      const priceCenterY = row.priceY + group.rowHeight / 2;
      ctx.font = `800 ${group.priceFontSize}px Montserrat, sans-serif`;
      ctx.textAlign = "center";
      const priceLines = String(row.price || "").trim().split("\n");
      const priceLineH = group.priceFontSize * 1.05;
      const priceStartY = priceCenterY - ((priceLines.length - 1) * priceLineH) / 2;
      priceLines.forEach((line, idx) => {
        ctx.fillText(
          line.trim(),
          row.priceX + group.priceWidth / 2,
          priceStartY + idx * priceLineH
        );
      });
    });
  }
}

btnExport.addEventListener("click", async () => {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement("canvas");
  canvas.width = ARTBOARD_W;
  canvas.height = ARTBOARD_H;
  const ctx = canvas.getContext("2d");

  drawArtboardFrame(ctx, 1);

  const suffix = activeGroup ? `-${activeGroup}` : "-base";
  const link = document.createElement("a");
  link.download = `Nuevas-Sugerencias-MCP${suffix}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
});

// --- Renderizado offline cuadro por cuadro (WebCodecs VideoEncoder + mp4-muxer) ---
// Curva cubic-bezier(0.16, 1, 0.3, 1): entrada ágil con frenado largo y suave, sin rebote
function cubicBezier(p1x, p1y, p2x, p2y) {
  const cx = 3 * p1x;
  const bx = 3 * (p2x - p1x) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * p1y;
  const by = 3 * (p2y - p1y) - cy;
  const ay = 1 - cy - by;

  const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
  const sampleY = (t) => ((ay * t + by) * t + cy) * t;
  const sampleDX = (t) => (3 * ax * t + 2 * bx) * t + cx;

  return function (x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 6; i++) {
      const err = sampleX(t) - x;
      if (Math.abs(err) < 1e-5) break;
      const d = sampleDX(t);
      if (Math.abs(d) < 1e-6) break;
      t -= err / d;
    }
    return sampleY(Math.max(0, Math.min(1, t)));
  };
}

const easeRampUp = cubicBezier(0.25, 0.85, 0.3, 1);

// Dibuja un texto línea por línea animando cada carácter desde su centro (scale 0 -> 1)
// con solapamiento Ramp-Up (~65%) y motion blur proporcional a Δscale / Δt
function drawAnimatedTextBlock(ctx, rawText, anchorX, centerY, align, fontSize, localTimeSec, durationSec = 1.0) {
  if (localTimeSec <= 0) return;

  const lines = String(rawText || "").split("\n");
  const lineH = fontSize * 1.05;
  const startY = centerY - ((lines.length - 1) * lineH) / 2;

  ctx.save();
  ctx.font = `800 ${fontSize}px Montserrat, sans-serif`;
  ctx.fillStyle = "#ffffff";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 4;

  // Si ya terminó la animación, dibujar estático y nítido (0px blur)
  if (localTimeSec >= durationSec) {
    ctx.textAlign = align;
    lines.forEach((line, idx) => {
      ctx.fillText(line, anchorX, startY + idx * lineH);
    });
    ctx.restore();
    return;
  }

  // Contar caracteres totales para la cascada continua de izquierda a derecha
  const allChars = [];
  lines.forEach((line, lineIdx) => {
    const lineW = ctx.measureText(line).width;
    let lineStartX = anchorX;
    if (align === "right") lineStartX = anchorX - lineW;
    else if (align === "center") lineStartX = anchorX - lineW / 2;

    for (let c = 0; c < line.length; c++) {
      const ch = line[c];
      const prefixW = ctx.measureText(line.slice(0, c)).width;
      const charW = ctx.measureText(ch).width;
      allChars.push({
        ch,
        cx: lineStartX + prefixW + charW / 2,
        cy: startY + lineIdx * lineH,
      });
    }
  });

  const totalChars = allChars.length;
  if (totalChars === 0) {
    ctx.restore();
    return;
  }

  // Cada letra crece durante ~0.42s (~13 cuadros a 30fps) con solapamiento fluido dentro de 1.0s
  const charDur = totalChars === 1 ? durationSec : Math.min(durationSec * 0.45, 0.45);
  const step = totalChars === 1 ? 0 : (durationSec - charDur) / (totalChars - 1);
  const dt = 1 / 60;

  ctx.textAlign = "center";

  for (let i = 0; i < totalChars; i++) {
    const { ch, cx, cy } = allChars[i];
    if (ch === " ") continue;

    const cStart = i * step;
    const rawT = (localTimeSec - cStart) / charDur;
    if (rawT <= 0) continue;

    const t = Math.min(1, rawT);
    const scale = easeRampUp(t);
    if (scale <= 0.005) continue;

    // Motion blur proporcional a Δscale / Δt, desapareciendo (0px) al llegar a 100%
    let blurPx = 0;
    if (t < 0.98) {
      const prevT = Math.max(0, t - dt / charDur);
      const velocity = (scale - easeRampUp(prevT)) / dt;
      blurPx = Math.min(velocity * 0.45, 3.2);
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    if (blurPx > 0.15) {
      ctx.filter = `blur(${blurPx.toFixed(2)}px)`;
    }
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

// Pre-renderiza 2 capas estáticas UNA sola vez:
// 1) baseNoTextCanvas: fondo + textos fijos + rectángulos de colores (para los primeros ~2.5s)
// 2) fullStaticCanvas: lo mismo + TODOS los ítems y precios terminados (para los últimos ~7.5s a máxima velocidad)
function buildStaticLayerCanvases() {
  const baseNoTextCanvas = document.createElement("canvas");
  baseNoTextCanvas.width = ARTBOARD_W;
  baseNoTextCanvas.height = ARTBOARD_H;
  const ctx = baseNoTextCanvas.getContext("2d");

  ctx.drawImage(artboardBase, 0, 0, ARTBOARD_W, ARTBOARD_H);

  let animMeta = null;

  if (activeGroup && groupsState[activeGroup]) {
    const group = groupsState[activeGroup];

    // Texto estático del banner rojo
    ctx.save();
    ctx.font = "800 25px Montserrat, sans-serif";
    ctx.textBaseline = "middle";

    const line1Prefix = "Abonando solo con ";
    const line1Green = "efectivo o transferencia.";
    const wPrefix = ctx.measureText(line1Prefix).width;
    const wGreen = ctx.measureText(line1Green).width;
    const totalW = wPrefix + wGreen + 20;
    const startX = 540 - totalW / 2;

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.fillText(line1Prefix, startX, 331);

    ctx.textAlign = "center";
    ctx.fillText("No acumulable con descuentos de día miércoles", 540, 364);
    ctx.restore();

    animMeta = {
      line1Green,
      pillW: wGreen + 20,
      pillH: 30,
      pillCx: startX + wPrefix + (wGreen + 20) / 2,
      pillCy: 315 + 15,
    };

    // Rectángulos de colores
    group.rows.forEach((row) => {
      ctx.save();
      ctx.fillStyle = row.rectColor;
      ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 4;
      drawRoundedRect(ctx, row.rectX, row.rectY, row.rectW, row.rectH, 18);
      ctx.fill();
      ctx.restore();
    });
  }

  // Copia completa con ítems y precios ya nítidos y estáticos
  const fullStaticCanvas = document.createElement("canvas");
  fullStaticCanvas.width = ARTBOARD_W;
  fullStaticCanvas.height = ARTBOARD_H;
  const fullCtx = fullStaticCanvas.getContext("2d");
  fullCtx.drawImage(baseNoTextCanvas, 0, 0);

  if (activeGroup && groupsState[activeGroup]) {
    const group = groupsState[activeGroup];
    group.rows.forEach((row) => {
      drawAnimatedTextBlock(
        fullCtx,
        row.item,
        row.itemX + group.itemWidth - 10,
        row.itemY + group.rowHeight / 2,
        "right",
        group.itemFontSize,
        99,
        1.0
      );
      drawAnimatedTextBlock(
        fullCtx,
        String(row.price || "").trim(),
        row.priceX + group.priceWidth / 2,
        row.priceY + group.rowHeight / 2,
        "center",
        group.priceFontSize,
        99,
        1.0
      );
    });
  }

  return { baseNoTextCanvas, fullStaticCanvas, animMeta };
}

function drawAnimatedOverlay(ctx, animMeta, pillScale) {
  if (!animMeta) return;

  // 1. Pastilla verde "efectivo o transferencia." (+30%)
  ctx.save();
  ctx.translate(animMeta.pillCx, animMeta.pillCy);
  ctx.scale(pillScale, pillScale);
  ctx.fillStyle = "#00b31e";
  drawRoundedRect(ctx, -animMeta.pillW / 2, -animMeta.pillH / 2, animMeta.pillW, animMeta.pillH, 15);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 25px Montserrat, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(animMeta.line1Green, 0, 1);
  ctx.restore();

  // 2. Pastilla azul inferior "Comentá la palabra COMPRAR..." (+12%)
  const ctaScale = 1 + ((pillScale - 1) / 0.3) * 0.12;
  ctx.save();
  ctx.translate(540, 1145);
  ctx.scale(ctaScale, ctaScale);
  ctx.fillStyle = "#0016cb";
  drawRoundedRect(ctx, -521, -19, 1042, 38, 19);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 25.5px Montserrat, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(
    "Comentá la palabra COMPRAR y hacé tu pedido de manera automática",
    0,
    1
  );
  ctx.restore();
}

async function pickSupportedVideoConfig(fps) {
  const codecs = ["avc1.640028", "avc1.4d002a", "avc1.42002a", "avc1.42E01E"];
  const accels = ["prefer-hardware", "no-preference"];

  for (const hardwareAcceleration of accels) {
    for (const codec of codecs) {
      const cfg = {
        codec,
        width: ARTBOARD_W,
        height: ARTBOARD_H,
        bitrate: 6_000_000,
        framerate: fps,
        hardwareAcceleration,
      };
      try {
        const res = await VideoEncoder.isConfigSupported(cfg);
        if (res && res.supported) return cfg;
      } catch (_) {}
    }
  }
  return null;
}

function waitForDequeue(encoder) {
  return new Promise((resolve) => {
    encoder.addEventListener("dequeue", resolve, { once: true });
  });
}

async function renderFastMp4(durationSec, fps, pulsePeriodMs) {
  const totalFrames = durationSec * fps;
  const config = await pickSupportedVideoConfig(fps);
  if (!config) {
    throw new Error("Tu navegador no soporta codificación H.264 con WebCodecs.");
  }

  const { baseNoTextCanvas, fullStaticCanvas, animMeta } = buildStaticLayerCanvases();
  const group = activeGroup && groupsState[activeGroup] ? groupsState[activeGroup] : null;
  const rowCount = group ? group.rows.length : 0;
  // Ítems: 0.0, 0.2, 0.4... (1.0s c/u). Precios: empiezan al terminar el 1er ítem (1.0s) con desfasaje 0.2s
  const textAnimEndSec = rowCount > 0 ? 1.0 + (rowCount - 1) * 0.2 + 1.0 : 0;

  const canvas = document.createElement("canvas");
  canvas.width = ARTBOARD_W;
  canvas.height = ARTBOARD_H;
  const ctx = canvas.getContext("2d", { alpha: false });

  const muxer = new Mp4Muxer.Muxer({
    target: new Mp4Muxer.ArrayBufferTarget(),
    video: {
      codec: "avc",
      width: ARTBOARD_W,
      height: ARTBOARD_H,
    },
    fastStart: "in-memory",
  });

  let encodeError = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (err) => {
      encodeError = err;
    },
  });

  encoder.configure(config);

  const frameDurationUs = Math.round(1_000_000 / fps);

  for (let i = 0; i < totalFrames; i++) {
    if (encodeError) throw encodeError;

    // Esperar por evento nativo ondequeue (sin setTimeout de 15ms)
    if (encoder.encodeQueueSize > 12) {
      await waitForDequeue(encoder);
    }

    const timeSec = i / fps;
    const elapsedMs = timeSec * 1000;
    const phase = (elapsedMs % pulsePeriodMs) / pulsePeriodMs;
    const pillScale = 1 + 0.3 * (0.5 - 0.5 * Math.cos(2 * Math.PI * phase));

    if (group && timeSec < textAnimEndSec) {
      // Durante la entrada de textos (ítems + precios en cascada)
      ctx.drawImage(baseNoTextCanvas, 0, 0);
      group.rows.forEach((row, idx) => {
        const itemLocalT = timeSec - idx * 0.2;
        drawAnimatedTextBlock(
          ctx,
          row.item,
          row.itemX + group.itemWidth - 10,
          row.itemY + group.rowHeight / 2,
          "right",
          group.itemFontSize,
          itemLocalT,
          1.0
        );

        const priceLocalT = timeSec - (1.0 + idx * 0.2);
        drawAnimatedTextBlock(
          ctx,
          String(row.price || "").trim(),
          row.priceX + group.priceWidth / 2,
          row.priceY + group.rowHeight / 2,
          "center",
          group.priceFontSize,
          priceLocalT,
          1.0
        );
      });
    } else {
      // Resto del video: blit instantáneo de la capa completa estática
      ctx.drawImage(fullStaticCanvas, 0, 0);
    }

    drawAnimatedOverlay(ctx, animMeta, pillScale);

    const frame = new VideoFrame(canvas, {
      timestamp: i * frameDurationUs,
      duration: frameDurationUs,
    });
    encoder.encode(frame, { keyFrame: i % fps === 0 });
    frame.close();

    if (i % 30 === 0 || i === totalFrames - 1) {
      btnExportVideo.textContent = `Renderizando ${Math.round(((i + 1) / totalFrames) * 100)}%`;
      await new Promise((r) => requestAnimationFrame(r));
    }
  }

  await encoder.flush();
  encoder.close();
  if (encodeError) throw encodeError;
  muxer.finalize();

  return new Blob([muxer.target.buffer], { type: "video/mp4" });
}

btnExportVideo.addEventListener("click", async () => {
  if (typeof VideoEncoder === "undefined") {
    showToast("Tu navegador no soporta WebCodecs (usá Chrome o Edge actualizado).", true);
    return;
  }
  if (typeof Mp4Muxer === "undefined") {
    showToast("No se cargó mp4-muxer. Recargá la página con Ctrl+F5.", true);
    return;
  }

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const originalLabel = btnExportVideo.textContent;
  btnExportVideo.disabled = true;
  btnExportVideo.textContent = "Renderizando 0%";
  const t0 = performance.now();

  try {
    const blob = await renderFastMp4(10, 30, 1600);
    const secs = ((performance.now() - t0) / 1000).toFixed(1);
    const url = URL.createObjectURL(blob);
    const suffix = activeGroup ? `-${activeGroup}` : "-base";
    const link = document.createElement("a");
    link.download = `Nuevas-Sugerencias-MCP${suffix}-10s.mp4`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);

    showToast(`MP4 de 10s renderizado en ${secs}s.`);
  } catch (err) {
    console.error("Error renderizando MP4:", err);
    showToast(`Error al renderizar MP4: ${err.message || err}`, true);
  } finally {
    btnExportVideo.disabled = false;
    btnExportVideo.textContent = originalLabel;
  }
});

applyZoom();

// --- Importador de Excel (.xlsx, .xls, .csv) con matching flexible ---
let toastTimer = null;
function showToast(message, isWarn = false) {
  toastEl.textContent = message;
  toastEl.classList.toggle("toast-warn", isWarn);
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 6000);
}

function normalizeText(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePriceValue(val) {
  if (typeof val === "number" && Number.isFinite(val) && val > 0) {
    return Math.round(val);
  }
  const cleaned = String(val || "").replace(/[^\d]/g, "");
  if (!cleaned) return null;
  const num = parseInt(cleaned, 10);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function formatPriceARS(num) {
  return "$ " + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Reglas flexibles (palabras clave / alias) para los 20 ítems
const EXCEL_MATCH_RULES = [
  { group: "cerdo", rowIndex: 0, label: "Pechito 2kg", match: (t) => t.includes("pechito") },
  { group: "cerdo", rowIndex: 1, label: "Carré 2kg", match: (t) => t.includes("carre") },
  { group: "cerdo", rowIndex: 2, label: "Milanesas Cerdo 2kg", match: (t) => t.includes("mila") && t.includes("cerdo") },
  { group: "cerdo", rowIndex: 3, label: "Chorizos 2 kg", match: (t) => t.includes("chori") },

  { group: "pollo", rowIndex: 0, label: "Pata y Muslo 3 kg", match: (t) => t.includes("pata") && t.includes("muslo") },
  { group: "pollo", rowIndex: 1, label: "Supremas 2 kg", match: (t) => t.includes("suprema") },
  { group: "pollo", rowIndex: 2, label: "Menudos 3 kg", match: (t) => t.includes("menudo") || t.includes("memudo") },
  { group: "pollo", rowIndex: 3, label: "Pollo x kg", match: (t) => t.includes("pollo") && !t.includes("mila") && !t.includes("cajon") },
  { group: "pollo", rowIndex: 4, label: "Alita 3 kg", match: (t) => t.includes("alita") },
  { group: "pollo", rowIndex: 5, label: "Milanesas Pollo 2 kg", match: (t) => t.includes("mila") && t.includes("pollo") },

  { group: "falda-espinazo-osobuco", rowIndex: 0, label: "Falda 2 kg", match: (t) => t.includes("falda") },
  { group: "falda-espinazo-osobuco", rowIndex: 1, label: "Espinazo 2 kg", match: (t) => t.includes("espinazo") },
  { group: "falda-espinazo-osobuco", rowIndex: 2, label: "Osobuco 2 kg", match: (t) => t.includes("osobuco") },

  { group: "paleta-roast-beef", rowIndex: 0, label: "Paleta 1 kg", match: (t) => t.includes("paleta") && !t.includes("roast") },
  { group: "paleta-roast-beef", rowIndex: 1, label: "Roast Beef 1 kg", match: (t) => t.includes("roast") && !t.includes("paleta") },
  { group: "paleta-roast-beef", rowIndex: 2, label: "Tortuguita / Palomita 1 kg", match: (t) => t.includes("tortu") || t.includes("palomita") },

  { group: "bola-cuadrada-bifes", rowIndex: 0, label: "Bola de Lomo 1 kg", match: (t) => t.includes("bola") && !t.includes("cuadrada") },
  { group: "bola-cuadrada-bifes", rowIndex: 1, label: "Cuadrada 1 kg", match: (t) => t.includes("cuadrada") && !t.includes("bola") },
  { group: "bola-cuadrada-bifes", rowIndex: 2, label: "Bifes Surtidos 1 kg", match: (t) => t.includes("bife") },
  { group: "bola-cuadrada-bifes", rowIndex: 3, label: "Carne Picada 2 kg", match: (t) => t.includes("picada") },
];

function applyExcelRows(rows2D) {
  const entries = [];
  for (const row of rows2D) {
    const rawName = row && row[0] != null ? String(row[0]) : "";
    const norm = normalizeText(rawName);
    if (!norm) continue;
    // Cortar al llegar a la sección de condimentos (ALICANTE)
    if (norm === "alicante") break;

    const price = parsePriceValue(row[1]);
    if (price !== null) {
      entries.push({ norm, price });
    }
  }

  let updatedCount = 0;
  const missing = [];

  EXCEL_MATCH_RULES.forEach((rule) => {
    const found = entries.find((e) => rule.match(e.norm));
    if (found) {
      groupsState[rule.group].rows[rule.rowIndex].price = formatPriceARS(found.price);
      updatedCount++;
    } else {
      missing.push(rule.label);
    }
  });

  saveGroupsState(groupsState);
  if (activeGroup) {
    renderEditableGroup(activeGroup);
  }

  if (missing.length === 0) {
    showToast(`Listo: se actualizaron los ${updatedCount} precios desde el Excel.`);
  } else {
    showToast(
      `Se actualizaron ${updatedCount} de ${EXCEL_MATCH_RULES.length} precios. Sin encontrar: ${missing.join(", ")}.`,
      true
    );
  }
}

btnUploadExcel.addEventListener("click", () => {
  inputExcel.value = "";
  inputExcel.click();
});

inputExcel.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  if (typeof XLSX === "undefined") {
    showToast("No se pudo cargar la librería de Excel. Verificá tu conexión.", true);
    return;
  }

  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = new Uint8Array(ev.target.result);
      const workbook = XLSX.read(data, { type: "array" });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows2D = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" });
      applyExcelRows(rows2D);
    } catch (err) {
      showToast("Error al leer el archivo Excel/CSV.", true);
    }
  };
  reader.readAsArrayBuffer(file);
});

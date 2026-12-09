(() => {
  const STORY_W = 1080;
  const STORY_H = 1920;
  const STORIES_STORAGE_KEY = "maqueteador-rc2-stories-v1";

  // Helper para generar filas uniformes a partir de top/bottom
  function spreadY(top, bottom, count) {
    if (count === 1) return [Math.round((top + bottom) / 2)];
    const step = (bottom - top) / (count - 1);
    return Array.from({ length: count }, (_, i) => Math.round(top + i * step));
  }

  // Definición de las 6 plantillas 1080x1920
  const STORIES_CONFIG = {
    "piezas-enteras": {
      title: "Vacuno Piezas Enteras MCP",
      bg: "assets/piezas-enteras-notext.png",
      filePrefix: "Vacuno-Piezas-Enteras",
      excelHeader: "gran ahorro",
      excelDefaultCols: [34, 35], // AI, AJ
      formatPrice: (n) => "$" + n,
      fields: [
        { id: "mocho", kind: "price", cx: 236, cy: 890, w: 210, h: 56, size: 46, text: "$11500", match: (t) => t.includes("mocho") },
        { id: "parrillero", kind: "price", cx: 846, cy: 968, w: 220, h: 56, size: 46, text: "$ 14900", match: (t) => t.includes("parrillero") },
        { id: "pecho", kind: "price", cx: 236, cy: 1315, w: 210, h: 56, size: 46, text: "$9500", match: (t) => t.includes("pecho") },
        { id: "costillar", kind: "price", cx: 848, cy: 1462, w: 210, h: 56, size: 46, text: "$16500", match: (t) => t.includes("costillar") },
        { id: "bife_sin_lomo", kind: "price", cx: 236, cy: 1704, w: 210, h: 56, size: 46, text: "$12900", match: (t) => t.includes("bife") && t.includes("sin") },
        { id: "bife_con_lomo", kind: "price", cx: 848, cy: 1776, w: 210, h: 56, size: 46, text: "$13500", match: (t) => t.includes("bife") && t.includes("con") },
      ],
    },

    "vacuno-may-b": {
      title: "Vacuno Mayorista B MCP",
      bg: "assets/vacuno-may-b-notext.png",
      filePrefix: "Vacuno-Mayorista-B",
      excelHeader: "piezas enteras",
      excelDefaultCols: [32, 33], // AG, AH
      formatPrice: (n) => formatPriceARS(n),
      fields: [
        { id: "bola", kind: "price", cx: 206, cy: 942, w: 260, h: 64, size: 50, text: "$ 16.800", match: (t) => t.includes("bola") },
        { id: "cuadrada", kind: "price", cx: 719, cy: 935, w: 260, h: 64, size: 50, text: "$ 17.300", match: (t) => t.includes("cuadrada") },
        { id: "nalga", kind: "price", cx: 388, cy: 1345, w: 260, h: 64, size: 50, text: "$ 18.900", match: (t) => t.includes("nalga") },
        { id: "cuadril", kind: "price", cx: 855, cy: 1351, w: 260, h: 64, size: 50, text: "$ 19.500", match: (t) => t.includes("cuadril") },
        { id: "paleta", kind: "price", cx: 343, cy: 1781, w: 260, h: 64, size: 50, text: "$ 14.900", match: (t) => t.includes("paleta") },
        { id: "roast", kind: "price", cx: 861, cy: 1780, w: 260, h: 64, size: 50, text: "$ 13.900", match: (t) => t.includes("roast") },
      ],
    },

    "pollo-lista": {
      title: "Lista de Precios — Pollo",
      bg: "assets/pollo-lista-notext.png",
      filePrefix: "Pollo-Lista",
      excelHeader: "pollo",
      excelDefaultCols: [17, 18], // R, S
      formatPrice: (n) => formatPriceARS(n),
      fields: (() => {
        // 3 bloques de 2 filas (top 754..1300)
        const ys = [754, 836, 986, 1068, 1218, 1300];
        const leftLabels = ["1 kg", "3 kg", "1 kg", "3 kg", "1 kg", "Cajón"];
        const leftPrices = [
          { id: "pata1", text: "$ 3.900", match: (t) => t.includes("pata") && t.includes("muslo") },
          { id: "pata3", text: "$ 10.500", match: (t) => t.includes("pata") && t.includes("3") },
          { id: "alita1", text: "$ 2.600", match: (t) => t === "alita" },
          { id: "alita3", text: "$ 7.500", match: (t) => t.includes("alita") && t.includes("3") },
          { id: "pollo1", text: "$ 4.200", match: (t) => t === "pollo" },
          { id: "cajon", text: "$ 61.000", match: (t) => t.includes("cajon") && t.includes("pollo"), globalScan: true },
        ];
        const rightLabels = ["1 kg", "2 kg", "1 kg", "3 kg", "1 kg", "2 kg"];
        const rightPrices = [
          { id: "sup1", text: "$ 9.900", match: (t) => t === "suprema" },
          { id: "sup2", text: "$ 18.500", match: (t) => t.includes("suprema") && t.includes("2") },
          { id: "men1", text: "$ 1.900", match: (t) => (t.includes("menudo") || t.includes("memudo")) && t.includes("1") },
          { id: "men3", text: "$ 5.100", match: (t) => (t.includes("menudo") || t.includes("memudo")) && t.includes("3") },
          { id: "mila1", text: "$ 8.500", match: (t) => t === "mila" },
          { id: "mila2", text: "$ 14.000", match: (t) => t.includes("mila") && t.includes("2") },
        ];
        const list = [];
        ys.forEach((cy, i) => {
          list.push({ id: `l_lbl_${i}`, kind: "item", align: "center", cx: 175, cy, w: 140, h: 46, size: 36, text: leftLabels[i] });
          list.push({ id: leftPrices[i].id, kind: "price", cx: 352, cy, w: 200, h: 46, size: 36, text: leftPrices[i].text, match: leftPrices[i].match, globalScan: leftPrices[i].globalScan });
          list.push({ id: `r_lbl_${i}`, kind: "item", align: "center", cx: 692, cy, w: 140, h: 46, size: 36, text: rightLabels[i] });
          list.push({ id: rightPrices[i].id, kind: "price", cx: 870, cy, w: 200, h: 46, size: 36, text: rightPrices[i].text, match: rightPrices[i].match });
        });
        return list;
      })(),
    },

    embutidos: {
      title: "Lista de Precios — Embutidos",
      bg: "assets/embutidos-notext.png",
      filePrefix: "Embutidos",
      excelHeader: "embutidos",
      excelDefaultCols: [8, 9], // I, J
      formatPrice: (n) => formatPriceARS(n),
      fields: (() => {
        const items = [
          { name: "Chorizo mezcla", price: "$ 9.500", match: (t) => t.includes("mezcla") },
          { name: "Chorizo Puro Cerdo", price: "$ 9.500", match: (t) => t.includes("puro") },
          { name: "Chorizo Bonbon", price: "$ 10.500", match: (t) => t.includes("chorizo") && t.includes("bon") },
          { name: "Salchicha Parrillera", price: "$ 13.000", match: (t) => t.includes("parrillera") },
          { name: "Salchicha Viena", price: "$ 12.000", match: (t) => t.includes("viena") },
          { name: "Morcilla Rosca", price: "$ 6.000", match: (t) => t.includes("rosca") },
          { name: "Morcilla Vasca", price: "$ 8.000", match: (t) => t.includes("vasca") },
          { name: "Morcilla Bonbon", price: "$ 6.000", match: (t) => t.includes("morcilla") && t.includes("bon") },
          { name: "Chorizos x gancho", price: "$ 8.500", match: (t) => t.includes("gancho") },
        ];
        const ys = spreadY(700, 1498, items.length);
        const list = [];
        items.forEach((it, i) => {
          list.push({ id: `emb_i_${i}`, kind: "item", align: "right", right: 606, cy: ys[i], w: 500, h: 56, size: 42, text: it.name });
          list.push({ id: `emb_p_${i}`, kind: "price", cx: 798, cy: ys[i], w: 230, h: 56, size: 44, text: it.price, match: it.match });
        });
        return list;
      })(),
    },

    achuras: {
      title: "Lista de Precios — Achuras",
      bg: "assets/achuras-notext.png",
      filePrefix: "Achuras",
      excelHeader: "achuras",
      excelDefaultCols: [20, 21], // U, V
      formatPrice: (n) => formatPriceARS(n),
      fields: (() => {
        const items = [
          { name: "Chinchulín", price: "$ 7.500", match: (t) => t.includes("chinchu") },
          { name: "Riñon", price: "$ 7.500", match: (t) => t.includes("rinon") },
          { name: "Mondongo", price: "$ 10.900", match: (t) => t.includes("mondongo") },
          { name: "Rabo", price: "$ 10.900", match: (t) => t.includes("rabo") },
          { name: "Lengua", price: "$ 12.500", match: (t) => t.includes("lengua") },
          { name: "Molleja", price: "$ 29.000", match: (t) => t.includes("molleja") },
          { name: "Tripa Gorda", price: "$ 5.500", match: (t) => t.includes("tripa") },
          { name: "Rueda", price: "$ 5.500", match: (t) => t.includes("rueda") },
          { name: "Higado", price: "$ 6.500", match: (t) => t.includes("higado") },
          { name: "Seso", price: "$ 3.000", match: (t) => t.includes("seso") },
        ];
        const ys = spreadY(605, 1505, items.length);
        const list = [];
        items.forEach((it, i) => {
          list.push({ id: `ach_i_${i}`, kind: "item", align: "right", right: 440, cy: ys[i], w: 360, h: 56, size: 44, text: it.name });
          list.push({ id: `ach_p_${i}`, kind: "price", cx: 704, cy: ys[i], w: 240, h: 56, size: 44, text: it.price, match: it.match });
        });
        return list;
      })(),
    },

    "cerdo-lista": {
      title: "Lista de Precios — Cerdo",
      bg: "assets/cerdo-lista-notext.png",
      filePrefix: "Cerdo-Lista",
      excelHeader: "cerdo",
      excelDefaultCols: [14, 15], // O, P
      formatPrice: (n) => formatPriceARS(n),
      fields: (() => {
        const left = [
          { name: "Pechito", price: "$ 8.800", match: (t) => t === "pechito" },
          { name: "Carre", price: "$ 8.800", match: (t) => t === "carre" },
          { name: "Milanesas 2 kg", price: "$ 21.000", match: (t) => t.includes("mila") && t.includes("2") },
          { name: "Bondiola", price: "$ 11.000", match: (t) => t.includes("bondio") },
          { name: "Jamón", price: "$ 6.550", match: (t) => t === "jamon" },
          { name: "Paleta", price: "$ 4.550", match: (t) => t === "paleta" },
          { name: "Matambrito", price: "$ 11.000", match: (t) => t.includes("matambrito") },
        ];
        const right = [
          { name: "Solomillo", price: "$ 11.000", match: (t) => t.includes("solomillo") },
          { name: "Churrasco", price: "$ 11.000", match: (t) => t.includes("churrasco") },
          { name: "Milanesas", price: "$ 13.000", match: (t) => t === "mila" },
          { name: "Patitas", price: "$ 2.000", match: (t) => t === "patita" || t === "patitas" },
          { name: "Huesitos", price: "$ 2.000", match: (t) => t === "huesitos" || t === "huesito" },
          { name: "Patitas 2 kg", price: "$ 3.000", match: (t) => t.includes("patita") && t.includes("2") },
          { name: "Huesitos 2 kg", price: "$ 3.000", match: (t) => t.includes("huesito") && t.includes("2") },
          { name: "Cabeza", price: "$ 3.000", match: (t) => t.includes("cabeza") },
        ];
        const yLeft = spreadY(520, 916, left.length);
        const yRight = spreadY(492, 954, right.length);
        const list = [];
        left.forEach((it, i) => {
          list.push({ id: `cer_li_${i}`, kind: "item", align: "right", right: 305, cy: yLeft[i], w: 280, h: 46, size: 32, text: it.name });
          list.push({ id: `cer_lp_${i}`, kind: "price", cx: 422, cy: yLeft[i], w: 185, h: 46, size: 34, text: it.price, match: it.match });
        });
        right.forEach((it, i) => {
          list.push({ id: `cer_ri_${i}`, kind: "item", align: "right", right: 817, cy: yRight[i], w: 270, h: 46, size: 32, text: it.name });
          list.push({ id: `cer_rp_${i}`, kind: "price", cx: 940, cy: yRight[i], w: 185, h: 46, size: 34, text: it.price, match: it.match });
        });
        // Bloque inferior "Por pieza entera" (4 precios)
        list.push({ id: "cer_pz_pechito", kind: "price", cx: 412, cy: 1160, w: 190, h: 46, size: 34, text: "$ 7.800", match: (t) => t === "pechito", afterPieza: true });
        list.push({ id: "cer_pz_carre", kind: "price", cx: 412, cy: 1236, w: 190, h: 46, size: 34, text: "$ 7.800", match: (t) => t === "carre", afterPieza: true });
        list.push({ id: "cer_pz_jamon", kind: "price", cx: 911, cy: 1160, w: 190, h: 46, size: 34, text: "$ 6.050", match: (t) => t === "jamon", afterPieza: true });
        list.push({ id: "cer_pz_paleta", kind: "price", cx: 911, cy: 1236, w: 190, h: 46, size: 34, text: "$ 4.050", match: (t) => t === "paleta", afterPieza: true });
        return list;
      })(),
    },
  };

  function loadStoriesState() {
    const state = {};
    Object.keys(STORIES_CONFIG).forEach((slug) => {
      state[slug] = {};
      STORIES_CONFIG[slug].fields.forEach((f) => {
        state[slug][f.id] = f.text;
      });
    });
    try {
      const saved = localStorage.getItem(STORIES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        Object.keys(state).forEach((slug) => {
          if (parsed[slug]) {
            Object.keys(state[slug]).forEach((id) => {
              if (typeof parsed[slug][id] === "string") {
                state[slug][id] = parsed[slug][id];
              }
            });
          }
        });
      }
    } catch (_) {}
    return state;
  }

  function saveStoriesState() {
    try {
      localStorage.setItem(STORIES_STORAGE_KEY, JSON.stringify(storiesState));
    } catch (_) {}
  }

  const storiesState = loadStoriesState();
  const bgCache = {};
  Object.keys(STORIES_CONFIG).forEach((slug) => {
    const img = new Image();
    img.src = STORIES_CONFIG[slug].bg;
    bgCache[slug] = img;
  });

  let activeSlug = null;

  const docTitleEl = document.getElementById("doc-title");
  const docMetaEl = document.getElementById("doc-meta");
  const groupsBar = document.querySelector(".groups-bar");
  const tplButtons = document.querySelectorAll(".btn-tpl");
  const artboardEl = document.getElementById("artboard");
  const artboardBaseEl = document.getElementById("artboard-base");
  const groupBannersEl = document.getElementById("group-banners");
  const artboardOverlayEl = document.getElementById("artboard-overlay");
  const btnMoveModeEl = document.getElementById("btn-move-mode");
  const moveActionsEl = document.getElementById("move-actions");
  const btnExportEl = document.getElementById("btn-export");
  const btnExportVideoEl = document.getElementById("btn-export-video");
  const inputExcelEl = document.getElementById("input-excel");
  const workspaceEl = document.getElementById("workspace");
  const canvasWrapperEl = document.getElementById("canvas-wrapper");

  function applyStoryZoom() {
    if (!activeSlug) return;
    const activeZoomBtn = document.querySelector(".btn-zoom.active");
    const mode = activeZoomBtn ? activeZoomBtn.dataset.zoom : "fit";
    let scale = 1;
    if (mode === "fit") {
      const pad = 48;
      scale = Math.min((workspaceEl.clientWidth - pad) / STORY_W, (workspaceEl.clientHeight - pad) / STORY_H, 1);
    } else {
      scale = parseFloat(mode);
    }
    artboardEl.style.transform = `scale(${scale})`;
    canvasWrapperEl.style.width = `${STORY_W * scale}px`;
    canvasWrapperEl.style.height = `${STORY_H * scale}px`;
  }

  function renderStoryView(slug) {
    const cfg = STORIES_CONFIG[slug];
    if (!cfg) return;
    artboardOverlayEl.innerHTML = "";

    const bg = document.createElement("img");
    bg.src = cfg.bg;
    bg.className = "story-bg";
    bg.draggable = false;
    artboardOverlayEl.appendChild(bg);

    cfg.fields.forEach((f) => {
      const el = document.createElement("div");
      const isPrice = f.kind === "price";
      const align = f.align || (isPrice ? "center" : "right");
      el.className = `story-field ${isPrice ? "story-price" : align === "center" ? "story-price" : "story-item"}`;
      if (!isPrice && align === "center") {
        el.style.webkitTextStroke = "0px";
      }
      el.contentEditable = "true";
      el.spellcheck = false;
      el.textContent = storiesState[slug][f.id];

      const leftPx = align === "right" ? f.right - f.w : f.cx - f.w / 2;
      el.style.left = `${leftPx}px`;
      el.style.top = `${f.cy - f.h / 2}px`;
      el.style.width = `${f.w}px`;
      el.style.height = `${f.h}px`;
      el.style.fontSize = `${f.size}px`;

      el.addEventListener("input", () => {
        storiesState[slug][f.id] = el.innerText.trim();
        saveStoriesState();
      });

      artboardOverlayEl.appendChild(el);
    });
  }

  tplButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tpl = btn.dataset.tpl;
      if (STORIES_CONFIG[tpl]) {
        activeSlug = tpl;
        tplButtons.forEach((b) => b.classList.toggle("active", b.dataset.tpl === tpl));
        docTitleEl.textContent = STORIES_CONFIG[tpl].title;
        docMetaEl.textContent = "1080 × 1920 px";
        groupsBar.classList.add("hidden");
        btnMoveModeEl.classList.add("hidden");
        moveActionsEl.classList.add("hidden");
        artboardBaseEl.classList.add("hidden");
        groupBannersEl.classList.add("hidden");
        artboardEl.classList.add("story-mode");
        renderStoryView(tpl);
        applyStoryZoom();
      } else {
        activeSlug = null;
      }
    });
  });

  document.querySelectorAll(".btn-zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (activeSlug) setTimeout(applyStoryZoom, 0);
    });
  });

  window.addEventListener("resize", () => {
    if (activeSlug) applyStoryZoom();
  });

  // --- Excel para las 6 pestañas: actualiza SOLO LOS PRECIOS ---
  function applyStoryExcel(slug, rows2D) {
    const cfg = STORIES_CONFIG[slug];
    let [nameCol, priceCol] = cfg.excelDefaultCols;

    // Buscar encabezado dinámico en las primeras 3 filas
    outer: for (let r = 0; r < Math.min(3, rows2D.length); r++) {
      const row = rows2D[r] || [];
      for (let c = 0; c < row.length; c++) {
        if (normalizeText(row[c]) === cfg.excelHeader) {
          // Para CERDO (mayúsculas en col 14 vs minúsculas en col 11), preferir col >= 13
          if (cfg.excelHeader === "cerdo" && c < 13) continue;
          nameCol = c;
          priceCol = c + 1;
          break outer;
        }
      }
    }

    const entriesBeforePieza = [];
    const entriesAfterPieza = [];
    let passedPieza = false;

    for (let r = 1; r < rows2D.length; r++) {
      const row = rows2D[r] || [];
      const norm = normalizeText(row[nameCol]);
      if (norm.includes("cerdo por pieza")) {
        passedPieza = true;
        continue;
      }
      const price = parsePriceValue(row[priceCol]);
      if (norm && price !== null) {
        if (passedPieza) entriesAfterPieza.push({ norm, price });
        else entriesBeforePieza.push({ norm, price });
      }
    }

    let updated = 0;
    const priceFields = cfg.fields.filter((f) => f.kind === "price" && typeof f.match === "function");

    priceFields.forEach((f) => {
      let found = null;
      if (f.globalScan) {
        // Buscar en cualquier columna (ej. CAJON DE POLLO en col AN/AP)
        for (let r = 0; r < rows2D.length && !found; r++) {
          const row = rows2D[r] || [];
          for (let c = 0; c < row.length; c++) {
            const norm = normalizeText(row[c]);
            if (norm && f.match(norm)) {
              const p = parsePriceValue(row[c + 1]) ?? parsePriceValue(row[c + 2]);
              if (p !== null) {
                found = { price: p };
                break;
              }
            }
          }
        }
      } else {
        const pool = f.afterPieza ? entriesAfterPieza : entriesBeforePieza;
        found = pool.find((e) => f.match(e.norm));
      }

      if (found) {
        storiesState[slug][f.id] = cfg.formatPrice(found.price);
        updated++;
      }
    });

    saveStoriesState();
    if (activeSlug === slug) renderStoryView(slug);
    showToast(`${cfg.title}: se actualizaron ${updated} de ${priceFields.length} precios desde el Excel.`);
  }

  window.__excelHandlers = window.__excelHandlers || [];
  window.__excelHandlers.push((rows2D) => {
    Object.keys(STORIES_CONFIG).forEach((slug) => applyStoryExcel(slug, rows2D));
  });

  inputExcelEl.addEventListener("change", (e) => {
    if (!activeSlug) return;
    e.stopImmediatePropagation();
    const file = e.target.files && e.target.files[0];
    if (!file || typeof XLSX === "undefined") return;

    const slug = activeSlug;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const workbook = XLSX.read(new Uint8Array(ev.target.result), { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows2D = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
        applyStoryExcel(slug, rows2D);
      } catch (_) {
        showToast("Error al leer el archivo Excel/CSV.", true);
      }
    };
    reader.readAsArrayBuffer(file);
  }, true);

  // --- Dibujo en Canvas (1080x1920) para PNG y Video MP4 10s ---
  function drawStoryFields(ctx, slug, timeSec) {
    const cfg = STORIES_CONFIG[slug];
    const animate = typeof timeSec === "number";
    const items = cfg.fields.filter((f) => f.kind === "item");
    const prices = cfg.fields.filter((f) => f.kind === "price");

    const itemDelay = items.length > 0 ? Math.min(0.14, 1.0 / Math.max(items.length, 1)) : 0;
    const priceDelay = Math.min(0.14, 1.0 / Math.max(prices.length, 1));
    const priceStartBase = items.length > 0 ? 1.0 : 0.0;

    items.forEach((f, idx) => {
      const t = animate ? timeSec - idx * itemDelay : 99;
      const align = f.align || "right";
      const x = align === "right" ? f.right : f.cx;
      drawAnimatedTextBlock(ctx, storiesState[slug][f.id], x, f.cy, align, f.size, t, 1.0);
    });

    prices.forEach((f, idx) => {
      const t = animate ? timeSec - (priceStartBase + idx * priceDelay) : 99;
      drawAnimatedTextBlock(ctx, storiesState[slug][f.id], f.cx, f.cy, "center", f.size, t, 1.0);
    });
  }

  // Exportar PNG
  btnExportEl.addEventListener("click", async (e) => {
    if (!activeSlug) return;
    e.stopImmediatePropagation();

    const slug = activeSlug;
    const cfg = STORIES_CONFIG[slug];
    const bgImg = bgCache[slug];

    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (!bgImg.complete) await new Promise((r) => (bgImg.onload = r));

    const canvas = document.createElement("canvas");
    canvas.width = STORY_W;
    canvas.height = STORY_H;
    const ctx = canvas.getContext("2d");

    ctx.drawImage(bgImg, 0, 0, STORY_W, STORY_H);
    drawStoryFields(ctx, slug, null);

    const link = document.createElement("a");
    link.download = `${cfg.filePrefix}-1080x1920.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, true);

  // Exportar Video MP4 10s
  async function pickVideoConfig(fps) {
    const codecs = ["avc1.64002a", "avc1.4d002a", "avc1.42002a", "avc1.640028"];
    const accels = ["prefer-hardware", "no-preference"];
    for (const hardwareAcceleration of accels) {
      for (const codec of codecs) {
        const cfg = { codec, width: STORY_W, height: STORY_H, bitrate: 7_000_000, framerate: fps, hardwareAcceleration };
        try {
          const res = await VideoEncoder.isConfigSupported(cfg);
          if (res && res.supported) return cfg;
        } catch (_) {}
      }
    }
    return null;
  }

  btnExportVideoEl.addEventListener("click", async (e) => {
    if (!activeSlug) return;
    e.stopImmediatePropagation();

    if (typeof VideoEncoder === "undefined" || typeof Mp4Muxer === "undefined") {
      showToast("WebCodecs o mp4-muxer no disponibles en este navegador.", true);
      return;
    }

    const slug = activeSlug;
    const cfg = STORIES_CONFIG[slug];
    const bgImg = bgCache[slug];

    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (!bgImg.complete) await new Promise((r) => (bgImg.onload = r));

    const originalLabel = btnExportVideoEl.textContent;
    btnExportVideoEl.disabled = true;
    btnExportVideoEl.textContent = "Renderizando 0%";
    const t0 = performance.now();

    try {
      const DURATION_SEC = 10;
      const FPS = 30;
      const TOTAL_FRAMES = DURATION_SEC * FPS;
      const TEXT_ANIM_END_SEC = 3.2;

      const config = await pickVideoConfig(FPS);
      if (!config) throw new Error("Códec H.264 1080x1920 no soportado.");

      const fullStatic = document.createElement("canvas");
      fullStatic.width = STORY_W;
      fullStatic.height = STORY_H;
      const fCtx = fullStatic.getContext("2d");
      fCtx.drawImage(bgImg, 0, 0, STORY_W, STORY_H);
      drawStoryFields(fCtx, slug, null);

      const canvas = document.createElement("canvas");
      canvas.width = STORY_W;
      canvas.height = STORY_H;
      const ctx = canvas.getContext("2d", { alpha: false });

      const muxer = new Mp4Muxer.Muxer({
        target: new Mp4Muxer.ArrayBufferTarget(),
        video: { codec: "avc", width: STORY_W, height: STORY_H },
        fastStart: "in-memory",
      });

      let encodeError = null;
      const encoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (err) => { encodeError = err; },
      });
      encoder.configure(config);

      const frameDurationUs = Math.round(1_000_000 / FPS);

      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (encodeError) throw encodeError;
        if (encoder.encodeQueueSize > 12) {
          await new Promise((r) => encoder.addEventListener("dequeue", r, { once: true }));
        }

        const timeSec = i / FPS;
        if (timeSec < TEXT_ANIM_END_SEC) {
          ctx.drawImage(bgImg, 0, 0, STORY_W, STORY_H);
          drawStoryFields(ctx, slug, timeSec);
        } else {
          ctx.drawImage(fullStatic, 0, 0);
        }

        const frame = new VideoFrame(canvas, { timestamp: i * frameDurationUs, duration: frameDurationUs });
        encoder.encode(frame, { keyFrame: i % FPS === 0 });
        frame.close();

        if (i % 30 === 0 || i === TOTAL_FRAMES - 1) {
          btnExportVideoEl.textContent = `Renderizando ${Math.round(((i + 1) / TOTAL_FRAMES) * 100)}%`;
          await new Promise((r) => requestAnimationFrame(r));
        }
      }

      await encoder.flush();
      encoder.close();
      if (encodeError) throw encodeError;
      muxer.finalize();

      const secs = ((performance.now() - t0) / 1000).toFixed(1);
      const blob = new Blob([muxer.target.buffer], { type: "video/mp4" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `${cfg.filePrefix}-1080x1920-10s.mp4`;
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      showToast(`${cfg.title} MP4 (10s) renderizado en ${secs}s.`);
    } catch (err) {
      console.error("Error renderizando MP4:", err);
      showToast(`Error al renderizar MP4: ${err.message || err}`, true);
    } finally {
      btnExportVideoEl.disabled = false;
      btnExportVideoEl.textContent = originalLabel;
    }
  }, true);
})();

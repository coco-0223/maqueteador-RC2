(() => {
  const STORY_W = 1080;
  const STORY_H = 1920;
  const VACUNO_STORAGE_KEY = "maqueteador-rc2-vacuno-v1";

  // Centros Y exactos medidos píxel a píxel de cada pastilla en assets/vacuno-notext.png
  const ROW_HEIGHT = 43;

  const DEFAULT_VACUNO = {
    left: [
      { row: 0, cy: 506, item: "Bola de lomo", price: "$ 18.500", match: (t) => t.includes("bola") },
      { row: 1, cy: 561, item: "Cuadrada", price: "$ 19.000", match: (t) => t === "cuadrada" || (t.includes("cuadrada") && !t.includes("bola")) },
      { row: 2, cy: 618, item: "Nalga", price: "$ 22.900", match: (t) => t === "nalga" || (t.includes("nalga") && !t.includes("tapa")) },
      { row: 3, cy: 675, item: "Peceto", price: "$ 24.500", match: (t) => t.includes("peceto") },
      { row: 4, cy: 732, item: "Tapa de Nalga", price: "$ 17.500", match: (t) => t.includes("tapa") && t.includes("nalga") },
      { row: 5, cy: 787, item: "Colita de Cuadril", price: "$ 21.500", match: (t) => t.includes("colita") },
      { row: 6, cy: 844, item: "Cuadril", price: "$ 21.500", match: (t) => t === "cuadril" || (t.includes("cuadril") && !t.includes("colita")) },
      { row: 7, cy: 901, item: "Asado", price: "$ 20.900", match: (t) => t === "asado" || (t.includes("asado") && !t.includes("tapa")) },
      { row: 8, cy: 958, item: "Vacio", price: "$ 23.500", match: (t) => t.includes("vacio") },
      { row: 9, cy: 1016, item: "Matambre", price: "$ 18.900", match: (t) => t.includes("matambre") },
      { row: 10, cy: 1072, item: "Bife angosto", price: "$ 17.000", match: (t) => t.includes("angosto") },
      { row: 11, cy: 1134, item: "Bife Ancho", price: "$ 16.400", match: (t) => t.includes("ancho") },
      { row: 12, cy: 1189, item: "Bifes Surtidos", price: "$ 16.400", match: (t) => t.includes("surtido") && !t.includes("2") },
      // fila 13 vacía en el diseño original
      { row: 14, cy: 1303, item: "Lomo", price: "$ 22.500", match: (t) => t === "lomo" },
      { row: 15, cy: 1360, item: "Paleta", price: "$ 16.400", match: (t) => t.includes("paleta") },
      { row: 16, cy: 1416, item: "Roast Beef", price: "$ 15.400", match: (t) => t.includes("roast") },
    ],
    right: [
      { row: 0, cy: 504, item: "Osobuco", price: "$ 12.000", match: (t) => t === "osobuco" },
      { row: 1, cy: 560, item: "Osobuco 2kg", price: "$ 19.900", match: (t) => t.includes("osobuco") && t.includes("2") && !t.includes("esp") },
      { row: 2, cy: 617, item: "Chiquizuela", price: "$ 8.000", match: (t) => t.includes("chiqui") },
      { row: 3, cy: 675, item: "Espinazo", price: "$ 5.000", match: (t) => t === "espinazo" },
      { row: 4, cy: 732, item: "Espinazo 2 kg", price: "$ 9.000", match: (t) => t.includes("espinazo") && t.includes("2") },
      { row: 5, cy: 788, item: "Picada", price: "$ 15.000", match: (t) => t === "picada" },
      { row: 6, cy: 845, item: "Picada 2kg", price: "$ 22.000", match: (t) => t.includes("picada") && t.includes("2") },
      { row: 7, cy: 903, item: "Cartilago", price: "$ 2.000", match: (t) => t.includes("cartilago") },
      { row: 8, cy: 960, item: "Falda", price: "$ 11.500", match: (t) => t === "falda" },
      { row: 9, cy: 1016, item: "Falda 2kg", price: "$ 19.000", match: (t) => t.includes("falda") && t.includes("2") },
      { row: 10, cy: 1074, item: "Tortuguita", price: "$ 16.500", match: (t) => t.includes("tortu") },
      { row: 11, cy: 1132, item: "Palomita", price: "$ 16.500", match: (t) => t.includes("palomita") },
      { row: 12, cy: 1188, item: "Tapa de asado", price: "$ 16.500", match: (t) => t.includes("tapa") && t.includes("asado") },
      { row: 13, cy: 1245, item: "Entraña", price: "$ 23.000", match: (t) => t.includes("entrana") },
      { row: 14, cy: 1303, item: "Arañita", price: "$ 21.500", match: (t) => t.includes("aranita") },
      { row: 15, cy: 1360, item: "Osobuco Esp.", price: "$ 15.000", match: (t) => t.includes("osobuco") && t.includes("esp") && !t.includes("2") },
      { row: 16, cy: 1416, item: "Osobuco Esp. 2kg", price: "$ 28.000", match: (t) => t.includes("osobuco") && t.includes("esp") && t.includes("2") },
    ],
  };

  function loadVacunoState() {
    const state = {
      left: DEFAULT_VACUNO.left.map((r) => ({ row: r.row, cy: r.cy, item: r.item, price: r.price })),
      right: DEFAULT_VACUNO.right.map((r) => ({ row: r.row, cy: r.cy, item: r.item, price: r.price })),
    };
    try {
      const saved = localStorage.getItem(VACUNO_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        ["left", "right"].forEach((col) => {
          if (Array.isArray(parsed[col])) {
            parsed[col].forEach((r, i) => {
              if (state[col][i]) {
                if (typeof r.item === "string") state[col][i].item = r.item;
                if (typeof r.price === "string") state[col][i].price = r.price;
              }
            });
          }
        });
      }
    } catch (_) {}
    return state;
  }

  function saveVacunoState() {
    try {
      localStorage.setItem(VACUNO_STORAGE_KEY, JSON.stringify(vacunoState));
    } catch (_) {}
  }

  const vacunoState = loadVacunoState();
  let currentTemplate = "destacados";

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

  const vacunoBgImg = new Image();
  vacunoBgImg.src = "assets/vacuno-notext.png";

  function applyStoryZoom() {
    if (currentTemplate !== "vacuno") return;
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

  function renderVacunoView() {
    artboardOverlayEl.innerHTML = "";

    const bg = document.createElement("img");
    bg.src = "assets/vacuno-notext.png";
    bg.className = "story-bg";
    bg.draggable = false;
    artboardOverlayEl.appendChild(bg);

    // Columna izquierda
    vacunoState.left.forEach((entry, idx) => {
      const y = entry.cy - ROW_HEIGHT / 2;

      const itemEl = document.createElement("div");
      itemEl.className = "story-field story-item";
      itemEl.contentEditable = "true";
      itemEl.spellcheck = false;
      itemEl.textContent = entry.item;
      itemEl.style.left = "14px";
      itemEl.style.top = `${y}px`;
      itemEl.style.width = "302px";
      itemEl.style.height = `${ROW_HEIGHT}px`;
      itemEl.style.fontSize = "31px";
      itemEl.addEventListener("input", () => {
        vacunoState.left[idx].item = itemEl.innerText.trim();
        saveVacunoState();
      });

      const priceEl = document.createElement("div");
      priceEl.className = "story-field story-price";
      priceEl.contentEditable = "true";
      priceEl.spellcheck = false;
      priceEl.textContent = entry.price;
      priceEl.style.left = "332px";
      priceEl.style.top = `${y}px`;
      priceEl.style.width = "186px";
      priceEl.style.height = `${ROW_HEIGHT}px`;
      priceEl.style.fontSize = "33px";
      priceEl.addEventListener("input", () => {
        vacunoState.left[idx].price = priceEl.innerText.trim();
        saveVacunoState();
      });

      artboardOverlayEl.appendChild(itemEl);
      artboardOverlayEl.appendChild(priceEl);
    });

    // Columna derecha
    vacunoState.right.forEach((entry, idx) => {
      const y = entry.cy - ROW_HEIGHT / 2;

      const itemEl = document.createElement("div");
      itemEl.className = "story-field story-item";
      itemEl.contentEditable = "true";
      itemEl.spellcheck = false;
      itemEl.textContent = entry.item;
      itemEl.style.left = "530px";
      itemEl.style.top = `${y}px`;
      itemEl.style.width = "296px";
      itemEl.style.height = `${ROW_HEIGHT}px`;
      itemEl.style.fontSize = entry.item.length > 14 ? "27px" : "31px";
      itemEl.addEventListener("input", () => {
        vacunoState.right[idx].item = itemEl.innerText.trim();
        saveVacunoState();
      });

      const priceEl = document.createElement("div");
      priceEl.className = "story-field story-price";
      priceEl.contentEditable = "true";
      priceEl.spellcheck = false;
      priceEl.textContent = entry.price;
      priceEl.style.left = "844px";
      priceEl.style.top = `${y}px`;
      priceEl.style.width = "186px";
      priceEl.style.height = `${ROW_HEIGHT}px`;
      priceEl.style.fontSize = "33px";
      priceEl.addEventListener("input", () => {
        vacunoState.right[idx].price = priceEl.innerText.trim();
        saveVacunoState();
      });

      artboardOverlayEl.appendChild(itemEl);
      artboardOverlayEl.appendChild(priceEl);
    });

    // CTA inferior animado
    const ctaEl = document.createElement("div");
    ctaEl.className = "story-cta";
    ctaEl.innerHTML = "<div>Respondé con la palabra COMPRAR y armá tu</div><div>pedido de manera automática e inmediata!</div>";
    artboardOverlayEl.appendChild(ctaEl);
  }

  function switchTemplate(tpl) {
    currentTemplate = tpl;
    tplButtons.forEach((b) => b.classList.toggle("active", b.dataset.tpl === tpl));

    if (tpl === "vacuno") {
      docTitleEl.textContent = "Lista de Precios — Vacuno MCP";
      docMetaEl.textContent = "1080 × 1920 px";
      groupsBar.classList.add("hidden");
      btnMoveModeEl.classList.add("hidden");
      moveActionsEl.classList.add("hidden");
      artboardBaseEl.classList.add("hidden");
      groupBannersEl.classList.add("hidden");
      artboardEl.classList.add("story-mode");
      renderVacunoView();
      applyStoryZoom();
    } else {
      docTitleEl.textContent = "Nuevas Sugerencias MCP";
      docMetaEl.textContent = "1080 × 1350 px";
      groupsBar.classList.remove("hidden");
      btnMoveModeEl.classList.remove("hidden");
      artboardBaseEl.classList.remove("hidden");
      artboardEl.classList.remove("story-mode");
      artboardOverlayEl.innerHTML = "";
      // Re-aplicar grupo activo de Destacados si había uno seleccionado
      const activeGroupBtn = document.querySelector(".btn-group.active");
      if (activeGroupBtn) {
        activeGroupBtn.click();
        activeGroupBtn.click();
      }
      if (typeof applyZoom === "function") applyZoom();
    }
  }

  tplButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tpl = btn.dataset.tpl;
      if (tpl === "vacuno" || tpl === "destacados") {
        switchTemplate(tpl);
      } else {
        currentTemplate = tpl;
      }
    });
  });

  document.querySelectorAll(".btn-zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (currentTemplate === "vacuno") setTimeout(applyStoryZoom, 0);
    });
  });

  window.addEventListener("resize", () => {
    if (currentTemplate === "vacuno") applyStoryZoom();
  });

  // --- Excel para Vacuno: actualiza SOLO LOS PRECIOS leyendo la columna VACUNO (cols F y G) ---
  function applyVacunoExcel(rows2D) {
    // Detectar dinámicamente en qué columna está el encabezado "VACUNO" (por defecto col 5 y 6)
    let nameCol = 5;
    let priceCol = 6;
    for (let r = 0; r < Math.min(5, rows2D.length); r++) {
      const row = rows2D[r] || [];
      for (let c = 0; c < row.length; c++) {
        if (normalizeText(row[c]) === "vacuno") {
          nameCol = c;
          priceCol = c + 1;
          break;
        }
      }
    }

    const entries = [];
    for (let r = 1; r < rows2D.length; r++) {
      const row = rows2D[r] || [];
      const norm = normalizeText(row[nameCol]);
      const price = parsePriceValue(row[priceCol]);
      if (norm && price !== null) {
        entries.push({ norm, price });
      }
    }

    let updated = 0;
    const missing = [];

    ["left", "right"].forEach((col) => {
      DEFAULT_VACUNO[col].forEach((def, idx) => {
        const found = entries.find((e) => def.match(e.norm));
        if (found) {
          vacunoState[col][idx].price = formatPriceARS(found.price);
          updated++;
        } else {
          missing.push(def.item);
        }
      });
    });

    saveVacunoState();
    if (currentTemplate === "vacuno") renderVacunoView();

    const total = DEFAULT_VACUNO.left.length + DEFAULT_VACUNO.right.length;
    if (missing.length === 0) {
      showToast(`Vacuno: se actualizaron los ${updated} precios desde el Excel.`);
    } else {
      showToast(`Vacuno: ${updated}/${total} precios actualizados. Sin encontrar: ${missing.slice(0, 5).join(", ")}${missing.length > 5 ? "..." : ""}.`, true);
    }
  }

  window.__excelHandlers = window.__excelHandlers || [];
  window.__excelHandlers.push((rows2D) => applyVacunoExcel(rows2D));

  inputExcelEl.addEventListener("change", (e) => {
    if (currentTemplate !== "vacuno") return;
    e.stopImmediatePropagation();
    const file = e.target.files && e.target.files[0];
    if (!file || typeof XLSX === "undefined") return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const workbook = XLSX.read(new Uint8Array(ev.target.result), { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows2D = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
        applyVacunoExcel(rows2D);
      } catch (_) {
        showToast("Error al leer el archivo Excel/CSV.", true);
      }
    };
    reader.readAsArrayBuffer(file);
  }, true);

  // --- Dibujo en Canvas (1080x1920) para PNG y Video MP4 10s ---
  function drawVacunoCta(ctx, scale) {
    ctx.save();
    ctx.translate(540, 1672);
    ctx.scale(scale, scale);
    ctx.font = "800 33px Montserrat, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 3;
    ctx.fillText("Respondé con la palabra COMPRAR y armá tu", 0, -21);
    ctx.fillText("pedido de manera automática e inmediata!", 0, 21);
    ctx.restore();
  }

  function drawVacunoTextColumns(ctx, timeSec) {
    const animate = typeof timeSec === "number";
    const rowDelay = 0.08;

    // Columna izquierda
    vacunoState.left.forEach((entry) => {
      const cy = entry.cy;
      const itemT = animate ? timeSec - entry.row * rowDelay : 99;
      const priceT = animate ? timeSec - (1.0 + entry.row * rowDelay) : 99;

      drawAnimatedTextBlock(ctx, entry.item, 310, cy, "right", 31, itemT, 1.0);
      drawAnimatedTextBlock(ctx, entry.price, 425, cy, "center", 33, priceT, 1.0);
    });

    // Columna derecha
    vacunoState.right.forEach((entry) => {
      const cy = entry.cy;
      const itemFont = entry.item.length > 14 ? 27 : 31;
      const itemT = animate ? timeSec - entry.row * rowDelay : 99;
      const priceT = animate ? timeSec - (1.0 + entry.row * rowDelay) : 99;

      drawAnimatedTextBlock(ctx, entry.item, 820, cy, "right", itemFont, itemT, 1.0);
      drawAnimatedTextBlock(ctx, entry.price, 937, cy, "center", 33, priceT, 1.0);
    });
  }

  // Exportar PNG para Vacuno (1080x1920)
  btnExportEl.addEventListener("click", async (e) => {
    if (currentTemplate !== "vacuno") return;
    e.stopImmediatePropagation();

    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (!vacunoBgImg.complete) {
      await new Promise((r) => (vacunoBgImg.onload = r));
    }

    const canvas = document.createElement("canvas");
    canvas.width = STORY_W;
    canvas.height = STORY_H;
    const ctx = canvas.getContext("2d");

    ctx.drawImage(vacunoBgImg, 0, 0, STORY_W, STORY_H);
    drawVacunoTextColumns(ctx, null);
    drawVacunoCta(ctx, 1);

    const link = document.createElement("a");
    link.download = "Vacuno-MCP-1080x1920.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, true);

  // Exportar Video MP4 10s para Vacuno (1080x1920 @ 30fps con WebCodecs + mp4-muxer)
  async function pickStoryVideoConfig(fps) {
    const codecs = ["avc1.64002a", "avc1.4d002a", "avc1.42002a", "avc1.640028"];
    const accels = ["prefer-hardware", "no-preference"];
    for (const hardwareAcceleration of accels) {
      for (const codec of codecs) {
        const cfg = {
          codec,
          width: STORY_W,
          height: STORY_H,
          bitrate: 7_000_000,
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

  btnExportVideoEl.addEventListener("click", async (e) => {
    if (currentTemplate !== "vacuno") return;
    e.stopImmediatePropagation();

    if (typeof VideoEncoder === "undefined" || typeof Mp4Muxer === "undefined") {
      showToast("WebCodecs o mp4-muxer no disponibles en este navegador.", true);
      return;
    }

    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (!vacunoBgImg.complete) {
      await new Promise((r) => (vacunoBgImg.onload = r));
    }

    const originalLabel = btnExportVideoEl.textContent;
    btnExportVideoEl.disabled = true;
    btnExportVideoEl.textContent = "Renderizando 0%";
    const t0 = performance.now();

    try {
      const DURATION_SEC = 10;
      const FPS = 30;
      const TOTAL_FRAMES = DURATION_SEC * FPS;
      const PULSE_PERIOD_MS = 1600;
      const TEXT_ANIM_END_SEC = 1.0 + 16 * 0.08 + 1.0; // ~3.28s

      const config = await pickStoryVideoConfig(FPS);
      if (!config) throw new Error("Códec H.264 1080x1920 no soportado.");

      // Capa estática completa para blitear a máxima velocidad luego del seg 3.3
      const fullStatic = document.createElement("canvas");
      fullStatic.width = STORY_W;
      fullStatic.height = STORY_H;
      const fCtx = fullStatic.getContext("2d");
      fCtx.drawImage(vacunoBgImg, 0, 0, STORY_W, STORY_H);
      drawVacunoTextColumns(fCtx, null);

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
        const phase = ((timeSec * 1000) % PULSE_PERIOD_MS) / PULSE_PERIOD_MS;
        const ctaScale = 1 + 0.12 * (0.5 - 0.5 * Math.cos(2 * Math.PI * phase));

        if (timeSec < TEXT_ANIM_END_SEC) {
          ctx.drawImage(vacunoBgImg, 0, 0, STORY_W, STORY_H);
          drawVacunoTextColumns(ctx, timeSec);
        } else {
          ctx.drawImage(fullStatic, 0, 0);
        }
        drawVacunoCta(ctx, ctaScale);

        const frame = new VideoFrame(canvas, {
          timestamp: i * frameDurationUs,
          duration: frameDurationUs,
        });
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
      link.download = "Vacuno-MCP-1080x1920-10s.mp4";
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      showToast(`Vacuno MP4 (10s) renderizado en ${secs}s.`);
    } catch (err) {
      console.error("Error renderizando Vacuno MP4:", err);
      showToast(`Error al renderizar Vacuno MP4: ${err.message || err}`, true);
    } finally {
      btnExportVideoEl.disabled = false;
      btnExportVideoEl.textContent = originalLabel;
    }
  }, true);
})();

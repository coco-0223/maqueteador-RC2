(() => {
  const STORY_W = 1080;
  const STORY_H = 1920;
  const MAYORISTA_STORAGE_KEY = "maqueteador-rc2-mayorista-v1";

  const DEFAULT_MAYORISTA = {
    pollo: [
      { key: "pata", cy: 668, item: "Pata", x10: "3200", x20: "3000" },
      { key: "suprema", cy: 716, item: "Suprema", x10: "8200", x20: "8000" },
      { key: "alita", cy: 764, item: "Alita", x10: "1500", x20: "1500" },
      { key: "menudo", cy: 812, item: "Menudo", x10: "1000", x20: "1000" },
    ],
    cajon: {
      cy: 1165,
      item: "Cajón de Pollo",
      price: "61000",
    },
    cerdo: [
      { key: "pechito_carre", cy: 1515, item: "Pechito y Carré", price: "7700" },
      { key: "bondiola", cy: 1612, item: "Bondiola", price: "8700" },
      { key: "jamon", cy: 1660, item: "Jamón", price: "5000" },
      { key: "paleta", cy: 1708, item: "Paleta", price: "4000" },
    ],
  };

  function loadMayoristaState() {
    const state = structuredClone(DEFAULT_MAYORISTA);
    try {
      const saved = localStorage.getItem(MAYORISTA_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.pollo)) {
          parsed.pollo.forEach((r, i) => {
            if (state.pollo[i]) {
              if (typeof r.item === "string") state.pollo[i].item = r.item;
              if (typeof r.x10 === "string") state.pollo[i].x10 = r.x10;
              if (typeof r.x20 === "string") state.pollo[i].x20 = r.x20;
            }
          });
        }
        if (parsed.cajon) {
          if (typeof parsed.cajon.item === "string") state.cajon.item = parsed.cajon.item;
          if (typeof parsed.cajon.price === "string") state.cajon.price = parsed.cajon.price;
        }
        if (Array.isArray(parsed.cerdo)) {
          parsed.cerdo.forEach((r, i) => {
            if (state.cerdo[i]) {
              if (typeof r.item === "string") state.cerdo[i].item = r.item;
              if (typeof r.price === "string") state.cerdo[i].price = r.price;
            }
          });
        }
      }
    } catch (_) {}
    return state;
  }

  function saveMayoristaState() {
    try {
      localStorage.setItem(MAYORISTA_STORAGE_KEY, JSON.stringify(mayoristaState));
    } catch (_) {}
  }

  const mayoristaState = loadMayoristaState();
  let isActive = false;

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

  const mayoristaBgImg = new Image();
  mayoristaBgImg.src = "assets/mayorista-notext.png";

  function applyMayoristaZoom() {
    if (!isActive) return;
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

  function makeEditableField(className, text, left, cy, width, height, fontSize, onInput) {
    const el = document.createElement("div");
    el.className = `story-field ${className}`;
    el.contentEditable = "true";
    el.spellcheck = false;
    el.textContent = text;
    el.style.left = `${left}px`;
    el.style.top = `${cy - height / 2}px`;
    el.style.width = `${width}px`;
    el.style.height = `${height}px`;
    el.style.fontSize = `${fontSize}px`;
    el.addEventListener("input", () => {
      onInput(el.innerText.trim());
      saveMayoristaState();
    });
    return el;
  }

  function renderMayoristaView() {
    artboardOverlayEl.innerHTML = "";

    const bg = document.createElement("img");
    bg.src = "assets/mayorista-notext.png";
    bg.className = "story-bg";
    bg.draggable = false;
    artboardOverlayEl.appendChild(bg);

    // 1. Pollo (x10 kg y x20 kg)
    mayoristaState.pollo.forEach((row, idx) => {
      artboardOverlayEl.appendChild(
        makeEditableField("story-item", row.item, 40, row.cy, 290, 48, 44, (v) => {
          mayoristaState.pollo[idx].item = v;
        })
      );
      artboardOverlayEl.appendChild(
        makeEditableField("story-price", row.x10, 400, row.cy, 170, 48, 44, (v) => {
          mayoristaState.pollo[idx].x10 = v;
        })
      );
      artboardOverlayEl.appendChild(
        makeEditableField("story-price", row.x20, 600, row.cy, 170, 48, 44, (v) => {
          mayoristaState.pollo[idx].x20 = v;
        })
      );
    });

    // 2. Cajón de Pollo
    artboardOverlayEl.appendChild(
      makeEditableField("story-item", mayoristaState.cajon.item, 80, mayoristaState.cajon.cy, 410, 50, 44, (v) => {
        mayoristaState.cajon.item = v;
      })
    );
    artboardOverlayEl.appendChild(
      makeEditableField("story-price", mayoristaState.cajon.price, 540, mayoristaState.cajon.cy, 230, 50, 44, (v) => {
        mayoristaState.cajon.price = v;
      })
    );

    // 3. Cerdo x pieza entera
    mayoristaState.cerdo.forEach((row, idx) => {
      artboardOverlayEl.appendChild(
        makeEditableField("story-item", row.item, 10, row.cy, 376, 48, 42, (v) => {
          mayoristaState.cerdo[idx].item = v;
        })
      );
      artboardOverlayEl.appendChild(
        makeEditableField("story-price", row.price, 435, row.cy, 190, 48, 44, (v) => {
          mayoristaState.cerdo[idx].price = v;
        })
      );
    });
  }

  tplButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.tpl === "mayorista") {
        isActive = true;
        tplButtons.forEach((b) => b.classList.toggle("active", b.dataset.tpl === "mayorista"));
        docTitleEl.textContent = "Lista Mayorista — Pollo y Cerdo";
        docMetaEl.textContent = "1080 × 1920 px";
        groupsBar.classList.add("hidden");
        btnMoveModeEl.classList.add("hidden");
        moveActionsEl.classList.add("hidden");
        artboardBaseEl.classList.add("hidden");
        groupBannersEl.classList.add("hidden");
        artboardEl.classList.add("story-mode");
        renderMayoristaView();
        applyMayoristaZoom();
      } else {
        isActive = false;
      }
    });
  });

  document.querySelectorAll(".btn-zoom").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (isActive) setTimeout(applyMayoristaZoom, 0);
    });
  });

  window.addEventListener("resize", () => {
    if (isActive) applyMayoristaZoom();
  });

  // --- Excel para Mayorista: columnas AP (idx 41) y AQ (idx 42), nombres en AN (idx 39) ---
  function applyMayoristaExcel(rows2D) {
    // Detectar dinámicamente col AP (x 10) y AQ (x 20) si existiera encabezado, o usar 41 y 42 por defecto
    let nameCol = 39; // AN
    let colAP = 41;   // AP (x 10)
    let colAQ = 42;   // AQ (x 20)

    for (let r = 0; r < Math.min(5, rows2D.length); r++) {
      const row = rows2D[r] || [];
      for (let c = 30; c < row.length; c++) {
        const t = normalizeText(row[c]);
        if (t === "x 10" || t === "x10") {
          colAP = c;
          colAQ = c + 1;
          nameCol = c - 2;
          break;
        }
      }
    }

    const entries = [];
    for (let r = 0; r < rows2D.length; r++) {
      const row = rows2D[r] || [];
      // El nombre suele estar en nameCol (AN), pero también revisamos nameCol+1 por si acaso
      const norm = normalizeText(row[nameCol]) || normalizeText(row[nameCol + 1]);
      const p10 = parsePriceValue(row[colAP]);
      const p20 = parsePriceValue(row[colAQ]);
      if (norm && (p10 !== null || p20 !== null)) {
        entries.push({ norm, p10, p20 });
      }
    }

    let updated = 0;

    // 1. Pollo (x10 y x20)
    const polloMap = {
      pata: (t) => t.includes("pata"),
      suprema: (t) => t.includes("suprema"),
      alita: (t) => t.includes("alita"),
      menudo: (t) => t.includes("menudo") || t.includes("memudo"),
    };

    const polloPrices = {};
    mayoristaState.pollo.forEach((row) => {
      const found = entries.find((e) => polloMap[row.key](e.norm));
      if (found) {
        // Regla 2: si solo hay un precio completado en x10 o x20, aplicar el mismo valor a ambos
        const v10 = found.p10 !== null ? found.p10 : found.p20;
        const v20 = found.p20 !== null ? found.p20 : found.p10;
        polloPrices[row.key] = { v10, v20 };
        updated++;
      }
    });

    // Regla 1: si Alita está más barata que Menudo, van al revés (intercambiar)
    if (polloPrices.alita && polloPrices.menudo) {
      if (polloPrices.alita.v10 < polloPrices.menudo.v10) {
        const tmp = polloPrices.alita;
        polloPrices.alita = polloPrices.menudo;
        polloPrices.menudo = tmp;
      }
    }

    mayoristaState.pollo.forEach((row) => {
      if (polloPrices[row.key]) {
        row.x10 = String(polloPrices[row.key].v10);
        row.x20 = String(polloPrices[row.key].v20);
      }
    });

    // 2. Cajón de Pollo
    const cajonFound = entries.find((e) => e.norm.includes("cajon") && e.norm.includes("pollo"));
    if (cajonFound) {
      const val = cajonFound.p10 !== null ? cajonFound.p10 : cajonFound.p20;
      mayoristaState.cajon.price = String(val);
      updated++;
    }

    // 3. Cerdo x pieza entera
    const cerdoMap = {
      pechito_carre: (t) => t.includes("pechito") || t.includes("carre"),
      bondiola: (t) => t.includes("bondiola"),
      jamon: (t) => t.includes("jamon"),
      paleta: (t) => t.includes("paleta"),
    };

    mayoristaState.cerdo.forEach((row) => {
      const found = entries.find((e) => cerdoMap[row.key](e.norm));
      if (found) {
        const val = found.p10 !== null ? found.p10 : found.p20;
        row.price = String(val);
        updated++;
      }
    });

    saveMayoristaState();
    if (isActive) renderMayoristaView();
    showToast(`Mayorista: se actualizaron ${updated} ítems desde las columnas AP/AQ del Excel.`);
  }

  window.__excelHandlers = window.__excelHandlers || [];
  window.__excelHandlers.push((rows2D) => applyMayoristaExcel(rows2D));

  inputExcelEl.addEventListener("change", (e) => {
    if (!isActive) return;
    e.stopImmediatePropagation();
    const file = e.target.files && e.target.files[0];
    if (!file || typeof XLSX === "undefined") return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const workbook = XLSX.read(new Uint8Array(ev.target.result), { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows2D = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
        applyMayoristaExcel(rows2D);
      } catch (_) {
        showToast("Error al leer el archivo Excel/CSV.", true);
      }
    };
    reader.readAsArrayBuffer(file);
  }, true);

  // --- Dibujo en Canvas (1080x1920) para PNG y Video MP4 10s ---
  function drawMayoristaTexts(ctx, timeSec) {
    const animate = typeof timeSec === "number";
    const rowDelay = 0.15;

    // 1. Pollo
    mayoristaState.pollo.forEach((row, idx) => {
      const itemT = animate ? timeSec - idx * rowDelay : 99;
      const priceT = animate ? timeSec - (1.0 + idx * rowDelay) : 99;
      drawAnimatedTextBlock(ctx, row.item, 324, row.cy, "right", 44, itemT, 1.0);
      drawAnimatedTextBlock(ctx, row.x10, 485, row.cy, "center", 44, priceT, 1.0);
      drawAnimatedTextBlock(ctx, row.x20, 685, row.cy, "center", 44, priceT, 1.0);
    });

    // 2. Cajón de Pollo
    const cajonIdx = 4;
    drawAnimatedTextBlock(
      ctx,
      mayoristaState.cajon.item,
      483,
      mayoristaState.cajon.cy,
      "right",
      44,
      animate ? timeSec - cajonIdx * rowDelay : 99,
      1.0
    );
    drawAnimatedTextBlock(
      ctx,
      mayoristaState.cajon.price,
      655,
      mayoristaState.cajon.cy,
      "center",
      44,
      animate ? timeSec - (1.0 + cajonIdx * rowDelay) : 99,
      1.0
    );

    // 3. Cerdo
    mayoristaState.cerdo.forEach((row, idx) => {
      const i = 5 + idx;
      const itemT = animate ? timeSec - i * rowDelay : 99;
      const priceT = animate ? timeSec - (1.0 + i * rowDelay) : 99;
      drawAnimatedTextBlock(ctx, row.item, 380, row.cy, "right", 42, itemT, 1.0);
      drawAnimatedTextBlock(ctx, row.price, 530, row.cy, "center", 44, priceT, 1.0);
    });
  }

  // Exportar PNG
  btnExportEl.addEventListener("click", async (e) => {
    if (!isActive) return;
    e.stopImmediatePropagation();

    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (!mayoristaBgImg.complete) await new Promise((r) => (mayoristaBgImg.onload = r));

    const canvas = document.createElement("canvas");
    canvas.width = STORY_W;
    canvas.height = STORY_H;
    const ctx = canvas.getContext("2d");

    ctx.drawImage(mayoristaBgImg, 0, 0, STORY_W, STORY_H);
    drawMayoristaTexts(ctx, null);

    const link = document.createElement("a");
    link.download = "Mayorista-Pollo-Cerdo-1080x1920.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, true);

  // Exportar Video MP4 10s
  async function pickMayoristaVideoConfig(fps) {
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
    if (!isActive) return;
    e.stopImmediatePropagation();

    if (typeof VideoEncoder === "undefined" || typeof Mp4Muxer === "undefined") {
      showToast("WebCodecs o mp4-muxer no disponibles en este navegador.", true);
      return;
    }

    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    if (!mayoristaBgImg.complete) await new Promise((r) => (mayoristaBgImg.onload = r));

    const originalLabel = btnExportVideoEl.textContent;
    btnExportVideoEl.disabled = true;
    btnExportVideoEl.textContent = "Renderizando 0%";
    const t0 = performance.now();

    try {
      const DURATION_SEC = 10;
      const FPS = 30;
      const TOTAL_FRAMES = DURATION_SEC * FPS;
      const TEXT_ANIM_END_SEC = 1.0 + 8 * 0.15 + 1.0; // ~3.2s

      const config = await pickMayoristaVideoConfig(FPS);
      if (!config) throw new Error("Códec H.264 1080x1920 no soportado.");

      const fullStatic = document.createElement("canvas");
      fullStatic.width = STORY_W;
      fullStatic.height = STORY_H;
      const fCtx = fullStatic.getContext("2d");
      fCtx.drawImage(mayoristaBgImg, 0, 0, STORY_W, STORY_H);
      drawMayoristaTexts(fCtx, null);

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
          ctx.drawImage(mayoristaBgImg, 0, 0, STORY_W, STORY_H);
          drawMayoristaTexts(ctx, timeSec);
        } else {
          ctx.drawImage(fullStatic, 0, 0);
        }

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
      link.download = "Mayorista-Pollo-Cerdo-1080x1920-10s.mp4";
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      showToast(`Mayorista MP4 (10s) renderizado en ${secs}s.`);
    } catch (err) {
      console.error("Error renderizando Mayorista MP4:", err);
      showToast(`Error al renderizar Mayorista MP4: ${err.message || err}`, true);
    } finally {
      btnExportVideoEl.disabled = false;
      btnExportVideoEl.textContent = originalLabel;
    }
  }, true);
})();

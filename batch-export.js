(() => {
  const modal = document.getElementById("export-modal");
  const modalTitle = document.getElementById("export-modal-title");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const btnCancelModal = document.getElementById("btn-cancel-modal");
  const btnConfirmExport = document.getElementById("btn-confirm-export");
  const exportProgress = document.getElementById("export-progress");

  const chkAll = document.getElementById("chk-all");
  const chkDestAll = document.getElementById("chk-destacados-all");
  const chkListasAll = document.getElementById("chk-listas-all");
  const destCheckboxes = Array.from(document.querySelectorAll('#list-destacados input[type="checkbox"]'));
  const listaCheckboxes = Array.from(document.querySelectorAll('#list-listas input[type="checkbox"]'));
  const allItemCheckboxes = [...destCheckboxes, ...listaCheckboxes];

  const btnExportPng = document.getElementById("btn-export");
  const btnExportVideo = document.getElementById("btn-export-video");
  const inputExcel = document.getElementById("input-excel");
  const btnMobileMenu = document.getElementById("btn-mobile-menu");

  // Menú hamburguesa para mobile (vertical y horizontal)
  if (btnMobileMenu) {
    btnMobileMenu.addEventListener("click", () => {
      const open = document.body.classList.toggle("mobile-menu-open");
      btnMobileMenu.setAttribute("aria-expanded", String(open));
      btnMobileMenu.textContent = open ? "✕" : "☰";
      window.dispatchEvent(new Event("resize"));
    });

    // Cerrar menú automáticamente al elegir una plantilla en mobile
    document.querySelectorAll(".btn-tpl").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (document.body.classList.contains("mobile-menu-open")) {
          document.body.classList.remove("mobile-menu-open");
          btnMobileMenu.setAttribute("aria-expanded", "false");
          btnMobileMenu.textContent = "☰";
          setTimeout(() => window.dispatchEvent(new Event("resize")), 50);
        }
      });
    });
  }

  // Unificar Carga de Excel: al subir el archivo actualiza TODAS las plantillas a la vez
  if (inputExcel) {
    inputExcel.addEventListener(
      "change",
      (e) => {
        e.stopImmediatePropagation();
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        if (typeof XLSX === "undefined") {
          showToast("No se pudo cargar la librería de Excel.", true);
          return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
          try {
            const workbook = XLSX.read(new Uint8Array(ev.target.result), { type: "array" });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const rows2D = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

            if (typeof applyExcelRows === "function") {
              applyExcelRows(rows2D);
            }
            if (Array.isArray(window.__excelHandlers)) {
              window.__excelHandlers.forEach((fn) => {
                try {
                  fn(rows2D);
                } catch (err) {
                  console.warn("Error en handler Excel:", err);
                }
              });
            }
            showToast("Excel aplicado a TODAS las pestañas (Destacados + todas las Listas).");
          } catch (_) {
            showToast("Error al leer el archivo Excel/CSV.", true);
          }
        };
        reader.readAsArrayBuffer(file);
      },
      true
    );
  }

  let exportMode = "png"; // "png" | "video"
  let isBatchRunning = false;
  let internalClick = false;

  function syncGroupCheckboxes() {
    const allDest = destCheckboxes.every((c) => c.checked);
    const allListas = listaCheckboxes.every((c) => c.checked);
    chkDestAll.checked = allDest;
    chkListasAll.checked = allListas;
    chkAll.checked = allDest && allListas;

    const count = allItemCheckboxes.filter((c) => c.checked).length;
    btnConfirmExport.disabled = count === 0 || isBatchRunning;
    btnConfirmExport.textContent =
      count === 0
        ? "Seleccioná al menos 1"
        : `Exportar ${count} ${exportMode === "video" ? "MP4" : "PNG"}${count > 1 ? "s" : ""}`;
  }

  chkAll.addEventListener("change", () => {
    allItemCheckboxes.forEach((c) => (c.checked = chkAll.checked));
    syncGroupCheckboxes();
  });

  chkDestAll.addEventListener("change", () => {
    destCheckboxes.forEach((c) => (c.checked = chkDestAll.checked));
    syncGroupCheckboxes();
  });

  chkListasAll.addEventListener("change", () => {
    listaCheckboxes.forEach((c) => (c.checked = chkListasAll.checked));
    syncGroupCheckboxes();
  });

  allItemCheckboxes.forEach((c) => c.addEventListener("change", syncGroupCheckboxes));

  function openExportModal(mode) {
    if (isBatchRunning) return;
    exportMode = mode;
    modalTitle.textContent =
      mode === "video"
        ? "Exportar Videos MP4 (10s) — Elegí cuáles"
        : "Exportar Imágenes PNG — Elegí cuáles";
    exportProgress.textContent = "";

    // Pre-tildar la pestaña/grupo que estás viendo actualmente
    allItemCheckboxes.forEach((c) => (c.checked = false));
    const activeTplBtn = document.querySelector(".btn-tpl.active");
    const activeTpl = activeTplBtn ? activeTplBtn.dataset.tpl : "destacados";
    if (activeTpl === "destacados") {
      const activeGroupBtn = document.querySelector(".btn-group.active");
      if (activeGroupBtn) {
        const cb = destCheckboxes.find((c) => c.value === activeGroupBtn.dataset.group);
        if (cb) cb.checked = true;
      } else {
        destCheckboxes.forEach((c) => (c.checked = true));
      }
    } else {
      const cb = listaCheckboxes.find((c) => c.value === activeTpl);
      if (cb) cb.checked = true;
    }

    syncGroupCheckboxes();
    modal.classList.remove("hidden");
  }

  function closeExportModal() {
    if (isBatchRunning) return;
    modal.classList.add("hidden");
  }

  btnCloseModal.addEventListener("click", closeExportModal);
  btnCancelModal.addEventListener("click", closeExportModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeExportModal();
  });

  // Interceptar a nivel document en fase capture para ejecutarse SIEMPRE antes que
  // los listeners de vacuno.js / mayorista.js / stories.js, sin importar la pestaña activa
  document.addEventListener(
    "click",
    (e) => {
      if (internalClick) return;
      const target = e.target;
      if (target === btnExportPng || (target && target.closest && target.closest("#btn-export"))) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();
        openExportModal("png");
      } else if (target === btnExportVideo || (target && target.closest && target.closest("#btn-export-video"))) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.stopPropagation();
        openExportModal("video");
      }
    },
    true
  );

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function waitUntilVideoDone() {
    await sleep(120);
    while (btnExportVideo.disabled) {
      await sleep(150);
    }
  }

  async function activateTarget(kind, value) {
    if (kind === "destacado") {
      const destBtn = document.querySelector('.btn-tpl[data-tpl="destacados"]');
      if (destBtn && !destBtn.classList.contains("active")) {
        destBtn.click();
        await sleep(80);
      }
      const grpBtn = document.querySelector(`.btn-group[data-group="${value}"]`);
      if (grpBtn && !grpBtn.classList.contains("active")) {
        grpBtn.click();
        await sleep(80);
      }
    } else {
      const tplBtn = document.querySelector(`.btn-tpl[data-tpl="${value}"]`);
      if (tplBtn && !tplBtn.classList.contains("active")) {
        tplBtn.click();
        await sleep(120);
      }
    }
  }

  btnConfirmExport.addEventListener("click", async () => {
    const selected = allItemCheckboxes
      .filter((c) => c.checked)
      .map((c) => ({
        kind: c.dataset.kind,
        value: c.value,
        label: c.parentElement.textContent.trim(),
      }));

    if (selected.length === 0) return;

    isBatchRunning = true;
    btnConfirmExport.disabled = true;
    btnCancelModal.disabled = true;
    btnCloseModal.disabled = true;

    const targetBtn = exportMode === "video" ? btnExportVideo : btnExportPng;

    try {
      for (let i = 0; i < selected.length; i++) {
        const item = selected[i];
        exportProgress.textContent = `Exportando ${i + 1} de ${selected.length}: ${item.label}...`;

        await activateTarget(item.kind, item.value);

        internalClick = true;
        targetBtn.click();
        internalClick = false;

        if (exportMode === "video") {
          await waitUntilVideoDone();
          await sleep(400);
        } else {
          // Pequeña pausa para que el navegador no bloquee descargas múltiples
          await sleep(450);
        }
      }

      exportProgress.textContent = `¡Listo! Se exportaron ${selected.length} archivos.`;
      await sleep(700);
      isBatchRunning = false;
      modal.classList.add("hidden");
    } finally {
      isBatchRunning = false;
      internalClick = false;
      btnCancelModal.disabled = false;
      btnCloseModal.disabled = false;
      syncGroupCheckboxes();
    }
  });
})();

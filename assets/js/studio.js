/* ============================================================================
   HomePaint — Manual Photo Wall Paint Visualizer Engine (100% Browser Canvas)
   - No AI APIs, no paid services, no server uploads
   - Supports JPG/JPEG/PNG/WEBP upload, drag-drop, rotate, zoom, pinch/pan
   - Freehand brush, polygon, rectangle, eraser, soft edge, multi-wall layers
   - Realistic texture- & shadow-preserving luminance/chroma paint blending
   - Undo / Redo history stack
   - Before/After slider, Side-by-Side, Fullscreen preview
   - Native high-quality & compact JPG export + Colour Information Sheet export
   - LocalStorage saving of recent colours, favourites & saved projects
   ============================================================================ */

(function () {
  "use strict";

  const HP = window.HomePaint;
  const DATA = window.HP_DATA;

  const MAX_DIM_DESKTOP = 2400;
  const MAX_DIM_MOBILE = 1600;
  const MAX_FILE_BYTES = 25 * 1024 * 1024;
  const MAX_UNDO = 20;

  const LS_RECENT = "hp_recent_colours";
  const LS_FAV = "hp_fav_colours";
  const LS_PROJECTS = "hp_saved_projects";

  // Editor state
  const state = {
    imgLoaded: false,
    imgW: 0,
    imgH: 0,
    origCanvas: null,       // Full working-res original image
    origPixels: null,       // Cached ImageData.data (Uint8ClampedArray)
    origMedianLum: 170,     // Median luminance reference for natural blending
    compCanvas: null,       // Full working-res composited painted image
    compDirty: true,

    // View transform (in viewport CSS pixels)
    zoom: 1,
    fitZoom: 1,
    panX: 0,
    panY: 0,
    rotation: 0,
    sourceDataUrl: null,    // Keep original uploaded Image for crisp 90deg rotate
    sourceImg: null,
    fileName: "My-Room",

    // Tool & settings
    tool: "brush",          // brush | wand | polygon | rect | eraser | pan
    brushType: "flat",      // flat | roller | trim | round | sponge | fan
    brushSize: 42,
    wandTolerance: 24,
    feather: 2,
    opacity: 0.92,
    finish: "matte",        // matte | eggshell | satin | gloss
    showOverlay: false,     // tinted selection overlay hint
    viewMode: "edit",       // edit | compare | sidebyside
    splitRatio: 0.5,
    exportLayout: "painted", // painted | compare | sidebyside

    // Active colour picker state (HSL)
    hue: 152,
    sat: 29,
    val: 29,
    hex: "#2A4B3C",
    activeFamily: "All",
    activeRole: "main",     // main | secondary | accent
    roles: {
      main: "#F2ECE1",
      secondary: "#2A4B3C",
      accent: "#B86144"
    },

    // Multi-wall layers
    layers: [],
    activeLayerId: null,
    nextLayerSeq: 1,

    // Interactive drawing state
    isDrawing: false,
    lastPt: null,
    rectStart: null,
    rectCurrent: null,
    polyPts: [],
    polyDragIdx: -1,
    mouseImgPt: null,
    pointers: new Map(),
    pinchStart: null,
    panStart: null,
    spaceDown: false,

    // Undo / Redo stack
    undoStack: [],
    redoStack: [],

    // Storage-backed lists
    recentColours: [],
    favColours: [],
    savedProjects: []
  };

  // DOM refs
  const $ = (id) => document.getElementById(id);
  const el = {};

  function cacheElements() {
    [
      "studioViewport", "studioCanvas", "stageEmpty", "fileInput", "replaceInput",
      "sampleStrip", "sampleFilterTabs", "btnOpenSamplesModal", "samplesModal", "btnCloseSamples", "modalSampleTabs", "modalSampleGrid",
      "statusBar", "statusText", "brushCursor",
      "polygonBar", "polyCount", "polyWallName", "polyDesignSelect", "polyCloseBtn", "polyUndoBtn", "polyCancelBtn",
      "baOverlay", "baDivider", "sbsView", "sbsOrig", "sbsAfter",
      "zoomReadout", "btnFit", "btnZoomIn", "btnZoomOut", "btnFullscreen", "fsExitBtn",
      "btnUndo", "btnRedo", "btnRotateLeft", "btnRotateRight",
      "btnClearLayer", "btnClearAll", "btnResetPhoto",
      "layersList", "btnAddLayer", "chkShowOverlay",
      "wallTabsList", "btnQuickAddWall",
      "brushSizeRange", "brushSizeVal", "opacityRange", "opacityVal",
      "wandToleranceRow", "wandToleranceRange", "wandToleranceVal",
      "featherRange", "featherVal", "finishSelect", "wallDesignSelect", "quickDesignSelect", "patternGrid", "brushDescText",
      "svCanvas", "svDot", "hueCanvas", "hueDot", "svWrap", "hueWrap",
      "activeColourBox", "activeColourHexText", "activeColourNameText",
      "hexInput", "btnApplyHex", "btnToggleFav",
      "rgbR", "rgbG", "rgbB",
      "familyPills", "swatchGrid", "recentGrid", "favGrid", "readyPalettes",
      "studioBrandSelect", "studioBrandSearch", "studioBrandResults",
      "roleMainSwatch", "roleSecSwatch", "roleAccSwatch",
      "btnOpenExport", "exportModal", "btnCloseExport", "btnDownloadHQ", "btnDownloadSmall",
      "btnDownloadSheet", "chkWatermark", "exportProjectName",
      "exportPreviewCanvas", "exportMetaInfo", "btnShareExport",
      "btnSaveProject", "savedProjectsList", "projectLabelBadge"
    ].forEach((k) => { el[k] = $(k); });
  }

  function setStatus(msg, isError) {
    if (!el.statusBar || !el.statusText) return;
    el.statusText.textContent = msg;
    el.statusBar.classList.toggle("error", Boolean(isError));
  }

  function loadLocalLists() {
    try {
      state.recentColours = JSON.parse(localStorage.getItem(LS_RECENT) || "[]");
      if (!Array.isArray(state.recentColours)) state.recentColours = [];
    } catch (_) { state.recentColours = []; }
    try {
      state.favColours = JSON.parse(localStorage.getItem(LS_FAV) || "[]");
      if (!Array.isArray(state.favColours)) state.favColours = [];
    } catch (_) { state.favColours = []; }
    try {
      state.savedProjects = JSON.parse(localStorage.getItem(LS_PROJECTS) || "[]");
      if (!Array.isArray(state.savedProjects)) state.savedProjects = [];
    } catch (_) { state.savedProjects = []; }
  }

  function saveLocal(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (_) {
      return false;
    }
  }

  function addRecentColour(hex) {
    const n = HP.normalizeHex(hex);
    if (!n) return;
    state.recentColours = [n, ...state.recentColours.filter((c) => c !== n)].slice(0, 12);
    saveLocal(LS_RECENT, state.recentColours);
    renderRecentAndFavs();
  }

  function findColourName(hex) {
    const n = HP.normalizeHex(hex);
    const match = DATA.STUDIO_SWATCHES.find((s) => s.hex.toUpperCase() === n);
    if (match) return match.name;
    const brand = DATA.BRAND_SHADES.find((s) => s.hex.toUpperCase() === n);
    if (brand) return `${brand.name} (${brand.brand})`;
    return "Custom Colour";
  }

  // ---- Layers ----
  function createLayer(name, hex, initBlank) {
    const id = "wall-" + state.nextLayerSeq++;
    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = state.imgW || 1;
    maskCanvas.height = state.imgH || 1;
    const layer = {
      id,
      name: name || `Wall ${state.layers.length + 1}`,
      hex: HP.normalizeHex(hex) || "#2A4B3C",
      opacity: state.opacity,
      finish: state.finish,
      pattern: "solid", // solid | roller | sponge | brushed | stripes | hstripes | chevron | herringbone | brick | stucco | marble | damask
      visible: true,
      maskCanvas,
      maskCtx: maskCanvas.getContext("2d", { willReadFrequently: true }),
      hasPaint: false
    };
    if (!initBlank) {
      state.layers.push(layer);
    }
    return layer;
  }

  function getActiveLayer() {
    return state.layers.find((l) => l.id === state.activeLayerId) || state.layers[0] || null;
  }

  function resetDefaultLayers() {
    state.layers = [];
    state.nextLayerSeq = 1;
    const l1 = createLayer("Back Wall", state.roles.secondary || "#2A4B3C");
    const l2 = createLayer("Left Wall", state.roles.accent || "#B86144");
    const l3 = createLayer("Right Wall", "#6B8294");
    const l4 = createLayer("Ceiling", state.roles.main || "#F2ECE1");
    l2.opacity = 0.9;
    l3.opacity = 0.9;
    l4.opacity = 0.88;
    state.activeLayerId = l1.id;
    renderLayers();
    setPickerFromHex(l1.hex, false);
  }

  function selectWallLayer(id) {
    const layer = state.layers.find((x) => x.id === id);
    if (!layer) return;
    state.activeLayerId = id;
    setPickerFromHex(layer.hex, false);
    if (el.opacityRange) {
      el.opacityRange.value = Math.round(layer.opacity * 100);
      el.opacityVal.textContent = Math.round(layer.opacity * 100) + "%";
    }
    if (el.finishSelect) el.finishSelect.value = layer.finish;
    const pat = layer.pattern || "solid";
    if (el.wallDesignSelect) el.wallDesignSelect.value = pat;
    if (el.quickDesignSelect) el.quickDesignSelect.value = pat;
    if (el.polyDesignSelect) el.polyDesignSelect.value = pat;
    if (el.polyWallName) el.polyWallName.textContent = `Wall: ${layer.name} (${layer.hex})`;
    syncPatternGridUI(pat, layer.hex);
    renderLayers();
    if (state.imgLoaded) {
      setStatus(`Painting: ${layer.name} (${layer.hex}) — Pick a different wall tab above to use another colour.`);
    }
  }

  function renderWallTabs() {
    if (!el.wallTabsList) return;
    el.wallTabsList.innerHTML = state.layers.map((l) => `
      <div class="wall-tab-pill${l.id === state.activeLayerId ? " active" : ""}" data-wtab-id="${l.id}" role="button" tabindex="0" title="Click to paint ${HP.escapeHtml(l.name)} with ${l.hex}">
        <input type="color" class="wall-tab-color-input" data-wtab-color="${l.id}" value="${l.hex}" aria-label="Change colour for ${HP.escapeHtml(l.name)}" title="Pick colour for ${HP.escapeHtml(l.name)}" />
        <span>${HP.escapeHtml(l.name)}</span>
        ${l.hasPaint ? `<span class="wall-tab-painted" title="Painted">●</span>` : ""}
      </div>
    `).join("");

    el.wallTabsList.querySelectorAll(".wall-tab-pill").forEach((pill) => {
      const id = pill.getAttribute("data-wtab-id");
      pill.addEventListener("click", (e) => {
        if (e.target.matches('input[type="color"]')) return;
        selectWallLayer(id);
      });
      pill.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectWallLayer(id);
        }
      });
    });

    el.wallTabsList.querySelectorAll("[data-wtab-color]").forEach((inp) => {
      const id = inp.getAttribute("data-wtab-color");
      inp.addEventListener("click", (e) => e.stopPropagation());
      inp.addEventListener("input", () => {
        const layer = state.layers.find((x) => x.id === id);
        if (!layer) return;
        const hex = inp.value.toUpperCase();
        layer.hex = hex;
        state.activeLayerId = id;
        setPickerFromHex(hex, false, false);
        // Update matching sidebar swatch without destroying the active color input
        const sideRow = el.layersList && el.layersList.querySelector(`.layer-item[data-layer-id="${id}"]`);
        if (sideRow) {
          const sw = sideRow.querySelector(".layer-swatch");
          const meta = sideRow.querySelector(".layer-meta");
          if (sw) sw.style.background = hex;
          if (meta) meta.textContent = `${hex} · ${Math.round(layer.opacity * 100)}% · ${layer.finish}`;
        }
        state.compDirty = true;
        syncPatternGridUI(layer.pattern || "solid", hex);
        scheduleRender();
        setStatus(`Updated ${layer.name} colour to ${hex}.`);
      });
      inp.addEventListener("change", () => {
        addRecentColour(inp.value);
        renderLayers();
      });
    });
  }

  function addNewWallLayer() {
    const next = state.layers.length + 1;
    const defaultCols = ["#2A4B3C", "#B86144", "#434B56", "#8FA395", "#C88935", "#6F5869", "#3E7DA8", "#9D4E3B"];
    const layer = createLayer(`Wall ${next}`, defaultCols[(next - 1) % defaultCols.length]);
    state.activeLayerId = layer.id;
    setPickerFromHex(layer.hex, false);
    renderLayers();
    if (state.imgLoaded) {
      setStatus(`Added ${layer.name} (${layer.hex}) — paint this wall separately from your other walls.`);
    }
    HP.showToast(`Added ${layer.name} (${layer.hex})`);
  }

  function renderLayers() {
    renderWallTabs();
    if (!el.layersList) return;
    el.layersList.innerHTML = state.layers.map((l) => `
      <div class="layer-item${l.id === state.activeLayerId ? " active" : ""}" data-layer-id="${l.id}">
        <span class="layer-swatch" style="background:${l.hex};"></span>
        <div class="layer-info">
          <div class="layer-name">${HP.escapeHtml(l.name)}</div>
          <div class="layer-meta">${l.hex} · ${Math.round(l.opacity * 100)}% · ${l.pattern || "solid"} · ${l.finish}</div>
        </div>
        <button type="button" class="layer-icon-btn" data-action="vis" title="${l.visible ? "Hide wall" : "Show wall"}">${l.visible ? "👁" : "⊘"}</button>
        <button type="button" class="layer-icon-btn" data-action="rename" title="Rename wall">✎</button>
        ${state.layers.length > 1 ? `<button type="button" class="layer-icon-btn" data-action="del" title="Delete wall">×</button>` : ""}
      </div>
    `).join("");

    el.layersList.querySelectorAll(".layer-item").forEach((row) => {
      const id = row.getAttribute("data-layer-id");
      row.addEventListener("click", (e) => {
        const act = e.target.getAttribute("data-action");
        const layer = state.layers.find((x) => x.id === id);
        if (!layer) return;
        if (act === "vis") {
          e.stopPropagation();
          layer.visible = !layer.visible;
          state.compDirty = true;
          renderLayers();
          scheduleRender();
          return;
        }
        if (act === "rename") {
          e.stopPropagation();
          const nn = prompt("Rename this wall region:", layer.name);
          if (nn && nn.trim()) {
            layer.name = nn.trim().slice(0, 32);
            renderLayers();
          }
          return;
        }
        if (act === "del") {
          e.stopPropagation();
          if (state.layers.length <= 1) return;
          pushUndoSnapshot();
          state.layers = state.layers.filter((x) => x.id !== id);
          if (state.activeLayerId === id) {
            state.activeLayerId = state.layers[0].id;
            setPickerFromHex(state.layers[0].hex, false);
          }
          state.compDirty = true;
          renderLayers();
          scheduleRender();
          return;
        }
        selectWallLayer(id);
      });
    });
  }

  // ---- Undo / Redo ----
  function captureSnapshot() {
    if (!state.imgLoaded) return null;
    return {
      activeLayerId: state.activeLayerId,
      layers: state.layers.map((l) => {
        const copy = document.createElement("canvas");
        copy.width = l.maskCanvas.width;
        copy.height = l.maskCanvas.height;
        if (l.hasPaint) copy.getContext("2d").drawImage(l.maskCanvas, 0, 0);
        return {
          id: l.id,
          name: l.name,
          hex: l.hex,
          opacity: l.opacity,
          finish: l.finish,
          pattern: l.pattern || "solid",
          visible: l.visible,
          hasPaint: l.hasPaint,
          maskCopy: copy
        };
      })
    };
  }

  function restoreSnapshot(snap) {
    if (!snap) return;
    state.layers = snap.layers.map((s) => {
      const maskCanvas = document.createElement("canvas");
      maskCanvas.width = s.maskCopy.width;
      maskCanvas.height = s.maskCopy.height;
      const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });
      if (s.hasPaint) maskCtx.drawImage(s.maskCopy, 0, 0);
      return {
        id: s.id,
        name: s.name,
        hex: s.hex,
        opacity: s.opacity,
        finish: s.finish,
        pattern: s.pattern || "solid",
        visible: s.visible,
        hasPaint: s.hasPaint,
        maskCanvas,
        maskCtx
      };
    });
    state.activeLayerId = state.layers.some((l) => l.id === snap.activeLayerId)
      ? snap.activeLayerId
      : state.layers[0].id;
    const al = getActiveLayer();
    if (al) {
      setPickerFromHex(al.hex, false);
      el.opacityRange.value = Math.round(al.opacity * 100);
      el.opacityVal.textContent = Math.round(al.opacity * 100) + "%";
      el.finishSelect.value = al.finish;
      const rpat = al.pattern || "solid";
      if (el.wallDesignSelect) el.wallDesignSelect.value = rpat;
      if (el.quickDesignSelect) el.quickDesignSelect.value = rpat;
      if (el.polyDesignSelect) el.polyDesignSelect.value = rpat;
      syncPatternGridUI(rpat, al.hex);
    }
    state.compDirty = true;
    renderLayers();
    scheduleRender();
    updateUndoButtons();
  }

  function pushUndoSnapshot() {
    const snap = captureSnapshot();
    if (!snap) return;
    state.undoStack.push(snap);
    if (state.undoStack.length > MAX_UNDO) state.undoStack.shift();
    state.redoStack = [];
    updateUndoButtons();
  }

  function undo() {
    if (!state.undoStack.length) return;
    state.redoStack.push(captureSnapshot());
    const prev = state.undoStack.pop();
    restoreSnapshot(prev);
    HP.showToast("Undid last action");
  }

  function redo() {
    if (!state.redoStack.length) return;
    state.undoStack.push(captureSnapshot());
    const next = state.redoStack.pop();
    restoreSnapshot(next);
    HP.showToast("Redid action");
  }

  function updateUndoButtons() {
    if (el.btnUndo) el.btnUndo.disabled = state.undoStack.length === 0;
    if (el.btnRedo) el.btnRedo.disabled = state.redoStack.length === 0;
  }

  // ---- Image Loading & Safe Sizing ----
  function isLikelyMobile() {
    return window.innerWidth < 768 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  }

  function loadImageFromFile(file) {
    if (!file) return;
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    const extOk = /\.(jpe?g|png|webp)$/i.test(file.name || "");
    if (!allowed.includes(file.type) && !extOk) {
      setStatus("Unsupported file type. Please upload a JPG, JPEG, PNG, or WEBP photograph.", true);
      HP.showToast("Please upload JPG, PNG, or WEBP");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setStatus("This file is over 25 MB. Please choose a smaller image or resize it on your phone first.", true);
      return;
    }

    setStatus("Loading photograph in your browser…");
    const reader = new FileReader();
    reader.onerror = () => setStatus("Could not read this file. Please try another photo.", true);
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        state.sourceImg = img;
        state.rotation = 0;
        state.fileName = (file.name || "My-Room").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 40) || "My-Room";
        initWorkingCanvas(img, 0, file.size > 6 * 1024 * 1024);
      };
      img.onerror = () => setStatus("The image could not be decoded. Please try a different JPG, PNG, or WEBP file.", true);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function loadSamplePhoto(src, label) {
    setStatus(`Loading ${label} sample…`);
    const img = new Image();
    img.onload = () => {
      state.sourceImg = img;
      state.rotation = 0;
      state.fileName = label.replace(/\s+/g, "-");
      initWorkingCanvas(img, 0, false);
      HP.showToast(`Loaded ${label} sample`);
    };
    img.onerror = () => setStatus("Could not load sample image. Please upload your own photo.", true);
    img.src = src;
  }

  function initWorkingCanvas(img, rotationDeg, wasLargeFile) {
    try {
      const rot = ((rotationDeg % 360) + 360) % 360;
      const swap = rot === 90 || rot === 270;
      const rawW = swap ? img.naturalHeight : img.naturalWidth;
      const rawH = swap ? img.naturalWidth : img.naturalHeight;

      const maxDim = isLikelyMobile() ? MAX_DIM_MOBILE : MAX_DIM_DESKTOP;
      const scale = Math.min(1, maxDim / Math.max(rawW, rawH));
      const w = Math.max(1, Math.round(rawW * scale));
      const h = Math.max(1, Math.round(rawH * scale));

      const origCanvas = document.createElement("canvas");
      origCanvas.width = w;
      origCanvas.height = h;
      const octx = origCanvas.getContext("2d", { willReadFrequently: true });
      octx.save();
      octx.translate(w / 2, h / 2);
      octx.rotate((rot * Math.PI) / 180);
      octx.drawImage(img, -img.naturalWidth * scale / 2, -img.naturalHeight * scale / 2, img.naturalWidth * scale, img.naturalHeight * scale);
      octx.restore();

      const imgData = octx.getImageData(0, 0, w, h);
      state.origCanvas = origCanvas;
      state.origPixels = imgData.data;
      state.imgW = w;
      state.imgH = h;
      state.rotation = rot;

      // Compute median luminance sample (every ~16th pixel for speed)
      const hist = new Uint32Array(256);
      const px = state.origPixels;
      const step = Math.max(4, Math.floor((px.length / 4) / 25000) * 4);
      let count = 0;
      for (let i = 0; i < px.length; i += step) {
        const lum = Math.min(255, Math.round(0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]));
        hist[lum]++;
        count++;
      }
      let acc = 0, med = 165;
      for (let i = 0; i < 256; i++) {
        acc += hist[i];
        if (acc >= count * 0.55) { med = i; break; }
      }
      state.origMedianLum = Math.max(85, Math.min(225, med));

      const compCanvas = document.createElement("canvas");
      compCanvas.width = w;
      compCanvas.height = h;
      state.compCanvas = compCanvas;

      state.imgLoaded = true;
      state.undoStack = [];
      state.redoStack = [];
      state.polyPts = [];
      el.polygonBar.classList.add("hidden");
      el.stageEmpty.classList.add("hidden");

      resetDefaultLayers();
      state.compDirty = true;
      fitToScreen();
      updateUndoButtons();

      if (scale < 1 || wasLargeFile) {
        setStatus(`Ready (${w}×${h}px — optimized safely for smooth editing on this device).`);
      } else {
        setStatus(`Ready (${w}×${h}px). Select Brush, Polygon, or Rectangle to paint your walls.`);
      }
    } catch (err) {
      setStatus("This device ran low on memory processing this image. Try a smaller photo or close other browser tabs.", true);
    }
  }

  // ---- Realistic Texture & Shadow Preserving Blend ----
  function recomputeComposite() {
    if (!state.imgLoaded || !state.compCanvas) return;
    const w = state.imgW, h = state.imgH;
    const src = state.origPixels;
    const cctx = state.compCanvas.getContext("2d", { willReadFrequently: true });
    const outImg = cctx.createImageData(w, h);
    const out = outImg.data;
    out.set(src);

    const visibleLayers = state.layers.filter((l) => l.visible && l.hasPaint);
    if (visibleLayers.length) {
      const refLum = state.origMedianLum;
      for (const layer of visibleLayers) {
        const maskData = layer.maskCtx.getImageData(0, 0, w, h).data;
        const t = HP.hexToRgb(layer.hex);
        const tLum = 0.299 * t.r + 0.587 * t.g + 0.114 * t.b;
        const isLightPaint = tLum > 190;
        const strength = layer.opacity;
        const pat = layer.pattern || "solid";
        const sheenBoost = layer.finish === "gloss" ? 0.16 : layer.finish === "satin" ? 0.08 : layer.finish === "eggshell" ? 0.03 : 0;

        for (let i = 0; i < out.length; i += 4) {
          const ma = maskData[i + 3];
          if (ma === 0) continue;

          const alpha = (ma / 255) * strength;
          const r0 = src[i], g0 = src[i + 1], b0 = src[i + 2];
          const lum = 0.299 * r0 + 0.587 * g0 + 0.114 * b0;

          // Normalized shadow/light factor preserving plaster grain & window light
          let lightFactor = lum / refLum;
          // Compress extreme swings gently so shadows stay detailed & highlights stay natural
          if (isLightPaint) {
            lightFactor = 0.42 + Math.min(1.18, lightFactor) * 0.62;
          } else {
            lightFactor = 0.22 + Math.min(1.38, lightFactor) * 0.80;
          }

          // Per-wall procedural brush design / texture modulation (12 real patterns, exported cleanly in JPG!)
          let patDelta = 0;
          if (pat !== "solid") {
            const pIdx = i >> 2;
            const px = pIdx % w;
            const py = (pIdx - px) / w;
            if (pat === "roller") {
              // Subtle roller-nap stipple & gentle vertical lap feel
              const h1 = Math.sin(px * 1.7 + py * 0.9) * Math.cos(py * 1.9 - px * 0.4);
              const lap = Math.sin(px * 0.09) * 0.25;
              patDelta = (h1 * 0.7 + lap) * 14;
            } else if (pat === "sponge") {
              // Organic mottled limewash / sponge clouding
              const cloud = Math.sin(px * 0.055 + Math.cos(py * 0.04) * 2.1) +
                            Math.cos(py * 0.065 + Math.sin(px * 0.05) * 1.8) +
                            Math.sin((px + py) * 0.14) * 0.45;
              patDelta = cloud * 13;
            } else if (pat === "brushed") {
              // Artisan cross-hatch brushwork lines
              const v = Math.sin(px * 0.48 + Math.sin(py * 0.07) * 1.6);
              const hz = Math.sin(py * 0.36 + Math.cos(px * 0.05) * 1.4) * 0.55;
              patDelta = (v * 0.65 + hz) * 14;
            } else if (pat === "stripes") {
              // Elegant subtle tone-on-tone vertical accent stripes
              const stripe = ((Math.floor(px / 34)) % 2 === 0) ? 1 : -1;
              patDelta = stripe * 15;
            } else if (pat === "hstripes") {
              // Modern horizontal banded wall stripes
              const band = ((Math.floor(py / 30)) % 2 === 0) ? 1 : -1;
              patDelta = band * 15;
            } else if (pat === "chevron") {
              // Crisp architectural chevron / zigzag feature pattern
              const period = 56;
              const half = period / 2;
              const tx = px % period;
              const tri = tx < half ? tx : (period - tx);
              const wave = Math.floor((py + tri * 0.95) / 22) % 2 === 0 ? 1 : -1;
              patDelta = wave * 15;
            } else if (pat === "herringbone") {
              // Woven diagonal herringbone accent pattern
              const bx = Math.floor(px / 36);
              const by = Math.floor(py / 36);
              const dir = ((bx + by) % 2 === 0) ? (px + py) : (px - py);
              const band = ((Math.floor(dir / 12)) & 1) === 0 ? 1 : -1;
              patDelta = band * 14;
            } else if (pat === "brick") {
              // Faux brick / stone block course lines with subtle surface shade shift
              const bw = 64, bh = 28;
              const row = Math.floor(py / bh);
              const shiftX = (px + (row % 2 === 0 ? 0 : bw / 2)) % bw;
              const shiftY = py % bh;
              const isMortar = shiftX < 3 || shiftY < 3;
              if (isMortar) {
                patDelta = 24;
              } else {
                const tileTone = (((row * 7 + Math.floor((px + (row % 2 ? bw / 2 : 0)) / bw) * 13) & 7) - 3.5) * 3.2;
                patDelta = tileTone - 4;
              }
            } else if (pat === "stucco") {
              // Fine tactile plaster / sandstone grit
              const hash = ((px * 374761393 + py * 668265263) ^ (px * py)) & 255;
              const fine = (hash / 127.5 - 1);
              const wave = Math.sin(px * 0.12) * Math.cos(py * 0.11) * 0.4;
              patDelta = (fine * 0.78 + wave) * 18;
            } else if (pat === "marble") {
              // Flowing Italian-style soft marble veining
              const warp = Math.sin(px * 0.025 + Math.cos(py * 0.018) * 2.4) * 1.4 +
                           Math.sin(py * 0.032 - px * 0.015) * 0.9;
              const vein = Math.pow(Math.abs(Math.sin((px * 0.038 + py * 0.026) + warp * 1.6)), 0.45);
              patDelta = (1 - vein) * 34 - 8;
            } else if (pat === "damask") {
              // Classic geometric diamond lattice trellis
              const sz = 44;
              const d1 = Math.abs(((px + py) % sz) - sz / 2);
              const d2 = Math.abs(((px - py + 10000) % sz) - sz / 2);
              const isLine = d1 < 2.2 || d2 < 2.2;
              const isCenter = Math.abs(d1 - sz / 2) < 3.2 && Math.abs(d2 - sz / 2) < 3.2;
              patDelta = isLine ? 22 : (isCenter ? 14 : -4);
            }
          }

          let pr = t.r * lightFactor + patDelta;
          let pg = t.g * lightFactor + patDelta;
          let pb = t.b * lightFactor + patDelta;

          // Subtle micro-highlight sheen for satin / semi-gloss finishes
          if (sheenBoost > 0 && lum > refLum) {
            const hl = ((lum - refLum) / (255 - refLum + 1)) * 55 * sheenBoost * 6;
            pr += hl; pg += hl; pb += hl;
          }

          // Blend a tiny hint of original texture variance
          const grain = (lum - refLum) * 0.06;
          pr = Math.max(0, Math.min(255, pr + grain));
          pg = Math.max(0, Math.min(255, pg + grain));
          pb = Math.max(0, Math.min(255, pb + grain));

          // Composite over current buffer (so upper wall layers override lower layers cleanly)
          const inv = 1 - alpha;
          out[i]     = Math.round(out[i] * inv + pr * alpha);
          out[i + 1] = Math.round(out[i + 1] * inv + pg * alpha);
          out[i + 2] = Math.round(out[i + 2] * inv + pb * alpha);
        }
      }
    }

    cctx.putImageData(outImg, 0, 0);
    state.compDirty = false;
  }

  // ---- Render Loop ----
  let rafId = null;
  function scheduleRender() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      renderViewport();
    });
  }

  function resizeDisplayCanvas() {
    const vp = el.studioViewport;
    if (!vp || !el.studioCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = vp.getBoundingClientRect();
    const tw = Math.max(1, Math.round(rect.width * dpr));
    const th = Math.max(1, Math.round(rect.height * dpr));
    if (el.studioCanvas.width !== tw || el.studioCanvas.height !== th) {
      el.studioCanvas.width = tw;
      el.studioCanvas.height = th;
    }
  }

  function fitToScreen() {
    if (!state.imgLoaded) return;
    const rect = el.studioViewport.getBoundingClientRect();
    const pad = 16;
    const z = Math.min((rect.width - pad * 2) / state.imgW, (rect.height - pad * 2) / state.imgH);
    state.fitZoom = Math.max(0.05, z);
    state.zoom = state.fitZoom;
    state.panX = (rect.width - state.imgW * state.zoom) / 2;
    state.panY = (rect.height - state.imgH * state.zoom) / 2;
    updateZoomReadout();
    scheduleRender();
  }

  function updateZoomReadout() {
    if (!el.zoomReadout) return;
    const pct = state.fitZoom ? Math.round((state.zoom / state.fitZoom) * 100) : 100;
    el.zoomReadout.textContent = pct + "%";
  }

  function renderViewport() {
    if (!state.imgLoaded) return;
    if (state.compDirty) recomputeComposite();

    if (state.viewMode === "sidebyside") {
      renderSideBySide();
      return;
    }

    resizeDisplayCanvas();
    const canvas = el.studioCanvas;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = canvas.width / dpr;
    const vh = canvas.height / dpr;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    const dx = state.panX;
    const dy = state.panY;
    const dw = state.imgW * state.zoom;
    const dh = state.imgH * state.zoom;

    // Subtle paper drop shadow around photo
    ctx.save();
    ctx.shadowColor = "rgba(21,49,37,0.18)";
    ctx.shadowBlur = 18;
    ctx.fillStyle = "#fff";
    ctx.fillRect(dx, dy, dw, dh);
    ctx.restore();

    if (state.viewMode === "compare") {
      // Original on left, Painted on right separated by slider X
      const splitX = vw * state.splitRatio;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, vh);
      ctx.clip();
      ctx.drawImage(state.origCanvas, dx, dy, dw, dh);
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.rect(splitX, 0, vw - splitX, vh);
      ctx.clip();
      ctx.drawImage(state.compCanvas, dx, dy, dw, dh);
      ctx.restore();
    } else {
      ctx.drawImage(state.compCanvas, dx, dy, dw, dh);

      // Optional selection mask highlight overlay for active layer
      if (state.showOverlay) {
        const al = getActiveLayer();
        if (al && al.hasPaint) {
          ctx.save();
          ctx.globalAlpha = 0.28;
          ctx.drawImage(al.maskCanvas, dx, dy, dw, dh);
          ctx.restore();
        }
      }
    }

    // Active Rectangle preview
    if (state.tool === "rect" && state.rectStart && state.rectCurrent) {
      const rx = dx + Math.min(state.rectStart.x, state.rectCurrent.x) * state.zoom;
      const ry = dy + Math.min(state.rectStart.y, state.rectCurrent.y) * state.zoom;
      const rw = Math.abs(state.rectCurrent.x - state.rectStart.x) * state.zoom;
      const rh = Math.abs(state.rectCurrent.y - state.rectStart.y) * state.zoom;
      ctx.save();
      ctx.fillStyle = "rgba(30, 68, 52, 0.22)";
      ctx.strokeStyle = "#1E4434";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    // Active Polygon preview
    if (state.tool === "polygon" && state.polyPts.length) {
      ctx.save();
      ctx.strokeStyle = "#B86144";
      ctx.fillStyle = "rgba(184, 97, 68, 0.16)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      state.polyPts.forEach((p, idx) => {
        const px = dx + p.x * state.zoom;
        const py = dy + p.y * state.zoom;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      if (state.mouseImgPt) {
        ctx.lineTo(dx + state.mouseImgPt.x * state.zoom, dy + state.mouseImgPt.y * state.zoom);
      }
      ctx.stroke();

      state.polyPts.forEach((p, idx) => {
        const px = dx + p.x * state.zoom;
        const py = dy + p.y * state.zoom;
        const isCloseTarget = idx === 0 && state.polyPts.length >= 3;
        ctx.beginPath();
        ctx.arc(px, py, isCloseTarget ? 9 : 6.5, 0, Math.PI * 2);
        ctx.fillStyle = isCloseTarget ? "#1E4434" : "#fff";
        ctx.fill();
        ctx.strokeStyle = isCloseTarget ? "#F4EFE6" : "#1E4434";
        ctx.lineWidth = 2.2;
        ctx.stroke();
        if (isCloseTarget) {
          ctx.beginPath();
          ctx.arc(px, py, 13, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(184, 97, 68, 0.78)";
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }
      });
      ctx.restore();
    }

    ctx.restore();
  }

  function renderSideBySide() {
    if (!state.imgLoaded) return;
    [
      [el.sbsOrig, state.origCanvas],
      [el.sbsAfter, state.compCanvas]
    ].forEach(([dst, src]) => {
      if (!dst || !src) return;
      dst.width = src.width;
      dst.height = src.height;
      dst.getContext("2d").drawImage(src, 0, 0);
    });
  }

  // ---- Coordinate Mapping ----
  function clientToImg(clientX, clientY) {
    const rect = el.studioCanvas.getBoundingClientRect();
    const vx = clientX - rect.left;
    const vy = clientY - rect.top;
    return {
      x: (vx - state.panX) / state.zoom,
      y: (vy - state.panY) / state.zoom,
      vx,
      vy
    };
  }

  const BRUSH_DESCS = {
    flat: "Smooth solid wall coverage — great for general painting.",
    roller: "Wide rectangular roller pass with subtle nap stipple texture.",
    trim: "Crisp 45° angled cutting-in brush for ceilings, doors & frames.",
    round: "Soft precision round brush for tight corners & curves.",
    sponge: "Organic mottled stipple dabs for textured accent walls.",
    fan: "Soft multi-bristle feathered strokes for gentle blending."
  };

  // 12 Custom Wall Brush Designs & auto-paired Brush Types (click to auto-switch brush & apply!)
  const WALL_PATTERNS = [
    { id: "solid",       label: "Solid",       brush: "flat",   desc: "Smooth solid paint" },
    { id: "roller",      label: "Roller",      brush: "roller", desc: "Roller stipple texture" },
    { id: "sponge",      label: "Limewash",    brush: "sponge", desc: "Sponge / limewash cloud" },
    { id: "brushed",     label: "Brushed",     brush: "fan",    desc: "Artisan cross-brushed" },
    { id: "stripes",     label: "V-Stripes",   brush: "trim",   desc: "Vertical accent stripes" },
    { id: "hstripes",    label: "H-Stripes",   brush: "trim",   desc: "Horizontal band stripes" },
    { id: "chevron",     label: "Chevron",     brush: "trim",   desc: "Modern zigzag chevron" },
    { id: "herringbone", label: "Herringbone", brush: "trim",   desc: "Diagonal herringbone weave" },
    { id: "brick",       label: "Faux Brick",  brush: "flat",   desc: "Faux brick / stone block" },
    { id: "stucco",      label: "Stucco",      brush: "sponge", desc: "Sand / plaster stucco" },
    { id: "marble",      label: "Marble",      brush: "fan",    desc: "Soft marble veining" },
    { id: "damask",      label: "Lattice",     brush: "round",  desc: "Geometric diamond lattice" }
  ];

  function selectBrushType(brushId, switchToBrushTool) {
    if (!BRUSH_DESCS[brushId]) return;
    state.brushType = brushId;
    document.querySelectorAll(".brush-type-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-brush") === brushId);
    });
    if (el.brushDescText) el.brushDescText.textContent = BRUSH_DESCS[brushId] || "";
    if (switchToBrushTool && state.tool !== "brush") {
      state.tool = "brush";
      state.polyPts = [];
      updatePolyBar();
      document.querySelectorAll(".tool-btn").forEach((t) => {
        t.classList.toggle("active", t.getAttribute("data-tool") === "brush");
      });
      if (el.studioCanvas) el.studioCanvas.style.cursor = "crosshair";
    }
  }

  function syncPatternGridUI(activePat, wallHex) {
    if (!el.patternGrid) return;
    if (wallHex) el.patternGrid.style.setProperty("--pat-color", wallHex);
    el.patternGrid.querySelectorAll(".pattern-card").forEach((card) => {
      const active = card.getAttribute("data-pattern") === activePat;
      card.classList.toggle("active", active);
      card.setAttribute("aria-checked", active ? "true" : "false");
    });
  }

  function applyWallDesign(val, autoSwitchBrush) {
    const meta = WALL_PATTERNS.find((p) => p.id === val) || WALL_PATTERNS[0];
    const al = getActiveLayer();
    if (autoSwitchBrush && meta.brush) {
      selectBrushType(meta.brush, true);
    }
    if (el.wallDesignSelect) el.wallDesignSelect.value = meta.id;
    if (el.quickDesignSelect) el.quickDesignSelect.value = meta.id;
    if (el.polyDesignSelect) el.polyDesignSelect.value = meta.id;
    syncPatternGridUI(meta.id, al ? al.hex : state.hex);

    if (!al) return;
    al.pattern = meta.id;
    state.compDirty = true;
    renderLayers();
    scheduleRender();

    const brushLabel = meta.brush.charAt(0).toUpperCase() + meta.brush.slice(1);
    if (al.hasPaint) {
      HP.showToast(`Applied ${meta.label} (${brushLabel} brush) to ${al.name}`);
      setStatus(`${al.name}: ${meta.desc} applied automatically using ${brushLabel} brush.`);
    } else if (state.imgLoaded) {
      HP.showToast(`${meta.label} + ${brushLabel} brush ready`);
      setStatus(`${meta.desc} + ${brushLabel} brush selected for ${al.name}. Paint or draw a Polygon on the wall to see the pattern.`);
    }
  }

  function renderPatternGrid() {
    if (!el.patternGrid) return;
    const al = getActiveLayer();
    const activePat = (al && al.pattern) || "solid";
    const wallHex = (al && al.hex) || state.hex;
    el.patternGrid.style.setProperty("--pat-color", wallHex);
    el.patternGrid.innerHTML = WALL_PATTERNS.map((p) => `
      <button type="button" class="pattern-card${p.id === activePat ? " active" : ""}" data-pattern="${p.id}" role="radio" aria-checked="${p.id === activePat ? "true" : "false"}" title="${HP.escapeHtml(p.desc)} — auto-switches to ${p.brush} brush">
        <span class="pattern-swatch pat-${p.id}"></span>
        <span class="pattern-label">${HP.escapeHtml(p.label)}</span>
        <span class="pattern-brush-tag">${p.brush}</span>
      </button>
    `).join("");

    el.patternGrid.querySelectorAll(".pattern-card").forEach((card) => {
      card.addEventListener("click", () => {
        applyWallDesign(card.getAttribute("data-pattern"), true);
      });
    });
  }

  function stampBrushStroke(ctx, p0, p1, erase) {
    const r = Math.max(2, state.brushSize / 2);
    const bt = erase ? "round" : (state.brushType || "flat");
    ctx.save();
    ctx.globalCompositeOperation = erase ? "destination-out" : "source-over";
    if (state.feather > 0 && bt !== "trim") {
      ctx.shadowColor = "rgba(30,68,52,1)";
      ctx.shadowBlur = state.feather * 2;
    }

    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const dist = Math.hypot(dx, dy);

    if (bt === "roller") {
      // Wide rectangular roller swipe + realistic subtle nap texture specks
      const rollW = r * 2.4;
      const rollH = Math.max(8, r * 0.9);
      const steps = Math.max(1, Math.ceil(dist / Math.max(3, rollH * 0.25)));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = p0.x + dx * t;
        const cy = p0.y + dy * t;
        ctx.fillStyle = "rgba(30,68,52,0.72)";
        ctx.fillRect(cx - rollW / 2, cy - rollH / 2, rollW, rollH);
        // Subtle roller nap stipple for authentic painted feel
        ctx.fillStyle = "rgba(30,68,52,0.95)";
        const dots = Math.max(6, Math.round(rollW / 6));
        for (let k = 0; k < dots; k++) {
          const sx = cx - rollW / 2 + Math.random() * rollW;
          const sy = cy - rollH / 2 + Math.random() * rollH;
          ctx.fillRect(sx, sy, 2.5, 2.5);
        }
      }
      ctx.restore();
      return;
    }

    if (bt === "trim") {
      // Crisp 45° angled cutting-in edge brush (zero blur for clean corners)
      const steps = Math.max(1, Math.ceil(dist / 2));
      ctx.fillStyle = "rgba(30,68,52,1)";
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = p0.x + dx * t;
        const cy = p0.y + dy * t;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-Math.PI / 4);
        ctx.fillRect(-r * 1.15, -r * 0.28, r * 2.3, r * 0.56);
        ctx.restore();
      }
      ctx.restore();
      return;
    }

    if (bt === "sponge") {
      // Organic mottled stipple dabs
      const steps = Math.max(1, Math.ceil(dist / Math.max(4, r * 0.35)));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = p0.x + dx * t;
        const cy = p0.y + dy * t;
        const count = Math.max(8, Math.round(r * 0.45));
        for (let k = 0; k < count; k++) {
          const ang = Math.random() * Math.PI * 2;
          const rad = Math.sqrt(Math.random()) * r * 1.25;
          const bx = cx + Math.cos(ang) * rad;
          const by = cy + Math.sin(ang) * rad;
          const dotR = 1.8 + Math.random() * Math.max(3, r * 0.22);
          ctx.fillStyle = `rgba(30,68,52,${(0.28 + Math.random() * 0.58).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(bx, by, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      return;
    }

    if (bt === "fan") {
      // Soft wispy multi-bristle feathered fan streaks
      const bristles = 9;
      ctx.lineCap = "round";
      ctx.lineWidth = Math.max(1.8, r * 0.16);
      ctx.strokeStyle = "rgba(30,68,52,0.42)";
      for (let b = 0; b < bristles; b++) {
        const off = ((b / (bristles - 1)) - 0.5) * r * 2.1;
        const jitter = (Math.random() - 0.5) * 2.5;
        ctx.beginPath();
        ctx.moveTo(p0.x + off, p0.y + off * 0.35 + jitter);
        ctx.lineTo(p1.x + off, p1.y + off * 0.35 + jitter);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // Standard Flat or Round precision brush
    ctx.lineCap = bt === "round" ? "round" : "square";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(4, r * 2);
    ctx.strokeStyle = "rgba(30,68,52,1)";
    ctx.beginPath();
    ctx.moveTo(p0.x, p0.y);
    ctx.lineTo(p1.x, p1.y);
    ctx.stroke();
    ctx.restore();
  }

  // ---- Client-side Magic Wall Fill (Perceptual weighted-RGB BFS flood fill + edge feathering) ----
  function magicWallFill(imgX, imgY) {
    if (!state.imgLoaded || !state.origPixels) return;
    const al = getActiveLayer();
    if (!al) return;

    const w = state.imgW;
    const h = state.imgH;
    const sx = Math.max(0, Math.min(w - 1, Math.round(imgX)));
    const sy = Math.max(0, Math.min(h - 1, Math.round(imgY)));
    const pixels = state.origPixels;
    const seedOff = (sy * w + sx) * 4;
    const sr = pixels[seedOff];
    const sg = pixels[seedOff + 1];
    const sb = pixels[seedOff + 2];

    // Map tolerance slider (6..75) to weighted-RGB (redmean) distance threshold
    const maxDist = state.wandTolerance * 2.1;
    const maxDistSq = maxDist * maxDist;

    const total = w * h;
    const visited = new Uint8Array(total);
    const filled = new Uint8Array(total);
    const queue = new Int32Array(total);
    let qHead = 0, qTail = 0;

    const seedIdx = sy * w + sx;
    visited[seedIdx] = 1;
    queue[qTail++] = seedIdx;
    let count = 0;

    while (qHead < qTail) {
      const idx = queue[qHead++];
      filled[idx] = 1;
      count++;

      const x = idx % w;
      const y = (idx - x) / w;

      // 4-connected neighbors
      const nCount = 4;
      const nxArr = [x - 1, x + 1, x, x];
      const nyArr = [y, y, y - 1, y + 1];
      for (let k = 0; k < nCount; k++) {
        const nx = nxArr[k], ny = nyArr[k];
        if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
        const nIdx = ny * w + nx;
        if (visited[nIdx]) continue;
        visited[nIdx] = 1;

        const pOff = nIdx * 4;
        const dr = pixels[pOff] - sr;
        const dg = pixels[pOff + 1] - sg;
        const db = pixels[pOff + 2] - sb;
        const rMean = (pixels[pOff] + sr) * 0.5;
        const distSq = (2 + rMean / 256) * dr * dr + 4 * dg * dg + (2 + (255 - rMean) / 256) * db * db;
        if (distSq <= maxDistSq) {
          queue[qTail++] = nIdx;
        }
      }
    }

    if (count < 16) {
      HP.showToast("Small region detected — try increasing Magic Fill Tolerance.");
      return;
    }

    pushUndoSnapshot();

    // Build feathered mask stamp on a temp canvas
    const tmp = document.createElement("canvas");
    tmp.width = w;
    tmp.height = h;
    const tctx = tmp.getContext("2d");
    const imgData = tctx.createImageData(w, h);
    const d = imgData.data;
    for (let i = 0; i < total; i++) {
      if (filled[i]) {
        const o = i * 4;
        d[o] = 30;
        d[o + 1] = 68;
        d[o + 2] = 52;
        d[o + 3] = 255;
      }
    }
    tctx.putImageData(imgData, 0, 0);

    const mctx = al.maskCtx;
    mctx.save();
    if (state.feather > 0) {
      mctx.filter = `blur(${Math.min(3, state.feather * 0.7)}px)`;
    }
    mctx.drawImage(tmp, 0, 0);
    mctx.restore();

    al.hasPaint = true;
    state.compDirty = true;
    renderLayers();
    scheduleRender();
    const pct = Math.max(1, Math.round((count / total) * 100));
    HP.showToast(`Magic filled ~${pct}% of photo on ${al.name} (Tolerance ${state.wandTolerance})`);
  }

  function closePolygonSelection() {
    if (state.polyPts.length < 3) {
      HP.showToast("Tap at least 3 corners before closing polygon");
      return;
    }
    const al = getActiveLayer();
    if (!al) return;
    pushUndoSnapshot();
    const mctx = al.maskCtx;
    mctx.save();
    mctx.fillStyle = "rgba(30,68,52,1)";
    if (state.feather > 0) {
      mctx.shadowColor = "rgba(30,68,52,1)";
      mctx.shadowBlur = state.feather * 2;
    }
    mctx.beginPath();
    state.polyPts.forEach((p, idx) => {
      if (idx === 0) mctx.moveTo(p.x, p.y);
      else mctx.lineTo(p.x, p.y);
    });
    mctx.closePath();
    mctx.fill();
    mctx.restore();

    al.hasPaint = true;
    state.polyPts = [];
    el.polygonBar.classList.add("hidden");
    state.compDirty = true;
    renderLayers();
    scheduleRender();
    HP.showToast(`Painted polygon on ${al.name}`);
  }

  function updatePolyBar() {
    if (state.tool === "polygon" && state.polyPts.length > 0) {
      el.polygonBar.classList.remove("hidden");
      el.polyCount.textContent = `${state.polyPts.length} pts`;
      const al = getActiveLayer();
      if (al && el.polyWallName) el.polyWallName.textContent = `Wall: ${al.name} (${al.hex})`;
      if (al && el.polyDesignSelect) el.polyDesignSelect.value = al.pattern || "solid";
    } else {
      el.polygonBar.classList.add("hidden");
    }
  }

  // ---- Pointer & Touch Gestures ----
  function bindCanvasEvents() {
    const c = el.studioCanvas;
    if (!c) return;

    c.addEventListener("pointerdown", (e) => {
      if (!state.imgLoaded || state.viewMode !== "edit") return;
      c.setPointerCapture(e.pointerId);
      state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      // Two-finger touch pinch/zoom
      if (state.pointers.size === 2) {
        state.isDrawing = false;
        const pts = Array.from(state.pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        state.pinchStart = { dist, zoom: state.zoom, panX: state.panX, panY: state.panY, midX, midY };
        return;
      }

      if (state.tool === "pan" || state.spaceDown || e.button === 1) {
        state.panStart = { x: e.clientX, y: e.clientY, panX: state.panX, panY: state.panY };
        return;
      }

      const pt = clientToImg(e.clientX, e.clientY);

      if (state.tool === "wand") {
        magicWallFill(pt.x, pt.y);
        return;
      }

      if (state.tool === "polygon") {
        // Check if user grabbed an existing draggable vertex
        for (let i = 0; i < state.polyPts.length; i++) {
          const v = state.polyPts[i];
          const distScreen = Math.hypot((pt.x - v.x) * state.zoom, (pt.y - v.y) * state.zoom);
          if (distScreen < 16) {
            if (i === 0 && state.polyPts.length >= 3) {
              closePolygonSelection();
              return;
            }
            state.polyDragIdx = i;
            return;
          }
        }
        state.polyPts.push({ x: pt.x, y: pt.y });
        updatePolyBar();
        scheduleRender();
        return;
      }

      if (state.tool === "rect") {
        state.rectStart = { x: pt.x, y: pt.y };
        state.rectCurrent = { x: pt.x, y: pt.y };
        state.isDrawing = true;
        return;
      }

      // Brush / Eraser
      const al = getActiveLayer();
      if (!al) return;
      pushUndoSnapshot();
      state.isDrawing = true;
      state.lastPt = pt;
      stampBrushStroke(al.maskCtx, pt, { x: pt.x + 0.1, y: pt.y + 0.1 }, state.tool === "eraser");
      if (state.tool !== "eraser") al.hasPaint = true;
      state.compDirty = true;
      scheduleRender();
    });

    c.addEventListener("pointermove", (e) => {
      if (!state.imgLoaded) return;
      // Update shape-aware brush cursor preview on non-touch desktop
      if (e.pointerType === "mouse" && state.viewMode === "edit" && (state.tool === "brush" || state.tool === "eraser")) {
        const bt = state.tool === "eraser" ? "round" : (state.brushType || "flat");
        const basePx = Math.max(10, state.brushSize * state.zoom);
        let cw = basePx, ch = basePx;
        if (bt === "roller") { cw = basePx * 1.45; ch = Math.max(12, basePx * 0.56); }
        else if (bt === "trim") { cw = basePx * 1.3; ch = Math.max(8, basePx * 0.34); }
        else if (bt === "fan") { cw = basePx * 1.4; ch = Math.max(10, basePx * 0.72); }
        el.brushCursor.className = `brush-cursor shape-${bt}`;
        el.brushCursor.style.display = "block";
        el.brushCursor.style.width = cw + "px";
        el.brushCursor.style.height = ch + "px";
        el.brushCursor.style.left = e.clientX + "px";
        el.brushCursor.style.top = e.clientY + "px";
      } else {
        el.brushCursor.style.display = "none";
      }

      if (state.pointers.has(e.pointerId)) {
        state.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (state.pointers.size === 2 && state.pinchStart) {
        const pts = Array.from(state.pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        const ratio = dist / Math.max(10, state.pinchStart.dist);
        const newZoom = Math.max(state.fitZoom * 0.5, Math.min(state.fitZoom * 8, state.pinchStart.zoom * ratio));
        const rect = c.getBoundingClientRect();
        const anchorX = state.pinchStart.midX - rect.left;
        const anchorY = state.pinchStart.midY - rect.top;
        const imgX = (anchorX - state.pinchStart.panX) / state.pinchStart.zoom;
        const imgY = (anchorY - state.pinchStart.panY) / state.pinchStart.zoom;
        state.zoom = newZoom;
        state.panX = (midX - rect.left) - imgX * newZoom;
        state.panY = (midY - rect.top) - imgY * newZoom;
        updateZoomReadout();
        scheduleRender();
        return;
      }

      if (state.panStart) {
        state.panX = state.panStart.panX + (e.clientX - state.panStart.x);
        state.panY = state.panStart.panY + (e.clientY - state.panStart.y);
        scheduleRender();
        return;
      }

      const pt = clientToImg(e.clientX, e.clientY);
      state.mouseImgPt = pt;

      if (state.tool === "polygon" && state.polyDragIdx >= 0) {
        state.polyPts[state.polyDragIdx] = {
          x: Math.max(0, Math.min(state.imgW, pt.x)),
          y: Math.max(0, Math.min(state.imgH, pt.y))
        };
        scheduleRender();
        return;
      }

      if (state.tool === "polygon" && state.polyPts.length) {
        scheduleRender();
        return;
      }

      if (!state.isDrawing) return;

      if (state.tool === "rect") {
        state.rectCurrent = { x: pt.x, y: pt.y };
        scheduleRender();
        return;
      }

      const al = getActiveLayer();
      if (!al) return;
      stampBrushStroke(al.maskCtx, state.lastPt, pt, state.tool === "eraser");
      state.lastPt = pt;
      if (state.tool !== "eraser") al.hasPaint = true;
      state.compDirty = true;
      scheduleRender();
    });

    function endPointer(e) {
      state.pointers.delete(e.pointerId);
      if (state.pointers.size < 2) state.pinchStart = null;
      if (state.panStart) { state.panStart = null; return; }
      if (state.polyDragIdx >= 0) { state.polyDragIdx = -1; return; }

      if (state.isDrawing && state.tool === "rect" && state.rectStart && state.rectCurrent) {
        const x = Math.min(state.rectStart.x, state.rectCurrent.x);
        const y = Math.min(state.rectStart.y, state.rectCurrent.y);
        const w = Math.abs(state.rectCurrent.x - state.rectStart.x);
        const h = Math.abs(state.rectCurrent.y - state.rectStart.y);
        if (w > 4 && h > 4) {
          const al = getActiveLayer();
          if (al) {
            pushUndoSnapshot();
            const mctx = al.maskCtx;
            mctx.save();
            mctx.fillStyle = "rgba(30,68,52,1)";
            if (state.feather > 0) {
              mctx.shadowColor = "rgba(30,68,52,1)";
              mctx.shadowBlur = state.feather * 2;
            }
            mctx.fillRect(x, y, w, h);
            mctx.restore();
            al.hasPaint = true;
            state.compDirty = true;
            renderLayers();
            HP.showToast(`Painted rectangle on ${al.name}`);
          }
        }
        state.rectStart = null;
        state.rectCurrent = null;
        scheduleRender();
      }
      if (state.isDrawing && state.tool === "brush") {
        renderLayers();
      }
      state.isDrawing = false;
      state.lastPt = null;
    }

    c.addEventListener("pointerup", endPointer);
    c.addEventListener("pointercancel", endPointer);
    c.addEventListener("pointerleave", () => {
      el.brushCursor.style.display = "none";
    });
    c.addEventListener("dblclick", () => {
      if (state.tool === "polygon" && state.polyPts.length >= 3) {
        closePolygonSelection();
      }
    });

    // Wheel zoom on desktop
    c.addEventListener("wheel", (e) => {
      if (!state.imgLoaded || state.viewMode !== "edit") return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.89;
      zoomAt(factor, e.clientX, e.clientY);
    }, { passive: false });
  }

  function zoomAt(factor, clientX, clientY) {
    if (!state.imgLoaded) return;
    const rect = el.studioCanvas.getBoundingClientRect();
    const cx = clientX != null ? clientX - rect.left : rect.width / 2;
    const cy = clientY != null ? clientY - rect.top : rect.height / 2;
    const imgX = (cx - state.panX) / state.zoom;
    const imgY = (cy - state.panY) / state.zoom;
    state.zoom = Math.max(state.fitZoom * 0.5, Math.min(state.fitZoom * 8, state.zoom * factor));
    state.panX = cx - imgX * state.zoom;
    state.panY = cy - imgY * state.zoom;
    updateZoomReadout();
    scheduleRender();
  }

  // ---- Before / After Divider Drag ----
  function bindCompareSlider() {
    let dragging = false;
    function setSplit(clientX) {
      const rect = el.studioViewport.getBoundingClientRect();
      state.splitRatio = Math.max(0.04, Math.min(0.96, (clientX - rect.left) / rect.width));
      el.baDivider.style.left = (state.splitRatio * 100) + "%";
      scheduleRender();
    }
    el.baDivider.addEventListener("pointerdown", (e) => {
      dragging = true;
      el.baDivider.setPointerCapture(e.pointerId);
      setSplit(e.clientX);
    });
    el.baDivider.addEventListener("pointermove", (e) => {
      if (dragging) setSplit(e.clientX);
    });
    el.baDivider.addEventListener("pointerup", () => { dragging = false; });
    el.baDivider.addEventListener("pointercancel", () => { dragging = false; });
  }

  // ---- Colour Picker (HSV canvas + Hue strip + HEX + RGB) ----
  function hsvToRgb(h, s, v) {
    s /= 100; v /= 100;
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }

  function rgbToHsv(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const d = max - min;
    let h = 0;
    if (d !== 0) {
      if (max === r) h = ((g - b) / d) % 6;
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h = Math.round(h * 60);
      if (h < 0) h += 360;
    }
    const s = max === 0 ? 0 : (d / max) * 100;
    const v = max * 100;
    return { h, s, v };
  }

  function drawHueStrip() {
    const c = el.hueCanvas;
    if (!c) return;
    c.width = 280; c.height = 24;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, c.width, 0);
    g.addColorStop(0, "#ff0000");
    g.addColorStop(1 / 6, "#ffff00");
    g.addColorStop(2 / 6, "#00ff00");
    g.addColorStop(3 / 6, "#00ffff");
    g.addColorStop(4 / 6, "#0000ff");
    g.addColorStop(5 / 6, "#ff00ff");
    g.addColorStop(1, "#ff0000");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, c.width, c.height);
  }

  function drawSVBox() {
    const c = el.svCanvas;
    if (!c) return;
    c.width = 260; c.height = 150;
    const ctx = c.getContext("2d");
    const pure = hsvToRgb(state.hue, 100, 100);
    ctx.fillStyle = `rgb(${pure.r},${pure.g},${pure.b})`;
    ctx.fillRect(0, 0, c.width, c.height);

    const wGrad = ctx.createLinearGradient(0, 0, c.width, 0);
    wGrad.addColorStop(0, "rgba(255,255,255,1)");
    wGrad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = wGrad;
    ctx.fillRect(0, 0, c.width, c.height);

    const bGrad = ctx.createLinearGradient(0, 0, 0, c.height);
    bGrad.addColorStop(0, "rgba(0,0,0,0)");
    bGrad.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = bGrad;
    ctx.fillRect(0, 0, c.width, c.height);

    el.svDot.style.left = state.sat + "%";
    el.svDot.style.top = (100 - state.val) + "%";
    el.hueDot.style.left = (state.hue / 360 * 100) + "%";
    el.hueDot.style.top = "50%";
  }

  function syncColourUI(applyToLayer, recordRecent) {
    const rgb = hsvToRgb(state.hue, state.sat, state.val);
    state.hex = HP.rgbToHex(rgb.r, rgb.g, rgb.b);
    el.activeColourBox.style.background = state.hex;
    el.activeColourHexText.textContent = state.hex;
    el.activeColourNameText.textContent = findColourName(state.hex);
    el.hexInput.value = state.hex;
    el.rgbR.value = rgb.r;
    el.rgbG.value = rgb.g;
    el.rgbB.value = rgb.b;
    el.btnToggleFav.textContent = state.favColours.includes(state.hex) ? "♥ Saved" : "♡ Save";
    syncPatternGridUI((getActiveLayer() && getActiveLayer().pattern) || "solid", state.hex);
    drawSVBox();

    if (applyToLayer) {
      const al = getActiveLayer();
      if (al) {
        al.hex = state.hex;
        state.roles[state.activeRole] = state.hex;
        updateRoleChips();
        state.compDirty = true;
        renderLayers();
        scheduleRender();
      }
      if (recordRecent) addRecentColour(state.hex);
    }
  }

  function setPickerFromHex(hex, applyToLayer, recordRecent) {
    const n = HP.normalizeHex(hex);
    if (!n) return false;
    const rgb = HP.hexToRgb(n);
    const hsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    state.hue = hsv.h;
    state.sat = hsv.s;
    state.val = hsv.v;
    syncColourUI(applyToLayer, recordRecent);
    return true;
  }

  function updateRoleChips() {
    el.roleMainSwatch.style.background = state.roles.main;
    el.roleSecSwatch.style.background = state.roles.secondary;
    el.roleAccSwatch.style.background = state.roles.accent;
  }

  function bindPickerControls() {
    let dragSV = false, dragHue = false;
    function pickSV(clientX, clientY) {
      const r = el.svWrap.getBoundingClientRect();
      state.sat = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
      state.val = Math.max(0, Math.min(100, 100 - ((clientY - r.top) / r.height) * 100));
      syncColourUI(true, false);
    }
    function pickHue(clientX) {
      const r = el.hueWrap.getBoundingClientRect();
      state.hue = Math.max(0, Math.min(359, ((clientX - r.left) / r.width) * 360));
      syncColourUI(true, false);
    }

    el.svWrap.addEventListener("pointerdown", (e) => {
      dragSV = true; el.svWrap.setPointerCapture(e.pointerId); pickSV(e.clientX, e.clientY);
    });
    el.svWrap.addEventListener("pointermove", (e) => { if (dragSV) pickSV(e.clientX, e.clientY); });
    el.svWrap.addEventListener("pointerup", () => { if (dragSV) { dragSV = false; addRecentColour(state.hex); } });

    el.hueWrap.addEventListener("pointerdown", (e) => {
      dragHue = true; el.hueWrap.setPointerCapture(e.pointerId); pickHue(e.clientX);
    });
    el.hueWrap.addEventListener("pointermove", (e) => { if (dragHue) pickHue(e.clientX); });
    el.hueWrap.addEventListener("pointerup", () => { if (dragHue) { dragHue = false; addRecentColour(state.hex); } });

    el.btnApplyHex.addEventListener("click", () => {
      if (!setPickerFromHex(el.hexInput.value, true, true)) {
        HP.showToast("Enter a valid HEX code like #2A4B3C");
      }
    });
    el.hexInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") el.btnApplyHex.click();
    });

    [el.rgbR, el.rgbG, el.rgbB].forEach((inp) => {
      inp.addEventListener("input", () => {
        const r = Math.max(0, Math.min(255, parseInt(el.rgbR.value || 0, 10)));
        const g = Math.max(0, Math.min(255, parseInt(el.rgbG.value || 0, 10)));
        const b = Math.max(0, Math.min(255, parseInt(el.rgbB.value || 0, 10)));
        setPickerFromHex(HP.rgbToHex(r, g, b), true, false);
      });
    });

    el.btnToggleFav.addEventListener("click", () => {
      if (state.favColours.includes(state.hex)) {
        state.favColours = state.favColours.filter((c) => c !== state.hex);
        HP.showToast(`Removed ${state.hex} from favourites`);
      } else {
        state.favColours = [state.hex, ...state.favColours].slice(0, 18);
        HP.showToast(`Saved ${state.hex} to favourites`);
      }
      saveLocal(LS_FAV, state.favColours);
      syncColourUI(false, false);
      renderRecentAndFavs();
    });

    // Role chips
    document.querySelectorAll(".role-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".role-chip").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeRole = btn.getAttribute("data-role");
        setPickerFromHex(state.roles[state.activeRole], true, false);
      });
    });
  }

  function renderBrandPicker() {
    if (!el.studioBrandSelect || !el.studioBrandResults) return;
    if (!el.studioBrandSelect.options.length) {
      el.studioBrandSelect.innerHTML =
        `<option value="All">All 23 Brands (${DATA.BRAND_SHADES.length} shades)</option>` +
        `<optgroup label="India (8)">` +
        DATA.PAINT_BRANDS.filter((b) => b.region === "India").map((b) => `<option value="${HP.escapeHtml(b.name)}">${HP.escapeHtml(b.name)}</option>`).join("") +
        `</optgroup><optgroup label="World / International (15)">` +
        DATA.PAINT_BRANDS.filter((b) => b.region === "International").map((b) => `<option value="${HP.escapeHtml(b.name)}">${HP.escapeHtml(b.name)}</option>`).join("") +
        `</optgroup>`;
      el.studioBrandSelect.addEventListener("change", renderBrandPicker);
      el.studioBrandSearch.addEventListener("input", renderBrandPicker);
    }

    const br = el.studioBrandSelect.value || "All";
    const q = (el.studioBrandSearch.value || "").trim().toLowerCase();
    const list = DATA.BRAND_SHADES.filter((s) => {
      if (br !== "All" && s.brand !== br) return false;
      if (state.activeFamily !== "All" && !q && br === "All" && s.family !== state.activeFamily) return false;
      if (!q) return true;
      return `${s.brand} ${s.name} ${s.code} ${s.family} ${s.hex}`.toLowerCase().includes(q);
    }).slice(0, 60);

    if (!list.length) {
      el.studioBrandResults.innerHTML = `<span class="help-text" style="padding:4px 2px;">No matching shades found.</span>`;
      return;
    }
    el.studioBrandResults.innerHTML = list.map((s) => `
      <button type="button" data-bhex="${s.hex}" data-bname="${HP.escapeHtml(s.brand + ' — ' + s.name + ' (' + s.code + ')')}" style="display:flex;align-items:center;gap:8px;width:100%;text-align:left;padding:5px 7px;border:1px solid var(--border);border-radius:7px;background:#fff;cursor:pointer;">
        <span style="width:22px;height:22px;border-radius:5px;background:${s.hex};border:1px solid rgba(0,0,0,0.16);flex-shrink:0;"></span>
        <span style="min-width:0;flex:1;line-height:1.18;">
          <strong style="display:block;font-size:0.75rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${HP.escapeHtml(s.name)}</strong>
          <span style="font-size:0.66rem;color:var(--text-soft);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${HP.escapeHtml(s.brand)} · ${HP.escapeHtml(s.code)} · ${s.hex}</span>
        </span>
      </button>
    `).join("");

    el.studioBrandResults.querySelectorAll("[data-bhex]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setPickerFromHex(btn.getAttribute("data-bhex"), true, true);
        HP.showToast(`Applied ${btn.getAttribute("data-bname")}`);
      });
    });
  }

  function renderFamilyPills() {
    el.familyPills.innerHTML = DATA.COLOUR_FAMILIES.map((fam) => `
      <button type="button" class="fam-pill${fam === state.activeFamily ? " active" : ""}" data-fam="${fam}">${fam}</button>
    `).join("");
    el.familyPills.querySelectorAll(".fam-pill").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeFamily = b.getAttribute("data-fam");
        renderFamilyPills();
        renderSwatches();
        renderBrandPicker();
      });
    });
  }

  function renderSwatches() {
    const items = state.activeFamily === "All"
      ? DATA.STUDIO_SWATCHES
      : DATA.STUDIO_SWATCHES.filter((s) => s.family === state.activeFamily);
    el.swatchGrid.innerHTML = items.map((s) => `
      <button type="button" class="swatch-dot" data-hex="${s.hex}" title="${HP.escapeHtml(s.name)} (${s.hex})" aria-label="${HP.escapeHtml(s.name)} ${s.hex}" style="background:${s.hex};"></button>
    `).join("");
    el.swatchGrid.querySelectorAll(".swatch-dot").forEach((b) => {
      b.addEventListener("click", () => {
        setPickerFromHex(b.getAttribute("data-hex"), true, true);
      });
    });
  }

  function renderRecentAndFavs() {
    el.recentGrid.innerHTML = state.recentColours.length
      ? state.recentColours.map((h) => `<button type="button" class="swatch-dot" data-hex="${h}" title="${h}" style="background:${h};"></button>`).join("")
      : `<span class="help-text" style="grid-column:1/-1;">Colours you pick will appear here.</span>`;
    el.favGrid.innerHTML = state.favColours.length
      ? state.favColours.map((h) => `<button type="button" class="swatch-dot" data-hex="${h}" title="${h}" style="background:${h};"></button>`).join("")
      : `<span class="help-text" style="grid-column:1/-1;">Tap "♡ Save" to bookmark shades.</span>`;

    [el.recentGrid, el.favGrid].forEach((grid) => {
      grid.querySelectorAll(".swatch-dot").forEach((b) => {
        b.addEventListener("click", () => setPickerFromHex(b.getAttribute("data-hex"), true, false));
      });
    });
  }

  function renderReadyPalettes() {
    el.readyPalettes.innerHTML = DATA.READY_PALETTES.map((p, idx) => `
      <div class="palette-mini" data-pidx="${idx}">
        <div class="palette-mini-bars">
          <div style="background:${p.main}"></div>
          <div style="background:${p.secondary}"></div>
          <div style="background:${p.accent}"></div>
        </div>
        <span>${HP.escapeHtml(p.name)}</span>
      </div>
    `).join("");
    el.readyPalettes.querySelectorAll(".palette-mini").forEach((card) => {
      card.addEventListener("click", () => {
        const p = DATA.READY_PALETTES[parseInt(card.getAttribute("data-pidx"), 10)];
        applyPaletteToStudio(p.main, p.secondary, p.accent, p.name);
      });
    });
  }

  function applyPaletteToStudio(main, secondary, accent, label) {
    state.roles = {
      main: HP.normalizeHex(main) || state.roles.main,
      secondary: HP.normalizeHex(secondary) || state.roles.secondary,
      accent: HP.normalizeHex(accent) || state.roles.accent
    };
    updateRoleChips();
    if (state.layers[0]) state.layers[0].hex = state.roles.secondary;
    if (state.layers[1]) state.layers[1].hex = state.roles.accent;
    state.compDirty = true;
    renderLayers();
    setPickerFromHex(state.layers[0] ? state.layers[0].hex : state.roles.secondary, false);
    scheduleRender();
    if (label && el.projectLabelBadge) {
      el.projectLabelBadge.textContent = `Loaded Palette: ${label}`;
      el.projectLabelBadge.classList.remove("hidden");
    }
    HP.showToast(`Applied palette: ${label || "Custom"}`);
  }

  // ---- Sample Strip & Modal Gallery (all 13 interior & exterior photos) ----
  function renderSampleGrid(targetEl, group, onPick) {
    if (!targetEl) return;
    const list = group === "All"
      ? DATA.STUDIO_SAMPLES
      : DATA.STUDIO_SAMPLES.filter((s) => s.group === group);
    targetEl.innerHTML = list.map((s) => `
      <button type="button" class="sample-card" data-sample-id="${s.id}" title="${HP.escapeHtml(s.label)} (${s.group})">
        <img src="${s.src}" alt="${HP.escapeHtml(s.alt)}" loading="lazy" decoding="async" />
        <span>${HP.escapeHtml(s.label)}</span>
      </button>
    `).join("");
    targetEl.querySelectorAll(".sample-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        const s = DATA.STUDIO_SAMPLES.find((x) => x.id === btn.getAttribute("data-sample-id"));
        if (s) {
          loadSamplePhoto(s.src, s.label);
          if (onPick) onPick();
        }
      });
    });
  }

  function renderSamples() {
    renderSampleGrid(el.sampleStrip, "All");
    if (el.sampleFilterTabs) {
      el.sampleFilterTabs.querySelectorAll("[data-sgrp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.sampleFilterTabs.querySelectorAll("[data-sgrp]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderSampleGrid(el.sampleStrip, btn.getAttribute("data-sgrp"));
        });
      });
    }

    renderSampleGrid(el.modalSampleGrid, "All", () => {
      if (el.samplesModal) el.samplesModal.classList.remove("open");
    });
    if (el.modalSampleTabs) {
      el.modalSampleTabs.querySelectorAll("[data-msgrp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          el.modalSampleTabs.querySelectorAll("[data-msgrp]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderSampleGrid(el.modalSampleGrid, btn.getAttribute("data-msgrp"), () => {
            if (el.samplesModal) el.samplesModal.classList.remove("open");
          });
        });
      });
    }
    if (el.btnOpenSamplesModal && el.samplesModal) {
      el.btnOpenSamplesModal.addEventListener("click", () => el.samplesModal.classList.add("open"));
    }
    if (el.btnCloseSamples && el.samplesModal) {
      el.btnCloseSamples.addEventListener("click", () => el.samplesModal.classList.remove("open"));
      el.samplesModal.addEventListener("click", (e) => {
        if (e.target === el.samplesModal) el.samplesModal.classList.remove("open");
      });
    }
  }

  // ---- Export Actual Working JPG + Colour Information Sheet ----
  function triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function findBrandShadeMatch(hex) {
    const n = HP.normalizeHex(hex);
    if (!n || !DATA || !Array.isArray(DATA.BRAND_SHADES)) return null;
    const exact = DATA.BRAND_SHADES.find((s) => s.hex.toUpperCase() === n);
    return exact || null;
  }

  function applyWatermarkBadge(ctx, w, h) {
    const fontSize = Math.max(13, Math.round(w * 0.017));
    ctx.save();
    ctx.font = `700 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;
    const text = "homepaintingtool.com · Imagine It. Paint It. Make It Home.";
    const tw = ctx.measureText(text).width;
    const padX = Math.round(fontSize * 0.85);
    const padY = Math.round(fontSize * 0.55);
    const bx = w - tw - padX * 2 - 14;
    const by = h - fontSize - padY * 2 - 14;
    ctx.fillStyle = "rgba(21, 49, 37, 0.76)";
    roundRect(ctx, bx, by, tw + padX * 2, fontSize + padY * 2, 999);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.textBaseline = "top";
    ctx.fillText(text, bx + padX, by + padY);
    ctx.restore();
  }

  function buildExportCanvas(compact, maxCapW) {
    if (!state.imgLoaded) return null;
    if (state.compDirty) recomputeComposite();

    const layout = state.exportLayout || "painted";
    const addWatermark = el.chkWatermark && el.chkWatermark.checked;
    const cap = maxCapW || (compact ? 1400 : state.imgW);
    const singleScale = Math.min(1, cap / state.imgW);
    const sw = Math.max(1, Math.round(state.imgW * singleScale));
    const sh = Math.max(1, Math.round(state.imgH * singleScale));

    const out = document.createElement("canvas");
    const ctx = out.getContext("2d");

    if (layout === "sidebyside") {
      const gap = Math.max(8, Math.round(sw * 0.015));
      out.width = sw * 2 + gap;
      out.height = sh;
      ctx.fillStyle = "#FAF7F2";
      ctx.fillRect(0, 0, out.width, out.height);
      ctx.drawImage(state.origCanvas, 0, 0, sw, sh);
      ctx.drawImage(state.compCanvas, sw + gap, 0, sw, sh);

      const fs = Math.max(14, Math.round(sw * 0.024));
      ctx.font = `700 ${fs}px -apple-system, sans-serif`;
      ctx.textBaseline = "top";
      [["Original", 12], ["Painted", sw + gap + 12]].forEach(([lbl, lx]) => {
        const lw = ctx.measureText(lbl).width;
        ctx.fillStyle = "rgba(21, 49, 37, 0.78)";
        roundRect(ctx, lx, 12, lw + 20, fs + 12, 999);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.fillText(lbl, lx + 10, 18);
      });
    } else if (layout === "compare") {
      out.width = sw;
      out.height = sh;
      const splitX = Math.round(sw * Math.max(0.15, Math.min(0.85, state.splitRatio || 0.5)));
      ctx.drawImage(state.compCanvas, 0, 0, sw, sh);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, splitX, sh);
      ctx.clip();
      ctx.drawImage(state.origCanvas, 0, 0, sw, sh);
      ctx.restore();
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(splitX - 2, 0, 4, sh);

      const fs = Math.max(14, Math.round(sw * 0.022));
      ctx.font = `700 ${fs}px -apple-system, sans-serif`;
      ctx.textBaseline = "top";
      const lblO = "Original", lblP = "Painted";
      const wO = ctx.measureText(lblO).width, wP = ctx.measureText(lblP).width;
      ctx.fillStyle = "rgba(21, 49, 37, 0.78)";
      roundRect(ctx, 12, 12, wO + 20, fs + 12, 999);
      ctx.fill();
      roundRect(ctx, sw - wP - 32, 12, wP + 20, fs + 12, 999);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.fillText(lblO, 22, 18);
      ctx.fillText(lblP, sw - wP - 22, 18);
    } else {
      out.width = sw;
      out.height = sh;
      ctx.drawImage(state.compCanvas, 0, 0, sw, sh);
    }

    if (addWatermark) applyWatermarkBadge(ctx, out.width, out.height);
    return out;
  }

  let previewSeq = 0;
  function updateExportPreview() {
    if (!el.exportPreviewCanvas || !state.imgLoaded) return;
    const seq = ++previewSeq;
    const full = buildExportCanvas(false);
    if (!full) return;

    // Render crisp downscaled preview on #exportPreviewCanvas
    const maxPrevW = 540;
    const pScale = Math.min(1, maxPrevW / full.width);
    const pw = Math.max(1, Math.round(full.width * pScale));
    const ph = Math.max(1, Math.round(full.height * pScale));
    el.exportPreviewCanvas.width = pw;
    el.exportPreviewCanvas.height = ph;
    el.exportPreviewCanvas.getContext("2d").drawImage(full, 0, 0, pw, ph);

    if (el.exportMetaInfo) {
      el.exportMetaInfo.textContent = `${full.width} × ${full.height} px · Estimating size…`;
      if (full.toBlob) {
        full.toBlob((blob) => {
          if (seq !== previewSeq || !blob || !el.exportMetaInfo) return;
          const kb = Math.round(blob.size / 1024);
          el.exportMetaInfo.textContent = `${full.width} × ${full.height} px · Est. HQ: ~${kb} KB`;
        }, "image/jpeg", 0.94);
      }
    }
  }

  function canShareFiles() {
    try {
      if (!navigator.canShare || !navigator.share) return false;
      const probe = new File(["ok"], "probe.jpg", { type: "image/jpeg" });
      return navigator.canShare({ files: [probe] });
    } catch (_) {
      return false;
    }
  }

  function shareExportJpg() {
    const out = buildExportCanvas(false);
    if (!out) {
      HP.showToast("Please upload a photo or choose a sample first.");
      return;
    }
    const rawName = (el.exportProjectName.value || state.fileName || "My-Design").trim().replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 48) || "My-Design";
    const fname = `HomePaint-${rawName}.jpg`;
    out.toBlob(async (blob) => {
      if (!blob) return;
      try {
        const file = new File([blob], fname, { type: "image/jpeg" });
        await navigator.share({
          title: `HomePaint — ${rawName}`,
          text: "Check out my wall colour preview made with homepaintingtool.com",
          files: [file]
        });
      } catch (_) {}
    }, "image/jpeg", 0.92);
  }

  function exportPhotoJpg(compact) {
    if (!state.imgLoaded) {
      HP.showToast("Please upload a photo or choose a sample first.");
      return;
    }
    const out = buildExportCanvas(compact);
    if (!out) return;

    const rawName = (el.exportProjectName.value || state.fileName || "My-Design").trim().replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 48) || "My-Design";
    const layoutSuffix = state.exportLayout === "compare" ? "-Split" : state.exportLayout === "sidebyside" ? "-SideBySide" : "";
    const quality = compact ? 0.76 : 0.94;
    const fname = compact ? `HomePaint-${rawName}${layoutSuffix}-Small.jpg` : `HomePaint-${rawName}${layoutSuffix}.jpg`;

    if (out.toBlob) {
      out.toBlob((blob) => {
        if (!blob) {
          HP.showToast("Could not export JPG on this browser.");
          return;
        }
        triggerBlobDownload(blob, fname);
        const kb = Math.round(blob.size / 1024);
        HP.showToast(`Saved ${fname} (${kb} KB)`);
      }, "image/jpeg", quality);
    } else {
      const url = out.toDataURL("image/jpeg", quality);
      const a = document.createElement("a");
      a.href = url;
      a.download = fname;
      a.click();
      HP.showToast(`Saved ${fname}`);
    }
  }

  function exportColourInfoSheet() {
    if (state.imgLoaded && state.compDirty) recomputeComposite();
    const rawName = (el.exportProjectName.value || state.fileName || "My-Design").trim();
    const w = 1200;
    const rowH = 98;
    const items = state.layers.map((l) => {
      const brandMatch = findBrandShadeMatch(l.hex);
      return {
        name: l.name,
        hex: l.hex,
        cname: findColourName(l.hex),
        brandText: brandMatch ? `${brandMatch.brand} · ${brandMatch.code}` : "Custom shade",
        rgb: HP.hexToRgb(l.hex),
        finish: l.finish,
        pattern: l.pattern || "solid",
        opacity: Math.round(l.opacity * 100) + "%"
      };
    });
    const thumbBandH = state.imgLoaded ? 310 : 0;
    const h = 290 + thumbBandH + items.length * rowH + 110;

    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    const ctx = c.getContext("2d");

    // Warm cream sheet background
    ctx.fillStyle = "#FAF7F2";
    ctx.fillRect(0, 0, w, h);

    // Header band
    ctx.fillStyle = "#1E4434";
    ctx.fillRect(0, 0, w, 136);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '700 38px Georgia, serif';
    ctx.fillText("homepaintingtool.com Colour Card", 56, 62);
    ctx.fillStyle = "#E6B49F";
    ctx.font = '600 19px -apple-system, sans-serif';
    ctx.fillText("Imagine It. Paint It. Make It Home.", 56, 98);

    // Project meta
    ctx.fillStyle = "#1F2421";
    ctx.font = '700 28px Georgia, serif';
    ctx.fillText(`Project: ${rawName}`, 56, 188);
    ctx.fillStyle = "#525B55";
    ctx.font = '500 17px -apple-system, sans-serif';
    ctx.fillText(`Created: ${new Date().toLocaleDateString()}   ·   Photo size: ${state.imgW || "—"}×${state.imgH || "—"} px`, 56, 218);

    let y = 248;
    // Painted room thumbnail preview
    if (state.imgLoaded && state.compCanvas) {
      const boxW = 420;
      const boxH = 264;
      const scale = Math.min(boxW / state.compCanvas.width, boxH / state.compCanvas.height);
      const dw = Math.round(state.compCanvas.width * scale);
      const dh = Math.round(state.compCanvas.height * scale);
      ctx.fillStyle = "#FFFFFF";
      roundRect(ctx, 56, y, boxW, boxH, 14);
      ctx.fill();
      ctx.strokeStyle = "#E2DACB";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.drawImage(state.compCanvas, 56 + (boxW - dw) / 2, y + (boxH - dh) / 2, dw, dh);

      // Summary swatch strip beside thumbnail
      ctx.fillStyle = "#1E4434";
      ctx.font = '700 20px Georgia, serif';
      ctx.fillText("Applied Wall Palette", 510, y + 36);
      const maxSw = Math.min(5, items.length);
      items.slice(0, maxSw).forEach((it, idx) => {
        const sy = y + 58 + idx * 40;
        ctx.fillStyle = it.hex;
        roundRect(ctx, 510, sy, 30, 26, 6);
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.18)";
        ctx.stroke();
        ctx.fillStyle = "#1F2421";
        ctx.font = '600 16px -apple-system, sans-serif';
        ctx.fillText(`${it.name} — ${it.hex} (${it.finish})`, 554, sy + 19);
      });
      y += thumbBandH;
    }

    // Table header
    ctx.fillStyle = "#EAE2D3";
    ctx.fillRect(56, y, w - 112, 42);
    ctx.fillStyle = "#1F2421";
    ctx.font = '700 14px -apple-system, sans-serif';
    ctx.fillText("SWATCH", 76, y + 27);
    ctx.fillText("WALL REGION", 176, y + 27);
    ctx.fillText("COLOUR / BRAND SHADE", 410, y + 27);
    ctx.fillText("HEX / RGB", 730, y + 27);
    ctx.fillText("FINISH · PATTERN", 940, y + 27);
    y += 42;

    items.forEach((it) => {
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(56, y + 8, w - 112, rowH - 12);
      ctx.strokeStyle = "#E2DACB";
      ctx.lineWidth = 1;
      ctx.strokeRect(56, y + 8, w - 112, rowH - 12);

      ctx.fillStyle = it.hex;
      ctx.fillRect(76, y + 21, 74, 58);
      ctx.strokeStyle = "rgba(0,0,0,0.18)";
      ctx.strokeRect(76, y + 21, 74, 58);

      ctx.fillStyle = "#1F2421";
      ctx.font = '700 19px -apple-system, sans-serif';
      ctx.fillText(it.name, 176, y + 56);

      ctx.font = '700 17px -apple-system, sans-serif';
      ctx.fillText(it.cname.slice(0, 26), 410, y + 46);
      ctx.fillStyle = "#525B55";
      ctx.font = '500 14px -apple-system, sans-serif';
      ctx.fillText(it.brandText, 410, y + 68);

      ctx.fillStyle = "#1F2421";
      ctx.font = '600 17px monospace';
      ctx.fillText(it.hex, 730, y + 46);
      ctx.fillStyle = "#525B55";
      ctx.font = '500 14px monospace';
      ctx.fillText(`rgb(${it.rgb.r}, ${it.rgb.g}, ${it.rgb.b})`, 730, y + 68);

      ctx.fillStyle = "#1F2421";
      ctx.font = '600 15px -apple-system, sans-serif';
      ctx.fillText(`${it.finish} · ${it.pattern}`, 940, y + 46);
      ctx.fillStyle = "#525B55";
      ctx.font = '500 14px -apple-system, sans-serif';
      ctx.fillText(`Strength: ${it.opacity}`, 940, y + 68);

      y += rowH;
    });

    // Disclaimer footer
    ctx.fillStyle = "#6C756F";
    ctx.font = '500 15px -apple-system, sans-serif';
    ctx.fillText("Note: Digital HEX values are approximate sRGB previews. Verify with a physical shade fan deck & test patch in real room lighting.", 56, h - 42);

    const fname = `HomePaint-Colour-Card-${rawName.replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 40) || "Design"}.jpg`;
    c.toBlob((blob) => {
      if (blob) {
        triggerBlobDownload(blob, fname);
        HP.showToast(`Saved ${fname}`);
      }
    }, "image/jpeg", 0.92);
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  // ---- Local Project Saving ----
  function renderSavedProjects() {
    if (!el.savedProjectsList) return;
    if (!state.savedProjects.length) {
      el.savedProjectsList.innerHTML = `<span class="help-text">No saved palettes yet.</span>`;
      return;
    }
    el.savedProjectsList.innerHTML = state.savedProjects.map((p, i) => `
      <div class="palette-mini" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <div style="flex:1;min-width:0;cursor:pointer;" data-load-proj="${i}">
          <div class="palette-mini-bars" style="grid-template-columns:repeat(${Math.min(4, p.layers.length)},1fr);">
            ${p.layers.slice(0, 4).map((l) => `<div style="background:${l.hex};"></div>`).join("")}
          </div>
          <span>${HP.escapeHtml(p.name)}</span>
        </div>
        <button type="button" class="layer-icon-btn" data-del-proj="${i}" title="Remove saved project">×</button>
      </div>
    `).join("");

    el.savedProjectsList.querySelectorAll("[data-load-proj]").forEach((div) => {
      div.addEventListener("click", () => {
        const p = state.savedProjects[parseInt(div.getAttribute("data-load-proj"), 10)];
        if (!p) return;
        p.layers.forEach((pl, idx) => {
          if (state.layers[idx]) {
            state.layers[idx].name = pl.name;
            state.layers[idx].hex = pl.hex;
          } else {
            createLayer(pl.name, pl.hex);
          }
        });
        state.compDirty = true;
        renderLayers();
        scheduleRender();
        HP.showToast(`Loaded "${p.name}" colours`);
      });
    });

    el.savedProjectsList.querySelectorAll("[data-del-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-del-proj"), 10);
        state.savedProjects.splice(idx, 1);
        saveLocal(LS_PROJECTS, state.savedProjects);
        renderSavedProjects();
      });
    });
  }

  // ---- Incoming Query Params (from Galleries, Generator, Brand Explorer) ----
  function handleIncomingParams() {
    const qs = new URLSearchParams(window.location.search);
    const main = qs.get("main");
    const secondary = qs.get("secondary");
    const accent = qs.get("accent");
    const label = qs.get("label");
    const sample = qs.get("sample");
    const brush = qs.get("brush");

    if (brush && BRUSH_DESCS[brush]) {
      state.brushType = brush;
      document.querySelectorAll(".brush-type-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-brush") === brush);
      });
      if (el.brushDescText) el.brushDescText.textContent = BRUSH_DESCS[brush];
      HP.showToast(`Selected ${brush} brush`);
    }

    if (main || secondary || accent) {
      applyPaletteToStudio(
        main || state.roles.main,
        secondary || state.roles.secondary,
        accent || state.roles.accent,
        label || "Selected Palette"
      );
    }
    if (sample) {
      const found = DATA.STUDIO_SAMPLES.find((s) => s.id === sample);
      if (found) loadSamplePhoto(found.src, found.label);
    }
  }

  // ---- Tool & Control Bindings ----
  function bindUIControls() {
    // Collapsible mobile panels (single-open accordion on phones <768px)
    document.querySelectorAll(".panel-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.innerWidth >= 1080) return;
        const targetPanel = btn.closest(".studio-panel");
        const willOpen = targetPanel.classList.contains("collapsed");
        if (window.innerWidth < 768 && willOpen) {
          document.querySelectorAll(".studio-panel").forEach((p) => {
            if (p !== targetPanel) p.classList.add("collapsed");
          });
        }
        targetPanel.classList.toggle("collapsed", !willOpen);
      });
    });
    // Start collapsed on narrow mobile phones so canvas is front & center
    if (window.innerWidth < 1080) {
      document.querySelectorAll(".studio-panel").forEach((p) => p.classList.add("collapsed"));
    }

    // Uploads & Drag/Drop
    el.fileInput.addEventListener("change", (e) => {
      if (e.target.files[0]) loadImageFromFile(e.target.files[0]);
      e.target.value = "";
    });
    el.replaceInput.addEventListener("change", (e) => {
      if (e.target.files[0]) loadImageFromFile(e.target.files[0]);
      e.target.value = "";
    });

    ["dragenter", "dragover"].forEach((ev) => {
      el.studioViewport.addEventListener(ev, (e) => {
        e.preventDefault();
        el.stageEmpty.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach((ev) => {
      el.studioViewport.addEventListener(ev, (e) => {
        e.preventDefault();
        el.stageEmpty.classList.remove("dragover");
      });
    });
    el.studioViewport.addEventListener("drop", (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) loadImageFromFile(file);
    });

    // Brush type selector (Flat, Roller, Trim, Round, Sponge, Fan)
    document.querySelectorAll(".brush-type-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bid = btn.getAttribute("data-brush");
        selectBrushType(bid, true);
        HP.showToast(`${btn.textContent.trim()} brush active`);
      });
    });

    // Tools (shared helper for buttons + keyboard shortcuts)
    function selectTool(toolName) {
      state.tool = toolName;
      state.polyPts = [];
      state.polyDragIdx = -1;
      document.querySelectorAll(".tool-btn").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-tool") === toolName);
      });
      if (el.wandToleranceRow) {
        el.wandToleranceRow.classList.toggle("hidden", toolName !== "wand");
      }
      updatePolyBar();
      el.studioCanvas.style.cursor = toolName === "pan" ? "grab" : (toolName === "wand" ? "cell" : "crosshair");
      if (toolName === "wand") setStatus("Magic Fill (W): click or tap any wall to fill similar contiguous pixels locally. Adjust Tolerance if needed.");
      else if (toolName === "polygon") setStatus("Polygon tool (P): tap wall corners, drag dots to fine-tune, click the first dot or tap Close.");
      else if (toolName === "rect") setStatus("Rectangle tool (R): drag across a wall section to fill it.");
      else if (toolName === "eraser") setStatus("Eraser tool (E): drag over edges, windows, or furniture to restore the original photo.");
      else if (toolName === "pan") setStatus("Pan tool (hold Space): drag to move around a zoomed photograph.");
      else setStatus("Brush tool (B): paint directly over the wall area you want to recolour.");
      scheduleRender();
    }

    document.querySelectorAll(".tool-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectTool(btn.getAttribute("data-tool")));
    });

    if (el.wandToleranceRange) {
      el.wandToleranceRange.addEventListener("input", () => {
        state.wandTolerance = parseInt(el.wandToleranceRange.value, 10) || 24;
        if (el.wandToleranceVal) el.wandToleranceVal.textContent = String(state.wandTolerance);
      });
    }

    // Polygon buttons
    el.polyCloseBtn.addEventListener("click", closePolygonSelection);
    el.polyUndoBtn.addEventListener("click", () => { state.polyPts.pop(); updatePolyBar(); scheduleRender(); });
    el.polyCancelBtn.addEventListener("click", () => { state.polyPts = []; updatePolyBar(); scheduleRender(); });

    // Sliders
    el.brushSizeRange.addEventListener("input", () => {
      state.brushSize = parseInt(el.brushSizeRange.value, 10);
      el.brushSizeVal.textContent = state.brushSize + " px";
    });
    el.featherRange.addEventListener("input", () => {
      state.feather = parseInt(el.featherRange.value, 10);
      el.featherVal.textContent = state.feather + " px";
    });
    el.opacityRange.addEventListener("input", () => {
      const v = parseInt(el.opacityRange.value, 10);
      state.opacity = v / 100;
      el.opacityVal.textContent = v + "%";
      const al = getActiveLayer();
      if (al) {
        al.opacity = state.opacity;
        state.compDirty = true;
        renderLayers();
        scheduleRender();
      }
    });
    el.finishSelect.addEventListener("change", () => {
      state.finish = el.finishSelect.value;
      const al = getActiveLayer();
      if (al) {
        al.finish = state.finish;
        state.compDirty = true;
        renderLayers();
        scheduleRender();
      }
    });

    // Keep all 3 Wall Brush Design dropdowns & visual pattern cards synced (auto-switching brush type!)
    [el.wallDesignSelect, el.quickDesignSelect, el.polyDesignSelect].forEach((sel) => {
      if (sel) sel.addEventListener("change", () => applyWallDesign(sel.value, true));
    });
    el.chkShowOverlay.addEventListener("change", () => {
      state.showOverlay = el.chkShowOverlay.checked;
      scheduleRender();
    });

    // Layers add (sidebar + prominent top wall bar)
    el.btnAddLayer.addEventListener("click", addNewWallLayer);
    if (el.btnQuickAddWall) el.btnQuickAddWall.addEventListener("click", addNewWallLayer);

    // Clear / Reset / Rotate / Undo / Redo
    el.btnUndo.addEventListener("click", undo);
    el.btnRedo.addEventListener("click", redo);
    el.btnRotateLeft.addEventListener("click", () => {
      if (!state.sourceImg) return;
      initWorkingCanvas(state.sourceImg, state.rotation - 90, false);
      HP.showToast("Rotated left 90°");
    });
    el.btnRotateRight.addEventListener("click", () => {
      if (!state.sourceImg) return;
      initWorkingCanvas(state.sourceImg, state.rotation + 90, false);
      HP.showToast("Rotated right 90°");
    });
    el.btnClearLayer.addEventListener("click", () => {
      const al = getActiveLayer();
      if (!al || !al.hasPaint) return;
      pushUndoSnapshot();
      al.maskCtx.clearRect(0, 0, al.maskCanvas.width, al.maskCanvas.height);
      al.hasPaint = false;
      state.compDirty = true;
      scheduleRender();
      HP.showToast(`Cleared ${al.name}`);
    });
    el.btnClearAll.addEventListener("click", () => {
      if (!state.imgLoaded) return;
      if (!confirm("Clear paint selections from all wall layers?")) return;
      pushUndoSnapshot();
      state.layers.forEach((l) => {
        l.maskCtx.clearRect(0, 0, l.maskCanvas.width, l.maskCanvas.height);
        l.hasPaint = false;
      });
      state.compDirty = true;
      scheduleRender();
      HP.showToast("Cleared all wall selections");
    });
    el.btnResetPhoto.addEventListener("click", () => {
      if (!state.imgLoaded) return;
      if (!confirm("Reset to original photo? Unsaved paint selections will be removed.")) return;
      el.stageEmpty.classList.remove("hidden");
      state.imgLoaded = false;
      state.sourceImg = null;
      state.undoStack = [];
      state.redoStack = [];
      updateUndoButtons();
      setStatus("Upload a room or house photo (JPG, PNG, WEBP) or tap a sample to begin.");
    });

    // View mode tabs
    document.querySelectorAll(".view-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        if (!state.imgLoaded) {
          HP.showToast("Upload a photo or select a sample first");
          return;
        }
        document.querySelectorAll(".view-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.viewMode = tab.getAttribute("data-view");
        el.baOverlay.classList.toggle("hidden", state.viewMode !== "compare");
        el.sbsView.classList.toggle("hidden", state.viewMode !== "sidebyside");
        el.studioCanvas.classList.toggle("hidden", state.viewMode === "sidebyside");
        if (state.viewMode === "compare") {
          el.baDivider.style.left = (state.splitRatio * 100) + "%";
        }
        scheduleRender();
      });
    });

    // Zoom & Fullscreen
    el.btnFit.addEventListener("click", fitToScreen);
    el.btnZoomIn.addEventListener("click", () => zoomAt(1.22));
    el.btnZoomOut.addEventListener("click", () => zoomAt(0.82));
    el.btnFullscreen.addEventListener("click", () => {
      el.studioViewport.classList.add("fullscreen");
      setTimeout(fitToScreen, 60);
    });
    el.fsExitBtn.addEventListener("click", () => {
      el.studioViewport.classList.remove("fullscreen");
      setTimeout(fitToScreen, 60);
    });

    // Export modal with live preview, layout switcher & Web Share
    if (el.btnShareExport) {
      el.btnShareExport.classList.toggle("hidden", !canShareFiles());
      el.btnShareExport.addEventListener("click", shareExportJpg);
    }
    el.btnOpenExport.addEventListener("click", () => {
      el.exportProjectName.value = state.fileName || "My-Design";
      el.exportModal.classList.add("open");
      updateExportPreview();
    });
    el.btnCloseExport.addEventListener("click", () => el.exportModal.classList.remove("open"));
    el.exportModal.addEventListener("click", (e) => {
      if (e.target === el.exportModal) el.exportModal.classList.remove("open");
    });
    el.chkWatermark.addEventListener("change", updateExportPreview);
    document.querySelectorAll(".export-layout-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.exportLayout = btn.getAttribute("data-layout") || "painted";
        document.querySelectorAll(".export-layout-btn").forEach((b) => b.classList.toggle("active", b === btn));
        updateExportPreview();
      });
    });
    el.btnDownloadHQ.addEventListener("click", () => exportPhotoJpg(false));
    el.btnDownloadSmall.addEventListener("click", () => exportPhotoJpg(true));
    el.btnDownloadSheet.addEventListener("click", exportColourInfoSheet);

    // Save project palette locally
    el.btnSaveProject.addEventListener("click", () => {
      const name = prompt("Save current wall colours locally as:", state.fileName || "Living Room Palette");
      if (!name || !name.trim()) return;
      state.savedProjects.unshift({
        name: name.trim().slice(0, 40),
        date: new Date().toISOString().slice(0, 10),
        layers: state.layers.map((l) => ({ name: l.name, hex: l.hex, finish: l.finish }))
      });
      state.savedProjects = state.savedProjects.slice(0, 12);
      if (saveLocal(LS_PROJECTS, state.savedProjects)) {
        renderSavedProjects();
        HP.showToast("Saved palette locally in your browser");
      } else {
        HP.showToast("Browser storage is full — could not save");
      }
    });

    // Keyboard shortcuts (ignored when typing inside inputs/selects/textareas)
    document.addEventListener("keydown", (e) => {
      if (e.target && e.target.matches && e.target.matches("input, textarea, select, [contenteditable]")) return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === "z") {
        e.preventDefault();
        if (e.shiftKey) redo(); else undo();
      } else if ((e.ctrlKey || e.metaKey) && k === "y") {
        e.preventDefault();
        redo();
      } else if (e.key === " ") {
        state.spaceDown = true;
      } else if (k === "b" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        selectTool("brush");
      } else if (k === "w" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        selectTool("wand");
      } else if (k === "p" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        selectTool("polygon");
      } else if (k === "r" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        selectTool("rect");
      } else if (k === "e" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        selectTool("eraser");
      } else if (e.key === "[") {
        state.brushSize = Math.max(6, state.brushSize - 6);
        el.brushSizeRange.value = String(state.brushSize);
        el.brushSizeVal.textContent = state.brushSize + " px";
      } else if (e.key === "]") {
        state.brushSize = Math.min(160, state.brushSize + 6);
        el.brushSizeRange.value = String(state.brushSize);
        el.brushSizeVal.textContent = state.brushSize + " px";
      } else if (e.key === "Escape") {
        if (state.polyPts.length) {
          state.polyPts = [];
          state.polyDragIdx = -1;
          updatePolyBar();
          scheduleRender();
          HP.showToast("Polygon cancelled");
          return;
        }
        el.exportModal.classList.remove("open");
        if (el.samplesModal) el.samplesModal.classList.remove("open");
        if (el.studioViewport.classList.contains("fullscreen")) {
          el.studioViewport.classList.remove("fullscreen");
          setTimeout(fitToScreen, 60);
        }
      }
    });
    document.addEventListener("keyup", (e) => {
      if (e.key === " ") state.spaceDown = false;
    });

    window.addEventListener("resize", () => {
      if (state.imgLoaded) fitToScreen();
    });
  }

  function init() {
    cacheElements();
    loadLocalLists();
    drawHueStrip();
    resetDefaultLayers();
    updateRoleChips();
    renderFamilyPills();
    renderSwatches();
    renderBrandPicker();
    renderPatternGrid();
    renderRecentAndFavs();
    renderReadyPalettes();
    renderSamples();
    renderSavedProjects();
    bindPickerControls();
    bindCanvasEvents();
    bindCompareSlider();
    bindUIControls();
    handleIncomingParams();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

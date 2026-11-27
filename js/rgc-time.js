// js/rgc-time.js

// Epoch globale: primo "battito" del Robot Galactic Clock
const RGC_EPOCH = Date.UTC(2025, 10, 28, 0, 0, 0); // mese 0-based: 10 = novembre

// -----------------------------------------------------------------------------
// LAYER FUNZIONALI DI TEMPO
// -----------------------------------------------------------------------------

function getKairosMode(seconds) {
  const hour = new Date().getUTCHours();
  if (hour >= 2 && hour < 6) return 0;   // IDLE
  if (hour >= 18 && hour < 22) return 2; // EMERGENCY / HIGH-FOCUS
  return 1;                              // NORMAL
}

function getAionPhase(seconds) {
  const phase = Math.sin(seconds / 3600) * 0.5 + 0.5; // 0..1
  return Math.floor(phase * 255);                     // 0..255
}

function computeTemporalState() {
  const now = Date.now();
  const diffMs = now - RGC_EPOCH;

  const baseSeconds = Math.floor(diffMs / 1000);
  const subtick     = Math.floor((diffMs % 1000) * (65535 / 1000)); // 0..65535

  const kairosMode  = getKairosMode(baseSeconds);
  const aionPhase   = getAionPhase(baseSeconds);

  // RGC-16: timeword compresso
  const rgc16 = (baseSeconds ^ (kairosMode << 8) ^ aionPhase ^ subtick) & 0xFFFF;

  // Pack in 8 byte: CHR[31:0], KAI, AIO, RGC[15:0]
  const bytes = [
    (baseSeconds >>> 24) & 0xFF,
    (baseSeconds >>> 16) & 0xFF,
    (baseSeconds >>>  8) & 0xFF,
    (baseSeconds       ) & 0xFF,
    kairosMode & 0xFF,
    aionPhase & 0xFF,
    (rgc16 >>> 8) & 0xFF,
    rgc16 & 0xFF
  ];

  return { baseSeconds, kairosMode, aionPhase, subtick, rgc16, bytes };
}

// -----------------------------------------------------------------------------
// BARCODE (RGC-16 BITSTREAM)
// -----------------------------------------------------------------------------

function drawBarcode(bytes) {
  const canvas = document.getElementById("rgc-barcode");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  const totalBits = bytes.length * 8;
  const colWidth = w / totalBits;

  ctx.clearRect(0, 0, w, h);

  let bitIndex = 0;
  for (let i = 0; i < bytes.length; i++) {
    for (let b = 7; b >= 0; b--) {
      const bit = (bytes[i] >> b) & 1;
      const x = bitIndex * colWidth;

      // Bit 1 = accento chiaro, Bit 0 = sfondo
      ctx.fillStyle = bit ? "#38BDF8" : "#020617"; // cyan-400 vs slate-950
      ctx.fillRect(x, 0, colWidth + 1, h);

      bitIndex++;
    }
  }
}

// -----------------------------------------------------------------------------
// QR SUPPORT (JSON · AGENT  +  CERT · HUMAN)
// -----------------------------------------------------------------------------

let rgcQrJson = null;
let rgcQrCert = null;
let lastQrUpdateMs = 0;

// JSON compatto per agenti / robot
function buildRgcJsonPayload(state) {
  const nowIso = new Date().toISOString();
  const rgc16Hex = state.rgc16.toString(16).toUpperCase().padStart(4, "0");

  const payload = {
    v: 1,
    t: "rgc_time_snapshot",
    e: "2025-11-28T00:00:00Z",  // epoch
    n: nowIso,                 // now
    chr: state.baseSeconds,
    kai: state.kairosMode,
    aio: state.aionPhase,
    sub: state.subtick,
    r16: rgc16Hex
  };

  return JSON.stringify(payload); // niente spazi, niente newline
}

// URL per certificato umano (puoi cambiare baseUrl quando avrai l'endpoint)
function buildRgcCertUrl(state) {
  const baseUrl = "https://robotchronograf.org/rgc/cert"; 
  const params = new URLSearchParams({
    v: "1",
    chr: state.baseSeconds.toString(16),
    kai: state.kairosMode.toString(16),
    aio: state.aionPhase.toString(16),
    r16: state.rgc16.toString(16),
    e: "2025-11-28T00:00:00Z"
  });
  return `${baseUrl}?${params.toString()}`;
}

function initRgcQrs() {
  const elJson = document.getElementById("rgc-qr-json");
  const elCert = document.getElementById("rgc-qr-cert");

  if (!elJson || !elCert) return;
  if (typeof QRCode === "undefined") return;

  const commonOpts = {
    width: 192,
    height: 192,
    colorDark: "#020617",
    colorLight: "#FFFFFF",
    correctLevel: QRCode.CorrectLevel.M
  };

  rgcQrJson = new QRCode(elJson, commonOpts);
  rgcQrCert = new QRCode(elCert, commonOpts);
}

function updateRgcQrs(state) {
  if (!rgcQrJson || !rgcQrCert) return;

  const jsonPayload = buildRgcJsonPayload(state);
  const certUrl     = buildRgcCertUrl(state);

  rgcQrJson.clear();
  rgcQrJson.makeCode(jsonPayload);

  rgcQrCert.clear();
  rgcQrCert.makeCode(certUrl);
}

// -----------------------------------------------------------------------------
// MAIN LOOP (UI + BARCODE + QR + HEX VIEWER)
// -----------------------------------------------------------------------------

function updateRgcVisual() {
  const state = computeTemporalState();
  drawBarcode(state.bytes);

  const hexBytes = state.bytes
    .map(b => "0x" + b.toString(16).toUpperCase().padStart(2, "0"))
    .join(" ");

  const rgc16Hex = "0x" + state.rgc16.toString(16).toUpperCase().padStart(4, "0");

  const mainText =
    "RGC-16 Timeword : " + rgc16Hex;

  const detailText =
    "CHR (seconds)   : 0x" + state.baseSeconds.toString(16).toUpperCase() + "\n" +
    "KAI (mode)      : 0x" + state.kairosMode.toString(16).toUpperCase().padStart(2, "0") + "\n" +
    "AIO (phase)     : 0x" + state.aionPhase.toString(16).toUpperCase().padStart(2, "0") + "\n" +
    "PACKED BYTES    : " + hexBytes;

  const mainEl   = document.getElementById("rgc-hex-main");
  const detailEl = document.getElementById("rgc-hex-detail");
  if (mainEl)   mainEl.textContent   = mainText;
  if (detailEl) detailEl.textContent = detailText;

  const now = Date.now();
  if (!lastQrUpdateMs || now - lastQrUpdateMs > 1000) {
    updateRgcQrs(state);
    lastQrUpdateMs = now;
  }
}

function initRgcTime() {
  function tryInitQrAndLoop() {
    if (typeof QRCode === "undefined") {
      setTimeout(tryInitQrAndLoop, 200);
      return;
    }
    initRgcQrs();
    updateRgcVisual();
    setInterval(updateRgcVisual, 100); // 10 Hz per la UI, QR ogni ~1s
  }

  tryInitQrAndLoop();
}

// partiamo subito: lo script è già dopo il markup
initRgcTime();

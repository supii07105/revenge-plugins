(()=>{const module={exports:{}};const exports=module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// revenge-host:@revenge-mod/discord/design
var require_design = __commonJS({
  "revenge-host:@revenge-mod/discord/design"(exports, module2) {
    module2.exports = revenge.discord.design;
  }
});

// revenge-host:@revenge-mod/discord/modules/settings
var require_settings = __commonJS({
  "revenge-host:@revenge-mod/discord/modules/settings"(exports, module2) {
    module2.exports = revenge.discord.modules.settings;
  }
});

// revenge-host:react
var require_react = __commonJS({
  "revenge-host:react"(exports, module2) {
    module2.exports = revenge.react.React;
  }
});

// revenge-host:@revenge-mod/modules/finders
var require_finders = __commonJS({
  "revenge-host:@revenge-mod/modules/finders"(exports, module2) {
    module2.exports = revenge.modules.finders;
  }
});

// revenge-host:@revenge-mod/modules/finders/filters
var require_filters = __commonJS({
  "revenge-host:@revenge-mod/modules/finders/filters"(exports, module2) {
    module2.exports = revenge.modules.finders.filters;
  }
});

// revenge-host:@revenge-mod/discord/native
var require_native = __commonJS({
  "revenge-host:@revenge-mod/discord/native"(exports, module2) {
    module2.exports = revenge.discord.native;
  }
});

// revenge-host:@revenge-mod/discord/actions
var require_actions = __commonJS({
  "revenge-host:@revenge-mod/discord/actions"(exports, module2) {
    module2.exports = revenge.discord.actions;
  }
});

// revenge-host:react/jsx-runtime
var require_jsx_runtime = __commonJS({
  "revenge-host:react/jsx-runtime"(exports, module2) {
    module2.exports = revenge.react.ReactJSXRuntime;
  }
});

// revenge-host:@revenge-mod/patcher
var require_patcher = __commonJS({
  "revenge-host:@revenge-mod/patcher"(exports, module2) {
    module2.exports = revenge.patcher;
  }
});

// ../../home/hatch/workspace/revenge-photoeditor/plugins/photo-editor-mini/js/index.tsx
var index_exports = {};
__export(index_exports, {
  default: () => index_default
});
module.exports = __toCommonJS(index_exports);
var import_design2 = __toESM(require_design(), 1);
var import_settings = __toESM(require_settings(), 1);

// ../../home/hatch/workspace/revenge-photoeditor/plugins/photo-editor-mini/js/editor/EditorPage.tsx
var import_react = __toESM(require_react(), 1);
var import_finders = __toESM(require_finders(), 1);
var import_filters = __toESM(require_filters(), 1);
var import_native = __toESM(require_native(), 1);
var import_actions = __toESM(require_actions(), 1);
var import_design = __toESM(require_design(), 1);

// ../../home/hatch/workspace/revenge-photoeditor/plugins/photo-editor-mini/js/editor/editorHtml.ts
function buildEditorHtml(imageDataUrl) {
  const imageJson = JSON.stringify(imageDataUrl);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
<title>PhotoEditorMini</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  html, body { margin: 0; padding: 0; height: 100%; background: #1e1f22; color: #f2f3f5;
    font-family: -apple-system, "Segoe UI", Roboto, sans-serif; overscroll-behavior: none; }
  #app { display: flex; flex-direction: column; height: 100%; }
  #toolbar { padding: 8px; display: flex; flex-direction: column; gap: 8px; background: #2b2d31; }
  .row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  button { background: #383a40; color: #f2f3f5; border: 1px solid #4e5058; border-radius: 8px;
    padding: 8px 10px; font-size: 14px; }
  button.active { background: #5865f2; border-color: #5865f2; }
  button.primary { background: #5865f2; border-color: #5865f2; font-weight: 600; }
  button:disabled { opacity: 0.4; }
  .swatch { width: 28px; height: 28px; border-radius: 50%; border: 2px solid transparent; padding: 0; }
  .swatch.active { border-color: #ffffff; }
  input[type="color"] { width: 32px; height: 32px; border: none; background: none; padding: 0; }
  input[type="range"] { flex: 1; min-width: 80px; }
  input[type="text"] { flex: 1; min-width: 120px; background: #1e1f22; color: #f2f3f5;
    border: 1px solid #4e5058; border-radius: 8px; padding: 8px; font-size: 14px; }
  #textRow { display: none; }
  #canvasWrap { flex: 1; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  canvas { touch-action: none; max-width: 100%; max-height: 100%; background: #ffffff; }
  .hint { font-size: 12px; color: #b5bac1; }
</style>
</head>
<body>
<div id="app">
  <div id="toolbar">
    <div class="row">
      <button id="penBtn" class="active">\u270F\uFE0F Pen</button>
      <button id="textBtn">\u{1F524} Text</button>
      <button id="undoBtn">\u21A9 Undo</button>
      <button id="clearBtn">\u{1F5D1} Clear</button>
      <button id="doneBtn" class="primary">\u2713 Done</button>
    </div>
    <div class="row" id="penRow">
      <span class="hint">Color</span>
      <span id="swatches"></span>
      <input type="color" id="colorInput" value="#ff0000" />
      <span class="hint">Size</span>
      <input type="range" id="sizeInput" min="1" max="40" value="6" />
    </div>
    <div class="row" id="textRow">
      <input type="text" id="textInput" placeholder="Text to place\u2026" />
      <span class="hint">then tap the image</span>
    </div>
  </div>
  <div id="canvasWrap"><canvas id="canvas"></canvas></div>
</div>
<script>
(function () {
  'use strict';
  var INITIAL_IMAGE = ${imageJson};

  function post(msg) {
    try {
      if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
        window.ReactNativeWebView.postMessage(JSON.stringify(msg));
      }
    } catch (e) { /* host gone; ignore */ }
  }
  function log(m) { post({ type: 'log', message: String(m) }); }

  var canvas = document.getElementById('canvas');
  var ctx = canvas.getContext('2d');
  var baseImage = null;      // HTMLImageElement | null
  var ops = [];              // {type:'stroke',color,size,points:[[x,y],...]} | {type:'text',text,color,size,x,y}
  var mode = 'pen';          // 'pen' | 'text'
  var color = '#ff0000';
  var size = 6;
  var currentStroke = null;

  var COLORS = ['#ff0000', '#ff8c00', '#ffd500', '#00c853', '#00b0ff', '#5865f2', '#d500f9', '#000000', '#ffffff'];
  var swatches = document.getElementById('swatches');
  COLORS.forEach(function (c) {
    var b = document.createElement('button');
    b.className = 'swatch' + (c === color ? ' active' : '');
    b.style.background = c;
    b.addEventListener('click', function () { setColor(c); });
    swatches.appendChild(b);
  });
  function setColor(c) {
    color = c;
    document.getElementById('colorInput').value = c;
    Array.prototype.forEach.call(swatches.children, function (el, i) {
      el.classList.toggle('active', COLORS[i] === c);
    });
  }
  document.getElementById('colorInput').addEventListener('input', function (e) { setColor(e.target.value); });
  document.getElementById('sizeInput').addEventListener('input', function (e) { size = parseInt(e.target.value, 10) || 1; });

  function setMode(next) {
    mode = next;
    document.getElementById('penBtn').classList.toggle('active', mode === 'pen');
    document.getElementById('textBtn').classList.toggle('active', mode === 'text');
    document.getElementById('textRow').style.display = mode === 'text' ? 'flex' : 'none';
    document.getElementById('penRow').style.display = mode === 'pen' ? 'flex' : 'none';
  }
  document.getElementById('penBtn').addEventListener('click', function () { setMode('pen'); });
  document.getElementById('textBtn').addEventListener('click', function () { setMode('text'); });

  document.getElementById('undoBtn').addEventListener('click', function () {
    ops.pop();
    redraw();
  });
  document.getElementById('clearBtn').addEventListener('click', function () {
    ops = [];
    redraw();
  });
  document.getElementById('doneBtn').addEventListener('click', function () {
    redraw();
    var dataUrl = canvas.toDataURL('image/png');
    if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {
      post({ type: 'export', dataUrl: dataUrl });
    } else {
      // Desktop preview fallback: download the PNG.
      var a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'edited.png';
      a.click();
    }
  });

  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (baseImage) ctx.drawImage(baseImage, 0, 0, canvas.width, canvas.height);
    for (var i = 0; i < ops.length; i++) drawOp(ops[i]);
    if (currentStroke) drawOp(currentStroke);
    document.getElementById('undoBtn').disabled = ops.length === 0;
  }

  function drawOp(op) {
    if (op.type === 'stroke') {
      ctx.strokeStyle = op.color;
      ctx.lineWidth = op.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      op.points.forEach(function (p, i) {
        if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
      });
      if (op.points.length === 1) ctx.lineTo(op.points[0][0] + 0.01, op.points[0][1] + 0.01);
      ctx.stroke();
    } else if (op.type === 'text') {
      ctx.fillStyle = op.color;
      ctx.font = 'bold ' + op.size * 4 + 'px sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(op.text, op.x, op.y);
    }
  }

  function toCanvasPoint(e) {
    var rect = canvas.getBoundingClientRect();
    return [
      (e.clientX - rect.left) * (canvas.width / rect.width),
      (e.clientY - rect.top) * (canvas.height / rect.height),
    ];
  }

  canvas.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    canvas.setPointerCapture(e.pointerId);
    var p = toCanvasPoint(e);
    if (mode === 'pen') {
      currentStroke = { type: 'stroke', color: color, size: size, points: [p] };
      redraw();
    } else {
      var text = document.getElementById('textInput').value.trim();
      if (text) {
        ops.push({ type: 'text', text: text, color: color, size: size, x: p[0], y: p[1] });
        redraw();
      }
    }
  });
  canvas.addEventListener('pointermove', function (e) {
    if (!currentStroke) return;
    e.preventDefault();
    currentStroke.points.push(toCanvasPoint(e));
    redraw();
  });
  function endStroke() {
    if (currentStroke) {
      ops.push(currentStroke);
      currentStroke = null;
      redraw();
    }
  }
  canvas.addEventListener('pointerup', endStroke);
  canvas.addEventListener('pointercancel', endStroke);

  function fitCanvas(w, h) {
    var MAX = 2048;
    var scale = Math.min(1, MAX / Math.max(w, h));
    canvas.width = Math.max(1, Math.round(w * scale));
    canvas.height = Math.max(1, Math.round(h * scale));
  }

  function init() {
    if (INITIAL_IMAGE) {
      var img = new Image();
      img.onload = function () {
        baseImage = img;
        fitCanvas(img.naturalWidth, img.naturalHeight);
        redraw();
        post({ type: 'ready' });
      };
      img.onerror = function () {
        log('failed to load source image');
        fitCanvas(1080, 1080);
        redraw();
        post({ type: 'ready' });
      };
      img.src = INITIAL_IMAGE;
    } else {
      fitCanvas(window.innerWidth || 1080, window.innerHeight || 1080);
      redraw();
      post({ type: 'ready' });
    }
  }
  init();
})();
<\/script>
</body>
</html>`;
}

// ../../home/hatch/workspace/revenge-photoeditor/plugins/photo-editor-mini/js/lib/state.ts
var state = {
  /** Master switch from the plugin settings page. */
  enabled: true,
  lastPicked: null,
  pendingSwap: null,
  editorSession: null
};

// ../../home/hatch/workspace/revenge-photoeditor/plugins/photo-editor-mini/js/editor/EditorPage.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
var { Text } = import_design.Design;
function resolveWebView() {
  try {
    const [byName, byNameId] = (0, import_finders.lookupModule)((0, import_filters.withName)("WebView"));
    if (byNameId !== void 0 && byName) {
      const candidate = byName.default ?? byName;
      if (typeof candidate === "function" || typeof candidate === "object") return candidate;
    }
  } catch {
  }
  try {
    const [byProps, byPropsId] = (0, import_finders.lookupModule)((0, import_filters.withProps)("WebView"));
    if (byPropsId !== void 0 && byProps?.WebView) return byProps.WebView;
  } catch {
  }
  return null;
}
function toast(text, variant = "default") {
  try {
    import_actions.ToastActionCreators.open("photo-editor-mini-toast", { text, variant });
  } catch {
  }
}
async function loadImageDataUrl(uri) {
  try {
    const path = uri.replace(/^file:\/\//, "");
    const base64 = await import_native.FileModule.readFile(path, "base64");
    const ext = path.split(".").pop()?.toLowerCase();
    const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
    return `data:${mime};base64,${base64}`;
  } catch {
    return null;
  }
}
async function handleExport(dataUrl) {
  const base64 = dataUrl.replace(/^data:image\/png;base64,/, "");
  const filename = `edited-${Date.now()}.png`;
  const relativePath = `photo-editor-mini/${filename}`;
  await import_native.FileModule.writeFile("documents", relativePath, base64, "base64");
  const documentsDir = import_native.FileModule.getConstants().DocumentsDirPath;
  const editedPath = `${documentsDir}/${relativePath}`;
  state.pendingSwap = {
    originalFilename: state.editorSession?.sourceFilename ?? state.lastPicked?.filename,
    originalUri: state.editorSession?.sourceUri ?? state.lastPicked?.uri,
    editedPath,
    editedUri: `file://${editedPath}`
  };
  toast("Edited image ready \u2014 it will replace the next upload of the original file", "success");
}
function EditorPage() {
  const WebView = (0, import_react.useMemo)(resolveWebView, []);
  const [imageDataUrl, setImageDataUrl] = (0, import_react.useState)(state.editorSession?.imageDataUrl ?? null);
  const [loadFailed, setLoadFailed] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    const session = state.editorSession;
    if (!session || session.imageDataUrl || !session.sourceUri) return;
    let cancelled = false;
    loadImageDataUrl(session.sourceUri).then((dataUrl) => {
      if (cancelled) return;
      if (dataUrl) setImageDataUrl(dataUrl);
      else setLoadFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const html = (0, import_react.useMemo)(() => buildEditorHtml(imageDataUrl), [imageDataUrl]);
  if (!WebView) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, { style: { padding: 16 }, children: "PhotoEditorMini: no WebView component was found in this Discord build, so the editor cannot render yet. This is a known device-verification item \u2014 see DESIGN.md." });
  }
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    loadFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, { style: { padding: 16 }, children: "PhotoEditorMini: could not read the picked image file (see DESIGN.md checklist)." }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      WebView,
      {
        style: { flex: 1 },
        originWhitelist: ["*"],
        source: { html },
        onMessage: (event) => {
          try {
            const message = JSON.parse(event?.nativeEvent?.data ?? "{}");
            if (message.type === "export" && typeof message.dataUrl === "string") {
              handleExport(message.dataUrl).catch(() => toast("Failed to save the edited image", "critical"));
            }
          } catch {
          }
        }
      }
    )
  ] });
}

// ../../home/hatch/workspace/revenge-photoeditor/plugins/photo-editor-mini/js/lib/patches.ts
var import_finders2 = __toESM(require_finders(), 1);
var import_filters2 = __toESM(require_filters(), 1);
var import_patcher = __toESM(require_patcher(), 1);
var IMAGE_EXTENSIONS = /\.(png|jpe?g|webp|gif|heic)$/i;
function isImageFile(file) {
  const name = file.filename ?? file.uri ?? "";
  return IMAGE_EXTENSIONS.test(name);
}
function extractFileItems(args) {
  const first = args?.[0];
  if (!first || typeof first !== "object") return null;
  const items = first.items ?? first.files ?? first.uploads;
  return Array.isArray(items) ? items : null;
}
function fileOf(item) {
  return item?.file ?? item;
}
function describeFile(item) {
  const file = fileOf(item) ?? {};
  return {
    uri: typeof file.uri === "string" ? file.uri : void 0,
    // TODO(verify-on-device): field may be `filename`, `name`, or both.
    filename: typeof file.filename === "string" ? file.filename : typeof file.name === "string" ? file.name : void 0
  };
}
function applySwapToItem(item, logger) {
  const swap = state.pendingSwap;
  if (!swap) return false;
  const picked = describeFile(item);
  const matches = swap.originalFilename !== void 0 && picked.filename === swap.originalFilename || swap.originalUri !== void 0 && picked.uri === swap.originalUri;
  if (!matches) return false;
  const file = fileOf(item);
  if (!file || typeof file !== "object") return false;
  if (typeof file.uri === "string") file.uri = swap.editedUri;
  if (typeof file.filename === "string") file.filename = "edited.png";
  if (typeof file.name === "string") file.name = "edited.png";
  state.pendingSwap = null;
  logger.log("[PhotoEditorMini] upload swapped to edited PNG:", swap.editedPath);
  return true;
}
function installUploadPatches(cleanup, logger) {
  cleanup(
    (0, import_finders2.getModules)((0, import_filters2.withProps)("uploadLocalFiles"), (uploadModule) => {
      logger.log("[PhotoEditorMini] uploadLocalFiles module found, patching");
      cleanup(
        (0, import_patcher.before)(uploadModule, "uploadLocalFiles", (args) => {
          try {
            if (state.enabled) {
              const items = extractFileItems(args);
              if (items) {
                for (const item of items) {
                  if (applySwapToItem(item, logger)) break;
                }
                const firstImage = items.map(describeFile).find(isImageFile);
                if (firstImage) {
                  state.lastPicked = firstImage;
                  logger.log("[PhotoEditorMini] picked image:", firstImage.filename ?? firstImage.uri);
                }
              }
            }
          } catch (err) {
            logger.warn("[PhotoEditorMini] uploadLocalFiles hook failed", err);
          }
          return args;
        })
      );
    })
  );
  cleanup(
    (0, import_finders2.getModules)((0, import_filters2.withProps)("CloudUpload"), (cloudUploadModule) => {
      const CloudUpload = cloudUploadModule?.CloudUpload;
      if (typeof CloudUpload !== "function") return;
      logger.log("[PhotoEditorMini] CloudUpload module found, observing constructor");
      cleanup(
        (0, import_patcher.before)(cloudUploadModule, "CloudUpload", (args) => {
          try {
            const upload = args?.[0];
            if (upload && typeof upload === "object") {
              logger.log("[PhotoEditorMini] CloudUpload created for:", upload.filename ?? upload.name ?? "(unknown)");
            }
          } catch (err) {
            logger.warn("[PhotoEditorMini] CloudUpload hook failed", err);
          }
          return args;
        })
      );
    })
  );
}

// ../../home/hatch/workspace/revenge-photoeditor/plugins/photo-editor-mini/js/index.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime(), 1);
var index_default = plugin({
  // Eagerly load the settings file (pattern from the official
  // "Your First Plugin" guide).
  jsonStorage: {
    load: true,
    default: { enabled: true }
  },
  start({ cleanup, jsonStorage, logger }) {
    logger.log("[PhotoEditorMini] started (work in progress)");
    state.enabled = jsonStorage.cache?.enabled ?? true;
    installUploadPatches(cleanup, logger);
    cleanup(
      (0, import_settings.onSettingsModulesLoaded)(() => {
        cleanup(
          (0, import_settings.registerSettingsSection)("PHOTO_EDITOR_MINI", {
            label: "PhotoEditorMini",
            settings: ["PHOTO_EDITOR_MINI_EDITOR"]
          }),
          (0, import_settings.registerSettingsItem)("PHOTO_EDITOR_MINI_EDITOR", {
            type: "route",
            title: () => "Photo Editor (Mini)",
            screen: {
              route: "PhotoEditorMiniEditor",
              getComponent: () => EditorPage
            }
          })
        );
      })
    );
  },
  stop({ logger }) {
    logger.log("[PhotoEditorMini] stopped");
    state.pendingSwap = null;
    state.editorSession = null;
  },
  SettingsComponent({ api }) {
    const { TableRow, TableRowGroup, TableSwitchRow } = import_design2.Design;
    const settings = api.jsonStorage.use();
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(TableRowGroup, { title: "PhotoEditorMini", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(TableRow, { label: "Status", subLabel: "Work in progress \u2014 minimal editor draft (pen, text, undo, PNG export)" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        TableSwitchRow,
        {
          label: "Enable upload hooks",
          subLabel: "Observe picked images and swap in edited PNGs",
          value: settings?.enabled ?? true,
          onValueChange: (enabled) => {
            state.enabled = enabled;
            api.jsonStorage.set({ enabled });
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        TableRow,
        {
          label: "Open the editor",
          subLabel: "Settings \u2192 PhotoEditorMini \u2192 Photo Editor (Mini)"
        }
      )
    ] });
  }
});

return module.exports;})()
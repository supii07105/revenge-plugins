(()=>{const module={exports:{}};const exports=module.exports;
var re=Object.create;var{getPrototypeOf:se,defineProperty:m,getOwnPropertyNames:B,getOwnPropertyDescriptor:le}=Object,w=Object.prototype.hasOwnProperty;function C(t){return this[t]}var de,ce,l=(t,e,n)=>{var o=t!=null&&typeof t==="object";if(o){var i=e?de??=new WeakMap:ce??=new WeakMap,p=i.get(t);if(p)return p}n=t!=null?re(se(t)):{};let d=e||!t||!t.__esModule||!w.call(t,"default")?m(n,"default",{value:t,enumerable:!0}):n;if(t&&typeof t==="object"||typeof t==="function"){for(let s of B(t))if(!w.call(d,s))m(d,s,{get:C.bind(t,s),enumerable:!0})}if(o)i.set(t,d);return d},pe=(t)=>{var e=(L??=new WeakMap).get(t),n;if(e)return e;if(e=m({},"__esModule",{value:!0}),t&&typeof t==="object"||typeof t==="function"){for(var o of B(t))if(!w.call(e,o))m(e,o,{get:C.bind(t,o),enumerable:!(n=le(t,o))||n.enumerable})}return L.set(t,e),e},L,u=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var ue=(t)=>t;function fe(t,e){this[t]=ue.bind(null,e)}var me=(t,e)=>{for(var n in e)m(t,n,{get:e[n],enumerable:!0,configurable:!0,set:fe.bind(e,n)})};var x=u(function(Be,N){N.exports=vendetta.plugin});var y=u(function(Ce,D){D.exports=vendetta.metro.common});var T=u(function(Ne,O){O.exports=vendetta.storage});var V=u(function(De,W){W.exports=vendetta.ui.components});var b=u(function(Oe,z){z.exports=vendetta.metro});var R=u(function(Te,A){A.exports=vendetta.ui.toasts});var ne=u(function(Je,te){te.exports=vendetta.patcher});var Ue={};me(Ue,{default:()=>Fe});module.exports=pe(Ue);var F=l(x(),1);var r=l(y(),1),v=l(x(),1),Z=l(T(),1),ee=l(V(),1);var h=l(b(),1),c=l(y(),1),K=l(R(),1);function G(t){return`<!DOCTYPE html>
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
      <button id="penBtn" class="active">✏️ Pen</button>
      <button id="textBtn">\uD83D\uDD24 Text</button>
      <button id="undoBtn">↩ Undo</button>
      <button id="clearBtn">\uD83D\uDDD1 Clear</button>
      <button id="doneBtn" class="primary">✓ Done</button>
    </div>
    <div class="row" id="penRow">
      <span class="hint">Color</span>
      <span id="swatches"></span>
      <input type="color" id="colorInput" value="#ff0000" />
      <span class="hint">Size</span>
      <input type="range" id="sizeInput" min="1" max="40" value="6" />
    </div>
    <div class="row" id="textRow">
      <input type="text" id="textInput" placeholder="Text to place…" />
      <span class="hint">then tap the image</span>
    </div>
  </div>
  <div id="canvasWrap"><canvas id="canvas"></canvas></div>
</div>
<script>
(function () {
  'use strict';
  var INITIAL_IMAGE = ${JSON.stringify(t)};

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
</script>
</body>
</html>`}var ge=["NativeFileModule","RTNFileManager","DCDFileManager"],f;function _(){if(f!==void 0)return f;f=null;try{let t=globalThis;for(let e of ge){let n=(typeof t.__turboModuleProxy==="function"?t.__turboModuleProxy(e):void 0)??t.nativeModuleProxy?.[e];if(n&&typeof n.writeFile==="function"&&typeof n.readFile==="function"){f=n;break}}}catch{f=null}return f}async function j(t){let e=_();if(!e)throw Error("NativeFileModule not found");let n=`photo-editor-mini/edited-${Date.now()}.png`,o=await e.writeFile("documents",n,t,"base64");if(typeof o==="string"&&o.length>0)return o;return`${e.getConstants().DocumentsDirPath}/${n}`}async function H(t){let e=_();if(!e)return null;try{let n=t.replace(/^file:\/\//,""),o=await e.readFile(n,"base64"),i=n.split(".").pop()?.toLowerCase();return`data:${i==="png"?"image/png":i==="webp"?"image/webp":"image/jpeg"};base64,${o}`}catch{return null}}var a={enabled:!0,lastPicked:null,pendingSwap:null,editorSession:null};function J(t){a.editorSession=t}var{useEffect:he,useMemo:X,useState:Y}=c.React,{Text:q,View:ve}=c.ReactNative;function we(){try{let t=h.findByName("WebView"),e=t?.default??t;if(typeof e==="function"||e&&typeof e==="object")return e}catch{}try{let t=h.findByProps("WebView");if(t?.WebView)return t.WebView}catch{}return c.ReactNative.WebView??null}function Q(t){try{K.showToast(t)}catch{}}async function xe(t){let e=t.replace(/^data:image\/png;base64,/,""),n=await j(e);a.pendingSwap={originalFilename:a.editorSession?.sourceFilename??a.lastPicked?.filename,originalUri:a.editorSession?.sourceUri??a.lastPicked?.uri,editedPath:n,editedUri:n.startsWith("file://")?n:`file://${n}`},Q("Edited image ready — it will replace the next upload of the original file")}function E(){let t=X(we,[]),[e,n]=Y(a.editorSession?.imageDataUrl??null),[o,i]=Y(!1);he(()=>{let d=a.editorSession,s=d?.sourceUri??a.lastPicked?.uri;if(d?.imageDataUrl||!s)return;let g=!1;return H(s).then((U)=>{if(g)return;if(U)n(U);else i(!0)}),()=>{g=!0}},[]);let p=X(()=>G(e),[e]);if(!t)return c.React.createElement(q,{style:{padding:16}},"PhotoEditorMini: no WebView component was found in this Discord build, so the editor cannot render yet. This is a known device-verification item — see DESIGN.md.");return c.React.createElement(ve,{style:{flex:1,minHeight:480}},o?c.React.createElement(q,{style:{padding:16}},"PhotoEditorMini: could not read the picked image file (see DESIGN.md checklist)."):null,c.React.createElement(t,{style:{flex:1},originWhitelist:["*"],source:{html:p},onMessage:(d)=>{try{let s=JSON.parse(d?.nativeEvent?.data??"{}");if(s.type==="export"&&typeof s.dataUrl==="string")xe(s.dataUrl).catch((g)=>{console.warn("[PhotoEditorMini] export failed",g),Q("Failed to save the edited image")})}catch{}}}))}var{useState:ye}=r.React,{ScrollView:be}=r.ReactNative,{FormRow:P,FormSection:Ee,FormSwitchRow:Pe}=ee.Forms;function k(){Z.useProxy(v.storage);let[t,e]=ye(!1);if(t)return r.React.createElement(r.React.Fragment,null,r.React.createElement(P,{label:"← Back to PhotoEditorMini settings",onPress:()=>e(!1)}),r.React.createElement(E,null));let n=a.lastPicked;return r.React.createElement(be,null,r.React.createElement(Ee,{title:"PhotoEditorMini"},r.React.createElement(P,{label:"Status",subLabel:"Work in progress — minimal editor (pen, text, undo, PNG export)"}),r.React.createElement(Pe,{label:"Enable upload hooks",subLabel:"Observe picked images and swap in edited PNGs",value:v.storage.enabled??!0,onValueChange:(o)=>{v.storage.enabled=o,a.enabled=o}}),r.React.createElement(P,{label:"Open the editor",subLabel:n?`Last picked image: ${n.filename??n.uri}`:"No image picked yet — pick one in a chat first, or open a blank canvas",onPress:()=>{J({sourceUri:n?.uri,sourceFilename:n?.filename}),e(!0)}})))}var S=l(b(),1),M=l(ne(),1);var ke=/\.(png|jpe?g|webp|gif|heic)$/i;function Se(t){let e=t.filename??t.uri??"";return ke.test(e)}function Me(t){let e=t?.[0];if(!e||typeof e!=="object")return null;let n=e.items??e.files??e.uploads;return Array.isArray(n)?n:null}function oe(t){return t?.file??t}function ie(t){let e=oe(t)??{};return{uri:typeof e.uri==="string"?e.uri:void 0,filename:typeof e.filename==="string"?e.filename:typeof e.name==="string"?e.name:void 0}}function Ie(t){let e=a.pendingSwap;if(!e)return!1;let n=ie(t);if(!(e.originalFilename!==void 0&&n.filename===e.originalFilename||e.originalUri!==void 0&&n.uri===e.originalUri))return!1;let i=oe(t);if(!i||typeof i!=="object")return!1;if(typeof i.uri==="string")i.uri=e.editedUri;if(typeof i.filename==="string")i.filename="edited.png";if(typeof i.name==="string")i.name="edited.png";return a.pendingSwap=null,console.log("[PhotoEditorMini] upload swapped to edited PNG:",e.editedPath),!0}function ae(){let t=[];try{let e=S.findByProps("uploadLocalFiles");if(e)console.log("[PhotoEditorMini] uploadLocalFiles module found, patching"),t.push(M.before("uploadLocalFiles",e,(n)=>{try{if(a.enabled){let o=Me(n);if(o){for(let p of o)if(Ie(p))break;let i=o.map(ie).find(Se);if(i)a.lastPicked=i,console.log("[PhotoEditorMini] picked image:",i.filename??i.uri)}}}catch(o){console.warn("[PhotoEditorMini] uploadLocalFiles hook failed",o)}return n}));else console.warn("[PhotoEditorMini] uploadLocalFiles module NOT found")}catch(e){console.warn("[PhotoEditorMini] failed to patch uploadLocalFiles",e)}try{let e=S.findByProps("CloudUpload");if(e?.CloudUpload)console.log("[PhotoEditorMini] CloudUpload module found, observing constructor"),t.push(M.before("CloudUpload",e,(n)=>{try{let o=n?.[0];if(o&&typeof o==="object")console.log("[PhotoEditorMini] CloudUpload created for:",o.filename??o.name??"(unknown)")}catch(o){console.warn("[PhotoEditorMini] CloudUpload hook failed",o)}return n}));else console.warn("[PhotoEditorMini] CloudUpload module NOT found")}catch(e){console.warn("[PhotoEditorMini] failed to patch CloudUpload",e)}return()=>{for(let e of t)try{e()}catch{}}}var I=null,Fe={onLoad(){console.log("[PhotoEditorMini] loaded (work in progress, Classic build)"),F.storage.enabled??=!0,a.enabled=F.storage.enabled,I=ae()},onUnload(){console.log("[PhotoEditorMini] unloaded"),I?.(),I=null,a.pendingSwap=null,a.editorSession=null},settings:k};

return module.exports;})()
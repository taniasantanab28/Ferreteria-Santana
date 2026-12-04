(function () {
  "use strict";

  // ⚠️ Cambia esta contraseña por una propia.
  // Este panel vive en un sitio estático: la contraseña está en el código y solo
  // sirve para que un visitante casual no toque el catálogo. No es seguridad real.
  var ADMIN_PASSWORD = "santana2026";

  // Repositorio donde se guardan los productos y las fotos
  var OWNER = "taniasantanab28";
  var REPO = "Ferreteria-Santana";
  var BRANCH = "main";
  var PRODUCTS_PATH = "lib/products-data.js";
  var PHOTO_DIR = "assets/products/";

  var SESSION_KEY = "santana_admin_session";
  var TOKEN_KEY = "santana_gh_token";
  var ICON_NAMES = ["pipe", "sprinkler", "valve", "faucet", "wrench", "bolt", "elbow", "drain", "hose", "timer", "tee", "tank", "boxes"];

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.from((scope || document).querySelectorAll(sel)); };

  var brand = window.__BRAND__ || {};
  var site = window.__SITE__ || {};
  var escHTML = site.escHTML || function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var icon = site.icon || function () { return ""; };

  var products = (window.__PRODUCTS__ || []).slice();
  var connected = false;
  var busy = false;
  var editingId = null;
  var formFile = null;
  var formURL = "";
  var rowTargetId = null;
  var localThumbs = {};

  function categoryName(id) {
    var cats = brand.categories || [];
    for (var i = 0; i < cats.length; i++) if (cats[i].id === id) return cats[i].name;
    return id || "General";
  }

  /* -----------------------------------------------------------
     Base64 y archivos
  ----------------------------------------------------------- */
  function bytesToB64(bytes) {
    var s = "", chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      s += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(s);
  }
  function textToB64(text) { return bytesToB64(new TextEncoder().encode(text)); }
  function b64ToText(b64) {
    var bin = atob(String(b64).replace(/\s/g, ""));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder("utf-8").decode(bytes);
  }
  function blobToB64(blob) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(String(r.result).split(",")[1]); };
      r.onerror = function () { reject(r.error); };
      r.readAsDataURL(blob);
    });
  }

  // Reduce la foto (max 800px) y la convierte a JPG para que pese poco
  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var MAX = 800;
        var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        var s = Math.min(1, MAX / Math.max(w, h));
        w = Math.max(1, Math.round(w * s));
        h = Math.max(1, Math.round(h * s));
        var canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob); else reject(new Error("No se pudo preparar la foto"));
        }, "image/jpeg", 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("No se pudo leer la foto. Prueba con un JPG o PNG.")); };
      img.src = url;
    });
  }

  /* -----------------------------------------------------------
     GitHub API
  ----------------------------------------------------------- */
  function getToken() { try { return window.localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function setToken(t) {
    try {
      if (t) window.localStorage.setItem(TOKEN_KEY, t); else window.localStorage.removeItem(TOKEN_KEY);
    } catch (e) { /* ignore */ }
  }

  function ghFetch(path, opts, token) {
    opts = opts || {};
    var headers = {
      "Accept": "application/vnd.github+json",
      "Authorization": "Bearer " + (token || getToken()),
      "X-GitHub-Api-Version": "2022-11-28"
    };
    if (opts.body) headers["Content-Type"] = "application/json";
    return fetch("https://api.github.com/repos/" + OWNER + "/" + REPO + path, {
      method: opts.method || "GET",
      headers: headers,
      body: opts.body,
      cache: "no-store"
    });
  }

  async function ghError(res) {
    var j = {};
    try { j = await res.json(); } catch (e) { /* ignore */ }
    var err = new Error(j.message || ("Error " + res.status));
    err.status = res.status;
    return err;
  }

  function encPath(p) { return p.split("/").map(encodeURIComponent).join("/"); }

  async function ghGetFile(path, token) {
    var res = await ghFetch("/contents/" + encPath(path) + "?ref=" + BRANCH, {}, token);
    if (res.status === 404) return null;
    if (!res.ok) throw await ghError(res);
    return res.json();
  }

  async function ghPutFile(path, b64, message, sha, token) {
    var body = { message: message, content: b64, branch: BRANCH };
    if (sha) body.sha = sha;
    var res = await ghFetch("/contents/" + encPath(path), {
      method: "PUT",
      body: JSON.stringify(body)
    }, token);
    if (!res.ok) throw await ghError(res);
    return res.json();
  }

  function friendly(e) {
    var s = e && e.status;
    if (s === 401) return "GitHub no aceptó el código (es incorrecto o ya venció). Presiona Desconectar y crea uno nuevo.";
    if (s === 403) return "El código no tiene permiso para guardar. Al crearlo, en Contents debe decir Read and write.";
    if (s === 404) return "El código no tiene acceso al repositorio Ferreteria-Santana. Al crearlo, selecciona ese repositorio.";
    if (s === 409 || s === 422) return "Se hizo otro cambio al mismo tiempo. Intenta de nuevo.";
    if (e && /Failed to fetch|NetworkError|Load failed/i.test(e.message || "")) return "No hay conexión a internet. Intenta de nuevo.";
    return "No se pudo guardar: " + ((e && e.message) || "error desconocido");
  }

  /* -----------------------------------------------------------
     Productos: leer y guardar products-data.js en GitHub
  ----------------------------------------------------------- */
  function parseProductsJs(text) {
    var m = text.match(/window\.__PRODUCTS__\s*=\s*(\[[\s\S]*\])\s*;?/);
    if (!m) throw new Error("No se entendió el archivo lib/products-data.js");
    try { return JSON.parse(m[1]); }
    catch (e) { return (new Function("return " + m[1]))(); }
  }

  function buildProductsDataJs(list) {
    return '(function () {\n  "use strict";\n\n  // Catálogo generado desde el panel de administración.\n' +
      "  window.__PRODUCTS__ = " + JSON.stringify(list, null, 2) + ";\n})();\n";
  }

  async function loadRemote(token) {
    var f = await ghGetFile(PRODUCTS_PATH, token);
    if (!f) throw new Error("No se encontró lib/products-data.js en el repositorio");
    return { list: parseProductsJs(b64ToText(f.content)), sha: f.sha };
  }

  async function updateProducts(mutator) {
    var lastErr;
    for (var i = 0; i < 3; i++) {
      var remote = await loadRemote();
      var next = mutator(remote.list);
      try {
        await ghPutFile(PRODUCTS_PATH, textToB64(buildProductsDataJs(next)), "Admin: actualizar productos", remote.sha);
        products = next;
        return next;
      } catch (e) {
        lastErr = e;
        if (e.status !== 409 && e.status !== 422) throw e;
      }
    }
    throw lastErr;
  }

  async function putPhoto(id, file, token) {
    var blob = await compressImage(file);
    var b64 = await blobToB64(blob);
    var path = PHOTO_DIR + id + ".jpg";
    var existing = await ghGetFile(path, token);
    await ghPutFile(path, b64, "Foto del producto " + id, existing && existing.sha, token);
    if (localThumbs[id]) { try { URL.revokeObjectURL(localThumbs[id]); } catch (e) { /* ignore */ } }
    localThumbs[id] = URL.createObjectURL(blob);
    return Date.now();
  }

  function nextId(list) {
    var max = 0;
    list.forEach(function (p) {
      var n = parseInt(String(p.id || "").replace(/\D/g, ""), 10);
      if (!isNaN(n) && n > max) max = n;
    });
    return "p-" + String(max + 1).padStart(4, "0");
  }

  /* -----------------------------------------------------------
     Estado en pantalla
  ----------------------------------------------------------- */
  function setStatus(msg, kind) {
    var el = $("[data-save-status]");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("is-ok", kind === "ok");
    el.classList.toggle("is-err", kind === "err");
  }

  function setBusy(on, msg) {
    busy = on;
    var app = $("[data-admin-app]");
    if (app) app.classList.toggle("is-busy", on);
    var submit = $("[data-submit-label]");
    if (submit) submit.disabled = on;
    if (on && msg) setStatus(msg);
  }

  function renderConnect() {
    var off = $("[data-gh-off]"), on = $("[data-gh-on]");
    if (off) off.style.display = connected ? "none" : "";
    if (on) on.style.display = connected ? "" : "none";
  }

  /* -----------------------------------------------------------
     Tabla de productos
  ----------------------------------------------------------- */
  function photoSrc(p) {
    if (localThumbs[p.id]) return localThumbs[p.id];
    if (p.photo) return PHOTO_DIR + encodeURIComponent(p.id) + ".jpg?v=" + (p.photo === true ? 1 : encodeURIComponent(p.photo));
    return "";
  }

  function thumbHTML(p) {
    var src = photoSrc(p);
    if (!src) return icon(p.icon);
    return '<img src="' + escHTML(src) + '" alt="" data-fallback-icon="' + escHTML(p.icon || "boxes") + '">';
  }

  function cameraIconSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
  }
  function editIconSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  }
  function trashIconSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
  }

  function currentFilter() {
    var chips = $("[data-admin-chips]");
    var active = chips ? chips.querySelector(".chip.is-active") : null;
    var search = $("[data-admin-search]");
    return { cat: active ? active.dataset.chip : "all", q: search ? search.value.trim().toLowerCase() : "" };
  }

  function renderChips() {
    var target = $("[data-admin-chips]");
    if (!target) return;
    var html = '<button class="chip is-active" data-chip="all" type="button">Todos</button>';
    html += (brand.categories || []).map(function (c) {
      return '<button class="chip" data-chip="' + escHTML(c.id) + '" type="button">' + escHTML(c.name) + "</button>";
    }).join("");
    target.innerHTML = html;
  }

  function renderTable() {
    var tbody = $("[data-product-table]");
    var countEl = $("[data-product-count]");
    if (!tbody) return;
    var f = currentFilter();
    var filtered = products.filter(function (p) {
      return (f.cat === "all" || p.category === f.cat) && (!f.q || (p.name || "").toLowerCase().indexOf(f.q) !== -1);
    });
    if (countEl) countEl.textContent = products.length;
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--ink-mute);padding:2rem 0;">Sin productos que coincidan.</td></tr>';
      return;
    }
    tbody.innerHTML = filtered.map(function (p) {
      var price = p.price ? ("$" + escHTML(p.price)) : '<span style="color:var(--ink-mute)">Cotizar</span>';
      var has = !!photoSrc(p);
      return (
        '<tr data-id="' + escHTML(p.id) + '">' +
          '<td><div class="p-thumb">' + thumbHTML(p) + "</div></td>" +
          "<td><strong>" + escHTML(p.name) + '</strong><br><span style="color:var(--ink-mute);font-size:.78rem;">' + escHTML(p.unit || "") + "</span></td>" +
          '<td><span class="badge-tag">' + escHTML(categoryName(p.category)) + "</span></td>" +
          "<td>" + price + "</td>" +
          '<td><div class="row-actions">' +
            '<button class="icon-btn' + (has ? " has-photo-btn" : "") + '" data-photo="' + escHTML(p.id) + '" type="button" aria-label="Foto" title="' + (has ? "Cambiar foto" : "Subir foto") + '">' + cameraIconSvg() + "</button>" +
            '<button class="icon-btn" data-edit="' + escHTML(p.id) + '" type="button" aria-label="Editar" title="Editar">' + editIconSvg() + "</button>" +
            '<button class="icon-btn danger" data-delete="' + escHTML(p.id) + '" type="button" aria-label="Eliminar" title="Eliminar">' + trashIconSvg() + "</button>" +
          "</div></td>" +
        "</tr>"
      );
    }).join("");
  }

  /* -----------------------------------------------------------
     Formulario (agregar / editar) con foto
  ----------------------------------------------------------- */
  function setFormPhoto(src, hint) {
    var box = $("[data-form-photo-preview]");
    var h = $("[data-form-photo-hint]");
    var clearBtn = $("[data-form-photo-clear]");
    if (box) box.innerHTML = src ? '<img src="' + escHTML(src) + '" alt="">' : "<span>Sin foto</span>";
    if (h && hint) h.textContent = hint;
    if (clearBtn) clearBtn.style.display = formFile ? "" : "none";
  }

  function resetFormPhoto(src, hint) {
    formFile = null;
    if (formURL) { try { URL.revokeObjectURL(formURL); } catch (e) { /* ignore */ } formURL = ""; }
    var input = $("[data-form-photo-input]");
    if (input) input.value = "";
    setFormPhoto(src || "", hint || "Opcional. Se ajusta sola y se publica al guardar.");
  }

  function resetForm() {
    editingId = null;
    var form = $("[data-product-form]");
    form.reset();
    resetFormPhoto("");
    $("[data-form-title]").textContent = "Agregar producto";
    $("[data-submit-label]").textContent = "Guardar producto";
    $("[data-cancel-edit]").style.display = "none";
  }

  function startEdit(id) {
    var p = products.find(function (x) { return x.id === id; });
    if (!p) return;
    editingId = id;
    var form = $("[data-product-form]");
    $$("[data-field]", form).forEach(function (el) { el.value = p[el.dataset.field] || ""; });
    var src = photoSrc(p);
    resetFormPhoto(src, src ? "Esta es la foto actual. Elige otro archivo para cambiarla." : "Este producto aún no tiene foto. Puedes elegirla aquí.");
    $("[data-form-title]").textContent = "Editar producto";
    $("[data-submit-label]").textContent = "Guardar cambios";
    $("[data-cancel-edit]").style.display = "inline-flex";
    setStatus("");
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function needConnection() {
    if (connected) return false;
    setStatus("Primero conecta GitHub (el paso de arriba).", "err");
    var panel = $("[data-gh-panel]");
    if (panel && panel.scrollIntoView) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (busy || needConnection()) return;
    var form = $("[data-product-form]");
    if (!form.reportValidity()) return;

    var values = {};
    $$("[data-field]", form).forEach(function (el) { values[el.dataset.field] = el.value.trim(); });
    var file = formFile;
    var wasEditing = editingId;

    setBusy(true, "Guardando… no cierres la página.");
    try {
      var remote = await loadRemote();
      var id = wasEditing || nextId(remote.list);
      var photo = null;
      if (file) { setStatus("Subiendo la foto…"); photo = await putPhoto(id, file, getToken()); }
      setStatus("Guardando el producto…");
      await updateProducts(function (list) {
        if (wasEditing) {
          return list.map(function (p) {
            if (p.id !== id) return p;
            var n = Object.assign({}, p, values, { id: id });
            if (photo) n.photo = photo;
            return n;
          });
        }
        var np = Object.assign({}, values, { id: id });
        if (photo) np.photo = photo;
        list.push(np);
        return list;
      });
      resetForm();
      renderTable();
      setStatus("✓ Guardado y publicado. En 1 a 10 minutos se verá en el sitio.", "ok");
    } catch (err) {
      console.warn(err);
      setStatus(friendly(err), "err");
    } finally {
      setBusy(false);
    }
  }

  async function onRowPhoto(id, file) {
    if (!file || busy || needConnection()) return;
    if (!/^image\//.test(file.type || "")) { setStatus("Ese archivo no es una imagen.", "err"); return; }
    setBusy(true, "Subiendo la foto…");
    try {
      var photo = await putPhoto(id, file, getToken());
      await updateProducts(function (list) {
        return list.map(function (p) { return p.id === id ? Object.assign({}, p, { photo: photo }) : p; });
      });
      renderTable();
      setStatus("✓ Foto guardada y publicada. En 1 a 10 minutos se verá en el sitio.", "ok");
    } catch (err) {
      console.warn(err);
      setStatus(friendly(err), "err");
    } finally {
      setBusy(false);
    }
  }

  async function onDelete(id) {
    if (busy || needConnection()) return;
    var p = products.find(function (x) { return x.id === id; });
    if (!window.confirm("¿Eliminar \"" + (p ? p.name : id) + "\"? Esto lo quita del sitio y no se puede deshacer.")) return;
    setBusy(true, "Eliminando…");
    try {
      await updateProducts(function (list) { return list.filter(function (x) { return x.id !== id; }); });
      if (editingId === id) resetForm();
      renderTable();
      setStatus("✓ Producto eliminado.", "ok");
    } catch (err) {
      console.warn(err);
      setStatus(friendly(err), "err");
    } finally {
      setBusy(false);
    }
  }

  /* -----------------------------------------------------------
     Conexion con GitHub
  ----------------------------------------------------------- */
  async function connect(token) {
    var errEl = $("[data-gh-error]");
    var btn = $("[data-gh-connect]");
    errEl.textContent = "";
    token = (token || "").trim();
    if (!token) { errEl.textContent = "Pega primero el código que copiaste de GitHub."; return; }
    btn.disabled = true; btn.textContent = "Conectando…";
    try {
      var res = await ghFetch("", {}, token);
      if (!res.ok) throw await ghError(res);
      var info = await res.json();
      if (info && info.permissions && info.permissions.push === false) {
        var pe = new Error("sin permiso"); pe.status = 403; throw pe;
      }
      setToken(token);
      var remote = await loadRemote(token);
      products = remote.list;
      connected = true;
      $("[data-gh-token]").value = "";
      renderConnect();
      renderTable();
      setStatus("");
    } catch (err) {
      console.warn(err);
      errEl.textContent = friendly(err);
    } finally {
      btn.disabled = false; btn.textContent = "Conectar";
    }
  }

  async function autoConnect() {
    if (!getToken()) return;
    try {
      var remote = await loadRemote();
      products = remote.list;
      connected = true;
      renderConnect();
      renderTable();
    } catch (err) {
      console.warn(err);
      if (err && err.status === 401) setToken("");
      var errEl = $("[data-gh-error]");
      if (errEl) errEl.textContent = friendly(err);
    }
  }

  function disconnect() {
    setToken("");
    connected = false;
    products = (window.__PRODUCTS__ || []).slice();
    renderConnect();
    renderTable();
  }

  /* -----------------------------------------------------------
     Arranque
  ----------------------------------------------------------- */
  function initApp() {
    // Limpieza de datos viejos que versiones anteriores guardaban en este navegador
    try {
      window.localStorage.removeItem("santana_products_v1");
      window.localStorage.removeItem("santana_categories_v1");
      if (window.indexedDB && window.indexedDB.deleteDatabase) window.indexedDB.deleteDatabase("santana_photos_v1");
    } catch (e) { /* ignore */ }

    var catSelect = $("#f-category"), iconSelect = $("#f-icon");
    if (catSelect) {
      catSelect.innerHTML = (brand.categories || []).map(function (c) {
        return '<option value="' + escHTML(c.id) + '">' + escHTML(c.name) + "</option>";
      }).join("");
    }
    if (iconSelect) {
      iconSelect.innerHTML = ICON_NAMES.map(function (n) { return '<option value="' + n + '">' + n + "</option>"; }).join("");
    }

    renderChips();
    renderTable();
    renderConnect();

    $("[data-product-form]").addEventListener("submit", onSubmit);
    $("[data-cancel-edit]").addEventListener("click", function () { resetForm(); setStatus(""); });

    var photoInput = $("[data-form-photo-input]");
    photoInput.addEventListener("change", function () {
      var f = photoInput.files && photoInput.files[0];
      if (!f) return;
      if (!/^image\//.test(f.type || "")) {
        photoInput.value = "";
        setFormPhoto("", "Ese archivo no es una imagen. Elige un JPG o PNG.");
        return;
      }
      formFile = f;
      if (formURL) { try { URL.revokeObjectURL(formURL); } catch (e) { /* ignore */ } }
      formURL = URL.createObjectURL(f);
      setFormPhoto(formURL, "Foto lista: se publicará al guardar el producto.");
    });
    $("[data-form-photo-clear]").addEventListener("click", function () {
      var p = editingId ? products.find(function (x) { return x.id === editingId; }) : null;
      var src = p ? photoSrc(p) : "";
      resetFormPhoto(src, src ? "Esta es la foto actual. Elige otro archivo para cambiarla." : "");
    });

    var picker = $("[data-row-photo-picker]");
    picker.addEventListener("change", function () {
      var f = picker.files && picker.files[0];
      var id = rowTargetId;
      picker.value = "";
      if (f && id) onRowPhoto(id, f);
    });

    var tbody = $("[data-product-table]");
    tbody.addEventListener("click", function (e) {
      var photoBtn = e.target.closest("[data-photo]");
      var editBtn = e.target.closest("[data-edit]");
      var delBtn = e.target.closest("[data-delete]");
      if (photoBtn) {
        if (busy || needConnection()) return;
        rowTargetId = photoBtn.dataset.photo; picker.value = ""; picker.click();
      } else if (editBtn) { startEdit(editBtn.dataset.edit); }
      else if (delBtn) { onDelete(delBtn.dataset.delete); }
    });
    // Arrastrar una foto sobre la fila de un producto (en computadora)
    tbody.addEventListener("dragover", function (e) {
      var tr = e.target.closest && e.target.closest("tr[data-id]");
      if (tr) { e.preventDefault(); tr.classList.add("is-drop-target"); }
    });
    tbody.addEventListener("dragleave", function (e) {
      var tr = e.target.closest && e.target.closest("tr[data-id]");
      if (tr) tr.classList.remove("is-drop-target");
    });
    tbody.addEventListener("drop", function (e) {
      var tr = e.target.closest && e.target.closest("tr[data-id]");
      if (!tr) return;
      e.preventDefault();
      tr.classList.remove("is-drop-target");
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) onRowPhoto(tr.dataset.id, f);
    });

    var chips = $("[data-admin-chips]");
    chips.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      $$(".chip", chips).forEach(function (c) { c.classList.remove("is-active"); });
      b.classList.add("is-active");
      renderTable();
    });
    $("[data-admin-search]").addEventListener("input", renderTable);

    $("[data-gh-connect]").addEventListener("click", function () { connect($("[data-gh-token]").value); });
    $("[data-gh-token]").addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); connect($("[data-gh-token]").value); }
    });
    $("[data-gh-disconnect]").addEventListener("click", function () {
      if (window.confirm("¿Desconectar GitHub de este navegador? Tendrás que pegar el código otra vez para guardar cambios.")) disconnect();
    });

    autoConnect();
  }

  function initAuth() {
    var lock = $("[data-admin-lock]");
    var app = $("[data-admin-app]");
    var form = $("[data-admin-login]");
    var errorEl = $("[data-admin-error]");
    var logoutBtn = $("[data-admin-logout]");

    function unlock() {
      lock.style.display = "none";
      app.style.display = "block";
      initApp();
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        try { window.sessionStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
        location.reload();
      });
    }

    var isUnlocked = false;
    try { isUnlocked = window.sessionStorage.getItem(SESSION_KEY) === "1"; } catch (e) { /* ignore */ }
    if (isUnlocked) { unlock(); return; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if ($("#admin-pass", form).value === ADMIN_PASSWORD) {
        try { window.sessionStorage.setItem(SESSION_KEY, "1"); } catch (err) { /* ignore */ }
        errorEl.textContent = "";
        unlock();
      } else {
        errorEl.textContent = "Contraseña incorrecta. Intenta de nuevo.";
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    try { initAuth(); } catch (e) { console.warn("[initAuth]", e); }
  });
})();

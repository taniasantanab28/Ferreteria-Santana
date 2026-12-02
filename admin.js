(function () {
  "use strict";

  // ⚠️ Cambia esta contraseña por una propia antes de publicar el sitio.
  // Este es un panel para un sitio 100% estático (sin servidor), así que
  // esta contraseña vive en el código del navegador: sirve para evitar que
  // un visitante casual toque el catálogo, pero NO es seguridad real.
  // No la uses para datos sensibles.
  var ADMIN_PASSWORD = "santana2026";
  var SESSION_KEY = "santana_admin_session";
  var STORAGE_KEY = "santana_products_v1";

  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.from((scope || document).querySelectorAll(sel)); };
  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }

  var brand = window.__BRAND__ || {};
  var site = window.__SITE__ || {};
  var escHTML = site.escHTML || function (s) { return s; };
  var icon = site.icon || function () { return ""; };
  var categoryName = site.categoryName || function (id) { return id; };

  var editingId = null;

  function getProducts() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var stored = JSON.parse(raw);
        if (Array.isArray(stored)) return stored;
      }
    } catch (e) { /* ignore */ }
    return (window.__PRODUCTS__ || []).slice();
  }

  function saveProducts(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      console.warn("No se pudo guardar en localStorage", e);
      return false;
    }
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
     Auth
  ----------------------------------------------------------- */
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

    var isUnlocked = false;
    try { isUnlocked = window.sessionStorage.getItem(SESSION_KEY) === "1"; } catch (e) { /* ignore */ }
    if (isUnlocked) { unlock(); return; }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var val = $("#admin-pass", form).value;
      if (val === ADMIN_PASSWORD) {
        try { window.sessionStorage.setItem(SESSION_KEY, "1"); } catch (err) { /* ignore */ }
        errorEl.textContent = "";
        unlock();
      } else {
        errorEl.textContent = "Contraseña incorrecta. Intenta de nuevo.";
      }
    });

    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        try { window.sessionStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
        location.reload();
      });
    }
  }

  /* -----------------------------------------------------------
     App (once unlocked)
  ----------------------------------------------------------- */
  var appInitialized = false;
  function initApp() {
    if (appInitialized) return;
    appInitialized = true;

    populateSelects();
    renderChips();
    renderTable();
    bindForm();
    initPhotoTool();
    bindFormPhoto();
    bindExport();
    bindReset();
    bindFilters();
  }

  function populateSelects() {
    var catSelect = $("#f-category");
    var iconSelect = $("#f-icon");
    if (catSelect) {
      catSelect.innerHTML = (brand.categories || []).map(function (c) {
        return '<option value="' + escHTML(c.id) + '">' + escHTML(c.name) + "</option>";
      }).join("");
    }
    var iconNames = ["pipe", "sprinkler", "valve", "faucet", "wrench", "bolt", "elbow", "drain", "hose", "timer", "tee", "tank", "boxes"];
    if (iconSelect) {
      iconSelect.innerHTML = iconNames.map(function (n) {
        return '<option value="' + n + '">' + n + "</option>";
      }).join("");
    }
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

  function currentFilter() {
    var chips = $("[data-admin-chips]");
    var active = chips ? chips.querySelector(".chip.is-active") : null;
    var cat = active ? active.dataset.chip : "all";
    var search = $("[data-admin-search]");
    var q = search ? search.value.trim().toLowerCase() : "";
    return { cat: cat, q: q };
  }

  function renderTable() {
    var tbody = $("[data-product-table]");
    var countEl = $("[data-product-count]");
    if (!tbody) return;
    var list = getProducts();
    var f = currentFilter();
    var filtered = list.filter(function (p) {
      var matchCat = f.cat === "all" || p.category === f.cat;
      var matchQ = !f.q || (p.name || "").toLowerCase().indexOf(f.q) !== -1;
      return matchCat && matchQ;
    });
    if (countEl) countEl.textContent = list.length;
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--ink-mute);padding:2rem 0;">Sin productos que coincidan.</td></tr>';
      return;
    }
    tbody.innerHTML = filtered.map(function (p) {
      var price = p.price ? ("$" + escHTML(p.price)) : '<span style="color:var(--ink-mute)">Cotizar</span>';
      return (
        '<tr data-id="' + escHTML(p.id) + '">' +
          '<td><div class="p-thumb">' + thumbHTML(p) + "</div></td>" +
          "<td><strong>" + escHTML(p.name) + '</strong><br><span style="color:var(--ink-mute);font-size:.78rem;">' + escHTML(p.unit || "") + "</span></td>" +
          '<td><span class="badge-tag">' + escHTML(categoryName(p.category)) + "</span></td>" +
          "<td>" + price + "</td>" +
          '<td><div class="row-actions">' +
            '<button class="icon-btn' + (hasPhoto(p) ? " has-photo-btn" : "") + '" data-photo="' + escHTML(p.id) + '" type="button" aria-label="Subir foto" title="' + (hasPhoto(p) ? "Cambiar foto" : "Subir foto") + '">' + cameraIconSvg() + "</button>" +
            '<button class="icon-btn" data-edit="' + escHTML(p.id) + '" type="button" aria-label="Editar">' + editIconSvg() + "</button>" +
            '<button class="icon-btn danger" data-delete="' + escHTML(p.id) + '" type="button" aria-label="Eliminar">' + trashIconSvg() + "</button>" +
          "</div></td>" +
        "</tr>"
      );
    }).join("");

    $$("[data-photo]", tbody).forEach(function (btn) {
      btn.addEventListener("click", function () { pickPhotoFor(btn.dataset.photo); });
    });
    $$("[data-edit]", tbody).forEach(function (btn) {
      btn.addEventListener("click", function () { startEdit(btn.dataset.edit); });
    });
    $$("[data-delete]", tbody).forEach(function (btn) {
      btn.addEventListener("click", function () { deleteProduct(btn.dataset.delete); });
    });
  }

  function editIconSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
  }
  function trashIconSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
  }


  /* -----------------------------------------------------------
     Fotos rapidas: comprime en el navegador, guarda pendientes
     (IndexedDB) y genera un .zip con la estructura del repositorio
  ----------------------------------------------------------- */
  var DB_NAME = "santana_photos_v1";
  var DB_STORE = "photos";
  var pending = {};          // id -> ArrayBuffer (JPEG ya comprimido)
  var pendingURL = {};       // id -> blob: URL para miniaturas
  var skipped = {};          // id -> true (saltados en esta sesion)
  var idbOK = true;
  var pickerTargetId = null;
  var wizardId = null;

  function idbOpen() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) { reject(new Error("sin IndexedDB")); return; }
      var req = window.indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () { req.result.createObjectStore(DB_STORE); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }
  function idbRun(mode, fn) {
    return idbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(DB_STORE, mode);
        var out = fn(tx.objectStore(DB_STORE));
        tx.oncomplete = function () { db.close(); resolve(out && out.result !== undefined ? out.result : undefined); };
        tx.onerror = function () { db.close(); reject(tx.error); };
        tx.onabort = function () { db.close(); reject(tx.error); };
      });
    });
  }
  function idbPut(id, buf) { return idbRun("readwrite", function (s) { return s.put(buf, id); }); }
  function idbClear() { return idbRun("readwrite", function (s) { return s.clear(); }); }
  function idbLoadAll() {
    return idbOpen().then(function (db) {
      return new Promise(function (resolve, reject) {
        var result = {};
        var tx = db.transaction(DB_STORE, "readonly");
        var req = tx.objectStore(DB_STORE).openCursor();
        req.onsuccess = function () {
          var cur = req.result;
          if (cur) { result[cur.key] = cur.value; cur.continue(); }
        };
        tx.oncomplete = function () { db.close(); resolve(result); };
        tx.onerror = function () { db.close(); reject(tx.error); };
      });
    });
  }

  function readBlob(blob) {
    if (blob.arrayBuffer) return blob.arrayBuffer();
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(r.result); };
      r.onerror = function () { reject(r.error); };
      r.readAsArrayBuffer(blob);
    });
  }

  function compressImage(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        URL.revokeObjectURL(url);
        var MAX = 800;
        var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
        var s = Math.min(1, MAX / Math.max(w, h));
        w = Math.max(1, Math.round(w * s)); h = Math.max(1, Math.round(h * s));
        var canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        var ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob); else reject(new Error("No se pudo comprimir la imagen"));
        }, "image/jpeg", 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error("No se pudo leer la imagen")); };
      img.src = url;
    });
  }

  function photoPath(p) {
    return "assets/products/" + encodeURIComponent(p.id) + ".jpg?v=" + (p.photo === true ? 1 : encodeURIComponent(p.photo));
  }
  function hasPhoto(p) { return !!(pending[p.id] || p.photo || p.image); }
  function thumbSrc(p) {
    if (pendingURL[p.id]) return pendingURL[p.id];
    if (p.image) return p.image;
    if (p.photo) return photoPath(p);
    return "";
  }
  function thumbHTML(p) {
    var src = thumbSrc(p);
    if (!src) return icon(p.icon);
    return '<img src="' + escHTML(src) + '" alt="" style="width:100%;height:100%;object-fit:cover;" data-fallback-icon="' + escHTML(p.icon || "boxes") + '">';
  }
  function cameraIconSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="3.5"/></svg>';
  }

  function setPhotoStatus(msg, ok) {
    var el = $("[data-photo-status]");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("is-ok", !!ok);
  }

  function pendingCount() { return Object.keys(pending).length; }

  function addPhotoForProduct(id, file) {
    if (!file) return Promise.resolve(false);
    if (!/^image\//.test(file.type || "")) {
      setPhotoStatus("Ese archivo no es una imagen.");
      return Promise.resolve(false);
    }
    setPhotoStatus("Procesando foto…");
    return compressImage(file).then(readBlob).then(function (buf) {
      pending[id] = buf;
      if (pendingURL[id]) { try { URL.revokeObjectURL(pendingURL[id]); } catch (e) { /* ignore */ } }
      pendingURL[id] = URL.createObjectURL(new Blob([buf], { type: "image/jpeg" }));
      var list = getProducts().map(function (p) {
        return p.id === id ? Object.assign({}, p, { photo: Date.now() }) : p;
      });
      saveProducts(list);
      var persist = idbOK ? idbPut(id, buf).catch(function () { idbOK = false; }) : Promise.resolve();
      return persist.then(function () {
        setPhotoStatus("Foto guardada ✓", true);
        refreshPhotoUI();
        renderTable();
        return true;
      });
    }).catch(function (err) {
      console.warn(err);
      setPhotoStatus("No se pudo procesar esa foto. Prueba con otra (JPG o PNG).");
      return false;
    });
  }

  function pickPhotoFor(id) {
    var picker = $("[data-photo-picker]");
    if (!picker) return;
    pickerTargetId = id;
    picker.value = "";
    picker.click();
  }

  function wizardQueue() {
    return getProducts().filter(function (p) { return !hasPhoto(p) && !skipped[p.id]; });
  }

  function refreshPhotoUI() {
    var all = getProducts();
    var withPhoto = all.filter(hasPhoto).length;
    var queue = wizardQueue();
    var next = queue[0] || null;
    wizardId = next ? next.id : null;

    var prog = $("[data-photo-progress]");
    if (prog) prog.textContent = withPhoto + " de " + all.length + " productos ya tienen foto.";

    var nameEl = $("[data-photo-name]");
    var catEl = $("[data-photo-cat]");
    var drop = $("[data-photo-drop]");
    var skipBtn = $("[data-photo-skip]");
    var unskipBtn = $("[data-photo-unskip]");
    var skippedCount = Object.keys(skipped).length;

    if (next) {
      if (nameEl) nameEl.textContent = next.name;
      if (catEl) catEl.textContent = categoryName(next.category) + (next.unit ? " · " + next.unit : "");
      if (drop) drop.style.display = "";
      if (skipBtn) skipBtn.style.display = "";
    } else {
      if (nameEl) nameEl.textContent = skippedCount ? "No quedan productos sin foto, salvo los que saltaste." : "¡Listo! Todos los productos tienen foto.";
      if (catEl) catEl.textContent = "";
      if (drop) drop.style.display = "none";
      if (skipBtn) skipBtn.style.display = "none";
      if (skippedCount && drop) { drop.style.display = ""; drop.querySelector(".photo-drop-cta").style.display = "none"; }
    }
    if (next && drop) { var cta = drop.querySelector(".photo-drop-cta"); if (cta) cta.style.display = ""; }
    if (unskipBtn) unskipBtn.style.display = skippedCount ? "" : "none";

    var n = pendingCount();
    var pend = $("[data-photo-pending]");
    if (pend) pend.textContent = n ? (n + " foto(s) listas para publicar.") : "Aún no hay fotos nuevas pendientes de publicar.";
    var zipBtn = $("[data-photo-zip]");
    if (zipBtn) zipBtn.disabled = n === 0;
    var clearBtn = $("[data-photo-clear]");
    if (clearBtn) clearBtn.style.display = n ? "" : "none";
  }

  /* ---- ZIP (sin compresion; los JPG ya vienen comprimidos) ---- */
  function crc32(bytes) {
    var t = crc32.table;
    if (!t) {
      t = crc32.table = [];
      for (var n = 0; n < 256; n++) {
        var c = n;
        for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        t[n] = c >>> 0;
      }
    }
    var crc = 0xFFFFFFFF;
    for (var i = 0; i < bytes.length; i++) crc = t[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function makeZip(files) {
    var enc = new TextEncoder();
    var now = new Date();
    var dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    var dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    var parts = [], central = [], offset = 0, centralSize = 0;

    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var crc = crc32(f.data);
      var size = f.data.length;

      var lh = new Uint8Array(30 + name.length);
      var lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, name.length, true);
      lv.setUint16(28, 0, true);
      lh.set(name, 30);

      var ch = new Uint8Array(46 + name.length);
      var cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, name.length, true);
      cv.setUint32(42, offset, true);
      ch.set(name, 46);

      parts.push(lh, f.data);
      central.push(ch);
      centralSize += ch.length;
      offset += lh.length + size;
    });

    var end = new Uint8Array(22);
    var ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    return new Blob(parts.concat(central, [end]), { type: "application/zip" });
  }

  function buildProductsDataJs() {
    return '(function () {\n  "use strict";\n\n  // Catálogo generado desde el panel de administración.\n' +
      "  window.__PRODUCTS__ = " + JSON.stringify(getProducts(), null, 2) + ";\n})();\n";
  }

  function downloadZip() {
    var ids = Object.keys(pending);
    if (!ids.length) return;
    // Seguro: no pisar el catalogo publicado con una lista incompleta/vieja de este navegador
    var localIds = getProducts().map(function (p) { return p.id; });
    var missing = (window.__PRODUCTS__ || []).filter(function (p) { return localIds.indexOf(p.id) === -1; });
    if (missing.length && !window.confirm("OJO: este paquete NO incluye " + missing.length + " producto(s) que hoy están publicados en tu sitio.\n\nSi los borraste a propósito, presiona Aceptar.\nSi no, presiona Cancelar y usa primero \"Restablecer catálogo original\".")) return;
    var enc = new TextEncoder();
    var files = ids.map(function (id) {
      return { name: "assets/products/" + id + ".jpg", data: new Uint8Array(pending[id]) };
    });
    files.push({ name: "lib/products-data.js", data: enc.encode(buildProductsDataJs()) });
    var blob = makeZip(files);
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "fotos-ferreteria-santana.zip";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    setPhotoStatus("Descargado. Descomprímelo y arrastra las carpetas assets y lib a GitHub.", true);
  }

  function clearPending() {
    if (!window.confirm("Borra las fotos pendientes de este navegador. Hazlo solo cuando ya las subiste a GitHub. ¿Continuar?")) return;
    Object.keys(pendingURL).forEach(function (id) { try { URL.revokeObjectURL(pendingURL[id]); } catch (e) { /* ignore */ } });
    pending = {}; pendingURL = {};
    var done = idbOK ? idbClear().catch(function () { /* ignore */ }) : Promise.resolve();
    done.then(function () {
      setPhotoStatus("Pendientes limpiados.", true);
      refreshPhotoUI();
      renderTable();
    });
  }

  function initPhotoTool() {
    var picker = $("[data-photo-picker]");
    var drop = $("[data-photo-drop]");
    if (!picker || !drop) return;

    picker.addEventListener("change", function () {
      var file = picker.files && picker.files[0];
      var id = pickerTargetId;
      picker.value = "";
      if (file && id) addPhotoForProduct(id, file);
    });

    drop.addEventListener("click", function () { if (wizardId) pickPhotoFor(wizardId); });
    drop.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && wizardId) { e.preventDefault(); pickPhotoFor(wizardId); }
    });
    ["dragenter", "dragover"].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add("is-over"); });
    });
    ["dragleave", "drop"].forEach(function (ev) {
      drop.addEventListener(ev, function () { drop.classList.remove("is-over"); });
    });
    drop.addEventListener("drop", function (e) {
      e.preventDefault();
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f && wizardId) addPhotoForProduct(wizardId, f);
    });

    var tbody = $("[data-product-table]");
    if (tbody) {
      tbody.addEventListener("dragover", function (e) {
        var tr = e.target.closest && e.target.closest("tr[data-id]");
        if (!tr) return;
        e.preventDefault();
        $$("tr.is-drop-target", tbody).forEach(function (r) { if (r !== tr) r.classList.remove("is-drop-target"); });
        tr.classList.add("is-drop-target");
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
        if (f) addPhotoForProduct(tr.dataset.id, f);
      });
    }

    var skipBtn = $("[data-photo-skip]");
    if (skipBtn) skipBtn.addEventListener("click", function () {
      if (wizardId) { skipped[wizardId] = true; refreshPhotoUI(); }
    });
    var unskipBtn = $("[data-photo-unskip]");
    if (unskipBtn) unskipBtn.addEventListener("click", function () { skipped = {}; refreshPhotoUI(); });
    var zipBtn = $("[data-photo-zip]");
    if (zipBtn) zipBtn.addEventListener("click", downloadZip);
    var clearBtn = $("[data-photo-clear]");
    if (clearBtn) clearBtn.addEventListener("click", clearPending);

    window.addEventListener("beforeunload", function (e) {
      if (!idbOK && pendingCount() > 0) { e.preventDefault(); e.returnValue = ""; }
    });

    refreshPhotoUI();
    idbLoadAll().then(function (stored) {
      Object.keys(stored).forEach(function (id) {
        if (!pending[id] && stored[id]) {
          pending[id] = stored[id];
          pendingURL[id] = URL.createObjectURL(new Blob([stored[id]], { type: "image/jpeg" }));
        }
      });
      refreshPhotoUI();
      renderTable();
    }).catch(function () { idbOK = false; });
  }


  /* -----------------------------------------------------------
     Foto dentro del formulario de producto
  ----------------------------------------------------------- */
  var formPhotoFile = null;
  var formPhotoURL = "";

  function setFormPhotoPreview(src, hint) {
    var box = $("[data-form-photo-preview]");
    var h = $("[data-form-photo-hint]");
    var clearBtn = $("[data-form-photo-clear]");
    if (!box) return;
    if (src) {
      box.innerHTML = '<img src="' + escHTML(src) + '" alt="">';
    } else {
      box.innerHTML = "<span>Sin foto</span>";
    }
    if (h && hint) h.textContent = hint;
    if (clearBtn) clearBtn.style.display = formPhotoFile ? "" : "none";
  }

  function resetFormPhoto(src, hint) {
    formPhotoFile = null;
    if (formPhotoURL) { try { URL.revokeObjectURL(formPhotoURL); } catch (e) { /* ignore */ } formPhotoURL = ""; }
    var input = $("[data-form-photo-input]");
    if (input) input.value = "";
    setFormPhotoPreview(src || "", hint || "Opcional. Se comprime sola y se guarda al presionar el botón de abajo.");
  }

  function bindFormPhoto() {
    var input = $("[data-form-photo-input]");
    var clearBtn = $("[data-form-photo-clear]");
    if (!input) return;
    input.addEventListener("change", function () {
      var f = input.files && input.files[0];
      if (!f) return;
      if (!/^image\//.test(f.type || "")) {
        input.value = "";
        setFormPhotoPreview("", "Ese archivo no es una imagen. Elige un JPG o PNG.");
        return;
      }
      formPhotoFile = f;
      if (formPhotoURL) { try { URL.revokeObjectURL(formPhotoURL); } catch (e) { /* ignore */ } }
      formPhotoURL = URL.createObjectURL(f);
      setFormPhotoPreview(formPhotoURL, "Foto lista: se guardará junto con el producto.");
    });
    if (clearBtn) clearBtn.addEventListener("click", function () {
      var p = editingId ? getProducts().find(function (x) { return x.id === editingId; }) : null;
      resetFormPhoto(p ? thumbSrc(p) : "", p && hasPhoto(p) ? "Esta es la foto actual. Elige otro archivo para cambiarla." : "");
    });
  }

  /* -----------------------------------------------------------
     Form: add / edit
  ----------------------------------------------------------- */
  function bindForm() {
    var form = $("[data-product-form]");
    var cancelBtn = $("[data-cancel-edit]");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var list = getProducts();
      var values = {};
      $$("[data-field]", form).forEach(function (el) { values[el.dataset.field] = el.value.trim(); });

      var targetId;
      if (editingId) {
        targetId = editingId;
        list = list.map(function (p) {
          if (p.id !== editingId) return p;
          return Object.assign({}, p, values, { id: p.id });
        });
      } else {
        values.id = nextId(list);
        targetId = values.id;
        list.push(values);
      }
      var saved = saveProducts(list);
      var photoFile = formPhotoFile;
      resetForm();
      renderTable();
      refreshPhotoUI();
      if (!saved) { flashStatus("No se pudo guardar en este navegador (memoria llena)."); return; }
      if (photoFile) {
        flashStatus("Producto guardado. Procesando la foto…");
        addPhotoForProduct(targetId, photoFile).then(function (ok) {
          flashStatus(ok
            ? "Producto y foto guardados ✓. Cuando termines, descarga el paquete en el panel de fotos."
            : "El producto se guardó, pero la foto no se pudo procesar. Súbela con el botón de cámara de su fila.");
        });
      } else {
        flashStatus("Producto guardado. Ya se ve en la tienda de este navegador.");
      }
    });

    if (cancelBtn) cancelBtn.addEventListener("click", resetForm);
  }

  function startEdit(id) {
    var list = getProducts();
    var p = list.find(function (item) { return item.id === id; });
    if (!p) return;
    editingId = id;
    var form = $("[data-product-form]");
    $$("[data-field]", form).forEach(function (el) {
      el.value = p[el.dataset.field] || "";
    });
    resetFormPhoto(thumbSrc(p), hasPhoto(p) ? "Esta es la foto actual. Elige otro archivo para cambiarla." : "Este producto aún no tiene foto. Puedes elegirla aquí.");
    $("[data-form-title]").textContent = "Editar producto";
    $("[data-submit-label]").textContent = "Guardar cambios";
    $("[data-cancel-edit]").style.display = "inline-flex";
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetForm() {
    editingId = null;
    var form = $("[data-product-form]");
    form.reset();
    resetFormPhoto("");
    $("[data-form-title]").textContent = "Agregar producto";
    $("[data-submit-label]").textContent = "Agregar producto";
    $("[data-cancel-edit]").style.display = "none";
  }

  function deleteProduct(id) {
    if (!window.confirm("¿Eliminar este producto? Esta acción no se puede deshacer.")) return;
    var list = getProducts().filter(function (p) { return p.id !== id; });
    saveProducts(list);
    renderTable();
    refreshPhotoUI();
    flashStatus("Producto eliminado.");
  }

  /* -----------------------------------------------------------
     Filters
  ----------------------------------------------------------- */
  function bindFilters() {
    var chips = $("[data-admin-chips]");
    var search = $("[data-admin-search]");
    if (chips) {
      chips.addEventListener("click", function (e) {
        var b = e.target.closest(".chip");
        if (!b) return;
        $$(".chip", chips).forEach(function (c) { c.classList.remove("is-active"); });
        b.classList.add("is-active");
        renderTable();
      });
    }
    if (search) search.addEventListener("input", renderTable);
  }

  /* -----------------------------------------------------------
     Export updated products-data.js
  ----------------------------------------------------------- */
  function bindExport() {
    var btn = $("[data-export-btn]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var list = getProducts();
      var fileContent =
        '(function () {\n  "use strict";\n\n  // Catálogo generado desde el panel de administración.\n' +
        "  // Reemplaza el archivo lib/products-data.js de tu repositorio con este contenido\n" +
        "  // y súbelo a GitHub para que el cambio se vea en el sitio publicado.\n" +
        "  window.__PRODUCTS__ = " + JSON.stringify(list, null, 2) + ";\n})();\n";

      var blob = new Blob([fileContent], { type: "text/javascript" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "products-data.js";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      var statusEl = $("[data-export-status]");
      if (statusEl) {
        statusEl.textContent = "Descargado. Súbelo a lib/products-data.js en GitHub.";
        statusEl.classList.add("is-ok");
      }
    });
  }

  function bindReset() {
    var btn = $("[data-reset-btn]");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!window.confirm("Esto borrará los cambios guardados en este navegador y volverá al catálogo original del archivo. ¿Continuar?")) return;
      try { window.localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
      renderTable();
      refreshPhotoUI();
      flashStatus("Catálogo restablecido al original.");
    });
  }

  function flashStatus(msg) {
    var statusEl = $("[data-export-status]");
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.remove("is-ok");
  }

  document.addEventListener("DOMContentLoaded", function () {
    safe(initAuth, "initAuth");
  });
})();

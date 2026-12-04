// ==========================================================
//  EXTRAS: Reportes PDF/CSV + Presupuestos (se carga después de app.js)
// ==========================================================
(function () {
  const $ = id => document.getElementById(id);
  const money = n => '$' + Number(n || 0).toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const inRange = (f, a, b) => (!a || (f || '') >= a) && (!b || (f || '') <= b);
  const g = k => DB.get(userKey(k));
  SYNC_COLLECTIONS.push('presupuestos');

  // El calendario venía fijo en Mayo 2026: ahora arranca en el mes actual
  calYear = new Date().getFullYear(); calMonth = new Date().getMonth();

  // ---- Menú lateral ----
  const NAV = [['reportes', ic('file'), 'Reportes PDF'], ['presupuestos', ic('target'), 'Presupuestos']];
  document.querySelectorAll('.sidebar').forEach(sb => {
    const last = [...sb.querySelectorAll('.nav-item')].pop();
    NAV.slice().reverse().forEach(([id, ic, t]) => {
      const d = document.createElement('div');
      d.className = 'nav-item'; d.dataset.go = id;
      d.setAttribute('onclick', `goTo('${id}')`);
      d.innerHTML = `<span class="nav-icon">${ic}</span> ${t}`;
      last.after(d);
    });
  });

  // Agrupa los ítems del menú para poder mostrarlos en una fila deslizable en el teléfono
  document.querySelectorAll('.sidebar').forEach(sb => {
    const items = sb.querySelectorAll('.nav-item');
    const list = document.createElement('div'); list.className = 'nav-list';
    items[0].before(list);
    items.forEach(n => list.appendChild(n));
  });

  const tpl = document.querySelector('#dashboard .sidebar');
  function mkScreen(id, html) {
    const s = document.createElement('div'); s.className = 'screen'; s.id = id;
    const sb = tpl.cloneNode(true);
    sb.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.go === id));
    sb.querySelector('.avatar').id = id + 'Avatar';
    sb.querySelector('.user-info .name').id = id + 'Name';
    const m = document.createElement('div'); m.className = 'main'; m.innerHTML = html;
    s.append(sb, m); $('syncBadge').before(s);
  }

  // ---- Definición de reportes ----
  const R = {
    resumen: [ic('chart'), 'Resumen general', 'Tareas, gastos, compras y recordatorios en un solo PDF.'],
    tareas: [ic('tasks'), 'Reporte de tareas', 'Prioridad, fecha, repetición y estado de cada tarea.'],
    gastos: [ic('wallet'), 'Reporte de gastos', 'Ingresos y gastos con totales y balance.'],
    compras: [ic('cart'), 'Lista de compras', 'Productos personales y familiares por categoría.'],
    eventos: [ic('calendar'), 'Recordatorios', 'Eventos del calendario ordenados por fecha.']
  };

  mkScreen('reportes', `
    <div class="page-header"><h1>Reportes</h1><p>Descarga la información de tu hogar en PDF o CSV (Excel)</p></div>
    <div class="card" style="margin-bottom:20px"><div class="card-title">Filtros del reporte</div>
      <div class="rep-filters">
        <div class="form-group"><label>Desde</label><input type="date" id="repDesde"></div>
        <div class="form-group"><label>Hasta</label><input type="date" id="repHasta"></div>
        <div class="form-group"><label>Estado de tareas</label><select id="repEstado"><option value="todas">Todas</option><option value="pendientes">Pendientes</option><option value="completadas">Completadas</option></select></div>
      </div><small style="color:var(--muted)">Las fechas aplican a tareas, gastos y recordatorios. Déjalas vacías para incluir todo.</small></div>
    <div class="rep-grid">${Object.entries(R).map(([k, [i, t, d]]) => `
      <div class="card rep-card"><div class="rep-ico">${i}</div><h3>${t}</h3><p>${d}</p>
        <div class="rep-btns"><button class="btn-add" onclick="repPDF('${k}')">${ic('download')} PDF</button>${k === 'resumen' ? '' : `<button class="btn-cancel" onclick="repCSV('${k}')">${ic('download')} CSV</button>`}</div></div>`).join('')}
    </div>`);

  function data(k) {
    const a = $('repDesde').value, b = $('repHasta').value, e = $('repEstado').value;
    if (k === 'tareas') return {
      head: ['Tarea', 'Prioridad', 'Fecha', 'Repetición', 'Estado'],
      rows: g('tareas').filter(t => inRange(t.fecha, a, b) && (e === 'todas' || (e === 'completadas') === !!t.done))
        .sort((x, y) => (x.fecha || '').localeCompare(y.fecha || ''))
        .map(t => [t.nombre, cap(t.prioridad), formatDate(t.fecha), cap(t.repeticion), t.done ? 'Completada' : 'Pendiente'])
    };
    if (k === 'gastos') {
      const l = g('gastos').filter(x => inRange(x.fecha, a, b)).sort((x, y) => (x.fecha || '').localeCompare(y.fecha || ''));
      const s = t => l.filter(x => x.tipo === t).reduce((n, x) => n + parseFloat(x.monto), 0);
      return {
        head: ['Fecha', 'Tipo', 'Descripción', 'Categoría', 'Monto'],
        rows: l.map(x => [formatDate(x.fecha), cap(x.tipo), x.desc, x.categoria, (x.tipo === 'gasto' ? '-' : '+') + money(x.monto)]),
        foot: `Ingresos ${money(s('ingreso'))}   |   Gastos ${money(s('gasto'))}   |   Balance ${money(s('ingreso') - s('gasto'))}`
      };
    }
    if (k === 'compras') return {
      head: ['Producto', 'Cantidad', 'Categoría', 'Lista', 'Estado'],
      rows: g('compras').map(c => [c.nombre, c.qty, c.categoria, cap(c.tipo), c.done ? 'Comprado' : 'Pendiente'])
    };
    return {
      head: ['Fecha', 'Hora', 'Recordatorio', 'Tipo'],
      rows: g('eventos').filter(x => inRange(x.fecha, a, b)).sort((x, y) => x.fecha.localeCompare(y.fecha))
        .map(x => [formatDate(x.fecha), x.hora || '-', x.titulo, x.tipo === 'warn' ? 'Urgente' : x.tipo === 'info' ? 'Informativo' : 'Normal'])
    };
  }

  const stamp = () => new Date().toISOString().slice(0, 10);

  window.repPDF = function (k) {
    if (!window.jspdf) return alert('No se pudo cargar la librería de PDF. Revisa tu conexión a internet.');
    const doc = new window.jspdf.jsPDF();
    const a = $('repDesde').value, b = $('repHasta').value;
    doc.setFontSize(20); doc.setTextColor(45, 106, 79); doc.text('HomeOrg', 14, 18);
    doc.setFontSize(12); doc.setTextColor(40); doc.text(R[k][1], 14, 26);
    doc.setFontSize(9); doc.setTextColor(110);
    doc.text(`Usuario: ${currentUser.name}   ·   Generado: ${formatDate(stamp())}   ·   Periodo: ${a || b ? `${a ? formatDate(a) : 'inicio'} a ${b ? formatDate(b) : 'hoy'}` : 'Todo el historial'}`, 14, 32);
    let y = 42;
    (k === 'resumen' ? ['tareas', 'gastos', 'compras', 'eventos'] : [k]).forEach(p => {
      const d = data(p);
      if (y > 245) { doc.addPage(); y = 20; }
      doc.setFontSize(13); doc.setTextColor(45, 106, 79); doc.text(R[p][1], 14, y);
      doc.autoTable({
        startY: y + 3, head: [d.head], body: d.rows.length ? d.rows : [[{ content: 'Sin registros', colSpan: d.head.length, styles: { halign: 'center' } }]],
        foot: d.foot ? [[{ content: d.foot, colSpan: d.head.length, styles: { halign: 'right' } }]] : undefined,
        headStyles: { fillColor: [45, 106, 79] }, footStyles: { fillColor: [235, 242, 238], textColor: 30 },
        styles: { fontSize: 9 }, alternateRowStyles: { fillColor: [248, 248, 246] }
      });
      y = doc.lastAutoTable.finalY + 12;
    });
    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) { doc.setPage(i); doc.setFontSize(8); doc.setTextColor(140); doc.text(`Página ${i} de ${n}`, 105, 290, { align: 'center' }); }
    doc.save(`HomeOrg_${k}_${stamp()}.pdf`);
  };

  window.repCSV = function (k) {
    const d = data(k);
    const csv = [d.head, ...d.rows].map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
    a.download = `HomeOrg_${k}_${stamp()}.csv`; a.click(); URL.revokeObjectURL(a.href);
  };

  // ---- Presupuestos mensuales por categoría ----
  const CATS = ['Alimentos', 'Renta', 'Transporte', 'Servicios', 'Salud', 'Entretenimiento', 'Otro'];
  mkScreen('presupuestos', `
    <div class="page-header"><h1>Presupuestos</h1><p>Define un límite mensual por categoría y controla cuánto llevas gastado</p></div>
    <div class="card"><div class="card-title">Mes actual <span id="budSummary" style="margin-left:auto"></span></div><div id="budList"></div></div>`);

  window.setBud = function (cat, v) {
    const l = g('presupuestos').filter(x => x.cat !== cat);
    if (parseFloat(v) > 0) l.push({ cat, monto: parseFloat(v) });
    DB.set(userKey('presupuestos'), l); renderBud();
  };

  function renderBud() {
    const ym = stamp().slice(0, 7), bud = g('presupuestos');
    const gs = g('gastos').filter(x => x.tipo === 'gasto' && (x.fecha || '').startsWith(ym));
    let tb = 0, tg = 0;
    $('budList').innerHTML = CATS.map(c => {
      const b = (bud.find(x => x.cat === c) || {}).monto || 0;
      const s = gs.filter(x => x.categoria === c).reduce((n, x) => n + parseFloat(x.monto), 0);
      tb += b; tg += s;
      const p = b ? Math.min(100, s / b * 100) : 0;
      const col = !b ? '#ccc' : s > b ? 'var(--danger)' : p > 80 ? 'var(--warn)' : 'var(--accent)';
      return `<div class="bud-row"><div class="bud-top"><b>${catIcon(c)} ${c}</b>
        <span>${money(s)} de $<input type="number" min="0" value="${b || ''}" placeholder="Límite" onchange="setBud('${c}',this.value)"></span></div>
        <div class="bud-bar"><i style="width:${p}%;background:${col}"></i></div>
        ${b && s > b ? `<small style="color:var(--danger)">Excedido por ${money(s - b)}</small>` : ''}</div>`;
    }).join('');
    $('budSummary').textContent = `Gastado ${money(tg)}${tb ? ' de ' + money(tb) : ''}`;
  }

  // ---- Navegación ----
  const _goTo = window.goTo;
  window.goTo = function (id) {
    _goTo(id);
    if (id !== 'reportes' && id !== 'presupuestos') return;
    $(id + 'Avatar').textContent = getInitials(currentUser.name);
    $(id + 'Name').textContent = currentUser.name;
    if (id === 'presupuestos') renderBud();
  };

  // ---- Excel automático: todos los usuarios y sus datos ----
  const XL_TIPO = { ingreso: 'Ingreso', gasto: 'Gasto' };
  function xlUsers() {
    const map = {};
    Object.values(DB.getObj('hs_registro')).forEach(u => { map[u.key] = u; });
    Object.values(DB.getObj('hs_users')).forEach(u => {
      if (u.email === 'demo@google.com') return;
      map[u.email] = { key: u.email, name: u.name, email: u.email, fecha: u.createdAt || (map[u.email] || {}).fecha };
    });
    return Object.values(map);
  }
  const xlDate = f => { try { return f ? formatDate(String(f).slice(0, 10)) : ''; } catch { return f || ''; } };
  function xlBuild() {
    if (!window.XLSX) return null;
    const us = xlUsers();
    const rd = (u, n) => { try { return JSON.parse(localStorage.getItem(`hs_${u.key}_${n}`)) || []; } catch { return []; } };
    const per = (n, head, fn) => [['Usuario', ...head], ...us.flatMap(u => rd(u, n).map(x => [u.email, ...fn(x)]))];
    const sheets = {
      Usuarios: [['Nombre', 'Correo', 'Fecha de registro'], ...us.map(u => [u.name, u.email, xlDate(u.fecha)])],
      Tareas: per('tareas', ['Tarea', 'Prioridad', 'Fecha', 'Repetición', 'Estado'],
        t => [t.nombre, cap(t.prioridad), xlDate(t.fecha), cap(t.repeticion), t.done ? 'Completada' : 'Pendiente']),
      Gastos: per('gastos', ['Fecha', 'Tipo', 'Descripción', 'Categoría', 'Monto'],
        x => [xlDate(x.fecha), XL_TIPO[x.tipo] || x.tipo, x.desc, x.categoria, parseFloat(x.monto) || 0]),
      Compras: per('compras', ['Producto', 'Cantidad', 'Categoría', 'Lista', 'Estado'],
        c => [c.nombre, c.qty, c.categoria, cap(c.tipo), c.done ? 'Comprado' : 'Pendiente']),
      Recordatorios: per('eventos', ['Fecha', 'Hora', 'Recordatorio', 'Tipo'],
        x => [xlDate(x.fecha), x.hora || '', x.titulo, x.tipo === 'warn' ? 'Urgente' : x.tipo === 'info' ? 'Informativo' : 'Normal']),
      Presupuestos: per('presupuestos', ['Categoría', 'Límite mensual'], x => [x.cat, x.monto])
    };
    const wb = XLSX.utils.book_new();
    Object.entries(sheets).forEach(([name, aoa]) => {
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      ws['!cols'] = aoa[0].map((_, i) => ({ wch: Math.min(40, Math.max(12, ...aoa.map(r => String(r[i] == null ? '' : r[i]).length + 2))) }));
      XLSX.utils.book_append_sheet(wb, ws, name);
    });
    return wb;
  }

  const idb = () => new Promise((res, rej) => { const r = indexedDB.open('homeorg_xl', 1); r.onupgradeneeded = () => r.result.createObjectStore('h'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const idbSet = async v => { try { const d = await idb(); await new Promise(res => { const t = d.transaction('h', 'readwrite'); t.objectStore('h').put(v, 'xl'); t.oncomplete = res; t.onerror = res; }); } catch { } };
  const idbGet = async () => { try { const d = await idb(); return await new Promise(res => { const q = d.transaction('h').objectStore('h').get('xl'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); }); } catch { return null; } };

  let xlHandle = null, xlPending = false, xlTimer = null;
  const xlStat = m => { const e = $('xlStatus'); if (e) e.textContent = m; };
  const xlSchedule = () => { clearTimeout(xlTimer); xlTimer = setTimeout(xlWrite, 1200); };

  async function xlWrite() {
    if (!xlHandle) return;
    try {
      if (await xlHandle.queryPermission({ mode: 'readwrite' }) !== 'granted') {
        xlPending = true; xlStat('Haz clic en cualquier parte de la página para reconectar el archivo Excel.'); return;
      }
      const wb = xlBuild(); if (!wb) return;
      const w = await xlHandle.createWritable();
      await w.write(XLSX.write(wb, { bookType: 'xlsx', type: 'array' }));
      await w.close(); xlPending = false;
      xlStat(`Guardado en ${xlHandle.name} · ${new Date().toLocaleTimeString('es-MX')}`);
    } catch (e) { console.error(e); xlStat('No se pudo escribir el archivo. Si lo tienes abierto en Excel, ciérralo.'); }
  }

  window.xlLink = async function () {
    if (!window.showSaveFilePicker) return alert('Tu navegador no permite guardar automáticamente en un archivo. Usa Chrome o Edge, o el botón "Descargar Excel".');
    if (!window.XLSX) return alert('No se pudo cargar la librería de Excel. Revisa tu conexión a internet.');
    try {
      xlHandle = await showSaveFilePicker({ suggestedName: 'HomeOrg_Datos.xlsx', types: [{ description: 'Excel', accept: { 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'] } }] });
    } catch { return; }
    await idbSet(xlHandle); await xlWrite();
  };

  window.xlDownload = function () {
    const wb = xlBuild();
    if (!wb) return alert('No se pudo cargar la librería de Excel. Revisa tu conexión a internet.');
    XLSX.writeFile(wb, `HomeOrg_Datos_${stamp()}.xlsx`);
  };

  $('reportes').querySelector('.rep-grid').insertAdjacentHTML('beforeend', `
    <div class="card rep-card" style="grid-column:1/-1"><div class="rep-ico">${ic('table')}</div><h3>Excel automático (todos los usuarios y registros)</h3>
      <p>Vincula un archivo .xlsx una sola vez y se actualiza solo cada vez que alguien se registra o guarda datos. Las contraseñas no se incluyen.</p>
      <div class="rep-btns"><button class="btn-add" onclick="xlLink()">${ic('link')} Vincular archivo Excel</button><button class="btn-cancel" onclick="xlDownload()">${ic('download')} Descargar Excel</button></div>
      <small id="xlStatus" style="color:var(--muted);display:block;margin-top:10px">Sin archivo vinculado.</small></div>`);

  // Cada cambio de datos (registro, tareas, gastos…) actualiza el Excel
  ['set', 'setObj'].forEach(m => { const o = DB[m]; DB[m] = function () { const r = o.apply(this, arguments); xlSchedule(); return r; }; });

  // Registro de usuarios (también en modo en línea)
  const _enter = window.enterApp;
  window.enterApp = function () {
    const u = currentUser, key = u && (u.uid || u.email);
    if (key) { const r = DB.getObj('hs_registro'); if (!r[key]) { r[key] = { key, name: u.name, email: u.email, fecha: new Date().toISOString() }; DB.setObj('hs_registro', r); } }
    return _enter.apply(this, arguments);
  };

  document.addEventListener('click', async () => {
    if (!xlPending || !xlHandle) return;
    try { if (await xlHandle.requestPermission({ mode: 'readwrite' }) === 'granted') xlWrite(); } catch { }
  });
  idbGet().then(h => { if (h) { xlHandle = h; xlPending = true; xlStat(`Archivo vinculado: ${h.name}. Haz clic en la página para reconectarlo.`); } });
})();

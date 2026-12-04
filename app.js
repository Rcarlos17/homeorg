// ========== ICONOS (SVG, sin emojis) ==========
const ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  tasks: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12l3 3 5-6"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1"/>',
  cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'trend-down': '<polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/>',
  'trend-up': '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
  award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
  'credit-card': '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
  dollar: '<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  heart: '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>',
  film: '<rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  package: '<line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
  tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
  edit: '<path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  table: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>'
};
function ic(name) {
  return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
document.querySelectorAll('[data-ic]').forEach(el => { el.innerHTML = ic(el.dataset.ic); });

// ==========================================================
//  CONFIGURACIÓN DE LA BASE DE DATOS EN LÍNEA (Firebase)
//  1) console.firebase.google.com → Agregar proyecto "homeorg"
//  2) Compilación → Authentication → Comenzar → activa "Correo/contraseña" y "Google"
//  3) Compilación → Firestore Database → Crear base de datos (modo producción)
//     → pestaña Reglas → pega esto y publica:
//        rules_version = '2';
//        service cloud.firestore {
//          match /databases/{database}/documents {
//            match /users/{uid}/{document=**} {
//              allow read, write: if request.auth != null && request.auth.uid == uid;
//            }
//          }
//        }
//  4) Configuración del proyecto (engranaje) → Tus apps → Web (</>) → copia el
//     objeto firebaseConfig y pégalo aquí abajo.
//  5) Authentication → Settings → Authorized domains: agrega el dominio
//     donde publiques la página (localhost ya viene incluido).
//  Si dejas "PEGA_AQUI..." la app funciona en modo local (localStorage).
// ==========================================================
const FIREBASE_CONFIG = {
  apiKey: "PEGA_AQUI_TU_API_KEY",
  authDomain: "PEGA_AQUI.firebaseapp.com",
  projectId: "PEGA_AQUI",
  storageBucket: "PEGA_AQUI.appspot.com",
  messagingSenderId: "PEGA_AQUI",
  appId: "PEGA_AQUI"
};

const ONLINE = typeof firebase !== 'undefined' && !!FIREBASE_CONFIG.apiKey && !FIREBASE_CONFIG.apiKey.startsWith('PEGA_');
let fbAuth = null, fbDb = null;
if (ONLINE) {
  firebase.initializeApp(FIREBASE_CONFIG);
  fbAuth = firebase.auth();
  fbDb = firebase.firestore();
}

// ========== BASE DE DATOS (cache local + nube) ==========
const SYNC_COLLECTIONS = ['tareas', 'gastos', 'compras', 'eventos'];
const DB = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } },
  set(key, val) { localStorage.setItem(key, JSON.stringify(val)); pushToCloud(key, val); },
  getObj(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } },
  setObj(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
};

function setSyncState(state) {
  const b = document.getElementById('syncBadge');
  if (!b || !ONLINE) return;
  b.className = state === 'ok' ? 'ok' : state === 'error' ? 'err' : '';
  b.textContent = state === 'ok' ? 'Guardado' : state === 'error' ? 'Sin conexión' : 'Guardando…';
}

function pushToCloud(key, val) {
  if (!ONLINE || !currentUser || !currentUser.uid) return;
  const prefix = `hs_${currentUser.uid}_`;
  if (!key.startsWith(prefix)) return;
  const name = key.slice(prefix.length);
  setSyncState('saving');
  fbDb.collection('users').doc(currentUser.uid).collection('data').doc(name)
    .set({ items: JSON.parse(JSON.stringify(val)), updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .then(() => setSyncState('ok'))
    .catch(e => { console.error('Firestore:', e); setSyncState('error'); });
}

async function loadCloudData() {
  const uid = currentUser.uid;
  const snap = await fbDb.collection('users').doc(uid).collection('data').get();
  const found = {};
  snap.forEach(d => {
    found[d.id] = true;
    localStorage.setItem(`hs_${uid}_${d.id}`, JSON.stringify(d.data().items || []));
  });
  // Si hay datos locales que nunca se subieron, se suben ahora
  SYNC_COLLECTIONS.forEach(n => {
    const k = `hs_${uid}_${n}`;
    const local = localStorage.getItem(k);
    if (!found[n] && local) { try { pushToCloud(k, JSON.parse(local)); } catch {} }
  });
  setSyncState('ok');
}

// ========== AUTH ==========
let currentUser = null;
let isRegisterMode = false;
let registering = false;

function getUsers() { return DB.getObj('hs_users'); }
function saveUsers(u) { DB.setObj('hs_users', u); }

function switchTab(el, title, sub, showReg) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('loginTitle').textContent = title;
  document.getElementById('loginSub').textContent = sub;
  document.getElementById('register-field').style.display = showReg ? 'block' : 'none';
  document.getElementById('register-confirm').style.display = showReg ? 'block' : 'none';
  document.getElementById('strengthBox').style.display = showReg ? 'block' : 'none';
  document.getElementById('forgotRow').style.display = showReg ? 'none' : 'flex';
  document.getElementById('loginPassword').autocomplete = showReg ? 'new-password' : 'current-password';
  document.getElementById('loginBtn').textContent = showReg ? 'Crear cuenta →' : 'Entrar al sistema →';
  isRegisterMode = showReg;
  clearMessages();
}

function showError(msg) {
  if (!msg) return;
  const el = document.getElementById('loginError');
  el.textContent = msg; el.style.display = 'block';
  document.getElementById('loginSuccess').style.display = 'none';
}
function showSuccess(msg) {
  const el = document.getElementById('loginSuccess');
  el.textContent = msg; el.style.display = 'block';
  document.getElementById('loginError').style.display = 'none';
}
function clearMessages() {
  document.getElementById('loginError').style.display = 'none';
  document.getElementById('loginSuccess').style.display = 'none';
}

function setLoading(on) {
  const b = document.getElementById('loginBtn');
  b.disabled = on;
  b.innerHTML = on ? '<span class="spinner"></span>Un momento…' : (isRegisterMode ? 'Crear cuenta →' : 'Entrar al sistema →');
}

function togglePass() {
  const i = document.getElementById('loginPassword');
  const show = i.type === 'password';
  i.type = show ? 'text' : 'password';
  const tp = document.getElementById('togglePass');
  tp.innerHTML = show ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.9 10.9 0 0 1 12 19C5 19 1 12 1 12a18.5 18.5 0 0 1 5.06-5.94"/><path d="M9.9 4.24A10.9 10.9 0 0 1 12 5c7 0 11 7 11 7a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>' : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  tp.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
}

function updateStrength(pw) {
  if (!isRegisterMode) return;
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  if (!pw) s = 0;
  const levels = [['0%', 'transparent', ''], ['25%', '#E63946', 'Débil'], ['50%', '#F4A261', 'Regular'], ['75%', '#74C69D', 'Buena'], ['100%', '#2D6A4F', 'Excelente']];
  const [w, c, t] = levels[s];
  const bar = document.getElementById('strengthBar');
  bar.style.width = w; bar.style.background = c;
  document.getElementById('strengthLabel').textContent = t;
}

function authError(e) {
  const m = {
    'auth/invalid-credential': 'Correo o contraseña incorrectos.',
    'auth/wrong-password': 'Correo o contraseña incorrectos.',
    'auth/user-not-found': 'Correo o contraseña incorrectos.',
    'auth/invalid-login-credentials': 'Correo o contraseña incorrectos.',
    'auth/email-already-in-use': 'Ya existe una cuenta con ese correo.',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
    'auth/invalid-email': 'El correo no es válido.',
    'auth/missing-email': 'Escribe tu correo.',
    'auth/too-many-requests': 'Demasiados intentos. Intenta de nuevo más tarde.',
    'auth/network-request-failed': 'Sin conexión a internet.',
    'auth/popup-closed-by-user': '',
    'auth/cancelled-popup-request': '',
    'auth/unauthorized-domain': 'Este dominio no está autorizado en Firebase (Authentication → Settings → Authorized domains).',
    'auth/operation-not-allowed': 'Ese método de acceso no está activado en Firebase (Authentication → Sign-in method).',
    'auth/operation-not-supported-in-this-environment': 'Abre la app desde http://localhost o desde un hosting, no como archivo local.'
  };
  return (e.code in m) ? m[e.code] : 'Error: ' + (e.code || e.message);
}

async function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  clearMessages();

  if (isRegisterMode) {
    const name = document.getElementById('regName').value.trim();
    const pass2 = document.getElementById('regPassword2').value;
    if (!name || !email || !password) return showError('Por favor completa todos los campos.');
    if (password.length < 6) return showError('La contraseña debe tener al menos 6 caracteres.');
    if (password !== pass2) return showError('Las contraseñas no coinciden.');
    if (!ONLINE) {
      const users = getUsers();
      if (users[email]) return showError('Ya existe una cuenta con ese correo.');
      users[email] = { name, email, password, createdAt: new Date().toISOString() };
      saveUsers(users);
      showSuccess('¡Cuenta creada! Iniciando sesión…');
      return setTimeout(() => loginUser(users[email]), 800);
    }
    try {
      setLoading(true); registering = true;
      const cred = await fbAuth.createUserWithEmailAndPassword(email, password);
      await cred.user.updateProfile({ displayName: name });
      await fbDb.collection('users').doc(cred.user.uid).set({ name, email, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
      registering = false;
      showSuccess('¡Cuenta creada! Iniciando sesión…');
      await onUser(fbAuth.currentUser);
    } catch (e) { registering = false; showError(authError(e)); }
    finally { setLoading(false); }
  } else {
    if (!email || !password) return showError('Por favor ingresa tus credenciales.');
    if (!ONLINE) {
      const user = getUsers()[email];
      if (!user || user.password !== password) return showError('Correo o contraseña incorrectos.');
      return loginUser(user);
    }
    try { setLoading(true); await fbAuth.signInWithEmailAndPassword(email, password); }
    catch (e) { showError(authError(e)); }
    finally { setLoading(false); }
  }
}

// ==========================================================
//  RECUPERAR CONTRASEÑA CON EMAILJS (modo local)
//  1) emailjs.com → Email Services → Add New Service (Gmail, Outlook...) → copia el Service ID
//  2) Email Templates → Create New Template, con estos campos:
//       To Email : {{to_email}}
//       Subject  : Código para recuperar tu contraseña
//       Content  : Hola {{nombre}}, tu código para recuperar tu contraseña es: {{codigo}}
//     → copia el Template ID
//  3) Account → General → copia tu Public Key
//  4) Pega los tres valores aquí abajo.
// ==========================================================
const EMAILJS_CONFIG = {
  publicKey: 'nk-7EMCgOgVAJEqb8',
  serviceId: 'service_d5wu6kq',
  templateId: 'template_hakp8fm'
};
const EMAILJS_READY = typeof emailjs !== 'undefined' &&
  !Object.values(EMAILJS_CONFIG).some(v => !v || v.startsWith('PEGA_'));

let recovery = null; // { email, code, expires, attempts, lastSent }
let recoverBusy = false;

function recError(msg) {
  const el = document.getElementById('recoverError');
  el.textContent = msg; el.style.display = 'block';
  document.getElementById('recoverSuccess').style.display = 'none';
}
function recOk(msg) {
  const el = document.getElementById('recoverSuccess');
  el.textContent = msg; el.style.display = 'block';
  document.getElementById('recoverError').style.display = 'none';
}
function recClear() {
  document.getElementById('recoverError').style.display = 'none';
  document.getElementById('recoverSuccess').style.display = 'none';
}

function openRecover() {
  document.getElementById('recoverEmail').value = document.getElementById('loginEmail').value.trim();
  ['recoverCode', 'recoverPass1', 'recoverPass2'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('recoverStep1').style.display = 'block';
  document.getElementById('recoverStep2').style.display = 'none';
  document.getElementById('recoverHint').textContent = 'Escribe tu correo y te enviaremos un código de 6 dígitos.';
  document.getElementById('recoverHint').style.display = 'block';
  recClear();
  recovery = null;
  document.getElementById('recoverModal').style.display = 'flex';
}
function closeRecover() {
  document.getElementById('recoverModal').style.display = 'none';
  recovery = null;
}

async function sendRecoveryCode() {
  recClear();
  if (recoverBusy) return;
  if (!EMAILJS_READY) return recError('EmailJS no está configurado. Pega tu Public Key, Service ID y Template ID en app.js.');
  const typed = document.getElementById('recoverEmail').value.trim();
  if (!typed) return recError('Escribe tu correo.');

  const users = getUsers();
  const key = Object.keys(users).find(k => k.toLowerCase() === typed.toLowerCase());
  if (!key) return recError('No existe una cuenta con ese correo.');

  if (recovery && recovery.email === key) {
    const wait = Math.ceil((60000 - (Date.now() - recovery.lastSent)) / 1000);
    if (wait > 0) return recError('Espera ' + wait + ' segundos para pedir otro código.');
  }

  const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0');
  const expires = Date.now() + 10 * 60 * 1000;
  const btn = document.getElementById('recoverSendBtn');
  recoverBusy = true; btn.disabled = true; btn.textContent = 'Enviando…';
  try {
    await emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
      to_email: key,
      nombre: users[key].name || key.split('@')[0],
      codigo: code
    }, { publicKey: EMAILJS_CONFIG.publicKey });
    recovery = { email: key, code, expires, attempts: 0, lastSent: Date.now() };
    document.getElementById('recoverStep1').style.display = 'none';
    document.getElementById('recoverStep2').style.display = 'block';
    document.getElementById('recoverHint').style.display = 'none';
    recOk('Te enviamos un código a ' + key + '. Vence en 10 minutos.');
  } catch (e) {
    console.error('EmailJS:', e);
    recError('No se pudo enviar el correo: ' + (e.text || e.message || 'error desconocido'));
  } finally {
    recoverBusy = false; btn.disabled = false; btn.textContent = 'Enviar código →';
  }
}

function resetPasswordWithCode() {
  recClear();
  if (!recovery) return recError('Primero solicita el código.');
  if (Date.now() > recovery.expires) {
    recovery = null;
    document.getElementById('recoverStep2').style.display = 'none';
    document.getElementById('recoverStep1').style.display = 'block';
    return recError('El código venció. Solicita uno nuevo.');
  }
  const code = document.getElementById('recoverCode').value.trim();
  const p1 = document.getElementById('recoverPass1').value;
  const p2 = document.getElementById('recoverPass2').value;
  if (!code) return recError('Escribe el código que recibiste.');
  if (code !== recovery.code) {
    recovery.attempts++;
    if (recovery.attempts >= 5) {
      recovery = null;
      document.getElementById('recoverStep2').style.display = 'none';
      document.getElementById('recoverStep1').style.display = 'block';
      return recError('Demasiados intentos. Solicita un código nuevo.');
    }
    return recError('Código incorrecto.');
  }
  if (p1.length < 6) return recError('La contraseña debe tener al menos 6 caracteres.');
  if (p1 !== p2) return recError('Las contraseñas no coinciden.');

  const users = getUsers();
  if (!users[recovery.email]) return recError('La cuenta ya no existe.');
  users[recovery.email].password = p1;
  saveUsers(users);

  const email = recovery.email;
  closeRecover();
  document.getElementById('loginEmail').value = email;
  document.getElementById('loginPassword').value = '';
  showSuccess('¡Contraseña actualizada! Ya puedes iniciar sesión.');
}

async function forgotPassword() {
  clearMessages();
  // Sin Firebase: recuperación con código enviado por EmailJS
  if (!ONLINE) return openRecover();

  // Con Firebase: el correo de restablecimiento lo envía Firebase
  const email = document.getElementById('loginEmail').value.trim();
  if (!email) return showError('Escribe tu correo arriba y vuelve a pulsar "¿Olvidaste tu contraseña?".');
  try {
    await fbAuth.sendPasswordResetEmail(email);
    showSuccess('Si el correo está registrado, te enviamos un enlace para restablecer tu contraseña. Revisa también la carpeta de spam.');
  } catch (e) {
    showError(e.code === 'auth/user-not-found' ? 'No existe una cuenta con ese correo.' : authError(e));
  }
}

// Entrada común después de autenticarse en línea
async function onUser(user) {
  currentUser = { uid: user.uid, email: user.email, name: user.displayName || (user.email || 'Usuario').split('@')[0] };
  try { await loadCloudData(); }
  catch (e) { console.error('Firestore:', e); setSyncState('error'); }
  enterApp();
}

function loginUser(user) {
  currentUser = user;
  DB.setObj('hs_session', user);
  enterApp();
}

function logout() {
  const wasOnline = ONLINE;
  currentUser = null;
  localStorage.removeItem('hs_session');
  document.getElementById('syncBadge').style.display = 'none';
  document.getElementById('loginEmail').value = '';
  document.getElementById('loginPassword').value = '';
  clearMessages();
  if (wasOnline) fbAuth.signOut();
  goTo('login');
}

function userKey(suffix) {
  return `hs_${currentUser.uid || currentUser.email}_${suffix}`;
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
}

function updateSidebars() {
  const n = currentUser.name;
  const ini = getInitials(n);
  ['dashAvatar','tareasAvatar','gastosAvatar','comprasAvatar','calAvatar'].forEach(id => {
    const el = document.getElementById(id); if(el) el.textContent = ini;
  });
  ['dashName','tareasName','gastosName','comprasName','calName'].forEach(id => {
    const el = document.getElementById(id); if(el) el.textContent = n;
  });
}

function enterApp() {
  updateSidebars();
  if (ONLINE) document.getElementById('syncBadge').style.display = 'flex';
  goTo('dashboard');
  renderDashboard();
}

// ========== NAVEGACIÓN ==========
function goTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
  // Actualizar nav activo
  document.querySelectorAll('.nav-item').forEach(ni => ni.classList.remove('active'));
  if(id === 'login') return;
  const actual = document.querySelector('#' + id + ' .nav-item[onclick="goTo(\'' + id + '\')"]');
  if(actual) {
    actual.classList.add('active');
    try { actual.scrollIntoView({ inline: 'center', block: 'nearest' }); } catch(e) {}
  }
  if(id === 'dashboard') renderDashboard();
  if(id === 'tareas') renderTareas();
  if(id === 'gastos') renderGastos();
  if(id === 'compras') renderCompras();
  if(id === 'calendario') renderCalendario();
}

// ========== MODAL UTILS ==========
function openModal(id) {
  document.getElementById(id).classList.add('open');
  // Setear fecha de hoy por defecto
  const today = new Date().toISOString().slice(0,10);
  ['tareaFecha','gastoFecha','eventoFecha'].forEach(fid => {
    const el = document.getElementById(fid); if(el) el.value = today;
  });
}
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(mo => {
  mo.addEventListener('click', e => { if(e.target === mo) mo.classList.remove('open'); });
});

// ========== DASHBOARD ==========
function renderDashboard() {
  if(!currentUser) return;
  const tareas = DB.get(userKey('tareas'));
  const gastos = DB.get(userKey('gastos'));
  const compras = DB.get(userKey('compras'));

  const done = tareas.filter(t => t.done).length;
  const pend = tareas.filter(t => !t.done).length;
  const gastosMes = gastos.filter(g => g.tipo === 'gasto').reduce((s,g) => s + parseFloat(g.monto), 0);
  const puntos = done * 10 + compras.filter(c=>c.done).length * 5;

  document.getElementById('statTareasDone').textContent = done;
  document.getElementById('statTareasPend').textContent = pend;
  document.getElementById('statGastos').textContent = '$' + gastosMes.toFixed(0);
  document.getElementById('statPuntos').textContent = puntos;
  document.getElementById('dashPuntos').textContent = puntos;

  const urgentes = tareas.filter(t => !t.done && t.prioridad === 'alta').length;
  document.getElementById('statTareasDoneSub').textContent = done > 0 ? `↑ ${done} en total` : '';
  document.getElementById('statTareasPendSub').textContent = urgentes > 0 ? `↓ ${urgentes} urgentes` : '';

  // Saludos
  const hora = new Date().getHours();
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';
  const firstName = currentUser.name.split(' ')[0];
  document.getElementById('dashGreeting').textContent = `${saludo}, ${firstName}`;

  const hoy = new Date();
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  const dias = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  document.getElementById('dashSubtitle').textContent = `${dias[hoy.getDay()]}, ${hoy.getDate()} de ${meses[hoy.getMonth()]} de ${hoy.getFullYear()} · ${pend} tarea${pend !== 1 ? 's' : ''} pendiente${pend !== 1 ? 's' : ''}`;

  // Tareas recientes
  const listaDiv = document.getElementById('dashTareasList');
  const recientes = tareas.slice(-5).reverse();
  if(recientes.length === 0) {
    listaDiv.innerHTML = '<div class="empty-state"><div class="empty-icon">' + ic('tasks') + '</div><p>No hay tareas aún. ¡Agrega tu primera tarea!</p></div>';
  } else {
    listaDiv.innerHTML = recientes.map(t => `
      <div class="task-item">
        <div class="task-check ${t.done?'done':''}" onclick="toggleTareaFromDash('${t.id}')">${t.done?ic('check'):''}</div>
        <div class="task-text ${t.done?'done':''}">${escHtml(t.nombre)}</div>
        <div class="badge ${t.prioridad}">${t.prioridad}</div>
      </div>`).join('');
  }

  // Gastos recientes
  const gastosDiv = document.getElementById('dashGastosList');
  const recGastos = gastos.slice(-4).reverse();
  if(recGastos.length === 0) {
    gastosDiv.innerHTML = '<div class="empty-state"><div class="empty-icon">' + ic('wallet') + '</div><p>Sin movimientos aún.</p></div>';
  } else {
    gastosDiv.innerHTML = recGastos.map(g => `
      <div class="gasto-item">
        <div class="gasto-icon" style="background:${g.tipo==='gasto'?'#fde8e8':'#e8f5ee'}">${catIcon(g.categoria)}</div>
        <div class="gasto-info"><div class="gasto-name">${escHtml(g.desc)}</div><div class="gasto-date">${formatDate(g.fecha)}</div></div>
        <div class="gasto-amount ${g.tipo==='gasto'?'neg':'pos'}">${g.tipo==='gasto'?'-':'+'}$${parseFloat(g.monto).toFixed(0)}</div>
      </div>`).join('');
  }

  // Badges
  const badges = [
    { id:'badge1', cond: done >= 1 },
    { id:'badge2', cond: done >= 5 },
    { id:'badge3', cond: gastosMes > 0 },
    { id:'badge4', cond: done >= 10 },
    { id:'badge5', cond: compras.length > 0 },
  ];
  badges.forEach(b => {
    const el = document.getElementById(b.id);
    if(el) el.className = 'badge-item' + (b.cond ? ' earned' : '');
  });
}

function toggleTareaFromDash(id) {
  const tareas = DB.get(userKey('tareas'));
  const t = tareas.find(x => x.id === id);
  if(t) { t.done = !t.done; DB.set(userKey('tareas'), tareas); renderDashboard(); }
}

// ========== TAREAS ==========
let tareaFilter = 'todas';

function renderTareas(filter) {
  if(filter) tareaFilter = filter;
  const tareas = DB.get(userKey('tareas'));
  let filtered = tareas;
  if(tareaFilter === 'pendientes') filtered = tareas.filter(t => !t.done);
  else if(tareaFilter === 'completadas') filtered = tareas.filter(t => t.done);
  else if(tareaFilter === 'alta') filtered = tareas.filter(t => t.prioridad === 'alta' && !t.done);

  const div = document.getElementById('tareasListMain');
  if(filtered.length === 0) {
    div.innerHTML = '<div class="empty-state"><div class="empty-icon">' + ic('tasks') + '</div><p>Sin tareas en esta categoría.<br>¡Agrega una nueva tarea!</p></div>';
    return;
  }
  div.innerHTML = filtered.map(t => `
    <div class="task-card" style="${t.prioridad==='alta'?'border-left:3px solid var(--danger)':''}">
      <div class="task-check-box ${t.done?'done':''}" onclick="toggleTarea('${t.id}')">${t.done?ic('check'):''}</div>
      <div class="task-info">
        <div class="task-name" style="${t.done?'text-decoration:line-through;color:var(--muted)':''}">${escHtml(t.nombre)}</div>
        <div class="task-meta">${ic('calendar')} ${formatDate(t.fecha)} · ${ic('repeat')} ${t.repeticion !== 'ninguna' ? cap(t.repeticion) : 'Sin repetición'} · ${t.done?'Completada':'Pendiente'}</div>
      </div>
      <div class="badge ${t.prioridad}">${cap(t.prioridad)}</div>
      <div class="task-actions">
        <button class="icon-btn" onclick="editTarea('${t.id}')">${ic('edit')}</button>
        <button class="icon-btn" onclick="deleteTarea('${t.id}')">${ic('trash')}</button>
      </div>
    </div>`).join('');
}

function filterTareas(f, btn) {
  document.querySelectorAll('#tareas .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderTareas(f);
}

function saveTarea() {
  const nombre = document.getElementById('tareaName').value.trim();
  const prioridad = document.getElementById('tareaPrioridad').value;
  const fecha = document.getElementById('tareaFecha').value;
  const repeticion = document.getElementById('tareaRepeticion').value;
  const editId = document.getElementById('tareaEditId').value;
  if(!nombre) return alert('Escribe el nombre de la tarea.');

  const tareas = DB.get(userKey('tareas'));
  if(editId) {
    const t = tareas.find(x => x.id === editId);
    if(t) { t.nombre = nombre; t.prioridad = prioridad; t.fecha = fecha; t.repeticion = repeticion; }
  } else {
    tareas.push({ id: uid(), nombre, prioridad, fecha, repeticion, done: false, createdAt: new Date().toISOString() });
  }
  DB.set(userKey('tareas'), tareas);
  closeModal('modalTarea');
  document.getElementById('tareaName').value = '';
  document.getElementById('tareaEditId').value = '';
  renderTareas();
}

function toggleTarea(id) {
  const tareas = DB.get(userKey('tareas'));
  const t = tareas.find(x => x.id === id);
  if(t) { t.done = !t.done; DB.set(userKey('tareas'), tareas); renderTareas(); }
}

function editTarea(id) {
  const tareas = DB.get(userKey('tareas'));
  const t = tareas.find(x => x.id === id);
  if(!t) return;
  document.getElementById('tareaName').value = t.nombre;
  document.getElementById('tareaPrioridad').value = t.prioridad;
  document.getElementById('tareaFecha').value = t.fecha;
  document.getElementById('tareaRepeticion').value = t.repeticion;
  document.getElementById('tareaEditId').value = t.id;
  openModal('modalTarea');
  document.querySelector('#modalTarea h3').textContent = 'Editar Tarea';
}

function deleteTarea(id) {
  if(!confirm('¿Eliminar esta tarea?')) return;
  const tareas = DB.get(userKey('tareas')).filter(t => t.id !== id);
  DB.set(userKey('tareas'), tareas);
  renderTareas();
}

// ========== GASTOS ==========
function renderGastos() {
  const gastos = DB.get(userKey('gastos'));
  const totalG = gastos.filter(g => g.tipo === 'gasto').reduce((s,g) => s + parseFloat(g.monto), 0);
  const totalI = gastos.filter(g => g.tipo === 'ingreso').reduce((s,g) => s + parseFloat(g.monto), 0);
  document.getElementById('totalGastos').textContent = '$' + totalG.toFixed(0);
  document.getElementById('totalIngresos').textContent = '$' + totalI.toFixed(0);
  document.getElementById('balance').textContent = '$' + (totalI - totalG).toFixed(0);

  const div = document.getElementById('gastosListMain');
  if(gastos.length === 0) {
    div.innerHTML = '<div class="empty-state"><div class="empty-icon">' + ic('wallet') + '</div><p>Sin movimientos aún. ¡Registra tu primer gasto o ingreso!</p></div>';
  } else {
    div.innerHTML = gastos.slice().reverse().map(g => `
      <div class="gasto-item">
        <div class="gasto-icon" style="background:${g.tipo==='gasto'?'#fde8e8':'#e8f5ee'}">${catIcon(g.categoria)}</div>
        <div class="gasto-info"><div class="gasto-name">${escHtml(g.desc)}</div><div class="gasto-date">${formatDate(g.fecha)}</div></div>
        <div class="gasto-amount ${g.tipo==='gasto'?'neg':'pos'}">${g.tipo==='gasto'?'-':'+'}$${parseFloat(g.monto).toFixed(0)}</div>
        <button class="icon-btn" onclick="deleteGasto('${g.id}')" title="Eliminar">${ic('trash')}</button>
      </div>`).join('');
  }

  // Donut chart
  const gastosSolo = gastos.filter(g => g.tipo === 'gasto');
  const cats = {};
  gastosSolo.forEach(g => { cats[g.categoria] = (cats[g.categoria] || 0) + parseFloat(g.monto); });
  const total = Object.values(cats).reduce((s,v) => s+v, 0);
  const colors = ['var(--accent)','var(--warn)','var(--info)','var(--accent3)','#E63946','#9B5DE5','#F15BB5','#00BBF9'];
  const entries = Object.entries(cats);
  if(entries.length === 0) {
    document.getElementById('donutChart').style.background = 'conic-gradient(#ddd 0% 100%)';
    document.getElementById('gastosLegend').innerHTML = '<p style="color:var(--muted);font-size:13px;text-align:center">Sin datos de gastos</p>';
  } else {
    let grad = '', pct = 0;
    entries.forEach(([cat, val], i) => {
      const share = (val / total * 100);
      grad += `${colors[i%colors.length]} ${pct.toFixed(1)}% ${(pct+share).toFixed(1)}%, `;
      pct += share;
    });
    grad = grad.slice(0,-2);
    document.getElementById('donutChart').style.background = `conic-gradient(${grad})`;
    document.getElementById('gastosLegend').innerHTML = entries.map(([cat,val],i) => `
      <div class="legend-item"><div class="legend-dot" style="background:${colors[i%colors.length]}"></div>${cat}<span>${(val/total*100).toFixed(0)}%</span></div>`).join('');
  }
}

function saveGasto() {
  const tipo = document.getElementById('gastoTipo').value;
  const desc = document.getElementById('gastoDesc').value.trim();
  const monto = parseFloat(document.getElementById('gastoMonto').value);
  const categoria = document.getElementById('gastoCategoria').value;
  const fecha = document.getElementById('gastoFecha').value;
  if(!desc || isNaN(monto) || monto <= 0) return alert('Completa todos los campos correctamente.');
  const gastos = DB.get(userKey('gastos'));
  gastos.push({ id: uid(), tipo, desc, monto, categoria, fecha, createdAt: new Date().toISOString() });
  DB.set(userKey('gastos'), gastos);
  closeModal('modalGasto');
  document.getElementById('gastoDesc').value = '';
  document.getElementById('gastoMonto').value = '';
  renderGastos();
}

function deleteGasto(id) {
  if(!confirm('¿Eliminar este movimiento?')) return;
  DB.set(userKey('gastos'), DB.get(userKey('gastos')).filter(g => g.id !== id));
  renderGastos();
}

// ========== COMPRAS ==========
let compraFilter = 'personal';

function renderCompras(filter) {
  if(filter) compraFilter = filter;
  const compras = DB.get(userKey('compras')).filter(c => c.tipo === compraFilter);
  const cats = {};
  compras.forEach(c => {
    if(!cats[c.categoria]) cats[c.categoria] = [];
    cats[c.categoria].push(c);
  });

  const grid = document.getElementById('comprasGrid');
  if(compras.length === 0) {
    grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><div class="empty-icon">' + ic('cart') + '</div><p>No hay productos en esta lista.<br>¡Agrega tu primer producto!</p></div>';
    return;
  }

  grid.innerHTML = Object.entries(cats).map(([cat, items]) => `
    <div class="card">
      <div class="compra-cat-header">
        <div class="compra-cat-title">${ic('tag')} ${cat}</div>
        <span style="font-size:12px;color:var(--muted)">${items.filter(i=>i.done).length}/${items.length}</span>
      </div>
      ${items.map(item => `
        <div class="compra-item">
          <div class="compra-check ${item.done?'done':''}" onclick="toggleCompra('${item.id}')">${item.done?ic('check'):''}</div>
          <div class="compra-name ${item.done?'done':''}">${escHtml(item.nombre)}</div>
          <div class="compra-qty">${escHtml(item.qty)}</div>
          <button class="icon-btn" onclick="deleteCompra('${item.id}')" style="border:none;background:none;cursor:pointer;font-size:14px;color:var(--muted)">${ic('x')}</button>
        </div>`).join('')}
    </div>`).join('');
}

function filterCompras(f, btn) {
  document.querySelectorAll('#compras .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCompras(f);
}

function saveCompra() {
  const nombre = document.getElementById('compraNombre').value.trim();
  const qty = document.getElementById('compraQty').value.trim();
  const categoria = document.getElementById('compraCategoria').value;
  const tipo = document.getElementById('compraTipo').value;
  if(!nombre) return alert('Escribe el nombre del producto.');
  const compras = DB.get(userKey('compras'));
  compras.push({ id: uid(), nombre, qty: qty||'x1', categoria, tipo, done: false, createdAt: new Date().toISOString() });
  DB.set(userKey('compras'), compras);
  closeModal('modalCompra');
  document.getElementById('compraNombre').value = '';
  document.getElementById('compraQty').value = '';
  renderCompras();
}

function toggleCompra(id) {
  const compras = DB.get(userKey('compras'));
  const c = compras.find(x => x.id === id);
  if(c) { c.done = !c.done; DB.set(userKey('compras'), compras); renderCompras(); }
}

function deleteCompra(id) {
  DB.set(userKey('compras'), DB.get(userKey('compras')).filter(c => c.id !== id));
  renderCompras();
}

// ========== CALENDARIO ==========
let calYear = 2026, calMonth = 4; // Mayo 2026 (0-indexed)

function renderCalendario() {
  renderCal();
  renderEventList();
}

function changeMonth(dir) {
  calMonth += dir;
  if(calMonth < 0) { calMonth = 11; calYear--; }
  if(calMonth > 11) { calMonth = 0; calYear++; }
  renderCal();
  renderEventList();
}

function renderCal() {
  const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  document.getElementById('calMonthLabel').textContent = `${meses[calMonth]} ${calYear}`;
  const eventos = DB.get(userKey('eventos'));
  const eventDays = new Set(eventos.filter(e => {
    const d = new Date(e.fecha + 'T00:00:00');
    return d.getFullYear() === calYear && d.getMonth() === calMonth;
  }).map(e => new Date(e.fecha + 'T00:00:00').getDate()));

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth+1, 0).getDate();
  const daysInPrev = new Date(calYear, calMonth, 0).getDate();
  const today = new Date();
  const isToday = (d) => today.getFullYear()===calYear && today.getMonth()===calMonth && today.getDate()===d;

  let html = '';
  for(let i = 0; i < firstDay; i++) {
    html += `<div class="cal-day other-month">${daysInPrev - firstDay + i + 1}</div>`;
  }
  for(let d = 1; d <= daysInMonth; d++) {
    const hasEv = eventDays.has(d);
    html += `<div class="cal-day ${isToday(d)?'today':''} ${hasEv?'has-event':''}" onclick="selectCalDay(${d})">${d}</div>`;
  }
  document.getElementById('calDays').innerHTML = html;
}

function selectCalDay(day) {
  const fecha = `${calYear}-${String(calMonth+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  document.getElementById('eventoFecha').value = fecha;
  renderEventList(fecha);
}

function renderEventList(fechaFiltro) {
  const eventos = DB.get(userKey('eventos'));
  let list = eventos;
  if(fechaFiltro) {
    list = eventos.filter(e => e.fecha === fechaFiltro);
  } else {
    // Mostrar eventos del mes actual
    list = eventos.filter(e => {
      const d = new Date(e.fecha + 'T00:00:00');
      return d.getFullYear() === calYear && d.getMonth() === calMonth;
    }).sort((a,b) => a.fecha.localeCompare(b.fecha));
  }

  const div = document.getElementById('calEventList');
  if(list.length === 0) {
    div.innerHTML = '<p style="color:var(--muted);font-size:13px">Sin recordatorios este mes.</p>';
    return;
  }
  div.innerHTML = list.map(e => `
    <div class="event-item ${e.tipo !== 'normal' ? e.tipo : ''}">
      <div>
        <div class="event-time">${ic('calendar')} ${formatDate(e.fecha)}${e.hora?' · '+ic('clock')+' '+e.hora:''}</div>
        <div class="event-name">${escHtml(e.titulo)}</div>
      </div>
      <button onclick="deleteEvento('${e.id}')" style="background:none;border:none;cursor:pointer;color:var(--muted);font-size:14px">${ic('x')}</button>
    </div>`).join('');
}

function saveEvento() {
  const titulo = document.getElementById('eventoTitulo').value.trim();
  const fecha = document.getElementById('eventoFecha').value;
  const hora = document.getElementById('eventoHora').value;
  const tipo = document.getElementById('eventoTipo').value;
  if(!titulo || !fecha) return alert('Escribe el título y la fecha.');
  const eventos = DB.get(userKey('eventos'));
  eventos.push({ id: uid(), titulo, fecha, hora, tipo, createdAt: new Date().toISOString() });
  DB.set(userKey('eventos'), eventos);
  closeModal('modalEvento');
  document.getElementById('eventoTitulo').value = '';
  document.getElementById('eventoHora').value = '';
  renderCal();
  renderEventList();
}

function deleteEvento(id) {
  DB.set(userKey('eventos'), DB.get(userKey('eventos')).filter(e => e.id !== id));
  renderCal();
  renderEventList();
}

// ========== UTILS ==========
function uid() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
function escHtml(s) { const d = document.createElement('div'); d.textContent = s||''; return d.innerHTML; }
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }
function formatDate(fecha) {
  if(!fecha) return '';
  const d = new Date(fecha + 'T00:00:00');
  const meses = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
  return `${d.getDate()} ${meses[d.getMonth()]} ${d.getFullYear()}`;
}
function catIcon(cat) {
  const icons = { Alimentos:'cart', Renta:'home', Transporte:'truck', Servicios:'zap', Salud:'heart', Entretenimiento:'film', Sueldo:'briefcase', Otro:'package' };
  return ic(icons[cat] || 'package');
}

// ========== INICIO ==========
window.addEventListener('DOMContentLoaded', () => {
  // Enter para enviar
  ['loginEmail', 'loginPassword', 'regName', 'regPassword2'].forEach(id => {
    document.getElementById(id).addEventListener('keydown', e => { if (e.key === 'Enter') handleLogin(); });
  });

  if (ONLINE) {
    const splash = document.getElementById('splash');
    splash.style.display = 'flex';
    fbAuth.onAuthStateChanged(async user => {
      if (registering) return;
      if (user) { await onUser(user); }
      else { currentUser = null; goTo('login'); }
      splash.style.display = 'none';
    });
  } else {
    const session = DB.getObj('hs_session');
    if (session && session.email) {
      currentUser = session;
      updateSidebars();
      const users = getUsers();
      if (users[session.email] || session.email === 'demo@google.com') enterApp();
    }
  }
});

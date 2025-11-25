/* main.js — lógica del simulador (TODOS los comandos son SIMULADOS).
   Pega este código en script llamado main.js en SPCK / Acode.
*/

/* ------- Matrix background ------- */
const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');
function fitCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
fitCanvas();
window.addEventListener('resize', fitCanvas);

const letters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const fontSize = 14;
let columns = Math.floor(window.innerWidth / fontSize);
let drops = new Array(columns).fill(1);

function drawMatrix(){
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = '#00ff66';
  ctx.font = fontSize + 'px monospace';
  for(let i=0;i<drops.length;i++){
    const text = letters.charAt(Math.floor(Math.random()*letters.length));
    ctx.fillText(text, i*fontSize, drops[i]*fontSize);
    if(drops[i]*fontSize > canvas.height && Math.random() > 0.98) drops[i]=0;
    drops[i]++;
  }
}
setInterval(drawMatrix, 40);

/* ------- UI elements ------- */
const terminal = document.getElementById('terminal');
const cmdInput = document.getElementById('cmdInput');
const runBtn = document.getElementById('runBtn');
const quickBtns = document.querySelectorAll('.quick-btn');

const uaEl = document.getElementById('ua');
const screenEl = document.getElementById('screen');
const langEl = document.getElementById('lang');
const netEl = document.getElementById('net');
const batEl = document.getElementById('bat');
const pointsEl = document.getElementById('points');
const lastEl = document.getElementById('last');

/* device info (some simulated if API not available) */
uaEl.textContent = navigator.userAgent;
screenEl.textContent = `${window.innerWidth}x${window.innerHeight}`;
langEl.textContent = navigator.language || 'N/D';
netEl.textContent = navigator.onLine ? 'Conectado' : 'Sin conexión';
if(navigator.getBattery){
  navigator.getBattery().then(b=>{ batEl.textContent = Math.round(b.level*100) + '%' });
} else batEl.textContent = 'N/D';

/* points */
let points = 0;
function addPoints(n){
  points += n; pointsEl.textContent = points;
}

/* print helpers */
function appendLine(txt, cls){
  const d = document.createElement('div');
  d.className = 'line' + (cls?(' '+cls):'');
  d.textContent = txt;
  terminal.appendChild(d);
  terminal.scrollTop = terminal.scrollHeight;
}

/* ------- Commands (SIMULATED) ------- */
const commands = {
  help() {
    return [
      'COMANDOS DISPONIBLES (simulado):',
      'help            - muestra esta ayuda',
      'sysinfo         - información del sistema (simulado)',
      'device          - datos del dispositivo',
      'scan            - escaneo de red simulado',
      'ports           - lista de puertos simulados',
      'brute           - simulación de fuerza bruta (falsa)',
      'crypto          - simulador de minero',
      'matrix          - spam matrix visual',
      'ping [host]     - ping simulado',
      'trace [host]    - traceroute simulado',
      'files           - muestra archivos ficticios',
      'logs            - muestra logs generados',
      'clear           - limpia la terminal',
      'theme [green|red|blue] - cambia color (visual)',
      '',
      'Todos los comandos son para simulación y aprendizaje.'
    ];
  },

  sysinfo() {
    return [
      'MatrixOS Sim v1.0',
      'Kernel: faux-kernel-0.1',
      'CPU: 8 virtual cores [simulado]',
      'RAM: 16 GB [simulado]',
      'GPU: QuantumSim 1.2 [simulado]'
    ];
  },

  device() {
    return [
      `UA: ${navigator.userAgent}`,
      `Pantalla: ${window.innerWidth}x${window.innerHeight}`,
      `Idioma: ${navigator.language || 'N/D'}`,
      `Conexión: ${navigator.onLine ? 'Online' : 'Offline'}`
    ];
  },

  scan() {
    // Simulated progressive output
    addPoints(5);
    appendLine('Iniciando escaneo de redes (simulado)...', 'ok');
    const hosts = ['192.168.0.10','192.168.0.22','192.168.0.35','192.168.0.99'];
    hosts.forEach((h,i)=>{
      setTimeout(()=> appendLine(`Host ${h} — estado: RESPONDE — servicios: ssh,http`,'ok'), 500 + i*450);
    });
    return null; // because we push asynchronously
  },

  ports() {
    addPoints(2);
    return [
      'Puertos comunes (simulado):',
      '22/tcp  OPEN',
      '80/tcp  OPEN',
      '443/tcp OPEN',
      '8080/tcp CLOSED'
    ];
  },

  brute() {
    appendLine('Simulación: inicia fuerza bruta (NO REAL). Esto es solo visual.', 'warn');
    let progress = 0;
    const id = setInterval(()=>{
      progress += Math.floor(Math.random()*12);
      if(progress >= 100){ progress = 100; appendLine('Fuerza bruta finalizada — resultado: hash débil detectado (simulado).', 'ok'); addPoints(12); clearInterval(id); }
      else appendLine(`Brute progress: ${progress}%`);
    }, 350);
    return null;
  },

  crypto() {
    appendLine('Minería simulada activada — Hashrate: ' + (Math.floor(Math.random()*500)+100) + ' H/s', 'ok');
    addPoints(3);
    return null;
  },

  matrix() {
    // brief spam to terminal to mimic matrix
    for(let i=0;i<30;i++){
      setTimeout(()=> appendLine('█▓▒░█▓▒░█▓▒░', 'ok'), i*40);
    }
    return null;
  },

  ping(args) {
    const host = args || '192.168.0.1';
    appendLine(`Ping a ${host} (simulado) ...`, 'ok');
    setTimeout(()=> appendLine(`rta= ${Math.floor(Math.random()*30)+1} ms`,'ok'), 500);
    addPoints(1);
    return null;
  },

  trace(args) {
    const host = args || 'example.com';
    appendLine(`Traceroute a ${host} (simulado):`,'ok');
    const hops = ['192.168.0.1','10.0.0.1','172.16.0.1','93.184.216.34'];
    hops.forEach((h,i)=> setTimeout(()=> appendLine(`${i+1}  ${h}  ${Math.floor(Math.random()*60)+1} ms`,'ok'), 400 + i*250));
    addPoints(2);
    return null;
  },

  files() {
    return [
      'Archivos (ficticios):',
      '/data/config.db',
      '/data/keys.pem',
      '/backup/archive-2025.tar'
    ];
  },

  logs() {
    const now = new Date();
    return [
      `[${now.toISOString()}] system: init (simulado)`,
      `[${now.toISOString()}] auth: login failed for user guest`,
      `[${now.toISOString()}] app: heartbeat OK`
    ];
  },

  clear() {
    terminal.innerHTML = '';
    return null;
  },

  theme(args) {
    const color = (args || 'green').toLowerCase();
    if(color === 'red'){
      document.documentElement.style.setProperty('--neon','#ff4d4d');
    } else if(color === 'blue'){
      document.documentElement.style.setProperty('--neon','#66b3ff');
    } else {
      document.documentElement.style.setProperty('--neon','#00ff66');
    }
    appendLine(`Tema cambiado a ${color}`, 'ok');
    return null;
  }
};

/* ------- input handling ------- */
function runCommand(raw){
  if(!raw) return;
  const parts = raw.trim().split(' ');
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1).join(' ');
  lastEl.textContent = cmd;
  addPoints(0); // refresh UI
  if(commands[cmd]){
    const res = commands[cmd](args);
    if(Array.isArray(res)){
      res.forEach(r => appendLine(r));
    } else if(typeof res === 'string'){
      appendLine(res);
    } // else async output already queued
  } else {
    appendLine(`Comando desconocido: ${cmd}`, 'err');
  }
}

/* ------- UI events ------- */
runBtn.addEventListener('click', ()=>{ runCommand(cmdInput.value); cmdInput.value=''; });
cmdInput.addEventListener('keydown', e=>{ if(e.key === 'Enter'){ runCommand(cmdInput.value); cmdInput.value=''; }});
quickBtns.forEach(b => b.addEventListener('click', ()=>{ runCommand(b.dataset.cmd); }));

/* init welcome */
appendLine('=== Hacker Matrix Simulator (SIMULADO) ===', 'ok');
appendLine('Escribe "help" para empezar.', 'ok');
pointsEl.textContent = points;
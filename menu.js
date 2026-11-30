function inicializarMenuGlobal(rutaBase = "") {
  const menuHTML = `
    <button id="boton-menu-hamburguesa" class="btn-menu-toggle" onclick="alternarMenu()">☰</button>

    <div id="menu-lateral" class="menu-desplegable">
      <button onclick="window.location.href='${rutaBase}index.html'">🏠 Inicio</button>
      <button onclick="window.location.href='${rutaBase}levels/index.html'">📜 Lista</button>
      <button onclick="window.location.href='${rutaBase}players/index.html'">🏆 Jugadores</button>
      <button onclick="window.location.href='${rutaBase}fraka-mes/index.html'">👑 Fraka del Mes</button>
      <button onclick="window.location.href='${rutaBase}carrera/index.html'">⚡ Carrera en Nivel</button>
      <button onclick="window.location.href='${rutaBase}reglas/index.html'">📜 Reglas</button>
      <button onclick="window.location.href='${rutaBase}frkmod/index.html'" style="border-color: rgba(56, 189, 248, 0.5); color: #38bdf8;">🛡️ Panel Mods</button>

      <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 6px 0;">

      <button id="btn-discord-login" onclick="iniciarSesionDiscord()" style="background: #5865F2; border-color: #7289da;">
        🎮 Iniciar sesión con Discord
      </button>
    </div>
  `;

  document.body.insertAdjacentHTML("afterbegin", menuHTML);
}

function alternarMenu() {
  const menu = document.getElementById("menu-lateral");
  menu.classList.toggle("abierto");
}

function iniciarSesionDiscord() {
  alert("Próximamente: Inicio de sesión con Discord para verificar tu cuenta del Frakaclan.");
}

// Función global para calcular puntos según el Top (Top 1 = 350 pts, Top 2 = 310 pts, etc.)
function calcularPuntosPorTop(index) {
  if (index === 0) return 350;
  if (index === 1) return 310;
  if (index === 2) return 275;
  if (index === 3) return 245;
  if (index === 4) return 220;
  const puntos = Math.round(200 * Math.pow(0.92, index - 4));
  return Math.max(puntos, 10);
}

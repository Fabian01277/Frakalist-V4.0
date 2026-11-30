function inicializarMenuGlobal(rutaBase = "") {
  const estilosMenu = `
    <style>
      .frk-btn-hamburguesa {
        position: fixed;
        top: 15px;
        left: 15px;
        z-index: 1001;
        background: rgba(20, 12, 12, 0.85);
        color: white;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 18px;
        cursor: pointer;
        backdrop-filter: blur(8px);
        transition: 0.2s;
      }
      .frk-btn-hamburguesa:hover {
        background: rgba(45, 25, 25, 0.95);
        border-color: rgba(255, 255, 255, 0.5);
      }
      .frk-panel-lateral {
        position: fixed;
        top: 68px;
        left: 15px;
        width: 225px;
        z-index: 1000;
        background: rgba(18, 10, 10, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 16px;
        padding: 12px;
        display: none;
        flex-direction: column;
        gap: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(12px);
      }
      .frk-panel-lateral.abierto {
        display: flex;
      }
      .frk-panel-lateral button {
        width: 100%;
        text-align: left;
        background: rgba(255, 255, 255, 0.06);
        color: white;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 10px;
        padding: 11px 14px;
        font-family: 'Science Gothic', sans-serif;
        font-size: 14px;
        cursor: pointer;
        margin: 0;
        transition: 0.2s;
      }
      .frk-panel-lateral button:hover {
        background: rgba(255, 255, 255, 0.16);
        transform: translateX(3px);
      }
      .frk-panel-lateral .frk-btn-mod {
        background: rgba(14, 165, 233, 0.15);
        border-color: rgba(56, 189, 248, 0.45);
        color: #7dd3fc;
      }
      .frk-panel-lateral .frk-btn-mod:hover {
        background: rgba(14, 165, 233, 0.3);
      }
      .frk-panel-lateral .frk-btn-discord {
        background: #5865F2;
        border-color: #7289da;
        text-align: center;
        font-weight: bold;
      }
      .frk-panel-lateral .frk-btn-discord:hover {
        background: #4752c4;
        transform: none;
      }
    </style>
  `;

  const menuHTML = `
    ${estilosMenu}
    <button id="boton-menu-hamburguesa" class="frk-btn-hamburguesa" onclick="alternarMenu()">☰</button>

    <div id="menu-lateral" class="frk-panel-lateral">
      <button onclick="window.location.href='${rutaBase}index.html'">🏠 Inicio</button>
      <button onclick="window.location.href='${rutaBase}levels/index.html'">📜 Lista</button>
      <button onclick="window.location.href='${rutaBase}players/index.html'">🏆 Jugadores</button>
      <button onclick="window.location.href='${rutaBase}fraka-mes/index.html'">👑 Fraka del Mes</button>
      <button onclick="window.location.href='${rutaBase}carrera/index.html'">⚡ Carrera en Nivel</button>
      <button onclick="window.location.href='${rutaBase}reglas/index.html'">📜 Reglas</button>
      <button class="frk-btn-mod" onclick="window.location.href='${rutaBase}frkmod/index.html'">🛡️ Panel Mods</button>

      <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.18); margin: 4px 0;">

      <button id="btn-discord-login" class="frk-btn-discord" onclick="iniciarSesionDiscord()">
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

function calcularPuntosPorTop(index) {
  if (index === 0) return 350;
  if (index === 1) return 310;
  if (index === 2) return 275;
  if (index === 3) return 245;
  if (index === 4) return 220;
  const puntos = Math.round(200 * Math.pow(0.92, index - 4));
  return Math.max(puntos, 10);
}

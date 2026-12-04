// =========================================================
// CONFIGURACIÓN DE DISCORD OAUTH2 Y ROLES DEL FRAKACLAN
// =========================================================
const DISCORD_CONFIG = {
  clientId: "1578233690629341196",
  guildId: "1495615285905068042",
  redirectUri: "https://fabian01277.github.io/Frakalist-V4.0/",
  roles: {
    owner: "1495641235472384140",  // Fraka Owner (Líderes)
    helper: "1495642094734413824", // Fraka Helper
    vip: "1495643456326860850"     // Fraka VIP
  }
};

function iniciarSesionDiscord() {
  const scopes = encodeURIComponent("identify guilds.members.read");
  const redirect = encodeURIComponent(DISCORD_CONFIG.redirectUri);
  const url = `https://discord.com/api/oauth2/authorize?client_id=${DISCORD_CONFIG.clientId}&redirect_uri=${redirect}&response_type=token&scope=${scopes}`; window.location.href = url; }  function cerrarSesionDiscord() { localStorage.removeItem("fraka_discord_session"); window.location.reload(); }  async function verificarCallbackDiscord() { const hash = window.location.hash; if (!hash \vert{}\vert{} !hash.includes("access_token=")) return;  const params = new URLSearchParams(hash.substring(1)); const accessToken = params.get("access_token"); if (!accessToken) return;  // Limpia el token de la URL por seguridad history.replaceState(null, "", window.location.pathname + window.location.search);  try { const userRes = await fetch("https://discord.com/api/users/@me", { headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!userRes.ok) return;
    const userData = await userRes.json();

    let userRoles = [];
    const memberRes = await fetch(`https://discord.com/api/users/@me/guilds/${DISCORD_CONFIG.guildId}/member`, { headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (memberRes.ok) {
      const memberData = await memberRes.json();
      userRoles = memberData.roles || [];
    }

    const avatarUrl = userData.avatar
      ? `https://cdn.discordapp.com/avatars/${userData.id}/${userData.avatar}.png`
      : `https://cdn.discordapp.com/embed/avatars/0.png`;

    const sesion = {
      id: userData.id,
      username: userData.global_name || userData.username,
      avatar: avatarUrl,
      isOwner: userRoles.includes(DISCORD_CONFIG.roles.owner),
      isHelper: userRoles.includes(DISCORD_CONFIG.roles.helper),
      isVip: userRoles.includes(DISCORD_CONFIG.roles.vip)
    };

    localStorage.setItem("fraka_discord_session", JSON.stringify(sesion));
  } catch (error) {
    console.error("Error al autenticar con Discord:", error);
  }
}

function obtenerSesionDiscord() {
  try {
    const raw = localStorage.getItem("fraka_discord_session");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// =========================================================
// MENÚ GLOBAL (CON TUS CLASES Y ESTILOS ORIGINALES)
// =========================================================
async function inicializarMenuGlobal(rutaBase = "") {
  await verificarCallbackDiscord();
  const sesion = obtenerSesionDiscord();

  let etiquetaRol = "Miembro Fraka";
  let colorRol = "#94a3b8";
  if (sesion) {
    if (sesion.isOwner) {
      etiquetaRol = "👑 Fraka Owner";
      colorRol = "#fbbf24";
    } else if (sesion.isHelper) {
      etiquetaRol = "🛡️ Fraka Helper";
      colorRol = "#4ade80";
    } else if (sesion.isVip) {
      etiquetaRol = "⭐ Fraka VIP";
      colorRol = "#c084fc";
    }
  }

  // Botón Panel Mods: solo visible para Fraka Owner o Fraka Helper
  const botonModHTML = sesion && (sesion.isOwner || sesion.isHelper)
    ? `<button class="frk-btn-mod" onclick="window.location.href='${rutaBase}frkmod/index.html'">🛡️ Panel Mods</button>`
    : "";

  // Bloque inferior de sesión en el menú
  const bloqueDiscordHTML = sesion
    ? `
      <div style="display: flex; align-items: center; gap: 10px; padding: 8px; background: rgba(255,255,255,0.06); border-radius: 10px; text-align: left;">
        <img src="${sesion.avatar}" alt="${sesion.username}" style="width: 36px; height: 36px; border-radius: 50%; object-fit: cover; border: 1.5px solid ${colorRol};">
        <div style="overflow: hidden;">
          <div style="font-size: 13px; font-weight: bold; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${sesion.username}</div>
          <div style="font-size: 11px; font-weight: bold; color: ${colorRol};">${etiquetaRol}</div>
        </div>
      </div>
      <button style="color: #f87171; text-align: center;" onclick="cerrarSesionDiscord()">🚪 Cerrar sesión</button>
    `
    : `
      <button id="btn-discord-login" class="frk-btn-discord" onclick="iniciarSesionDiscord()">
        🎮 Iniciar sesión con Discord
      </button>
    `;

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
        border-color: rgba(

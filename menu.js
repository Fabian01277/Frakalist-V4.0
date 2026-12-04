const DISCORD_CONFIG = {
  clientId: "1578233690629341196",
  guildId: "1495615285905068042",
  redirectUri: "https://fabian01277.github.io/Frakalist-V4.0/",
  workerUrl: "https://fraka-vip.a-alexis-avila.workers.dev",
  roles: {
    owner: "1495641235472384140",
    helper: "1495642094734413824",
    vip: "1495643456326860850"
  }
};

function iniciarSesionDiscord() {
  const scopes = encodeURIComponent("identify guilds.members.read");
  const redirect = encodeURIComponent(DISCORD_CONFIG.redirectUri);
  window.location.href = "https://discord.com/api/oauth2/authorize?client_id=" + DISCORD_CONFIG.clientId + "&redirect_uri=" + redirect + "&response_type=token&scope=" + scopes;
}

function cerrarSesionDiscord() {
  localStorage.removeItem("fraka_discord_session");
  window.location.reload();
}

function obtenerSesionDiscord() {
  try {
    const raw = localStorage.getItem("fraka_discord_session");
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function procesarCallbackDiscord(callbackFinal) {
  const hash = window.location.hash;
  if (!hash || hash.indexOf("access_token=") === -1) {
    callbackFinal();
    return;
  }

  const params = new URLSearchParams(hash.substring(1));
  const accessToken = params.get("access_token");
  if (!accessToken) {
    callbackFinal();
    return;
  }

  history.replaceState(null, "", window.location.pathname + window.location.search);

  fetch("https://discord.com/api/users/@me", {
    headers: { Authorization: "Bearer " + accessToken }
  })
    .then(function(res) { return res.ok ? res.json() : null; })
    .then(function(userData) {
      if (!userData) {
        callbackFinal();
        return;
      }

      fetch("https://discord.com/api/users/@me/guilds/" + DISCORD_CONFIG.guildId + "/member", {
        headers: { Authorization: "Bearer " + accessToken }
      })
        .then(function(mRes) { return mRes.ok ? mRes.json() : null; })
        .then(function(memberData) {
          const userRoles = memberData && memberData.roles ? memberData.roles : [];
          const avatarUrl = userData.avatar
            ? "https://cdn.discordapp.com/avatars/" + userData.id + "/" + userData.avatar + ".png"
            : "https://cdn.discordapp.com/embed/avatars/0.png";

          const sesion = {
            id: userData.id,
            username: userData.global_name || userData.username,
            avatar: avatarUrl,
            accessToken: accessToken,
            isOwner: userRoles.includes(DISCORD_CONFIG.roles.owner),
            isHelper: userRoles.includes(DISCORD_CONFIG.roles.helper),
            isVip: userRoles.includes(DISCORD_CONFIG.roles.vip)
          };

          localStorage.setItem("fraka_discord_session", JSON.stringify(sesion));

          fetch(DISCORD_CONFIG.workerUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ accessToken: accessToken })
          }).catch(function() {});

          callbackFinal();
        })
        .catch(function() { callbackFinal(); });
    })
    .catch(function() { callbackFinal(); });
}

function inicializarMenuGlobal(rutaBase) {
  if (!rutaBase) rutaBase = "";

  procesarCallbackDiscord(function() {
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

    const botonModHTML = sesion && (sesion.isOwner || sesion.isHelper)
      ? '<button class="frk-btn-mod" onclick="window.location.href=\'' + rutaBase + 'frkmod/index.html\'">🛡️ Panel Mods</button>'
      : "";

    const bloqueDiscordHTML = sesion
      ? '<div style="display:flex;align-items:center;gap:10px;padding:8px;background:rgba(255,255,255,0.06);border-radius:10px;text-align:left;"><img src="' + sesion.avatar + '" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1.5px solid ' + colorRol + ';"><div style="overflow:hidden;"><div style="font-size:13px;font-weight:bold;color:white;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + sesion.username + '</div><div style="font-size:11px;font-weight:bold;color:' + colorRol + ';">' + etiquetaRol + '</div></div></div><button style="color:#f87171;text-align:center;" onclick="cerrarSesionDiscord()">🚪 Cerrar sesión</button>'
      : '<button id="btn-discord-login" class="frk-btn-discord" onclick="iniciarSesionDiscord()">🎮 Iniciar sesión con Discord</button>';

    const estilosMenu = '<style>.frk-btn-hamburguesa{position:fixed;top:15px;left:15px;z-index:1001;background:rgba(20,12,12,0.85);color:white;border:1px solid rgba(255,255,255,0.25);border-radius:10px;padding:10px 14px;font-size:18px;cursor:pointer;backdrop-filter:blur(8px);transition:0.2s}.frk-btn-hamburguesa:hover{background:rgba(45,25,25,0.95);border-color:rgba(255,255,255,0.5)}.frk-panel-lateral{position:fixed;top:68px;left:15px;width:225px;z-index:1000;background:rgba(18,10,10,0.92);border:1px solid rgba(255,255,255,0.2);border-radius:16px;padding:12px;display:none;flex-direction:column;gap:8px;box-shadow:0 10px 30px rgba(0,0,0,0.7);backdrop-filter:blur(12px)}.frk-panel-lateral.abierto{display:flex}.frk-panel-lateral button{width:100%;text-align:left;background:rgba(255,255,255,0.06);color:white;border:1px solid rgba(255,255,255,0.12);border-radius:10px;padding:11px 14px;font-family:"Science Gothic",sans-serif;font-size:14px;cursor:pointer;margin:0;transition:0.2s}.frk-panel-lateral button:hover{background:rgba(255,255,255,0.16);transform:translateX(3px)}.frk-panel-lateral .frk-btn-mod{background:rgba(14,165,233,0.15);border-color:rgba(56,189,248,0.45);color:#7dd3fc}.frk-panel-lateral .frk-btn-mod:hover{background:rgba(14,165,233,0.3)}.frk-panel-lateral .frk-btn-discord{background:#5865F2;border-color:#7289da;text-align:center;font-weight:bold}.frk-panel-lateral .frk-btn-discord:hover{background:#4752c4;transform:none}</style>';

    const menuHTML = estilosMenu + '<button id="boton-menu-hamburguesa" class="frk-btn-hamburguesa" onclick="alternarMenu()">☰</button><div id="menu-lateral" class="frk-panel-lateral"><button onclick="window.location.href=\'' + rutaBase + 'index.html\'">🏠 Inicio</button><button onclick="window.location.href=\'' + rutaBase + 'levels/index.html\'">📜 Lista</button><button onclick="window.location.href=\'' + rutaBase + 'players/index.html\'">🏆 Jugadores</button><button onclick="window.location.href=\'' + rutaBase + 'fraka-mes/index.html\'">👑 Fraka del Mes</button><button onclick="window.location.href=\'' + rutaBase + 'carrera/index.html\'">⚡ Carrera en Nivel</button><button onclick="window.location.href=\'' + rutaBase + 'reglas/index.html\'">📜 Reglas</button>' + botonModHTML + '<hr style="border:0;border-top:1px solid rgba(255,255,255,0.18);margin:4px 0;">' + bloqueDiscordHTML + '</div>';

    document.body.insertAdjacentHTML("afterbegin", menuHTML);
  });
}

function alternarMenu() {
  const menu = document.getElementById("menu-lateral");
  if (menu) menu.classList.toggle("abierto");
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

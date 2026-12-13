(() => {
  const STORAGE_KEY = "diw_a11y_prefs_v1";

  const DEFAULT_PREFS = {
    fuente: "defecto",
    texto: "0",
    color: "normal",
    enlaces: false,
    foco: false,
    espaciado: false,
    animaciones: true
  };

  function loadPrefs() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_PREFS };
      return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
    } catch {
      return { ...DEFAULT_PREFS };
    }
  }

  function savePrefs(prefs) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignorar si el navegador bloquea localStorage (p. ej., modo privado)
    }
  }

  function getTargetContainer() {
    return document.querySelector("main") || document.body;
  }

  function applyPrefs(prefs, elements) {
    const html = document.documentElement;
    const target = getTargetContainer();
    if (target && !target.hasAttribute("data-a11y-target")) {
      target.setAttribute("data-a11y-target", "");
    }

    html.setAttribute("data-a11y-fuente", prefs.fuente);
    html.setAttribute("data-a11y-texto", prefs.texto);
    html.setAttribute("data-a11y-color", prefs.color);
    html.setAttribute("data-a11y-enlaces", String(prefs.enlaces));
    html.setAttribute("data-a11y-foco", String(prefs.foco));
    html.setAttribute("data-a11y-espaciado", String(prefs.espaciado));
    html.setAttribute("data-a11y-animaciones", String(prefs.animaciones));

    elements.buttons.forEach((btn) => {
      const { group, value } = btn.dataset;
      if (!group) return;
      const isPressed = String(prefs[group]) === String(value);
      btn.setAttribute("aria-pressed", String(isPressed));
    });

    const hasActive =
      prefs.fuente !== DEFAULT_PREFS.fuente ||
      prefs.texto !== DEFAULT_PREFS.texto ||
      prefs.color !== DEFAULT_PREFS.color ||
      prefs.enlaces !== DEFAULT_PREFS.enlaces ||
      prefs.foco !== DEFAULT_PREFS.foco ||
      prefs.espaciado !== DEFAULT_PREFS.espaciado ||
      prefs.animaciones !== DEFAULT_PREFS.animaciones;

    elements.fab.setAttribute("data-has-active", String(hasActive));
  }

  function buildUI(prefs) {
    const fab = document.createElement("button");
    fab.type = "button";
    fab.className = "a11y-fab";
    fab.id = "a11y-fab-btn";
    fab.setAttribute("aria-label", "Abrir opciones de accesibilidad");
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "a11y-panel");
    fab.textContent = "♿";

    const panel = document.createElement("aside");
    panel.className = "a11y-panel";
    panel.id = "a11y-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "false");
    panel.setAttribute("aria-labelledby", "a11y-panel-title");
    panel.hidden = true;

    panel.innerHTML = `
      <div class="a11y-header">
        <h2 id="a11y-panel-title" class="a11y-title">Accesibilidad</h2>
        <button type="button" class="a11y-btn" id="a11y-close-btn" aria-label="Cerrar panel de accesibilidad">✕</button>
      </div>

      <fieldset class="a11y-group">
        <legend>Tipografía</legend>
        <div class="a11y-options">
          <button type="button" class="a11y-btn" data-group="fuente" data-value="defecto">Predeterminada</button>
          <button type="button" class="a11y-btn" data-group="fuente" data-value="lexend">Lexend</button>
          <button type="button" class="a11y-btn" data-group="fuente" data-value="atkinson">Atkinson</button>
          <button type="button" class="a11y-btn" data-group="fuente" data-value="opendyslexic">OpenDyslexic</button>
        </div>
      </fieldset>

      <fieldset class="a11y-group">
        <legend>Tamaño del texto</legend>
        <div class="a11y-options">
          <button type="button" class="a11y-btn" data-group="texto" data-value="0">Normal</button>
          <button type="button" class="a11y-btn" data-group="texto" data-value="1">A+</button>
          <button type="button" class="a11y-btn" data-group="texto" data-value="2">A++</button>
          <button type="button" class="a11y-btn" data-group="texto" data-value="3">A+++</button>
        </div>
      </fieldset>

      <fieldset class="a11y-group">
        <legend>Color y contraste</legend>
        <div class="a11y-options">
          <button type="button" class="a11y-btn" data-group="color" data-value="normal">Normal</button>
          <button type="button" class="a11y-btn" data-group="color" data-value="contraste">Alto contraste</button>
          <button type="button" class="a11y-btn" data-group="color" data-value="gris">Escala de grises</button>
          <button type="button" class="a11y-btn" data-group="color" data-value="oscuro">Modo oscuro</button>
        </div>
      </fieldset>

      <fieldset class="a11y-group">
        <legend>Ayudas de lectura y navegación</legend>
        <div class="a11y-options">
          <button type="button" class="a11y-btn" data-group="enlaces" data-value="true">Resaltar enlaces</button>
          <button type="button" class="a11y-btn" data-group="foco" data-value="true">Foco reforzado</button>
          <button type="button" class="a11y-btn" data-group="espaciado" data-value="true">Mayor espaciado</button>
          <button type="button" class="a11y-btn" data-group="animaciones" data-value="false">Detener animaciones</button>
        </div>
      </fieldset>

      <div class="a11y-actions">
        <button type="button" class="a11y-reset" id="a11y-reset-btn">Restablecer todo</button>
      </div>
    `;

    document.body.append(fab, panel);

    const closeBtn = panel.querySelector("#a11y-close-btn");
    const resetBtn = panel.querySelector("#a11y-reset-btn");
    const buttons = [...panel.querySelectorAll("button[data-group]")];

    let state = { ...prefs };

    function setOpen(open) {
      panel.hidden = !open;
      fab.setAttribute("aria-expanded", String(open));
      if (open) {
        closeBtn.focus();
      } else {
        fab.focus();
      }
    }

    fab.addEventListener("click", () => {
      const isOpen = !panel.hidden;
      setOpen(!isOpen);
    });

    closeBtn.addEventListener("click", () => {
      setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) {
        setOpen(false);
      }
    });

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const { group, value } = btn.dataset;
        if (group === "fuente" || group === "texto" || group === "color") {
          state[group] = value;
        } else if (group === "enlaces" || group === "foco" || group === "espaciado") {
          state[group] = !state[group];
        } else if (group === "animaciones") {
          state.animaciones = !state.animaciones;
        }
        savePrefs(state);
        applyPrefs(state, { fab, buttons });
      });
    });

    resetBtn.addEventListener("click", () => {
      state = { ...DEFAULT_PREFS };
      savePrefs(state);
      applyPrefs(state, { fab, buttons });
    });

    applyPrefs(state, { fab, buttons });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initialPrefs = loadPrefs();
    buildUI(initialPrefs);
  });
})();
document.addEventListener("DOMContentLoaded", () => {
  const statusBox = document.getElementById("status-announcer");
  const announce = (msg) => { if (statusBox) statusBox.textContent = msg; };

  // Pantalla 1: Filtros y buscador
  const chips = document.querySelectorAll(".chips-row .chip-pill");
  const searchInput = document.getElementById("search-input");
  const offerCards = document.querySelectorAll(".offer-card");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => {
        c.classList.remove("active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("active");
      chip.setAttribute("aria-pressed", "true");
      announce(`Filtro activo: ${chip.textContent}`);
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.toLowerCase().trim();
      offerCards.forEach((card) => {
        const title = card.dataset.title || "";
        card.hidden = q && !title.includes(q);
      });
    });
  }

  // Pantalla 1: No me interesa + Deshacer
  const btnNoInteresa = document.getElementById("btn-no-interesa");
  const undoBanner = document.getElementById("undo-banner");
  const btnUndo = document.getElementById("btn-undo");
  if (btnNoInteresa && undoBanner) {
    btnNoInteresa.addEventListener("click", () => {
      const card = btnNoInteresa.closest(".offer-card");
      if (card) card.hidden = true;
      undoBanner.hidden = false;
      announce("Oferta ocultada. Puedes deshacer.");
    });
  }
  if (btnUndo && undoBanner) {
    btnUndo.addEventListener("click", () => {
      offerCards.forEach((c) => (c.hidden = false));
      undoBanner.hidden = true;
      announce("Oferta restaurada.");
    });
  }

  // Pantalla 2: Recordarme, Corregir dato, Comparar y Postular
  const chkRecordarme = document.getElementById("chk-recordarme");
  if (chkRecordarme) {
    chkRecordarme.addEventListener("change", () => {
      chkRecordarme.setAttribute("aria-checked", String(chkRecordarme.checked));
      announce(chkRecordarme.checked ? "Recordatorio activado." : "Recordatorio desactivado.");
    });
  }

  const btnFixReq = document.getElementById("btn-fix-req");
  const reqItem4 = document.getElementById("req-item-4");
  if (btnFixReq && reqItem4) {
    btnFixReq.addEventListener("click", () => {
      reqItem4.innerHTML = `<span class="chk-icon ok" aria-hidden="true">✔</span><span><strong>Cumple:</strong> Certificación Power BI</span>`;
      const heading = document.getElementById("req-heading");
      if (heading) heading.innerHTML = `CUMPLES <strong>4 de 4</strong> requisitos`;
      announce("Requisito actualizado.");
    });
  }

  const btnComparar = document.getElementById("btn-comparar");
  const panelComparar = document.getElementById("panel-comparar");
  const btnCerrarComp = document.getElementById("btn-cerrar-comp");
  if (btnComparar && panelComparar) {
    btnComparar.addEventListener("click", () => {
      const open = btnComparar.getAttribute("aria-expanded") === "true";
      btnComparar.setAttribute("aria-expanded", String(!open));
      panelComparar.hidden = open;
    });
  }
  if (btnCerrarComp && panelComparar) {
    btnCerrarComp.addEventListener("click", () => {
      panelComparar.hidden = true;
      btnComparar.setAttribute("aria-expanded", "false");
    });
  }

  const btnPostularS2 = document.getElementById("btn-postular-s2");
  const modalPostular = document.getElementById("modal-postular");
  const btnCancelarDlg = document.getElementById("btn-cancelar-dlg");
  const btnConfirmarDlg = document.getElementById("btn-confirmar-dlg");

  if (btnPostularS2 && modalPostular) {
    btnPostularS2.addEventListener("click", () => {
      if (typeof modalPostular.showModal === "function") modalPostular.showModal();
      else modalPostular.setAttribute("open", "true");
    });
  }
  if (btnCancelarDlg && modalPostular) {
    btnCancelarDlg.addEventListener("click", () => modalPostular.close());
  }
  if (btnConfirmarDlg && modalPostular) {
    btnConfirmarDlg.addEventListener("click", (e) => {
      e.preventDefault();
      modalPostular.close();
      btnPostularS2.textContent = "Postulación enviada";
      btnPostularS2.disabled = true;
      announce("Postulación enviada.");
    });
  }

  // Pantalla 3: A+, cerrar aviso, agregar habilidad, chat simulado, voz
  const btnAPlus = document.getElementById("btn-a-plus");
  if (btnAPlus) {
    btnAPlus.addEventListener("click", () => {
      const big = document.documentElement.classList.toggle("text-large");
      btnAPlus.setAttribute("aria-pressed", String(big));
      announce(big ? "Texto aumentado." : "Texto normal.");
    });
  }

  const btnCloseNotice = document.getElementById("btn-close-notice");
  const aiNotice = document.getElementById("ai-notice");
  if (btnCloseNotice && aiNotice) {
    btnCloseNotice.addEventListener("click", () => (aiNotice.hidden = true));
  }

  const btnPrivacidad = document.getElementById("btn-privacidad");
  if (btnPrivacidad) {
    btnPrivacidad.addEventListener("click", () => {
      announce("Tus documentos son privados y solo se comparten si confirmas una postulación.");
    });
  }

  const skillsWrap = document.getElementById("skills-wrap");
  const btnPlusHab = document.getElementById("btn-plus-hab");
  const btnEditarHab = document.getElementById("btn-editar-hab");
  function agregarHabilidad() {
    const h = window.prompt("Nueva habilidad:");
    if (!h || !h.trim() || !skillsWrap) return;
    const span = document.createElement("span");
    span.className = "hab-pill";
    span.textContent = h.trim();
    skillsWrap.insertBefore(span, btnPlusHab);
  }
  if (btnPlusHab) btnPlusHab.addEventListener("click", agregarHabilidad);
  if (btnEditarHab) btnEditarHab.addEventListener("click", agregarHabilidad);

  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatStream = document.getElementById("chat-stream");
  const btnReqCumplo = document.getElementById("btn-req-cumplo");

  function addMessage(userMsg, aiMsg) {
    if (!chatStream) return;
    const u = document.createElement("div");
    u.className = "bubble-user";
    u.innerHTML = `<p>${userMsg}</p>`;
    chatStream.appendChild(u);

    const a = document.createElement("article");
    a.className = "bubble-ai";
    a.innerHTML = `<p>${aiMsg}</p>`;
    chatStream.appendChild(a);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = chatInput.value.trim();
      if (!val) return;
      addMessage(val, "Simulación de IA: Con Ventas y Atención al cliente cumples el perfil para Banca y Seguros.");
      chatInput.value = "";
    });
  }

  if (btnReqCumplo) {
    btnReqCumplo.addEventListener("click", () => {
      addMessage("¿Qué requisitos cumplo?", "Cumples comunicación con clientes y ventas básicas para puestos de entrada en Banca y Seguros.");
    });
  }

  document.querySelectorAll(".fb-pill[data-fb]").forEach((btn) => {
    btn.addEventListener("click", () => {
      announce(`Gracias por tu respuesta: ${btn.textContent}.`);
    });
  });

  const btnLeerVoz = document.getElementById("btn-leer-voz");
  if (btnLeerVoz) {
    btnLeerVoz.addEventListener("click", () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance("Estos sectores son compatibles: Banca y Seguros.");
        u.lang = "es-ES";
        window.speechSynthesis.speak(u);
      } else {
        announce("Lectura en voz alta no disponible en este navegador.");
      }
    });
  }

  const btnMic = document.getElementById("btn-mic");
  if (btnMic && chatInput) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      btnMic.addEventListener("click", () => {
        announce("Micrófono no soportado en este navegador. Escribe tu mensaje.");
        chatInput.focus();
      });
    } else {
      const rec = new SpeechRec();
      rec.lang = "es-ES";
      btnMic.addEventListener("click", () => {
        rec.start();
        announce("Escuchando...");
      });
      rec.onresult = (ev) => {
        chatInput.value = ev.results[0][0].transcript;
      };
    }
  }
});
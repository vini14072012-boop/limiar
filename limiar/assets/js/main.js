/* =========================================================
   LIMIAR · Interações da landing page
   1. Cabeçalho e menu
   2. Seção ativa (menu, indicador lateral)
   3. Modo apresentação (teclado / passador de slides)
   4. Fluxograma tingido pela rolagem
   5. Filtro de peças por insumo
   6. Ficha ampliada das peças
   ========================================================= */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. CABEÇALHO E MENU ----------------------------------- */
  const header = $("[data-header]");
  const toggle = $("[data-nav-toggle]");
  const nav = $("#menu");

  const updateHeader = () => header.classList.toggle("is-solid", window.scrollY > 80);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    $(".visually-hidden", toggle).textContent = open ? "Fechar menu" : "Abrir menu";
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  $$("a", nav).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); }
  });

  /* 2. SEÇÃO ATIVA ---------------------------------------- */
  const sections = $$("[data-section]");
  const dots = $("[data-dots]");
  const darkSections = new Set(["essencia", "devir"]);
  let currentIndex = 0;

  const setActive = (id) => {
    currentIndex = sections.findIndex((s) => s.id === id);
    $$("a", dots).forEach((a) => a.classList.toggle("is-active", a.dataset.dot === id));
    $$("a", nav).forEach((a) => {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    dots.classList.toggle("on-dark", darkSections.has(id));
  };

  // Considera ativa a seção que cruza a linha central da tela
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
  }, { rootMargin: "-50% 0px -50% 0px" });
  sections.forEach((s) => sectionObserver.observe(s));

  /* 3. MODO APRESENTAÇÃO ---------------------------------- */
  // PageDown / → avançam uma seção; PageUp / ← voltam; Home / End vão às pontas.
  // Funciona com passadores de slides (que enviam PageUp/PageDown).
  const goTo = (index) => {
    const target = sections[Math.max(0, Math.min(sections.length - 1, index))];
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  document.addEventListener("keydown", (e) => {
    if (dialog.open) return;
    if (e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    const forward = ["PageDown", "ArrowRight"].includes(e.key);
    const back = ["PageUp", "ArrowLeft"].includes(e.key);
    if (!forward && !back) return;
    e.preventDefault();

    // Se a seção atual for mais alta que a tela, PageDown percorre-a antes de avançar
    const current = sections[currentIndex];
    const rect = current.getBoundingClientRect();
    if (forward && rect.bottom > window.innerHeight + 40 && e.key === "PageDown") {
      window.scrollBy({ top: window.innerHeight * 0.85, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    goTo(currentIndex + (forward ? 1 : -1));
  });

  /* 4. FLUXOGRAMA TINGIDO --------------------------------- */
  const flow = $("[data-flow]");
  const cloth = $(".flow__cloth", flow);
  const steps = $$(".flow__step", flow);
  let ticking = false;

  const updateFlow = () => {
    ticking = false;
    const vh = window.innerHeight;
    const clothVisible = getComputedStyle(cloth).display !== "none";

    if (!clothVisible) {
      // Tablets: sem faixa; as etapas se colorem quando entram na tela
      steps.forEach((s) => {
        if (s.getBoundingClientRect().top < vh * 0.85) s.classList.add("is-dyed");
      });
      return;
    }

    const cRect = cloth.getBoundingClientRect();
    const vertical = cRect.height > cRect.width;
    const length = vertical ? cRect.height : cRect.width;
    flow.style.setProperty("--len", length + "px");

    let p;
    if (reduceMotion) p = 1;
    else if (vertical) p = (vh * 0.6 - cRect.top) / cRect.height;
    else p = (vh * 0.85 - cRect.top) / (vh * 0.5);
    p = Math.max(0, Math.min(1, p));
    flow.style.setProperty("--p", p.toFixed(4));

    // Cada número de etapa é "tingido" quando a cor chega até ele
    const dyed = p * length;
    steps.forEach((s) => {
      const num = $(".flow__num", s).getBoundingClientRect();
      const pos = vertical ? num.top + num.height / 2 - cRect.top : num.left + num.width / 2 - cRect.left;
      s.classList.toggle("is-dyed", dyed >= pos);
    });
  };
  const requestFlow = () => { if (!ticking) { ticking = true; requestAnimationFrame(updateFlow); } };
  window.addEventListener("scroll", requestFlow, { passive: true });
  window.addEventListener("resize", requestFlow);
  updateFlow();

  /* 5. FILTRO DE PEÇAS ------------------------------------ */
  const grid = $("[data-pieces]");
  const pieces = $$(".piece", grid);
  const filterButtons = $$("[data-filter]");
  const status = $("[data-filter-status]");
  const pigmentNames = {
    repolho: "repolho roxo", indigo: "índigo", curcuma: "cúrcuma",
    cafe: "café diluído", bicarbonato: "bicarbonato"
  };

  const applyFilter = (key) => {
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
    let count = 0;
    pieces.forEach((p) => {
      const match = key === "todas" || p.dataset.pigments.split(" ").includes(key);
      p.classList.toggle("is-hidden", !match);
      if (match) count++;
    });
    grid.classList.toggle("is-filtered", key !== "todas");
    status.textContent = key === "todas"
      ? ""
      : `${count} ${count === 1 ? "peça tingida" : "peças tingidas"} com ${pigmentNames[key]}.`;
  };
  filterButtons.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));

  // Os cartões da cartela de cores levam ao filtro correspondente
  $$("[data-pigment-link]").forEach((b) => b.addEventListener("click", () => {
    applyFilter(b.dataset.pigmentLink);
    $("#pecas").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }));

  /* 6. FICHA AMPLIADA ------------------------------------- */
  const dialog = $("[data-dialog]");
  const dImg = $("[data-dialog-img]", dialog);
  const dTitle = $("[data-dialog-title]", dialog);
  const dPig = $("[data-dialog-pigments]", dialog);
  const dText = $("[data-dialog-text]", dialog);
  const dCount = $("[data-dialog-count]", dialog);
  let openIndex = 0;
  let lastTrigger = null;

  const visiblePieces = () => pieces.filter((p) => !p.classList.contains("is-hidden"));

  const fillDialog = (piece) => {
    const list = visiblePieces();
    openIndex = list.indexOf(piece);
    const img = $("img", piece);
    dImg.src = img.dataset.full || img.src;
    dImg.alt = img.alt;
    dTitle.textContent = $(".piece__name", piece).textContent;
    dPig.textContent = $(".piece__pigments", piece).textContent;
    dText.replaceChildren($("template", piece).content.cloneNode(true));
    dCount.textContent = `Peça ${openIndex + 1} de ${list.length}`;
    $(".piece-dialog__body", dialog).scrollTop = 0;
    const single = list.length < 2;
    $("[data-dialog-prev]", dialog).hidden = single;
    $("[data-dialog-next]", dialog).hidden = single;
  };

  const step = (dir) => {
    const list = visiblePieces();
    fillDialog(list[(openIndex + dir + list.length) % list.length]);
  };

  $$("[data-open-piece]").forEach((btn) => btn.addEventListener("click", () => {
    lastTrigger = btn;
    fillDialog(btn.closest(".piece"));
    dialog.showModal();
    document.body.classList.add("dialog-open");
  }));

  $("[data-dialog-prev]", dialog).addEventListener("click", () => step(-1));
  $("[data-dialog-next]", dialog).addEventListener("click", () => step(1));
  $("[data-dialog-close]", dialog).addEventListener("click", () => dialog.close());

  // Fecha ao clicar fora do conteúdo
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    if (lastTrigger) lastTrigger.focus();
  });
})();

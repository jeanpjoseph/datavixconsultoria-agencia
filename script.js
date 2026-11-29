/**
 * DATAVIX AGÊNCIA WEB — ENGINE INTERATIVO & CRO
 * Scripts nativos leves, sem dependências externas.
 */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initHeaderScroll();
  initMobileMenu();
  initAnimatedCounters();
  initPortfolioFilters();
  initProjectModals();
  initQuoteBuilder();
  initFaqAccordion();
  initContactForm();
});

/* ==========================================================================
   1. THEME TOGGLE (DARK / LIGHT DUAL-THEME)
   ========================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggleBtn");
  if (!toggleBtn) return;

  const savedTheme = localStorage.getItem("datavix_theme") || "dark";
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.classList.contains("light") ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("datavix_theme", nextTheme);
  });
}

function applyTheme(theme) {
  const toggleIcon = document.getElementById("themeToggleIcon");
  const siteLogo = document.getElementById("siteLogo");
  const footerLogo = document.querySelector(".footer-logo img");

  if (theme === "light") {
    document.documentElement.classList.add("light");
    document.documentElement.classList.remove("dark");
    if (toggleIcon) {
      toggleIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
    }
    if (siteLogo) siteLogo.src = "assets/logo_datavix_horizontal_fundo_claro.png";
    if (footerLogo) footerLogo.src = "assets/logo_datavix_horizontal_fundo_claro.png";
  } else {
    document.documentElement.classList.remove("light");
    document.documentElement.classList.add("dark");
    if (toggleIcon) {
      toggleIcon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    }
    if (siteLogo) siteLogo.src = "assets/logo_datavix_horizontal_fundo_escuro.png";
    if (footerLogo) footerLogo.src = "assets/logo_datavix_horizontal_fundo_escuro.png";
  }
}

/* ==========================================================================
   2. HEADER SCROLL EFFECT & ACTIVE LINKS
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

/* ==========================================================================
   3. MOBILE HAMBURGER MENU
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener("click", () => {
    drawer.classList.toggle("open");
  });

  const links = drawer.querySelectorAll(".mobile-nav-link");
  links.forEach(link => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
    });
  });
}

/* ==========================================================================
   4. ANIMATED COUNTERS (ZERO BUGS, NATIVE OBSERVER)
   ========================================================================== */
function initAnimatedCounters() {
  const counterElements = document.querySelectorAll("[data-counter]");
  if (!counterElements.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute("data-counter"));
  const duration = 1800;
  const start = 0;
  const startTime = performance.now();
  const isDecimal = target % 1 !== 0;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease-out cubic
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const currentVal = start + (target - start) * easeOut;

    el.textContent = isDecimal ? currentVal.toFixed(1) : Math.round(currentVal);

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = isDecimal ? target.toFixed(1) : target;
    }
  }

  requestAnimationFrame(update);
}

/* ==========================================================================
   5. PORTFOLIO FILTERS
   ========================================================================== */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");

      projectCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "flex";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 10);
        } else {
          card.style.opacity = "0";
          card.style.transform = "translateY(10px)";
          setTimeout(() => {
            card.style.display = "none";
          }, 200);
        }
      });
    });
  });
}

/* ==========================================================================
   6. PROJECT MODALS / PREVIEWS
   ========================================================================== */
const projectDetailsData = {
  "clinica-odonto": {
    title: "Clínica OdontoPremium — Landing Page de Alta Conversão",
    category: "Saúde & Estética",
    stats: "PageSpeed 99/100 · +180% agendamentos no WhatsApp",
    summary: "Estrutura focada em gerar agendamentos imediatos de consultas particulares. Design limpo, prova social de antes/depois, geolocalização e botão de chamada com horário pré-preenchido.",
    techs: ["HTML5 / CSS3", "SEO Local", "WhatsApp Direct Integration", "Micro-interações"],
    image: "assets/case_clinica_odonto.jpg"
  },
  "consultoria-b2b": {
    title: "Vértice Engenharia & Consultoria — Site Institucional",
    category: "Corporativo B2B",
    stats: "Tempo de carga: 0.8s · Apresentação executiva em PDF integrada",
    summary: "Site corporativo com posicionamento de autoridade, catálogo de serviços industriais e formulário de RFP corporativo com encaminhamento para diretoria.",
    techs: ["Arquitetura Modular", "Dark Mode", "Formulário Corporativo Seguro", "Dashboard Preview"],
    image: "assets/case_vertice_engenharia.jpg"
  },
  "imobiliaria-luxo": {
    title: "Apex Imóveis Alto Padrão — Vitrine de Empreendimentos",
    category: "Imobiliário",
    stats: "Tour visual responsivo · Redução de 60% na taxa de rejeição",
    summary: "Experiência cinematográfica para venda de imóveis de luxo. Galeria otimizada de alta resolução sem comprometer o tempo de carregamento no 4G/5G.",
    techs: ["WebP Image Compression", "Filtro de Imóveis Instantâneo", "Integração com Corretores"],
    image: "assets/case_apex_imoveis.jpg"
  },
  "escritorio-direito": {
    title: "Advocacia Previdenciária & Tributária — Portal de Autoridade",
    category: "Jurídico",
    stats: "PageSpeed 100/100 · Conformidade com Provimento OAB",
    summary: "Design sóbrio e elegante focado em esclarecer dúvidas jurídicas, artigos de orientação para clientes e botão seguro para consulta inicial.",
    techs: ["SEO Técnico", "Acessibilidade WCAG 2.1", "Blog Otimizado", "SSL A+"],
    image: "assets/case_advocacia_escritorio.jpg"
  },
  "dashboard-gestao": {
    title: "Portal Corporativo com Dashboard Gerencial — Datavix Fusion",
    category: "Inteligência de Dados",
    stats: "Atualização 1-clique · Zero mensalidades de BI",
    summary: "O grande diferencial Datavix: integração entre site institucional e área restrita/painel executivo em HTML para diretoria com indicadores em tempo real.",
    techs: ["Tecnologia HTML Nativa", "Chart.js Custom", "Zero Mensalidade de Nuvem", "100% Sigilo"],
    image: "assets/case_datavix_bi.jpg"
  },
  "redesenho-legacy": {
    title: "Redesenho & Otimização: Grupo Alpha Logística",
    category: "Redesenho & Performance",
    stats: "De 8.4s para 0.9s de carregamento no celular",
    summary: "Modernização completa de um site legado em WordPress com 10 anos de defasagem. Migração para código sob medida, gerando aumento imediato nas buscas do Google.",
    techs: ["Refatoração de Código", "Migração Segura", "Otimização Core Web Vitals"],
    image: "assets/case_alpha_logistica.jpg"
  }
};

function initProjectModals() {
  const modalBackdrop = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalCloseBtn");
  const modalTitle = document.getElementById("modalProjectTitle");
  const modalContent = document.getElementById("modalProjectContent");

  if (!modalBackdrop) return;

  document.querySelectorAll("[data-open-project]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const projId = btn.getAttribute("data-open-project");
      const data = projectDetailsData[projId];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalContent.innerHTML = `
        <div style="margin-bottom: 20px; border-radius: 12px; overflow: hidden; border: 1px solid var(--border-subtle); max-height: 380px;">
          <img src="${data.image}" alt="${data.title}" style="width: 100%; height: auto; object-fit: cover;">
        </div>
        <div style="display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 16px;">
          <span style="background: rgba(37,99,235,0.15); color: var(--accent-cyan); padding: 4px 12px; border-radius: 9999px; font-size: 0.82rem; font-weight: 700;">${data.category}</span>
          <span style="background: rgba(16,185,129,0.15); color: var(--accent-emerald); padding: 4px 12px; border-radius: 9999px; font-size: 0.82rem; font-weight: 700;">${data.stats}</span>
        </div>
        <p style="color: var(--text-muted); font-size: 1.02rem; line-height: 1.65; margin-bottom: 20px;">
          ${data.summary}
        </p>
        <div style="margin-bottom: 26px;">
          <h4 style="font-size: 0.92rem; font-weight: 700; color: var(--text-main); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em;">Tecnologias & Recursos Empregados:</h4>
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            ${data.techs.map(t => `<span style="background: var(--bg-card-subtle); border: 1px solid var(--border-subtle); padding: 4px 10px; border-radius: 6px; font-size: 0.82rem; color: var(--text-muted);">${t}</span>`).join("")}
          </div>
        </div>
        <div style="display: flex; gap: 14px; flex-wrap: wrap; align-items: center; border-top: 1px solid var(--border-subtle); padding-top: 20px;">
          <a href="https://wa.me/5527999999999?text=Ol%C3%A1%2C%20gostei%20muito%20do%20projeto%20${encodeURIComponent(data.title)}%20e%20gostaria%20de%20uma%20proposta%20semelhante%20para%20minha%20empresa." target="_blank" class="btn btn-wa" style="flex: 1;">
            Quero um Projeto Semelhante no WhatsApp
          </a>
          <button class="btn btn-secondary" onclick="document.getElementById('projectModal').classList.remove('open')">Fechar</button>
        </div>
      `;

      modalBackdrop.classList.add("open");
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", () => modalBackdrop.classList.remove("open"));
  }

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove("open");
    }
  });
}

/* ==========================================================================
   7. INTERACTIVE QUOTE BUILDER (CALCULADORA DE BRIEFING - SEM VALORES)
   ========================================================================== */
function initQuoteBuilder() {
  const typeCards = document.querySelectorAll("[data-quote-type]");
  const urgencyCards = document.querySelectorAll("[data-quote-urgency]");
  const featureChecks = document.querySelectorAll("[data-quote-feature]");
  const summaryType = document.getElementById("summaryType");
  const summaryUrgency = document.getElementById("summaryUrgency");
  const summaryFeatures = document.getElementById("summaryFeatures");
  const sendQuoteBtn = document.getElementById("sendQuoteWhatsAppBtn");

  if (!typeCards.length || !sendQuoteBtn) return;

  let currentType = "Site Institucional Completo";
  let currentUrgency = "Normal (10 a 15 dias)";
  let selectedFeatures = ["Integração Direta com WhatsApp", "Otimização para Celular & Google (SEO)"];

  // Tipo de Projeto
  typeCards.forEach(card => {
    card.addEventListener("click", () => {
      typeCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      currentType = card.getAttribute("data-quote-type");
      updateSummary();
    });
  });

  // Prazo / Urgência
  urgencyCards.forEach(card => {
    card.addEventListener("click", () => {
      urgencyCards.forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      currentUrgency = card.getAttribute("data-quote-urgency");
      updateSummary();
    });
  });

  // Recursos adicionais
  featureChecks.forEach(check => {
    check.addEventListener("click", () => {
      check.classList.toggle("checked");
      const featName = check.getAttribute("data-quote-feature");

      if (check.classList.contains("checked")) {
        if (!selectedFeatures.includes(featName)) selectedFeatures.push(featName);
      } else {
        selectedFeatures = selectedFeatures.filter(f => f !== featName);
      }
      updateSummary();
    });
  });

  function updateSummary() {
    if (summaryType) summaryType.textContent = currentType;
    if (summaryUrgency) summaryUrgency.textContent = currentUrgency;
    if (summaryFeatures) {
      if (selectedFeatures.length === 0) {
        summaryFeatures.textContent = "Nenhum recurso extra selecionado";
      } else {
        summaryFeatures.textContent = `${selectedFeatures.length} recurso(s) selecionado(s)`;
      }
    }

    // Monta a mensagem personalizada do WhatsApp sem valores monetários
    const waText = 
      `*Olá, Datavix! Gostaria de solicitar uma proposta para meu novo site:*\n\n` +
      `📌 *Tipo de Projeto:* ${currentType}\n` +
      `⏱ *Prazo Desejado:* ${currentUrgency}\n` +
      `✨ *Recursos de Interesse:*\n${selectedFeatures.map(f => ` - ${f}`).join("\n")}\n\n` +
      `Gostaria de agendar uma breve conversa para entender a disponibilidade e etapas do projeto.`;

    sendQuoteBtn.href = `https://wa.me/5527999999999?text=${encodeURIComponent(waText)}`;
  }

  updateSummary();
}

/* ==========================================================================
   8. FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const questionBtn = item.querySelector(".faq-question");
    if (!questionBtn) return;

    questionBtn.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Fecha outros itens
      faqItems.forEach(other => other.classList.remove("active"));

      // Alterna o atual
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
}

/* ==========================================================================
   9. FORMULÁRIO DE CONTATO COM FEEDBACK AMIGÁVEL
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formFeedback");
  if (!form || !formStatus) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("[name='nome']").value.trim();
    const email = form.querySelector("[name='email']").value.trim();
    const tel = form.querySelector("[name='telefone']").value.trim();
    const mensagem = form.querySelector("[name='mensagem']").value.trim();

    if (!name || !email || !tel) {
      formStatus.style.display = "block";
      formStatus.style.color = "#EF4444";
      formStatus.textContent = "Por favor, preencha todos os campos obrigatórios.";
      return;
    }

    // Feedback visual imediato e opção de enviar diretamente pelo WhatsApp caso prefira
    formStatus.style.display = "block";
    formStatus.style.color = "var(--accent-emerald)";
    formStatus.innerHTML = `
      ✓ Obrigado, <strong>${name}</strong>! Recebemos sua solicitação de diagnóstico.<br>
      Entraremos em contato em até 2 horas úteis pelo WhatsApp (${tel}) ou e-mail (${email}).<br>
      <small style="color: var(--text-muted);">Se preferir atendimento imediato, <a href="https://wa.me/5527999999999?text=Ol%C3%A1%2C%20acabei%20de%20enviar%20uma%20solicita%C3%A7%C3%A3o%20pelo%20site%20da%20Datavix%20e%20gostaria%20de%20falar%20com%20um%20especialista." target="_blank" style="color: var(--accent-cyan); text-decoration: underline;">clique aqui para abrir o WhatsApp</a>.</small>
    `;
    form.reset();
  });
}


const WHATSAPP_NUMBER = "5511967504802";

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ================= LISTA DE PROJETOS =================
const PROJETOS = [
  {
    arquivo: "imagens/Letras/letra10.mp4",
    tipo: "video",
    categoria: "video",
    titulo: "Estande WhatsApp — Totem 3D e Caixas Luminosas",
    descricao: "Logotipo 3D gigante em LED verde e caixas luminosas em acrílico para estande de evento corporativo."
  },
  {
    arquivo: "imagens/Letras/letra39.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Letreiro Kopenhagen — Acrílico com LED",
    descricao: "Letras caixa cursivas com frente em acrílico leitoso iluminado por LED e laterais metálicas."
  },
  {
    arquivo: "imagens/Letras/letra%2034.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Letreiro SAMSUNG Galaxy — Grande Porte",
    descricao: "Letras caixa metálicas de grande formato com iluminação interna para fachada comercial."
  },
  {
    arquivo: "imagens/Letras/letra1.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Letreiro Pizzaria — Caixa com Acrílico",
    descricao: "Letras caixa com estrutura metálica branca, frente em acrílico leitoso e preparação para LED."
  },
  {
    arquivo: "imagens/Letras/letra2.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Santa Empório Edwiges — Chapa Galvanizada",
    descricao: "Letras caixa metálicas em chapa galvanizada com pintura automotiva em acabamento fosco."
  },
  {
    arquivo: "imagens/Letras/letra3.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Yusen Logistics — Acrílico e Laterais Pretas",
    descricao: "Letras caixa com lateral metálica preta, frente em acrílico branco e módulos de LED internos."
  },
  {
    arquivo: "imagens/Letras/letra4.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Estande KOREA — Comunicação Corporativa",
    descricao: "Letreiro em letras caixa com frente em acrílico colorido instalado em painel de feira corporativa."
  },
  {
    arquivo: "imagens/Letras/letra5.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Estância 92 | Minerva Foods — Fachada Iluminada",
    descricao: "Estrutura completa com letras luminosas, logotipo iluminado e contornos decorativos em LED neon."
  },
  {
    arquivo: "imagens/Letras/letra6.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Letreiro Ticket — Acabamento Bicolor",
    descricao: "Letras caixa em chapa galvanizada com laterais vermelhas e frente branca em pintura automotiva."
  },
  {
    arquivo: "imagens/Letras/letra7.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Letreiro Ticket — Visão Frontal",
    descricao: "Detalhe frontal das letras caixa produzidas sob medida com corte preciso e pintura lisa."
  },
  {
    arquivo: "imagens/Letras/letra8.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "ONLY IMPORTS — Efeito Halo em LED",
    descricao: "Letras caixa pretas com retroiluminação em LED branco quente instaladas em parede de cimento queimado."
  },
  {
    arquivo: "imagens/Letras/letra9.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Itatiaia Seminovos — Fachada de Concessionária",
    descricao: "Letras caixa brancas de grande destaque aplicadas sobre fachada metálica escura."
  },
  {
    arquivo: "imagens/Letras/letra11.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "#MACKENZIE — Letreiro Monumental 3D",
    descricao: "Letras caixa de grande porte em chapa galvanizada com pintura automotiva vermelha sobre base estrutural."
  },
  {
    arquivo: "imagens/Letras/letra12.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "ESTAPAR — Logotipo e Letras com LED",
    descricao: "Letreiro e símbolo em letras caixa pretas com frente em acrílico branco e iluminação LED."
  },
  {
    arquivo: "imagens/Letras/letra13.jpeg",
    tipo: "imagem",
    categoria: "latao-cobre",
    titulo: "KAPRI CONCEPT — Latão Polido e Aço Inox",
    descricao: "Fachada sofisticada combinando letras caixa em acabamento dourado polido e subtítulo metálico."
  },
  {
    arquivo: "imagens/Letras/letra14.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Ford — Logotipo Cursivo em Alto Relevo",
    descricao: "Logotipo clássico em letra caixa metálica de grande porte com acabamento branco impecável."
  },
  {
    arquivo: "imagens/Letras/letra15.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "CAIXA — Letras Caixa de Grande Porte",
    descricao: "Estrutura metálica reforçada com frente em acrílico branco para identificação de agência."
  },
  {
    arquivo: "imagens/Letras/letra16.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Castor — Fachada Vermelha e Letra Caixa Branca",
    descricao: "Fachada completa de alto impacto com logotipo Castor em alto relevo branco sobre painel vermelho brilhante."
  },
  {
    arquivo: "imagens/Letras/letra17.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "SAMSUNG — Teste de Iluminação LED",
    descricao: "Letras caixa pretas com frente em acrílico leitoso e iluminação LED de alto brilho."
  },
  {
    arquivo: "imagens/Letras/letra18.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "inova Academia 24 Horas — Fachada Externa",
    descricao: "Letras caixa metálicas brancas com contorno contrastante instaladas em fachada comercial."
  },
  {
    arquivo: "imagens/Letras/letra19.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Cultura Inglesa — Fachada Vertical",
    descricao: "Painel vermelho com brasão e letras caixa metálicas brancas em alto relevo."
  },
  {
    arquivo: "imagens/Letras/letra20.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Cultura Inglesa — Detalhe em Alto Relevo",
    descricao: "Visão frontal do logotipo e tipografia em letras caixa brancas sobre painel metálico."
  },
  {
    arquivo: "imagens/Letras/letra21.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "inova Academia 24 Horas — Iluminação Noturna",
    descricao: "Fachada acesa à noite destacando o brilho uniforme do acrílico com LED."
  },
  {
    arquivo: "imagens/Letras/letra22.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Letreiro Swift — Acrílico com LED",
    descricao: "Letras caixa com laterais metálicas pretas e frente em acrílico branco de alto brilho."
  },
  {
    arquivo: "imagens/Letras/letra23.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "I ♥ PANASONIC BR — Letreiro Monumental 3D",
    descricao: "Letras caixa de grande porte em chapa galvanizada pintada em branco e azul sobre base externa."
  },
  {
    arquivo: "imagens/Letras/letra24.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Mitsubishi L200 — Display de Showroom",
    descricao: "Letreiro 3D de piso com base preta, laterais metálicas e frente branca para exposição em concessionária."
  },
  {
    arquivo: "imagens/Letras/letra25.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "KAVAK.COM — Letras Caixa Iluminadas",
    descricao: "Letreiro de grande formato com laterais pretas e frente em acrílico branco com iluminação LED."
  },
  {
    arquivo: "imagens/Letras/letra26.jpeg",
    tipo: "imagem",
    categoria: "inox",
    titulo: "AD Brás | Jd Sidney — Aço Inox",
    descricao: "Letras caixa em aço inox com acabamento metálico fixadas diretamente sobre parede revestida."
  },
  {
    arquivo: "imagens/Letras/letra27.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "VERTIV — Logotipo e Letras com LED",
    descricao: "Conjunto de letras caixa e símbolo circular com frente em acrílico leitoso iluminado."
  },
  {
    arquivo: "imagens/Letras/letra28.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Heineken — Acrílico Verde e Estrela em LED",
    descricao: "Letras caixa iluminadas em verde e estrela vermelha em acrílico com LED de alto brilho."
  },
  {
    arquivo: "imagens/Letras/letra29.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Lojas Renner — Fachada de Shopping",
    descricao: "Letreiro iluminado em acrílico branco com LED instalado sobre fachada metálica vermelha."
  },
  {
    arquivo: "imagens/Letras/letra30.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Chilli Beans — Letras Caixa com LED",
    descricao: "Letreiro de grande impacto com frente em acrílico leitoso iluminado por LED de alta intensidade."
  },
  {
    arquivo: "imagens/Letras/letra31.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Bauducco — Letras Metálicas em Pintura Automotiva",
    descricao: "Logotipo cursivo em letras caixa metálicas com acabamento em pintura vermelha fosca."
  },
  {
    arquivo: "imagens/Letras/letra32.jpeg",
    tipo: "imagem",
    categoria: "galvanizado",
    titulo: "Santo Mercado — Pórtico Principal",
    descricao: "Letras caixa metálicas de grande destaque instaladas na fachada do Mercado Municipal de Santo Amaro."
  },
  {
    arquivo: "imagens/Letras/letra33.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Letreiro EQUIPAMENTOS — Acrílico Azul com LED",
    descricao: "Letras caixa com frente em acrílico azul-ciano e iluminação LED de alto destaque."
  },
  {
    arquivo: "imagens/Letras/letra34.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "DRESS & GO — Retroiluminação Efeito Halo",
    descricao: "Letras caixa pretas com iluminação indireta em LED branco quente sobre fachada clara."
  },
  {
    arquivo: "imagens/Letras/letra35.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Renner — Logotipo e Letras Iluminadas",
    descricao: "Conjunto em letras caixa com frente em acrílico leitoso e símbolo circular iluminado em LED."
  },
  {
    arquivo: "imagens/Letras/letra36.jpeg",
    tipo: "imagem",
    categoria: "inox",
    titulo: "Aché — Aço Inox Escovado em Painel Corporativo",
    descricao: "Letras caixa em aço inox escovado de alto padrão aplicadas em painel vermelho com iluminação perimetral."
  },
  {
    arquivo: "imagens/Letras/letras37.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Guararapes — Letras Caixa com Acrílico e LED",
    descricao: "Conjunto duplo de letras caixa com laterais pretas e frente em acrílico leitoso iluminado em LED branco."
  },
  {
    arquivo: "imagens/Letras/letra38.jpeg",
    tipo: "imagem",
    categoria: "acrilico",
    titulo: "Assembleia de Deus — Fachada com Efeito Halo",
    descricao: "Letras caixa metálicas e brasão com retroiluminação em LED azul e branco destacando toda a fachada à noite."
  }
];

const CATEGORIA_LABEL = {
  video: "Vídeo",
  inox: "Aço Inox",
  galvanizado: "Galvanizado",
  "latao-cobre": "Latão / Cobre",
  acrilico: "Acrílico",
  reformas: "Reformas"
};

const btnFilterTodos = document.getElementById("btn-filter-todos");
if (btnFilterTodos) {
  btnFilterTodos.textContent = `Todos (${PROJETOS.length})`;
}

// ================= RENDERIZA CARROSSEL =================
const carouselTrack = document.getElementById("carousel-track");
const carouselCaption = document.getElementById("carousel-caption");
const carouselCounter = document.getElementById("carousel-counter");
const prevBtn = document.getElementById("carousel-prev");
const nextBtn = document.getElementById("carousel-next");

let currentSlide = 0;

function renderCarousel() {
  if (!carouselTrack) return;

  carouselTrack.innerHTML = PROJETOS.map((item) => {
    const midia =
      item.tipo === "video"
        ? `<video src="${item.arquivo}" controls muted playsinline preload="metadata"></video>`
        : `<img src="${item.arquivo}" alt="${item.titulo}" loading="lazy">`;

    return `<div class="carousel-slide">${midia}</div>`;
  }).join("");

  updateCarousel();
}

function updateCarousel() {
  if (!carouselTrack) return;

  // Pausa qualquer vídeo ao trocar de slide
  carouselTrack.querySelectorAll("video").forEach((v) => v.pause());

  carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  carouselCaption.textContent = PROJETOS[currentSlide].titulo;
  carouselCounter.textContent = `${currentSlide + 1} / ${PROJETOS.length}`;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + PROJETOS.length) % PROJETOS.length;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % PROJETOS.length;
    updateCarousel();
  });
}

// ================= RENDERIZA CARDS + FILTRO + LIGHTBOX =================
const galleryGrid = document.getElementById("gallery-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightbox-content");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(item) {
  if (!lightbox) return;
  lightboxContent.innerHTML =
    item.tipo === "video"
      ? `<video src="${item.arquivo}" controls autoplay playsinline></video>`
      : `<img src="${item.arquivo}" alt="${item.titulo}">`;
  lightboxCaption.textContent = `${item.titulo} — ${item.descricao}`;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxContent.innerHTML = "";
}

if (lightboxClose && lightbox) {
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

function renderGallery(filtro = "todos") {
  if (!galleryGrid) return;

  const filtrados =
    filtro === "todos"
      ? PROJETOS
      : PROJETOS.filter((item) => item.categoria === filtro);

  galleryGrid.innerHTML = "";

  filtrados.forEach((item) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const midiaHTML =
      item.tipo === "video"
        ? `<video src="${item.arquivo}" muted playsinline preload="metadata"></video><span class="badge-video">▶ Vídeo</span>`
        : `<img src="${item.arquivo}" alt="${item.titulo}" loading="lazy">`;

    card.innerHTML = `
      <div class="project-media">${midiaHTML}</div>
      <div class="project-info">
        <span class="project-cat">${CATEGORIA_LABEL[item.categoria] || "Projeto"}</span>
        <h3>${item.titulo}</h3>
        <p>${item.descricao}</p>
      </div>
    `;

    card.querySelector(".project-media").addEventListener("click", () => openLightbox(item));
    galleryGrid.appendChild(card);
  });
}

const galleryHint = document.getElementById("gallery-hint");
let activeFilter = null;

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const clickedFilter = btn.dataset.filter;

    if (activeFilter === clickedFilter) {
      activeFilter = null;
      btn.classList.remove("active");
      galleryGrid.innerHTML = "";
      if (galleryHint) galleryHint.classList.remove("hidden");
      return;
    }

    activeFilter = clickedFilter;
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (galleryHint) galleryHint.classList.add("hidden");
    renderGallery(clickedFilter);
  });
});

renderCarousel();

// ================= FORMULÁRIO -> WHATSAPP =================
const quoteForm = document.getElementById("quote-form");

if (quoteForm) {
  quoteForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const servico = document.getElementById("servico").value;
    const material = document.getElementById("material").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    let texto = `Olá, ToniLETRAS! Gostaria de solicitar um orçamento.\n\n`;
    texto += `*Nome/Empresa:* ${nome}\n`;
    texto += `*Serviço:* ${servico}\n`;
    texto += `*Material:* ${material}\n`;

    if (mensagem) {
      texto += `*Detalhes:* ${mensagem}`;
    }

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

// ================= BOTÃO FLUTUANTE WHATSAPP =================
const whatsappFloat = document.getElementById("whatsapp-float");

if (whatsappFloat) {
  const msgPadrao = "Olá, ToniLETRAS! Vim pelo site e gostaria de fazer um orçamento.";
  whatsappFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msgPadrao)}`;
}

// ================= LOGO NO HEADER APÓS SAIR DA TELA INICIAL =================
const header = document.getElementById("header");
const heroSection = document.getElementById("inicio");

if (header && heroSection) {
  const heroObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        header.classList.toggle("show-logo", !entry.isIntersecting);
      });
    },
    {
      threshold: 0,
      rootMargin: "-76px 0px 0px 0px"
    }
  );

  heroObserver.observe(heroSection);
}

// CONFIGURAÇÕES DA LOJA: altere estes dados para personalizar o atendimento.
const whatsappLoja = "5531998118702"; // DDI + DDD + número, somente números
const emailLoja = "contato@eraumavez.com.br";

let filtroAtual = "Todas";
let buscaAtual = "";
let sacola = JSON.parse(localStorage.getItem("eraUmaVezSacola") || "[]");
const ordemColecoes = ["Encantos da Noite", "Conto de Fadas", "Felizes para sempre"];
const moeda = valor => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const productGrid = document.getElementById("productGrid");

function imagensDoProduto(produto) {
  const imagens = Array.isArray(produto.imagens) ? produto.imagens.filter(Boolean) : [];
  return imagens.length ? imagens : [produto.imagem];
}

function salvarSacola() {
  localStorage.setItem("eraUmaVezSacola", JSON.stringify(sacola));
  atualizarSacola();
}

function mostrarProdutos() {
  const lista = produtos.filter(produto => {
    const combinaColecao = filtroAtual === "Todas" || produto.colecao === filtroAtual;
    const texto = `${produto.nome} ${produto.colecao} ${produto.descricao}`.toLowerCase();
    return combinaColecao && texto.includes(buscaAtual.toLowerCase());
  }).sort((a, b) => {
    const ordemA = ordemColecoes.indexOf(a.colecao);
    const ordemB = ordemColecoes.indexOf(b.colecao);
    if (ordemA !== ordemB) {
      if (ordemA === -1) return 1;
      if (ordemB === -1) return -1;
      return ordemA - ordemB;
    }
    return a.id - b.id;
  });

  productGrid.innerHTML = lista.map(produto => `
    <article class="product-card">
      <button class="product-image" onclick="abrirProduto(${produto.id})" aria-label="Ver ${produto.nome}">
        <img src="${imagensDoProduto(produto)[0]}" alt="${produto.nome}" onerror="this.src='assets/placeholder.svg'">
        ${produto.selo ? `<span class="product-tag">${produto.selo}</span>` : ""}
      </button>
      <p class="product-category">${produto.colecao}</p>
      <button class="product-name" onclick="abrirProduto(${produto.id})">${produto.nome}</button>
      <div class="product-price">${moeda(produto.preco)} ${produto.precoAntigo ? `<del>${moeda(produto.precoAntigo)}</del>` : ""}</div>
      <p class="product-sizes">${produto.tamanhos.join(" · ")}</p>
      <div class="product-actions"><button class="add-button" onclick="adicionarSacola(${produto.id})">Adicionar à sacola</button><button class="view-button" onclick="abrirProduto(${produto.id})">Ver</button></div>
    </article>
  `).join("");

  if (!lista.length) productGrid.innerHTML = '<p class="no-products">Nenhuma peça encontrada. Tente outra busca.</p>';
}

function mudarFiltro(filtro) {
  filtroAtual = filtro;
  document.querySelectorAll(".filter").forEach(botao => botao.classList.toggle("active", botao.dataset.filter === filtro));
  mostrarProdutos();
}

function adicionarSacola(id, tamanho = "M") {
  const produto = produtos.find(item => item.id === id);
  if (!produto) return;
  const existente = sacola.find(item => item.id === id && item.tamanho === tamanho);
  if (existente) existente.quantidade++;
  else sacola.push({ id, tamanho, quantidade: 1 });
  salvarSacola();
  abrirSacola();
}

function atualizarSacola() {
  const quantidade = sacola.reduce((total, item) => total + item.quantidade, 0);
  document.getElementById("cartCount").textContent = quantidade;
  const cartItems = document.getElementById("cartItems");
  if (!sacola.length) {
    cartItems.innerHTML = '<p class="empty-cart">Sua sacola ainda está vazia.</p>';
  } else {
    cartItems.innerHTML = sacola.map(item => {
      const produto = produtos.find(p => p.id === item.id);
      if (!produto) return "";
      return `<div class="cart-item"><img src="${imagensDoProduto(produto)[0]}" alt=""><div class="cart-item-info"><strong>${produto.nome}</strong><small>Tamanho: ${item.tamanho} · ${item.quantidade} un.</small><b>${moeda(produto.preco * item.quantidade)}</b><button onclick="removerSacola(${item.id}, '${item.tamanho}')">Remover</button></div></div>`;
    }).join("");
  }
  const total = sacola.reduce((soma, item) => soma + (produtos.find(p => p.id === item.id)?.preco || 0) * item.quantidade, 0);
  document.getElementById("cartTotal").textContent = moeda(total);
}

function removerSacola(id, tamanho) {
  sacola = sacola.filter(item => !(item.id === id && item.tamanho === tamanho));
  salvarSacola();
}

function abrirSacola() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("overlay").classList.add("visible");
}
function fecharSacola() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("overlay").classList.remove("visible");
}

function abrirProduto(id) {
  const produto = produtos.find(item => item.id === id);
  if (!produto) return;
  const imagens = imagensDoProduto(produto);
  document.getElementById("productDetails").innerHTML = `
    <div class="dialog-gallery">
      <img class="dialog-main-image" src="${imagens[0]}" alt="${produto.nome} - foto 1" onerror="this.src='assets/placeholder.svg'">
      ${imagens.length > 1 ? `<div class="dialog-thumbnails" role="group" aria-label="Fotos de ${produto.nome}">${imagens.map((imagem, index) => `<button type="button" class="dialog-thumbnail${index === 0 ? " active" : ""}" data-gallery-index="${index}" aria-label="Ver foto ${index + 1}" aria-pressed="${index === 0}"><img src="${imagem}" alt=""></button>`).join("")}</div>` : ""}
    </div>
    <div class="dialog-info"><p class="product-category">${produto.colecao}</p><h2>${produto.nome}</h2><strong class="dialog-price">${moeda(produto.preco)}</strong><p>${produto.descricao}</p><label for="sizeSelect">Escolha o tamanho</label><select id="sizeSelect">${produto.tamanhos.map(t => `<option value="${t}">${t}</option>`).join("")}</select><button type="button" class="button button-dark" onclick="adicionarSacola(${produto.id}, document.getElementById('sizeSelect').value); document.getElementById('productDialog').close()">Adicionar à sacola</button></div>`;

  abrirModalComScrollPreservado(document.getElementById("productDialog"));
}

document.getElementById("productDetails").addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const thumbnail = event.target.closest(".dialog-thumbnail");
  if (!thumbnail) return;

  const gallery = thumbnail.closest(".dialog-gallery");
  const mainImage = gallery.querySelector(".dialog-main-image");
  const index = Number(thumbnail.dataset.galleryIndex);
  mainImage.src = thumbnail.querySelector("img").src;
  mainImage.alt = `${document.querySelector("#productDetails h2").textContent} - foto ${index + 1}`;
  gallery.querySelectorAll(".dialog-thumbnail").forEach(button => {
    const selected = button === thumbnail;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
});

let posicaoAntesDoModal = 0;
let modalScrollBloqueado = false;

function abrirModalComScrollPreservado(dialog) {
  if (modalScrollBloqueado) return;

  posicaoAntesDoModal = window.scrollY;
  modalScrollBloqueado = true;

  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.position = "fixed";
  document.body.style.top = `-${posicaoAntesDoModal}px`;
  document.body.style.width = "100%";
  if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;

  dialog.showModal();
}

function restaurarScrollAposModal() {
  if (!modalScrollBloqueado) return;

  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.width = "";
  document.body.style.paddingRight = "";
  const comportamentoScroll = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, posicaoAntesDoModal);
  document.documentElement.style.scrollBehavior = comportamentoScroll;
  modalScrollBloqueado = false;
}

// Eventos dos filtros e das coleções.
document.querySelectorAll(".filter").forEach(botao => botao.addEventListener("click", () => mudarFiltro(botao.dataset.filter)));
document.querySelectorAll("[data-collection-link]").forEach(link => link.addEventListener("click", () => mudarFiltro(link.dataset.collectionLink)));
document.getElementById("showAll").addEventListener("click", () => mudarFiltro("Todas"));
document.getElementById("cartButton").addEventListener("click", abrirSacola);
document.getElementById("closeCart").addEventListener("click", fecharSacola);
document.getElementById("overlay").addEventListener("click", fecharSacola);
document.getElementById("closeProduct").addEventListener("click", () => document.getElementById("productDialog").close());
document.getElementById("productDialog").addEventListener("close", restaurarScrollAposModal);
document.getElementById("productDialog").addEventListener("cancel", event => {
  event.preventDefault();
  document.getElementById("productDialog").close();
});

document.getElementById("searchButton").addEventListener("click", () => document.getElementById("searchBar").classList.toggle("show"));
document.getElementById("doSearch").addEventListener("click", () => {
  buscaAtual = document.getElementById("searchInput").value.trim();
  mudarFiltro("Todas");
  document.getElementById("produtos").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("searchInput").addEventListener("keydown", event => { if (event.key === "Enter") document.getElementById("doSearch").click(); });

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!sacola.length) return alert("Sua sacola está vazia.");
  const linhas = sacola.map(item => {
    const produto = produtos.find(p => p.id === item.id);
    return `${produto.nome} | Tamanho ${item.tamanho} | ${item.quantidade} un. | ${moeda(produto.preco * item.quantidade)}`;
  });
  const total = sacola.reduce((soma, item) => soma + produtos.find(p => p.id === item.id).preco * item.quantidade, 0);
  const mensagem = `Olá! Gostaria de fazer este pedido:\n\n${linhas.join("\n")}\n\nSubtotal: ${moeda(total)}`;
  window.open(`https://wa.me/${whatsappLoja}?text=${encodeURIComponent(mensagem)}`, "_blank");
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  alert("Obrigada pelo interesse! Configure uma ferramenta de e-mail para receber inscrições.");
  event.target.reset();
});
document.getElementById("menuButton").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("nav-open"));
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => document.getElementById("mainNav").classList.remove("nav-open")));
document.getElementById("emailLink").href = `mailto:${emailLoja}`;
document.getElementById("emailLink").textContent = emailLoja;
document.getElementById("whatsLink").href = `https://wa.me/${whatsappLoja}`;

mostrarProdutos();
atualizarSacola();

const scrollProgress = document.getElementById("scrollProgress");
const header = document.querySelector(".header");

function atualizarInterfaceAoRolar() {
  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progresso = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

  scrollProgress.style.transform = `scaleX(${progresso})`;
  header.classList.toggle("scrolled", scrollTop > 24);

  const heroImage = document.querySelector(".hero-image");
  if (heroImage && scrollTop < window.innerHeight) {
    heroImage.style.backgroundPosition = `center ${35 + scrollTop * 0.018}%`;
  }
}

window.addEventListener("scroll", atualizarInterfaceAoRolar, { passive: true });
atualizarInterfaceAoRolar();

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle("is-visible", entry.isIntersecting);
  });
}, {
  threshold: 0.12,
  rootMargin: "0px 0px -8% 0px"
});

const revealTargets = [
  ".section-heading",
  ".collection-card",
  ".story-image",
  ".story-copy",
  ".newsletter"
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (element.classList.contains("story-image")) {
      element.classList.add("reveal-left");
    } else if (element.classList.contains("story-copy")) {
      element.classList.add("reveal-right");
    } else {
      element.classList.add("reveal");
    }

    if (element.classList.contains("collection-card")) {
      element.classList.add(`reveal-delay-${(index % 3) + 1}`);
    }

    observer.observe(element);
  });
});

document.querySelectorAll(".hero-copy, .hero-image").forEach(element => observer.observe(element));

const observeProducts = () => {
  document.querySelectorAll(".product-card").forEach((card, index) => {
    if (!card.classList.contains("reveal")) {
      card.classList.add("reveal");
      card.style.transitionDelay = `${(index % 4) * 0.08}s`;
      observer.observe(card);
    }
  });
};

observeProducts();

const productGridObserver = new MutationObserver(observeProducts);
productGridObserver.observe(productGrid, { childList: true });

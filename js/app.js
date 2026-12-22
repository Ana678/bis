(() => {
  const TAMANHOS = ["PP", "P", "M", "G", "GG"];
  const CHAVE = "ecologica:sacola";
  const app = document.getElementById("app");
  const aviso = document.getElementById("aviso");

  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const reais = (v) => `R$ ${v.toLocaleString("pt-BR", { minimumFractionDigits: v % 1 ? 2 : 0 })}`;
  const precoDe = (p) => (p.preco == null ? "consulte" : reais(p.preco));
  const tamanhoDe = (p) => p.tamanho || "a confirmar";
  function totalDe(pecas) {
    const comPreco = pecas.filter((p) => p.preco != null);
    const soma = reais(comPreco.reduce((s, p) => s + p.preco, 0));
    if (comPreco.length === pecas.length) return soma;
    return comPreco.length ? `${soma} + a consultar` : "a consultar";
  }
  const achar = (id) => PECAS.find((p) => p.id === id);
  const foto = (arquivo) => `roupas/${encodeURIComponent(arquivo)}`;

  const limpar = (ids) =>
    [...new Set(ids)].filter((id) => achar(id) && !achar(id).vendida);

  let sacola = [];
  function lerSacola() {
    try {
      const ids = JSON.parse(localStorage.getItem(CHAVE));
      sacola = limpar(Array.isArray(ids) ? ids : []);
    } catch {
      sacola = [];
    }
  }
  function gravarSacola() {
    try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch {}
    mostrarContador();
  }
  function mostrarContador() {
    document.getElementById("contador").textContent = sacola.length;
    document.getElementById("botao-sacola").setAttribute("aria-label",
      `Sacola, ${sacola.length} ${sacola.length === 1 ? "peça" : "peças"}`);
  }

  function linkWhatsApp() {
    const pecas = sacola.map(achar);
    const naInternet = location.protocol.startsWith("http");
    const linhas = pecas.map((p) => {
      const url = naInternet ? `\n${location.href.split("#")[0]}#/peca/${p.id}` : "";
      return `• ${p.nome} (tamanho ${tamanhoDe(p)}): ${p.preco == null ? "preço a consultar" : reais(p.preco)}${url}`;
    });
    const texto = `Oi! Vim pelo site da ${LOJA.nome} e quero estas peças:\n\n${linhas.join("\n")}\n\nTotal: ${totalDe(pecas)}\n\nAinda estão disponíveis?`;
    return `https://wa.me/${LOJA.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;
  }

  let relogio;
  function avisar(texto) {
    aviso.textContent = texto;
    aviso.classList.add("visivel");
    clearTimeout(relogio);
    relogio = setTimeout(() => aviso.classList.remove("visivel"), 2600);
  }

  const parado = matchMedia("(prefers-reduced-motion: reduce)");

  const olheiro = new IntersectionObserver((vistos) => {
    vistos.filter((v) => v.isIntersecting).forEach((v) => {
      olheiro.unobserve(v.target);
      v.target.classList.add("chegou");
    });
  }, { threshold: 0.15 });
  function animarCabides() {
    olheiro.disconnect();
    app.querySelectorAll(".cabides").forEach((u) => {
      [...u.children].forEach((c, i) => c.style.setProperty("--i", i % 6));
      olheiro.observe(u);
    });
  }

  function voarParaSacola() {
    const botao = document.getElementById("botao-sacola");
    const img = document.getElementById("principal");
    if (parado.matches || !img) return;
    const de = img.getBoundingClientRect();
    const ate = botao.getBoundingClientRect();
    const copia = img.cloneNode();
    copia.removeAttribute("id");
    copia.alt = "";
    copia.className = "voando";
    Object.assign(copia.style, { left: `${de.left}px`, top: `${de.top}px`, width: `${de.width}px`, height: `${de.height}px` });
    document.body.append(copia);
    const x = ate.left + ate.width / 2 - (de.left + de.width / 2);
    const y = ate.top + ate.height / 2 - (de.top + de.height / 2);
    copia.animate([
      { transform: "none", opacity: 1 },
      { transform: `translate(${x * 0.35}px, ${y * 0.35 + 30}px) scale(.42) rotate(-9deg)`, opacity: 1, offset: 0.45 },
      { transform: `translate(${x}px, ${y}px) scale(.05) rotate(8deg)`, opacity: 0.7 },
    ], { duration: 720, easing: "cubic-bezier(.5,0,.3,1)" }).finished.finally(() => {
      copia.remove();
      botao.animate([{ transform: "none" }, { transform: "scale(1.2) rotate(-4deg)" }, { transform: "scale(.95) rotate(2deg)" }, { transform: "none" }], { duration: 420 });
    });
  }

  const CABIDE = `<svg class="cabide" viewBox="0 0 150 66" aria-hidden="true"><path d="M67 13c0-13 17-12 17-1 0 8-9 8-9 17M75 29C58 32 38 38 22 45M75 29c17 3 37 9 53 16M18 46h114"/><rect x="22" y="43" width="15" height="21" rx="4"/><rect x="113" y="43" width="15" height="21" rx="4"/></svg>`;

  const cartao = (p) => `
    <li class="cartao${p.vendida ? " vendida" : ""}">
      <a href="#/peca/${p.id}">
        <span class="balanco">${CABIDE}
          <span class="moldura">
            <img src="${foto(p.fotos[0])}" alt="" style="object-position:${esc(p.foco || "50% 50%")}" loading="lazy" width="1024" height="1280">
            <span class="etiqueta">${p.vendida ? "vendida" : precoDe(p)}</span>
          </span>
        </span>
        <strong>${esc(p.nome)}</strong>
        <span class="tam">Tamanho ${esc(tamanhoDe(p))}</span>
      </a>
    </li>`;

  let filtro = "todas";
  const letras = (p) => [p.filtro || p.tamanho].flat();
  const serve = (p) => filtro === "todas" || letras(p).includes(filtro) || !!p.tamanho && !letras(p).some((l) => TAMANHOS.includes(l));
  const daCategoria = (id) =>
    PECAS.filter((p) => p.categoria === id && serve(p)).sort((a, b) => !!a.vendida - !!b.vendida);

  const tamanhosDe = (pecas) =>
    TAMANHOS.filter((t) => pecas.some((p) => !p.vendida && letras(p).includes(t)));

  function filtros(pecas) {
    const tamanhos = tamanhosDe(pecas);
    if (tamanhos.length && !tamanhos.includes(filtro)) filtro = "todas";
    if (tamanhos.length < 2) return "";
    return `
      <div class="filtros" role="group" aria-label="Filtrar por tamanho">
        ${["todas", ...tamanhos].map((t) => `<button type="button" data-tam="${t}" aria-pressed="${t === filtro}">${t}</button>`).join("")}
      </div>`;
  }

  function araras() {
    return CATEGORIAS.map((c) => {
      const pecas = daCategoria(c.id);
      if (!pecas.length) return "";
      return `
        <section class="arara" aria-labelledby="t-${c.id}">
          <div class="arara-topo">
            <h2 id="t-${c.id}">${esc(c.nome)}</h2>
            <span class="setas"><button type="button" data-rolar="-1" aria-label="Voltar em ${esc(c.nome)}">←</button><button type="button" data-rolar="1" aria-label="Avançar em ${esc(c.nome)}">→</button></span>
            <a href="#/categoria/${c.id}" aria-label="Ver todas: ${esc(c.nome)}">ver todas</a>
          </div>
          <div class="trilho"><ul class="cabides" data-cat="${c.id}">${pecas.map(cartao).join("")}</ul></div>
        </section>`;
    }).join("");
  }

  function vitrine() {
    app.innerHTML = `
      <section class="entrada">
        <svg class="onda" viewBox="0 0 360 290" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26C40-2 90 4 130 16S230 30 270 10 340 0 360 12V256C330 290 290 292 250 274S170 258 130 280 40 310 0 278Z"/></svg>
        <div class="entrada-dentro">
          <div><h1 tabindex="-1">${"roupa boa merece bis".split(" ").map((t, i) => `<span style="--i:${i}">${t}</span>`).join(" ")}</h1>
          <p>Peças únicas de segunda mão, prontas para sair de novo.</p></div>
          <div class="gato"><svg viewBox="0 0 200 220" preserveAspectRatio="none" aria-hidden="true"><path d="M196 24C158-8 74-6 34 38S-12 120 14 164 110 236 164 206 214 150 200 110 226 52 196 24Z"/></svg><img src="img/gato-sacola.webp" alt="Gatinho laranja de óculos escuros segurando uma sacola de compras" width="673" height="1079"></div>
        </div>
      </section>
      ${filtros(PECAS)}
      <div id="araras">${araras()}</div>
      <section class="como" aria-labelledby="t-como">
        <h2 id="t-como">como comprar</h2>
        <ol><li><strong>Escolha</strong> Abra a peça para ver as fotos e o tamanho de perto.</li>
        <li><strong>Ponha na sacola</strong> Pode juntar quantas peças quiser.</li>
        <li><strong>Chame no WhatsApp</strong> O pedido vai pronto. Pagamento e entrega são combinados por lá.</li></ol>
      </section>`;
    ajustarSetas();
    animarCabides();
  }

  function categoria(id) {
    const c = CATEGORIAS.find((x) => x.id === id);
    if (!c) return naoAchei();
    const barra = filtros(PECAS.filter((p) => p.categoria === id));
    const pecas = daCategoria(id);
    app.innerHTML = `
      <div class="pagina"><a class="voltar" href="#/">← todas as araras</a><h1 tabindex="-1">${esc(c.nome)}</h1></div>
      ${barra}
      ${pecas.length ? `<ul class="cabides grade">${pecas.map(cartao).join("")}</ul>` : `<div class="vazio"><p>Esta arara está vazia por enquanto.</p></div>`}`;
    animarCabides();
    return c.nome;
  }

  function acao(p) {
    if (p.vendida) return `<p class="botao parado">vendida</p>`;
    return sacola.includes(p.id)
      ? `<a class="botao" href="#/sacola">ver sacola</a>`
      : `<button type="button" class="botao" data-por="${p.id}">pôr na sacola</button>`;
  }

  function peca(id) {
    const p = achar(id);
    if (!p) return naoAchei();
    const linhas = [
      ["Tamanho", tamanhoDe(p)],
      ["Medidas", p.medidas],
      ["Modelo", p.categoria === "acessorios" || p.semModelo ? "" : LOJA.modelo],
      ["Material", p.tecido],
      ["Estado", p.estado],
    ].filter(([, valor]) => valor);
    app.innerHTML = `
      <div class="pagina peca">
        <a class="voltar" href="#/">← voltar para a arara</a>
        <div class="fotos">
          <img class="principal" id="principal" src="${foto(p.fotos[0])}" alt="${esc(p.nome)}, foto 1" width="1024" height="1280">
          ${p.fotos.length > 1 ? `<div class="miniaturas">${p.fotos.map((f, i) => `<button type="button" data-foto="${i}" aria-pressed="${!i}" aria-label="Ver foto ${i + 1}"><img src="${foto(f)}" alt="" width="1024" height="1280"></button>`).join("")}</div>` : ""}
        </div>
        <div class="ficha">
          <h1 tabindex="-1">${esc(p.nome)}</h1>
          <p class="preco">${precoDe(p)}</p>
          <dl>
            ${linhas.map(([nome, valor]) => `<dt>${nome}</dt><dd>${esc(valor)}</dd>`).join("")}
          </dl>
          <p class="nota">Peça única. Pagamento e entrega são combinados pelo WhatsApp.</p>
          <div id="acao">${acao(p)}</div>
        </div>
      </div>`;
    return p.nome;
  }

  function paginaSacola() {
    if (!sacola.length) {
      app.innerHTML = `
        <div class="pagina sacola-vazia"><h1 tabindex="-1">sua sacola está vazia</h1>
        <p>Tem uma arara inteira esperando por você.</p><a class="botao" href="#/">ver as peças</a></div>`;
      return "sacola";
    }
    const pecas = sacola.map(achar);
    app.innerHTML = `
      <div class="pagina sacola">
        <div>
          <a class="voltar" href="#/">← continuar olhando</a>
          <h1 tabindex="-1">sua sacola</h1>
          <ul class="itens">${pecas.map((p) => `
            <li><a href="#/peca/${p.id}" tabindex="-1" aria-hidden="true"><img src="${foto(p.fotos[0])}" alt="" style="object-position:${esc(p.foco || "50% 50%")}" width="1024" height="1280"></a>
              <div><a href="#/peca/${p.id}"><strong>${esc(p.nome)}</strong></a><span>Tamanho ${esc(tamanhoDe(p))}</span>
              <button type="button" data-tirar="${p.id}" aria-label="Tirar ${esc(p.nome)} da sacola">tirar</button></div>
              <b>${precoDe(p)}</b></li>`).join("")}</ul>
          <p class="total"><span>total</span><span>${totalDe(pecas)}</span></p>
        </div>
        <section class="fechar">
          <div class="fechar-gato"><img src="img/gato-celular.webp" alt="Gatinho laranja de óculos escuros ao telefone, cheio de sacolas" width="956" height="857"></div>
          <div class="fechar-texto"><p>Seu pedido vai pronto para o WhatsApp. Lá a gente confirma se a peça ainda está disponível e combina pagamento e entrega.</p>
          <a class="botao" id="whats" href="${esc(linkWhatsApp())}" target="_blank" rel="noopener">chamar no WhatsApp</a></div>
        </section>
      </div>`;
    return "sacola";
  }

  function naoAchei() {
    app.innerHTML = `
      <div class="pagina sacola-vazia"><h1 tabindex="-1">essa peça não está mais aqui</h1>
      <p>Ela pode ter saído da arara, mas tem outras esperando.</p><a class="botao" href="#/">ver as peças</a></div>`;
    return "não encontrada";
  }

  let anterior = null;
  let alturaVitrine = 0;
  const ladoArara = {};

  function rota(primeira) {
    const atual = location.hash.replace(/^#\/?/, "");
    if (anterior === "") {
      alturaVitrine = scrollY;
      app.querySelectorAll("[data-cat]").forEach((u) => { ladoArara[u.dataset.cat] = u.scrollLeft; });
    }
    const [tipo, id] = atual.split("/");
    const titulo =
      !tipo ? vitrine()
      : tipo === "peca" ? peca(id)
      : tipo === "categoria" ? categoria(id)
      : tipo === "sacola" ? paginaSacola()
      : naoAchei();
    document.title = titulo ? `${titulo} | ${LOJA.nome}` : LOJA.nome;

    const voltou = !tipo && anterior && anterior.startsWith("peca/");
    if (voltou) app.querySelectorAll("[data-cat]").forEach((u) => { u.scrollLeft = ladoArara[u.dataset.cat] || 0; });
    if (primeira !== true) app.querySelector("h1").focus({ preventScroll: true });
    scrollTo({ top: voltou ? alturaVitrine : 0, behavior: "instant" });
    anterior = tipo ? atual : "";
  }

  function ajustarSetas() {
    app.querySelectorAll(".arara").forEach((a) => {
      const u = a.querySelector(".cabides");
      a.querySelector(".setas").hidden = u.scrollWidth <= u.clientWidth + 2;
    });
  }

  app.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.tam) {
      filtro = b.dataset.tam;
      const rotaCategoria = location.hash.match(/^#\/categoria\/(.+)/);
      if (rotaCategoria) categoria(rotaCategoria[1]);
      else {
        document.getElementById("araras").innerHTML = araras();
        app.querySelectorAll(".filtros [data-tam]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.tam === filtro));
        ajustarSetas();
        animarCabides();
      }
      app.querySelector(`.filtros [data-tam="${filtro}"]`).focus({ preventScroll: true });
    } else if (b.dataset.rolar) {
      const u = b.closest(".arara").querySelector(".cabides");
      u.scrollBy({ left: b.dataset.rolar * u.clientWidth * 0.8 });
    } else if (b.dataset.foto) {
      const p = achar(location.hash.split("/")[2]);
      const img = document.getElementById("principal");
      img.src = foto(p.fotos[b.dataset.foto]);
      img.alt = `${p.nome}, foto ${+b.dataset.foto + 1}`;
      app.querySelectorAll("[data-foto]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    } else if (b.dataset.por) {
      sacola = limpar([...sacola, b.dataset.por]);
      voarParaSacola();
      gravarSacola();
      document.getElementById("acao").innerHTML = acao(achar(b.dataset.por));
      app.querySelector("#acao .botao").focus();
      avisar("Está na sacola!");
    } else if (b.dataset.tirar) {
      sacola = sacola.filter((id) => id !== b.dataset.tirar);
      gravarSacola();
      paginaSacola();
      app.querySelector("h1").focus({ preventScroll: true });
      avisar("Peça tirada da sacola.");
    }
  });

  addEventListener("hashchange", rota);
  addEventListener("resize", ajustarSetas);
  addEventListener("storage", (e) => {
    if (e.key !== CHAVE) return;
    lerSacola();
    mostrarContador();
    if (/^#\/(sacola|peca)/.test(location.hash)) rota();
  });

  history.scrollRestoration = "manual";
  document.getElementById("logo-nome").textContent = LOJA.nome;
  document.getElementById("teste").hidden = !LOJA.versaoDeTeste;
  lerSacola();
  gravarSacola();
  rota(true);
})();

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
    document.getElementById("botao-sacola").classList.toggle("cheia", sacola.length > 0);
    document.getElementById("botao-sacola").setAttribute("aria-label",
      `Sacola, ${sacola.length} ${sacola.length === 1 ? "peça" : "peças"}`);
  }

  const conversa = (texto) => `https://wa.me/${LOJA.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;

  function linkWhatsApp() {
    const pecas = sacola.map(achar);
    const naInternet = location.protocol.startsWith("http");
    const linhas = pecas.map((p) => {
      const url = naInternet ? `\n${location.href.split("#")[0]}#/peca/${p.id}` : "";
      return `• ${p.nome} (tamanho ${tamanhoDe(p)}): ${p.preco == null ? "preço a consultar" : reais(p.preco)}${url}`;
    });
    const texto = `Oi! Vim pelo site do ${LOJA.nome} e quero estas peças:\n\n${linhas.join("\n")}\n\nTotal: ${totalDe(pecas)}\n\nAinda estão disponíveis?`;
    return conversa(texto);
  }

  const ajuda = document.getElementById("ajuda");
  function abrirAjuda() {
    const [, tipo, id] = location.hash.split("/");
    const p = tipo === "peca" && achar(id);
    document.getElementById("ajuda-whats").href = conversa(p
      ? `Oi! Estou vendo a peça "${p.nome}" (tamanho ${tamanhoDe(p)}) no site do ${LOJA.nome} e queria falar com vocês.`
      : `Oi! Estou no site do ${LOJA.nome} e queria falar com vocês.`);
    ajuda.showModal();
    ajuda.querySelector(".ajuda-corpo").scrollTop = 0;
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
    const img = app.querySelectorAll(".galeria img")[fotoAtual()];
    if (parado.matches || !img) return;
    const de = img.getBoundingClientRect();
    const ate = botao.getBoundingClientRect();
    const copia = img.cloneNode();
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

  const ESQUERDA = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 19-7-7 7-7M19 12H5"/></svg>`;
  const DIREITA = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>`;
  const LIXEIRA = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"/></svg>`;

  const LUPA = `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>`;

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
            <span class="setas"><button type="button" data-rolar="-1" aria-label="Voltar em ${esc(c.nome)}">${ESQUERDA}</button><button type="button" data-rolar="1" aria-label="Avançar em ${esc(c.nome)}">${DIREITA}</button></span>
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
          <p>Peças únicas de segunda mão, prontas para sair de novo.</p><button type="button" class="link-ajuda" data-ajuda>como funciona?</button></div>
          <div class="gato"><svg viewBox="0 0 200 220" preserveAspectRatio="none" aria-hidden="true"><path d="M196 24C158-8 74-6 34 38S-12 120 14 164 110 236 164 206 214 150 200 110 226 52 196 24Z"/></svg><img src="img/gato-sacola.webp" alt="Gatinho laranja de óculos escuros segurando uma sacola de compras" width="673" height="1079"></div>
        </div>
      </section>
      ${filtros(PECAS)}
      <div id="araras">${araras()}</div>
      <section class="como" aria-labelledby="t-como">
        <h2 id="t-como">como comprar</h2>
        <ol><li><strong>Escolha</strong> Abra a peça para ver as fotos e o tamanho de perto.</li>
        <li><strong>Coloque na sacola</strong> Pode juntar quantas peças quiser.</li>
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
      <div class="pagina"><a class="voltar" href="#/">${ESQUERDA}todas as araras</a><h1 tabindex="-1">${esc(c.nome)}</h1></div>
      ${barra}
      ${pecas.length ? `<ul class="cabides grade">${pecas.map(cartao).join("")}</ul>` : `<div class="vazio"><p>Esta arara está vazia por enquanto.</p></div>`}`;
    animarCabides();
    return c.nome;
  }

  function acao(p) {
    if (p.vendida) return `<p class="botao parado">vendida</p>`;
    return sacola.includes(p.id)
      ? `<a class="botao" href="#/sacola">ver sacola</a>`
      : `<button type="button" class="botao" data-por="${p.id}">colocar na sacola</button>`;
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
        <a class="voltar" href="#/">${ESQUERDA}voltar para a arara</a>
        <div class="fotos">
          <div class="galeria-moldura">
            <div class="galeria">${p.fotos.map((f, i) => `<button type="button" data-ampliar="${i}" aria-label="Ampliar foto ${i + 1} de ${p.fotos.length}"><img class="principal" src="${foto(f)}" alt="${esc(p.nome)}, foto ${i + 1}" width="1024" height="1280" draggable="false"></button>`).join("")}</div>
            <span class="lupa">${LUPA}</span>
          </div>
          ${p.fotos.length > 1 ? `<div class="miniaturas">${p.fotos.map((f, i) => `<button type="button" data-foto="${i}" aria-pressed="${!i}" aria-label="Ver foto ${i + 1}"><img src="${foto(f)}" alt="" width="1024" height="1280"></button>`).join("")}</div>` : ""}
        </div>
        <div class="ficha">
          <h1 tabindex="-1">${esc(p.nome)}</h1>
          <p class="preco">${precoDe(p)}</p>
          <dl>
            ${linhas.map(([nome, valor]) => `<dt>${nome}</dt><dd>${esc(valor)}</dd>`).join("")}
          </dl>
          <p class="nota">Peça única. Pagamento e entrega são combinados pelo WhatsApp. <button type="button" class="link-ajuda" data-ajuda>Como funciona a compra?</button></p>
          <div id="acao">${acao(p)}</div>
        </div>
      </div>`;
    prepararGaleria();
    return p.nome;
  }

  const galeria = () => app.querySelector(".galeria");
  const fotoAtual = () => {
    const g = galeria();
    return g && g.clientWidth ? Math.round(g.scrollLeft / g.clientWidth) : 0;
  };
  function irParaFoto(i, comportamento = parado.matches ? "instant" : "smooth") {
    const g = galeria();
    g.scrollTo({ left: i * g.clientWidth, behavior: comportamento });
  }

  let arrastouGaleria = false;
  function prepararGaleria() {
    const g = galeria();
    g.addEventListener("scroll", () => {
      const atual = fotoAtual();
      app.querySelectorAll("[data-foto]").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.foto === atual));
    }, { passive: true });

    // No toque o navegador já arrasta sozinho; isto é só para o mouse.
    let inicio = null;
    g.addEventListener("pointerdown", (e) => {
      arrastouGaleria = false;
      if (e.pointerType === "mouse" && e.button === 0) inicio = { x: e.clientX, rolagem: g.scrollLeft, foto: fotoAtual() };
    });
    g.addEventListener("pointermove", (e) => {
      if (!inicio) return;
      const dx = e.clientX - inicio.x;
      if (!arrastouGaleria && Math.abs(dx) > 6) {
        arrastouGaleria = true;
        g.setPointerCapture(e.pointerId);
        g.classList.add("arrastando");
      }
      if (arrastouGaleria) g.scrollLeft = inicio.rolagem - dx;
    });
    const soltar = (e) => {
      if (!inicio) return;
      const dx = e.clientX - inicio.x;
      const alvo = Math.abs(dx) > 50 ? inicio.foto - Math.sign(dx) : inicio.foto;
      inicio = null;
      if (!arrastouGaleria) return;
      irParaFoto(Math.max(0, Math.min(g.children.length - 1, alvo)));
      setTimeout(() => g.classList.remove("arrastando"), 450);
    };
    g.addEventListener("pointerup", soltar);
    g.addEventListener("pointercancel", soltar);
  }

  const zoom = document.getElementById("zoom");
  const palco = zoom.querySelector(".zoom-palco");
  const zoomFoto = document.getElementById("zoom-foto");
  const ZOOM_MAX = 4;
  let fotosZoom = [];
  let vista = { i: 0, escala: 1, x: 0, y: 0 };

  function desenharZoom(suave) {
    const folgaX = Math.max(0, (zoomFoto.offsetWidth * vista.escala - palco.clientWidth) / 2);
    const folgaY = Math.max(0, (zoomFoto.offsetHeight * vista.escala - palco.clientHeight) / 2);
    if (vista.escala > 1) {
      vista.x = Math.max(-folgaX, Math.min(folgaX, vista.x));
      vista.y = Math.max(-folgaY, Math.min(folgaY, vista.y));
    }
    zoomFoto.style.transition = suave && !parado.matches ? "transform .25s ease-out" : "none";
    zoomFoto.style.transform = `translate(${vista.x}px, ${vista.y}px) scale(${vista.escala})`;
    palco.classList.toggle("ampliada", vista.escala > 1);
  }
  function escalar(escala, px, py, suave) {
    const nova = Math.max(1, Math.min(ZOOM_MAX, escala));
    const r = palco.getBoundingClientRect();
    const cx = px - r.left - r.width / 2;
    const cy = py - r.top - r.height / 2;
    const razao = nova / vista.escala;
    vista.x = nova === 1 ? 0 : cx - (cx - vista.x) * razao;
    vista.y = nova === 1 ? 0 : cy - (cy - vista.y) * razao;
    vista.escala = nova;
    desenharZoom(suave);
  }
  function mostrarZoom(i) {
    vista = { i: Math.max(0, Math.min(fotosZoom.length - 1, i)), escala: 1, x: 0, y: 0 };
    const original = fotosZoom[vista.i];
    zoomFoto.src = original.src;
    zoomFoto.alt = original.alt;
    document.getElementById("zoom-conta").textContent = fotosZoom.length > 1 ? `${vista.i + 1} de ${fotosZoom.length}` : "";
    zoom.querySelectorAll("[data-passar]").forEach((b) => { b.hidden = !fotosZoom[vista.i + +b.dataset.passar]; });
    desenharZoom();
    irParaFoto(vista.i, "instant");
  }
  function abrirZoom(i) {
    fotosZoom = [...app.querySelectorAll(".galeria img")];
    zoom.showModal();
    mostrarZoom(i);
  }

  const dedos = new Map();
  let gesto = null;
  let mexeu = false;
  const distancia = ([a, b]) => Math.hypot(a.x - b.x, a.y - b.y);
  palco.addEventListener("pointerdown", (e) => {
    if (e.button) return;
    if (!dedos.size) mexeu = false;
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    palco.setPointerCapture(e.pointerId);
    gesto = { px: e.clientX, py: e.clientY, x: vista.x, y: vista.y, escala: vista.escala, distancia: dedos.size === 2 ? distancia([...dedos.values()]) : 0 };
  });
  palco.addEventListener("pointermove", (e) => {
    if (!dedos.has(e.pointerId)) return;
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (dedos.size === 2) {
      mexeu = true;
      const [a, b] = [...dedos.values()];
      escalar(gesto.escala * distancia([a, b]) / gesto.distancia, (a.x + b.x) / 2, (a.y + b.y) / 2);
    } else if (dedos.size === 1) {
      const dx = e.clientX - gesto.px;
      const dy = e.clientY - gesto.py;
      if (!mexeu && Math.hypot(dx, dy) < 8) return;
      mexeu = true;
      vista.x = gesto.x + dx;
      if (vista.escala > 1) vista.y = gesto.y + dy;
      desenharZoom();
    }
  });
  function soltarDedo(e) {
    if (!dedos.delete(e.pointerId)) return;
    if (dedos.size) {
      const [d] = dedos.values();
      gesto = { px: d.x, py: d.y, x: vista.x, y: vista.y, escala: vista.escala };
    } else if (vista.escala === 1 && vista.x) {
      const proxima = vista.i - Math.sign(vista.x);
      if (Math.abs(vista.x) > 60 && fotosZoom[proxima]) mostrarZoom(proxima);
      else { vista.x = 0; desenharZoom(true); }
    }
  }
  palco.addEventListener("pointerup", soltarDedo);
  palco.addEventListener("pointercancel", soltarDedo);
  palco.addEventListener("click", (e) => {
    if (mexeu) return;
    const r = zoomFoto.getBoundingClientRect();
    const naFoto = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!naFoto) zoom.close();
    else escalar(vista.escala > 1 ? 1 : 2.5, e.clientX, e.clientY, true);
  });
  palco.addEventListener("wheel", (e) => {
    e.preventDefault();
    escalar(vista.escala * Math.exp(-e.deltaY * 0.002), e.clientX, e.clientY);
  }, { passive: false });
  zoom.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.passar) mostrarZoom(vista.i + +b.dataset.passar);
    else zoom.close();
  });
  zoom.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") mostrarZoom(vista.i - 1);
    if (e.key === "ArrowRight") mostrarZoom(vista.i + 1);
  });
  zoom.addEventListener("close", () => dedos.clear());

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
          <a class="voltar" href="#/">${ESQUERDA}continuar olhando</a>
          <h1 tabindex="-1">sua sacola</h1>
          <ul class="itens">${pecas.map((p) => `
            <li><a href="#/peca/${p.id}" tabindex="-1" aria-hidden="true"><img src="${foto(p.fotos[0])}" alt="" style="object-position:${esc(p.foco || "50% 50%")}" width="1024" height="1280"></a>
              <div><a href="#/peca/${p.id}"><strong>${esc(p.nome)}</strong></a><span>Tamanho ${esc(tamanhoDe(p))}</span>
              <button type="button" data-tirar="${p.id}" aria-label="Tirar ${esc(p.nome)} da sacola">${LIXEIRA}<span>tirar</span></button></div>
              <b>${precoDe(p)}</b></li>`).join("")}</ul>
          <p class="total"><span>total</span><span>${totalDe(pecas)}</span></p>
        </div>
        <section class="fechar">
          <div class="fechar-gato"><img src="img/gato-celular.webp" alt="Gatinho laranja de óculos escuros ao telefone, cheio de sacolas" width="956" height="857"></div>
          <div class="fechar-texto"><p>Seu pedido vai pronto para o WhatsApp. Lá a gente confirma se a peça ainda está disponível e combina pagamento e entrega.</p>
          <a class="botao" id="whats" href="${esc(linkWhatsApp())}" target="_blank" rel="noopener">chamar no WhatsApp</a><button type="button" class="link-ajuda" data-ajuda>como funciona a compra?</button></div>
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
  let peloLogo = false;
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

    const voltou = !tipo && !peloLogo && anterior && anterior.startsWith("peca/");
    peloLogo = false;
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
      irParaFoto(+b.dataset.foto);
    } else if (b.dataset.ampliar) {
      if (!arrastouGaleria) abrirZoom(+b.dataset.ampliar);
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

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-ajuda]")) abrirAjuda();
    else if (e.target === ajuda || e.target.closest("[data-fechar]")) ajuda.close();
  });

  document.querySelector(".logo").addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (anterior) { peloLogo = true; return; }
    e.preventDefault();
    scrollTo({ top: 0, behavior: parado.matches ? "instant" : "smooth" });
  });

  addEventListener("hashchange", () => { ajuda.close(); zoom.close(); rota(); });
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

"use strict";

/*
Planejamento — dados → classificar → resumir
Tema: emblemas do SapaClub.
Entrada: meses selecionados e termo de busca.
Processamento: filtrar e classificar cada emblema.
Saída: cartões e resumo atualizados na página.
*/

const emblemas = [
  {
    meses: 1,
    nome: "Faísca",
    simbolo: "✦",
    cor: "#f3c86a",
    fundo: "#fff1c9",
    descricao: "Seu primeiro mês no clube.",
  },
  {
    meses: 2,
    nome: "Brilho",
    simbolo: "♥",
    cor: "#ff8fa3",
    fundo: "#ffe1e7",
    descricao: "Dois meses criando laços.",
  },
  {
    meses: 3,
    nome: "Constelação",
    simbolo: "✧",
    cor: "#c6a2ed",
    fundo: "#eadcff",
    descricao: "Três meses brilhando em comunidade.",
  },
  {
    meses: 6,
    nome: "Orgulho",
    simbolo: "★",
    cor: "#84c9ad",
    fundo: "#d6f0e4",
    descricao: "Seis meses celebrando quem você é.",
  },
  {
    meses: 9,
    nome: "Raízes",
    simbolo: "❋",
    cor: "#f2a96c",
    fundo: "#ffe3ca",
    descricao: "Nove meses de histórias compartilhadas.",
  },
  {
    meses: 12,
    nome: "Lenda",
    simbolo: "✿",
    cor: "#91b8e8",
    fundo: "#dceaff",
    descricao: "Um ano de histórias e orgulho.",
  },
  {
    meses: 18,
    nome: "Ícone",
    simbolo: "☼",
    cor: "#d995c5",
    fundo: "#f5ddf0",
    descricao: "Dezoito meses fazendo parte da história.",
  },
  {
    meses: 24,
    nome: "Eternidade",
    simbolo: "✺",
    cor: "#e7a56d",
    fundo: "#ffead8",
    descricao: "Dois anos de orgulho e comunidade.",
  },
];

function classificarEmblema(emblema, mesesAtuais) {
  let estado;

  if (mesesAtuais >= emblema.meses) {
    estado = "unlocked";
  } else if (emblema.meses - mesesAtuais <= 2) {
    estado = "locked perto";
  } else {
    estado = "locked";
  }

  let grupo;

  switch (emblema.meses) {
    case 1:
      grupo = "inicio";
      break;
    case 2:
    case 3:
      grupo = "primeiros-lacos";
      break;
    case 6:
    case 9:
      grupo = "comunidade";
      break;
    default:
      grupo = "marcos-longos";
  }

  return { estado, grupo };
}

function contarEmblemasProximos(lista, mesesAtuais) {
  let totalProximos = 0;

  for (const emblema of lista) {
    if (
      mesesAtuais < emblema.meses &&
      emblema.meses - mesesAtuais <= 2
    ) {
      totalProximos += 1;
    }
  }

  return totalProximos;
}

function encontrarProximoEmblema(lista, mesesAtuais) {
  let indice = 0;

  while (indice < lista.length && lista[indice].meses <= mesesAtuais) {
    indice += 1;
  }

  return lista[indice] || null;
}

const chavePasse = "sapaclub-passe";
const chaveFavoritos = "sapaclub-favoritos";

const listaEmblemas = document.querySelector("#badge-list");
const campoBuscaEmblemas = document.querySelector("#badge-search");
const resumoEmblemas = document.querySelector("#badge-summary");
const controleMeses = document.querySelector("#months");
const botaoSalvarPasse = document.querySelector("#save-pass");
const formulario = document.querySelector("#join-form");
const mensagemFormulario = document.querySelector("#form-status");

function lerDados(chave, valorPadrao) {
  try {
    const dados = localStorage.getItem(chave);
    return dados ? JSON.parse(dados) : valorPadrao;
  } catch {
    return valorPadrao;
  }
}

function salvarDados(chave, dados) {
  localStorage.setItem(chave, JSON.stringify(dados));
}

function criarImagemEmblema(emblema) {
  const namespace = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(namespace, "svg");

  svg.setAttribute("class", "badge-svg");
  svg.setAttribute("viewBox", "0 0 120 120");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", `Emblema ${emblema.nome}`);

  const forma = document.createElementNS(namespace, "path");
  forma.setAttribute(
    "d",
    "M60 5 74 15 91 11 98 28 114 38 108 56 115 72 101 85 100 103 81 105 68 117 52 108 35 115 26 98 9 91 15 73 5 58 17 43 16 25 35 23 47 8Z",
  );
  forma.setAttribute("fill", emblema.cor);
  forma.setAttribute("stroke", "#fff8f0");
  forma.setAttribute("stroke-width", "4");

  const centro = document.createElementNS(namespace, "circle");
  centro.setAttribute("cx", "60");
  centro.setAttribute("cy", "61");
  centro.setAttribute("r", "34");
  centro.setAttribute("fill", emblema.fundo);

  const simbolo = document.createElementNS(namespace, "text");
  simbolo.setAttribute("x", "60");
  simbolo.setAttribute("y", "73");
  simbolo.setAttribute("text-anchor", "middle");
  simbolo.setAttribute("font-size", "38");
  simbolo.setAttribute("fill", "#38243b");
  simbolo.setAttribute("font-family", "Arial, sans-serif");
  simbolo.textContent = emblema.simbolo;

  svg.append(forma, centro, simbolo);
  return svg;
}

function criarCartaoEmblema(emblema, mesesAtuais, favoritos) {
  const classificacao = classificarEmblema(emblema, mesesAtuais);
  const desbloqueado = classificacao.estado === "unlocked";
  const favorito = favoritos.includes(emblema.meses);
  const unidade = emblema.meses === 1 ? "mês" : "meses";

  const cartao = document.createElement("article");
  cartao.className = `badge-card ${classificacao.estado}`;
  cartao.dataset.grupo = classificacao.grupo;

  const botaoFavorito = document.createElement("button");
  botaoFavorito.className = "favorite-button";
  botaoFavorito.type = "button";
  botaoFavorito.dataset.favorite = emblema.meses;
  botaoFavorito.setAttribute("aria-pressed", String(favorito));
  botaoFavorito.setAttribute(
    "aria-label",
    `${favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}: emblema ${emblema.nome}`,
  );
  botaoFavorito.textContent = favorito ? "♥" : "♡";

  const mesEmblema = document.createElement("p");
  mesEmblema.className = "badge-month";
  mesEmblema.textContent = `${emblema.meses} ${unidade}`;

  const titulo = document.createElement("h3");
  titulo.textContent = emblema.nome;

  const descricao = document.createElement("p");
  descricao.textContent = emblema.descricao;

  const status = document.createElement("p");
  status.className = "badge-status";
  status.textContent = desbloqueado
    ? "Emblema desbloqueado."
    : "Bloqueado — continue sua jornada.";

  cartao.append(
    botaoFavorito,
    criarImagemEmblema(emblema),
    mesEmblema,
    titulo,
    descricao,
    status,
  );

  return cartao;
}

function atualizarEmblemas() {
  if (!listaEmblemas || !controleMeses) {
    return;
  }

  const mesesAtuais = Number(controleMeses.value);
  const favoritos = lerDados(chaveFavoritos, []);
  const termo =
    campoBuscaEmblemas?.value.trim().toLocaleLowerCase("pt-BR") || "";

  const emblemasFiltrados = emblemas.filter((emblema) =>
    emblema.nome.toLocaleLowerCase("pt-BR").includes(termo),
  );

  const cartoes = emblemasFiltrados.map((emblema) =>
    criarCartaoEmblema(emblema, mesesAtuais, favoritos),
  );

  listaEmblemas.replaceChildren(...cartoes);

  const totalDesbloqueados = emblemasFiltrados.reduce(
    (total, emblema) => total + (mesesAtuais >= emblema.meses ? 1 : 0),
    0,
  );

  const totalProximos = contarEmblemasProximos(
    emblemasFiltrados,
    mesesAtuais,
  );

  const proximoEmblema = encontrarProximoEmblema(
    emblemasFiltrados,
    mesesAtuais,
  );

  if (resumoEmblemas) {
    const total = emblemasFiltrados.length;
    const textoEmblemas =
      total === 1 ? "emblema encontrado" : "emblemas encontrados";
    const textoDesbloqueados =
      totalDesbloqueados === 1 ? "desbloqueado" : "desbloqueados";
    const textoProximos =
      totalProximos === 1
        ? "próximo de desbloquear"
        : "próximos de desbloquear";

    let textoProximoMarco;

    if (proximoEmblema) {
      textoProximoMarco =
        `Próximo marco: ${proximoEmblema.nome}, ` +
        `aos ${proximoEmblema.meses} meses.`;
    } else if (total === 0) {
      textoProximoMarco = "Nenhum emblema corresponde à busca.";
    } else {
      textoProximoMarco = "Todos os emblemas encontrados estão desbloqueados.";
    }

    resumoEmblemas.textContent =
      `${total} ${textoEmblemas}; ` +
      `${totalDesbloqueados} ${textoDesbloqueados}; ` +
      `${totalProximos} ${textoProximos}. ` +
      textoProximoMarco;
  }

  if (emblemasFiltrados.length === 0) {
    const estadoVazio = document.createElement("p");
    estadoVazio.className = "empty-state";
    estadoVazio.textContent = "Nenhum emblema encontrado.";
    listaEmblemas.replaceChildren(estadoVazio);
  }
}

if (campoBuscaEmblemas) {
  campoBuscaEmblemas.addEventListener("input", atualizarEmblemas);
}

function atualizarPasse() {
  if (!controleMeses) {
    return;
  }

  const mesesAtuais = Number(controleMeses.value);
  const unidade = mesesAtuais === 1 ? "mês" : "meses";

  controleMeses.setAttribute(
    "aria-valuetext",
    `${mesesAtuais} ${unidade} de participação`,
  );

  const valorMeses = document.querySelector("#month-value");
  const textoUnidade = document.querySelector("#month-unit");

  if (valorMeses) {
    valorMeses.textContent = mesesAtuais;
  }

  if (textoUnidade) {
    textoUnidade.textContent = unidade;
  }

  atualizarEmblemas();
}

function alternarFavorito(meses) {
  const favoritos = lerDados(chaveFavoritos, []);
  const jaFavorito = favoritos.includes(meses);

  const novosFavoritos = jaFavorito
    ? favoritos.filter((mes) => mes !== meses)
    : [...favoritos, meses];

  salvarDados(chaveFavoritos, novosFavoritos);
  atualizarEmblemas();
}

if (listaEmblemas) {
  listaEmblemas.addEventListener("click", (evento) => {
    const botao = evento.target.closest("[data-favorite]");

    if (!botao) {
      return;
    }

    alternarFavorito(Number(botao.dataset.favorite));
  });
}

if (controleMeses) {
  const passeSalvo = lerDados(chavePasse, {});
  const mesesSalvos = Number(passeSalvo.meses);

  if (Number.isFinite(mesesSalvos)) {
    controleMeses.value = String(mesesSalvos);
  }

  controleMeses.addEventListener("input", atualizarPasse);
  atualizarPasse();
}

if (botaoSalvarPasse && controleMeses) {
  botaoSalvarPasse.addEventListener("click", () => {
    const passe = lerDados(chavePasse, {});
    passe.meses = Number(controleMeses.value);
    salvarDados(chavePasse, passe);

    const mensagem = document.querySelector("#pass-status");

    if (mensagem) {
      mensagem.textContent = "Seu passe foi salvo neste navegador.";
    }
  });
}

if (formulario) {
  if (mensagemFormulario) {
    mensagemFormulario.setAttribute("role", "status");
    mensagemFormulario.setAttribute("aria-live", "polite");
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    if (!formulario.reportValidity()) {
      return;
    }

    const nome = document.querySelector("#name")?.value.trim() || "";
    const passeSelecionado = document.querySelector("#plan")?.value || "";

    const passe = lerDados(chavePasse, {});
    passe.nome = nome;
    passe.plano = passeSelecionado;
    salvarDados(chavePasse, passe);

    if (mensagemFormulario) {
      mensagemFormulario.textContent =
        `Bem-vinda, ${nome}! Seu passe foi simulado. ` +
        "Este projeto não envia seus dados.";
    }
  });
}

const botaoInteresse = document.querySelector("#interest-button");
const statusInteresse = document.querySelector("#interest-status");
const chaveInteresse = "sapaclub-interesse-evento";

if (botaoInteresse && statusInteresse) {
  const interesseSalvo = lerDados(chaveInteresse, false);

  botaoInteresse.setAttribute("aria-pressed", String(interesseSalvo));
  statusInteresse.textContent = interesseSalvo
    ? "Seu interesse está registrado neste navegador."
    : "Seu interesse ainda não foi registrado.";

  botaoInteresse.addEventListener("click", () => {
    const novoEstado =
      botaoInteresse.getAttribute("aria-pressed") !== "true";

    botaoInteresse.setAttribute("aria-pressed", String(novoEstado));
    salvarDados(chaveInteresse, novoEstado);

    statusInteresse.textContent = novoEstado
      ? "Seu interesse foi registrado neste navegador."
      : "Seu interesse foi removido.";
  });
}

const botaoMenuHeader = document.querySelector("#menu-toggle");
const menuNavegacao = document.querySelector("#main-nav");

if (botaoMenuHeader && menuNavegacao) {
  function definirMenuAberto(aberto) {
    menuNavegacao.classList.toggle("menu-aberto", aberto);
    botaoMenuHeader.setAttribute("aria-expanded", String(aberto));
    botaoMenuHeader.setAttribute(
      "aria-label",
      aberto ? "Fechar menu" : "Abrir menu",
    );
  }

  botaoMenuHeader.addEventListener("click", () => {
    const estaAberto =
      botaoMenuHeader.getAttribute("aria-expanded") === "true";

    definirMenuAberto(!estaAberto);
  });

  menuNavegacao.addEventListener("click", (evento) => {
    const link = evento.target.closest("a[href^='#']");

    if (!link) {
      return;
    }

    menuNavegacao.querySelectorAll("a").forEach((item) => {
      item.classList.remove("ativo");
      item.removeAttribute("aria-current");
    });

    link.classList.add("ativo");
    link.setAttribute("aria-current", "location");

    if (!link.classList.contains("dropdown-trigger")) {
      definirMenuAberto(false);
    }
  });

  document.addEventListener("keydown", (evento) => {
    const menuAberto =
      botaoMenuHeader.getAttribute("aria-expanded") === "true";

    if (evento.key === "Escape" && menuAberto) {
      definirMenuAberto(false);
      botaoMenuHeader.focus();
    }
  });
}
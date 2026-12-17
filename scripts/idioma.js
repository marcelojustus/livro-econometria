/* =========================================================
   IDIOMA DA INTERFACE (português / inglês)

   - Define window.T(texto): devolve a tradução inglesa dos
     textos da interface quando a página está em inglês
     (<html lang="en">); em português devolve o próprio texto.
   - Traduz automaticamente os botões e rótulos criados pelo
     leitura.js e pelo anotacoes.js (cabeçalho, índices,
     navegação, barra de anotações).
   - Cria o seletor de idioma PT | EN no cabeçalho e no topo
     do índice (celular).

   Este arquivo deve ser carregado ANTES do leitura.js e do
   anotacoes.js.
   ========================================================= */

(function () {

  "use strict";

  const EN = /^en/i.test(document.documentElement.lang || "");

  const DIC = {
    /* cabeçalho e índices */
    "Índice": "Contents",
    "Voltar ao índice": "Back to contents",
    "Modo de leitura": "Reading mode",
    "📖 Modo de leitura": "📖 Reading mode",
    "Modo leitura": "Reading mode",
    "Voltar ao modo normal": "Back to normal mode",
    "Ativar modo leitura": "Turn on reading mode",
    "Baixar PDF": "Download PDF",
    "Preparando PDF…": "Preparing PDF…",
    "Gerar um PDF do livro completo": "Create a PDF of the whole book",
    "Abre a janela de impressão com o livro completo; escolha \"Salvar como PDF\"":
      "Opens the print dialog with the whole book; choose \"Save as PDF\"",
    "Pesquisar no índice": "Search the contents",
    "Subíndice da página atual": "Contents of the current page",
    "Nesta página": "On this page",
    "Mostrar o índice desta página": "Show the contents of this page",
    "Navegação entre seções principais": "Navigation between main sections",
    "Anterior": "Previous",
    "Próximo": "Next",
    /* anotações */
    "Destacar trecho": "Highlight passage",
    "Destaques e desenhos": "Highlights and drawings",
    "Anotações": "Notes",
    "Ferramenta": "Tool",
    "Cor": "Colour",
    "Ler e destacar texto (selecione um trecho)": "Read and highlight text (select a passage)",
    "Texto": "Text",
    "Caneta": "Pen",
    "Marca-texto livre": "Freehand highlighter",
    "Marcador": "Marker",
    "Borracha (apaga traços inteiros)": "Eraser (removes whole strokes)",
    "Borracha": "Eraser",
    "Desfazer traço": "Undo stroke",
    "Limpar esta página": "Clear this page",
    "Ocultar anotações": "Hide notes",
    "Mostrar anotações": "Show notes",
    "Exportar backup": "Export backup",
    "Importar backup": "Import backup",
    "Mudar para ": "Change to ",
    "Destacar em ": "Highlight in ",
    "Amarelo": "Yellow",
    "Verde": "Green",
    "Azul": "Blue",
    "Rosa": "Pink",
    "Preto": "Black",
    "Vermelho": "Red",
    "Remover destaque": "Remove highlight",
    "Remover": "Remove",
    "Este navegador não permite salvar: as anotações serão perdidas ao sair. Use \"Exportar backup\".":
      "This browser does not allow saving: your notes will be lost when you leave. Use \"Export backup\".",
    "Não foi possível ler esse arquivo de anotações.": "This notes file could not be read.",
    "Substituir as anotações deste navegador pelas do arquivo?":
      "Replace the notes in this browser with those in the file?"
  };

  function T(texto) {
    if (!EN || typeof texto !== "string") {
      return texto;
    }
    if (Object.prototype.hasOwnProperty.call(DIC, texto)) {
      return DIC[texto];
    }
    const limpo = texto.trim();
    if (limpo && Object.prototype.hasOwnProperty.call(DIC, limpo)) {
      return texto.replace(limpo, DIC[limpo]);
    }
    return texto;
  }

  window.T = T;
  window.LIVRO_EN = EN;


  /* ---------------------------------------------------------
     Tradução automática dos elementos da interface
     --------------------------------------------------------- */

  const ATRIBUTOS = ["title", "aria-label", "placeholder"];

  const AREAS = [
    "#meu-header",
    "#anot-barra",
    "#anot-menu",
    "#subindice-direito",
    "#toc-pesquisa-container",
    ".navegacao-secoes",
    "#botao-indice",
    "#botao-subindice"
  ].join(", ");

  function traduzirNo(no) {

    if (no.nodeType === Node.TEXT_NODE) {
      const novo = T(no.nodeValue);
      if (novo !== no.nodeValue) {
        no.nodeValue = novo;
      }
      return;
    }

    if (no.nodeType !== Node.ELEMENT_NODE) {
      return;
    }

    ATRIBUTOS.forEach(function (a) {
      if (no.hasAttribute(a)) {
        const v = no.getAttribute(a);
        const novo = T(v);
        if (novo !== v) {
          no.setAttribute(a, novo);
        }
      }
    });

    no.childNodes.forEach(traduzirNo);

  }

  function dentroDaInterface(no) {
    const el = no.nodeType === Node.ELEMENT_NODE ? no : no.parentElement;
    return !!(el && el.closest && el.closest(AREAS));
  }

  function iniciarTraducao() {

    if (!EN) {
      return;
    }

    document.querySelectorAll(AREAS).forEach(traduzirNo);

    new MutationObserver(function (mudancas) {
      mudancas.forEach(function (m) {
        if (m.type === "attributes") {
          if (dentroDaInterface(m.target)) {
            traduzirNo(m.target);
          }
          return;
        }
        if (m.type === "characterData") {
          if (dentroDaInterface(m.target)) {
            traduzirNo(m.target);
          }
          return;
        }
        m.addedNodes.forEach(function (n) {
          if (dentroDaInterface(n) || (n.matches && n.matches(AREAS))) {
            traduzirNo(n);
          }
        });
      });
    }).observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATRIBUTOS
    });

  }


  /* ---------------------------------------------------------
     Seletor de idioma PT | EN
     --------------------------------------------------------- */

  function criarSeletor(classeExtra) {

    const caixa = document.createElement("div");
    caixa.className = "troca-idioma " + classeExtra;
    caixa.setAttribute("role", "group");
    caixa.setAttribute("aria-label", EN ? "Language" : "Idioma");

    const pt = document.createElement(EN ? "a" : "span");
    pt.textContent = "PT";
    pt.lang = "pt-BR";
    pt.title = "Versão em português";

    const en = document.createElement(EN ? "span" : "a");
    en.textContent = "EN";
    en.lang = "en";
    en.title = "English version";

    if (EN) {
      pt.href = "../";
      pt.hreflang = "pt-BR";
      en.className = "idioma-atual";
      en.setAttribute("aria-current", "true");
    } else {
      en.href = "en/";
      en.hreflang = "en";
      pt.className = "idioma-atual";
      pt.setAttribute("aria-current", "true");
    }

    const sep = document.createElement("span");
    sep.className = "idioma-sep";
    sep.setAttribute("aria-hidden", "true");
    sep.textContent = "|";

    caixa.append(pt, sep, en);
    return caixa;

  }

  function iniciarSeletor() {

    const header = document.getElementById("meu-header");

    if (header && !header.querySelector(".troca-idioma")) {
      const pdf = document.getElementById("botao-pdf");
      const seletor = criarSeletor("troca-idioma-cabecalho");
      if (pdf && pdf.parentNode === header) {
        header.insertBefore(seletor, pdf);
      } else {
        header.appendChild(seletor);
      }
    }

    const barra = document.getElementById("quarto-sidebar-toc-left");

    if (barra && !barra.querySelector(".troca-idioma")) {
      barra.insertBefore(criarSeletor("troca-idioma-indice"), barra.firstChild);
    }

  }


  document.addEventListener("DOMContentLoaded", function () {
    iniciarTraducao();
    iniciarSeletor();
  });

})();

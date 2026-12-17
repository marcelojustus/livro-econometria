# Princípios de Econometria

Livro digital de **[Marcelo Justus](https://www.marcelojustus.com/)** (Instituto de Economia, Unicamp), escrito em [Quarto](https://quarto.org/) e publicado em HTML. Reúne os conceitos de estatística e de econometria aplicada necessários para a modelagem econométrica, com práticas em R. O conteúdo vai dos princípios da estatística inferencial até os fundamentos do modelo clássico de regressão linear e das variáveis instrumentais.

Leia o livro em **<https://marcelojustus.github.io/livro-econometria/>**.

Versão atual: **3.0**.

## Conteúdo

| Parte | Capítulos |
|:--|:--|
| **I. A natureza da econometria e dos dados** | 1. Introdução · 2. A natureza da econometria · 3. Correlação versus causalidade · 4. A natureza dos dados · 5. As quatro perguntas fundamentais · 6. O papel do econometrista e a ética do trabalho empírico |
| **II. Fundamentos de estatística para econometria** | 7. Distribuições de probabilidade · 8. Estimação de parâmetros (inclui MQO e máxima verossimilhança) · 9. Teoria assintótica · 10. Inferência estatística |
| **III. Experimento ideal e fundamentos da regressão** | 11. Experimento ideal · 12. Fundamentos da regressão (inclui especificação de modelos e a prática com microdados da PNAD Contínua) |
| **IV. Métodos alternativos de estimação** | 13. Estimação de variáveis instrumentais · 14. Econometria de dados em painel: efeitos fixos, efeitos aleatórios e modelos dinâmicos (GMM) |

Ao final do livro estão a declaração de uso de inteligência artificial generativa, a bibliografia e os episódios do podcast *Formação de Econometristas*.

## Recursos do livro em HTML

- **Leitura por páginas:** cada capítulo abre em sua própria página, com índice à esquerda e subíndice "Nesta página" à direita, e botões Anterior/Próximo.
- **Modo de leitura:** esconde os índices e centraliza o texto.
- **Celular:** o índice fica recolhido no botão "Índice"; o subíndice desliza da direita; arrastar o dedo para os lados troca de página.
- **Busca no índice:** filtra capítulos e seções pelo título.
- **Baixar PDF:** gera, pela janela de impressão do navegador, um PDF com o livro inteiro.
- **Anotações do leitor:** destaques coloridos no texto e desenho sobre a página (caneta, marca-texto, borracha). Ficam salvos no navegador de cada leitor; é possível exportar e importar um backup em `.json`.
- **Simulador do quincunx de Galton:** embutido no capítulo 7.

## Estrutura do repositório

```
.
├── index.qmd                     # documento principal: metadados e ordem dos capítulos
├── capitulos/                    # um .qmd por capítulo, parte ou seção do livro
├── en/                          # versão em inglês: index.qmd próprio e capitulos/ traduzidos;
│                                 # usa estilo/, scripts/, imagens/ e icones/ da raiz
├── estilo/
│   ├── styles.css                # aparência (cabeçalho, índices, capa, impressão, anotações)
│   └── fonts/                    # fonte Bodoni Moda da capa (licença SIL OFL em LICENSES.txt)
├── scripts/
│   ├── idioma.js                 # textos da interface em inglês e seletor PT | EN
│   ├── leitura.js                # paginação, modo de leitura, índices e botão de PDF
│   └── anotacoes.js              # destaques e desenhos do leitor
├── referencias/
│   ├── referencias.bib           # referências bibliográficas
│   └── apa.csl                   # estilo de citação APA
├── imagens/                      # capa.png (prévia em buscadores e redes sociais),
│                                 # foto-justus.jpg e fig1_simulacao_tiros.png
├── icones/                       # ícone do livro na aba, nos favoritos e no celular (favicon)
├── apps/                         # simulador do quincunx (cópia legível; o livro usa a versão embutida)
├── sitemap.xml                   # mapa do site (fica na raiz para o Google Search Console)
└── googleea17ba22613b5439.html   # verificação do Google (precisa ficar na raiz)
```

## Como renderizar

Requisitos:

- [Quarto](https://quarto.org/docs/get-started/) 1.4 ou superior;
- R 4.x com o pacote `rmarkdown`.

Cada capítulo instala e carrega os pacotes de R que usa (`tidyverse`, `AER`, `lmtest`, `sandwich`, `survey`, `PNADcIBGE`, `wooldridge`, `stargazer`, `gridExtra`, entre outros). No Linux, alguns deles exigem bibliotecas do sistema para compilar.

```bash
quarto render index.qmd
```

O resultado é o arquivo `index.html` e a pasta `index_files/` (gráficos gerados pelo R e bibliotecas JavaScript). Os recursos não são embutidos no HTML para manter a página leve (cerca de 1,5 MB), o que facilita a indexação pelos buscadores. Para publicar, envie ao repositório o `index.html`, a pasta `index_files/` e as pastas `estilo/`, `scripts/`, `icones/` e `imagens/`.

A primeira renderização é demorada: a prática da PNAD Contínua baixa os microdados do IBGE (1º trimestre de 2023).

## Como contribuir

Correções e sugestões são bem-vindas. Abra uma *issue* neste repositório ou escreva para <mjustus@unicamp.br>.

## Créditos

- **Autor:** [Marcelo Justus](https://www.marcelojustus.com/), Instituto de Economia, Unicamp.
- **Adaptação dos originais em LaTeX para HTML, diagramação e revisão dos códigos em R:** [Luis Felipe de Souza Rodrigues](https://luisfelipe-rodri.github.io/site.pessoal/).
- Os agradecimentos completos estão na Apresentação do livro.

## Versão em inglês

A edição em inglês (tradução completa da Versão 3.0) fica em `en/` e é renderizada separadamente. Os arquivos de `en/capitulos/` têm prefixos na ordem de leitura (`p` = parte, `c` = capítulo, `z` = páginas finais):

```bash
cd en
quarto render index.qmd
```

Publique `en/index.html` e `en/index_files/` junto com o restante do site. As anotações dos leitores são guardadas separadamente para cada idioma.


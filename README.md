# SapaClub

SapaClub é um fã-clube fictício criado para celebrar mulheres lésbicas e valorizar suas histórias.  
O site apresenta emblemas por tempo de participação, conteúdo educativo sobre bandeiras LGBTQIAPN+ e interações demonstrativas.  
O projeto foi desenvolvido como atividade acadêmica de Desenvolvimento Front-end para Web.

## Acesse o projeto

[Visitar o SapaClub publicado](https://wyllianespinellis.github.io/projeto-integrador-frontend-wylliane/)

## Capturas de tela

### Desktop

![SapaClub em um computador](assets/images/sapaclub-desktop.png)

### Celular

![SapaClub em um celular](assets/images/sapaclub-mobile.png)

## Funcionalidades

- Coleção de emblemas desbloqueados conforme o tempo de participação selecionado.
- Busca de emblemas por nome e resumo atualizado dos resultados.
- Favoritos e passe salvos no armazenamento local do navegador.
- Formulário demonstrativo com validação nativa.
- Botão de interesse por um encontro fictício da comunidade.
- Conteúdo informativo sobre bandeiras e identidades LGBTQIAPN+.
- Áudio de boas-vindas e ilustração SVG responsiva.

O projeto é demonstrativo: não cria contas reais e não envia informações para um servidor.

## Emblemas

| Tempo de participação | Emblema |
| --- | --- |
| 1 mês | Faísca |
| 2 meses | Brilho |
| 3 meses | Constelação |
| 6 meses | Orgulho |
| 9 meses | Raízes |
| 12 meses | Lenda |
| 18 meses | Ícone |
| 24 meses | Eternidade |

## Tecnologias

- HTML5 semântico
- CSS3
- JavaScript puro
- SVG
- Áudio em MP3 e AAC

## Como executar

Abra `index.html` em um navegador. Para trabalhar no projeto, também é possível abrir a pasta no Visual Studio Code e usar a extensão Live Server.

## Estrutura de pastas

```text
.
├── assets/
│   ├── audio/
│   │   ├── boas-vindas.aac
│   │   └── boas-vindas.mp3
│   └── images/
│       ├── bandeiras/
│       │   └── arquivos SVG das bandeiras
│       ├── ilustracao-sapaclub.svg
│       ├── sapaclub-desktop.png
│       └── sapaclub-mobile.png
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── script.js
├── .gitignore
├── index.html
└── README.md
```

## Mapa dos requisitos

| Requisito | Onde foi atendido |
| --- | --- |
| Estrutura HTML5, navegação e seções semânticas | `index.html`: `header`, `nav`, `main`, `section` e `footer` |
| Lista, tabela, link externo e imagens com texto alternativo | `index.html`: seções de emblemas e bandeiras |
| Formulário com labels, validação, `fieldset` e `legend` | `index.html`: `#join-form` |
| Áudio com duas fontes e comentário sobre o carregamento | `index.html`: seção `#mensagem` |
| SVG dos emblemas e ilustração | `js/script.js`: `criarImagemEmblema`; `assets/images/ilustracao-sapaclub.svg` |
| Reset global e estilos responsivos | `css/reset.css` e `css/style.css` |
| Variáveis, estados de links, tabela, lista, Grid e navegação | `css/style.css` |
| Planejamento, classificação e resumo da coleção | `js/script.js`: `classificarEmblema`, `contarEmblemasProximos`, `encontrarProximoEmblema` e `atualizarEmblemas` |
| Busca, métodos de array e criação de elementos no DOM | `js/script.js`: `atualizarEmblemas` e `criarCartaoEmblema` |
| Favoritos, passe, menu, formulário e interesse no encontro | `js/script.js`: eventos dos controles e uso de `localStorage` |
| Teste manual de responsividade e Console | Página verificada no Live Server em desktop e mobile; Console sem erros |

## Sobre o projeto

O SapaClub é fictício e foi desenvolvido para a disciplina de Desenvolvimento Front-end para Web, ministrada pelo professor Jeofton Costa Melo. A proposta é criar um espaço demonstrativo de acolhimento, compartilhamento de histórias e celebração da comunidade lésbica.

## Autoria

- **Nome:** Wylliane Cavalcante Spinellis
- **RGM:** 48263214
- **Curso:** Análise e Desenvolvimento de Sistemas
- **Turma:** A — 2º período

## Publicação

O site está publicado pelo GitHub Pages. A conexão HTTPS está ativada e o projeto usa o domínio padrão do GitHub Pages.

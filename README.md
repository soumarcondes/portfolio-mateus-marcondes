# Portfólio — Seu Nome Sobrenome

Portfólio profissional desenvolvido na disciplina **Desenvolvimento WEB I**
do curso de Tecnologia em Gestão da Informação.

**Site publicado:** https://soumarcondes.github.io/portfolio-mateus-marcondes/

## Tecnologias
- HTML5 semântico
- CSS3 (Flexbox, Grid, variáveis)
- JavaScript (DOM, fetch)
- Acessibilidade: WCAG 2.2 nível AA

## Estrutura de pastas
```
portfolio-mateus-marcondes/
├── index.html          página principal (sobre, formação, habilidades, projetos, contato)
├── projetos.html       lista completa de projetos com filtro
├── css/
│   └── style.css       folha de estilo única (reset, variáveis, base, layout, componentes e temas)
├── js/
│   ├── menu.js         menu hambúrguer acessível
│   ├── tema.js         alternador de tema claro/escuro
│   ├── projetos.js     cards dinâmicos e filtro por categoria
│   ├── formulario.js   validação acessível do formulário
│   └── acessibilidade.js  [NOVO] painel: daltonismo, contraste, tamanho do texto, dislexia, voz
├── img/                imagens (foto de perfil)
├── data/projetos.json  dados dos projetos
└── README.md
```

## Como executar
1. Clone o repositório.
2. Abra a pasta no VS Code e use a extensão **Live Server**.
   (O `fetch` do JSON não funciona abrindo o arquivo direto no navegador.)

## Como personalizar
- Troque "Seu Nome" e os textos em `index.html` e `projetos.html`.
- Substitua `img/perfil.jpg` pela sua foto e ajuste o `alt`.
- Edite `data/projetos.json` para incluir seus projetos.
- Mude a identidade visual alterando só a seção 2 (VARIÁVEIS) de `css/style.css`.
  Depois, confira as paletas alternativas da seção 6 (daltonismo e alto contraste).
- Parágrafos com mais de uma linha usam `class="texto-justificado"` (definida em `css/style.css`).

## Decisões de acessibilidade
- HTML semântico, títulos em ordem e skip link.
- Contraste mínimo de 4,5:1 nos temas claro e escuro.
- Foco visível e áreas clicáveis de 44 px.
- Cabeçalho (com o menu) e rodapé fixos, com `scroll-padding` para o foco não ficar escondido atrás deles; em telas muito baixas voltam a rolar com a página.
- Menu e tema operáveis por teclado, com `aria-expanded` e `aria-pressed`.
- Filtro anunciado por `aria-live`; erros do formulário ligados aos campos.
- Movimento reduzido respeitado (`prefers-reduced-motion`).
- Menu visível mesmo sem JavaScript (melhoria progressiva).

## Acessibilidade estendida (daltonismo e leitura para todos)
O botão **Acessibilidade** (cabeçalho) abre um painel. As escolhas ficam salvas
no navegador e valem em todas as páginas.

| Opção | Para quem | Como funciona |
|-------|-----------|---------------|
| Vermelho e verde se confundem | protanopia e deuteranopia | paleta azul + laranja (Okabe-Ito) |
| Azul e amarelo se confundem | tritanopia | paleta vinho + verde-azulado |
| Sem cores | acromatopsia ou preferência | tons de cinza |
| Alto contraste | baixa visão | contraste 21:1, bordas grossas |
| Tamanho do texto (100/125/150%) | baixa visão | muda o tamanho-raiz; tudo está em `rem` |
| Fonte de leitura facilitada | dislexia | letras largas (Verdana/Tahoma/Atkinson) e texto à esquerda |
| Mais espaço no texto | dislexia, baixa visão | valores da WCAG 1.4.12 |
| Texto à esquerda | dislexia | desliga `.texto-justificado` |
| Destacar links | baixa visão, daltonismo | negrito, sublinhado grosso e fundo |
| Reduzir animações | sensibilidade a movimento | desliga transições |
| Ouvir o conteúdo | baixa visão, baixa leitura | síntese de voz do navegador (pt-BR) |

Também foram adicionados: **resumo em linguagem simples** e **glossário** de
termos (`<details>`), e **campos obrigatórios** indicados em texto no formulário.

**Como funciona:** `js/acessibilidade.js` grava atributos no `<html>`
(`data-cor`, `data-tamanho`, `data-dislexia`...). A seção 6 de `css/style.css`
reage a eles. JavaScript guarda o estado; CSS cuida da aparência.
As paletas respeitam o contraste mínimo de 4,5:1 (texto) e 3:1 (bordas).
Se o sistema pedir alto contraste ou menos movimento, o painel já começa assim.

## Auditoria
- Lighthouse (Acessibilidade): ___ pontos
- Testado com teclado, zoom de 200% e leitor de tela: ____
- Testado com cada paleta de cores (claro e escuro) e com o texto em 150%: ____

/* ==========================================================================
   ACESSIBILIDADE.JS  |  [NOVO ARQUIVO] Painel de acessibilidade para todos
   --------------------------------------------------------------------------
   O QUE FAZ:
     Cria um painel com opções para cada pessoa adaptar o site ao seu jeito:
       1. Cores para daltonismo (vermelho-verde, azul-amarelo, sem cores)
          e alto contraste;
       2. Tamanho do texto (100%, 125%, 150%);
       3. Leitura facilitada: fonte para dislexia, mais espaço entre letras e
          linhas, texto sem justificar, links destacados, menos animações;
       4. "Ouvir o conteúdo": a página é lida em voz alta (síntese de voz).
     As escolhas ficam salvas no navegador (localStorage) e voltam na próxima
     visita, inclusive em projetos.html.

   COMO FUNCIONA (ideia central):
     Este script NÃO muda estilos diretamente. Ele só grava "etiquetas" no
     elemento <html>, por exemplo  <html data-cor="vermelho-verde">.
     Quem muda a aparência é o CSS (SEÇÃO 6 de css/style.css), que reage a
     essas etiquetas. É a mesma técnica que js/tema.js já usa com data-tema.
     Vantagem: JavaScript cuida do ESTADO, CSS cuida da APARÊNCIA.

   WCAG relacionadas:
     1.4.1 Uso de cor      1.4.3 Contraste     1.4.4 Redimensionar texto
     1.4.8 Apresentação visual (AAA)           1.4.12 Espaçamento de texto
     2.1.1 Teclado         2.3.3 Animação      3.1.5 Nível de leitura (AAA)
     4.1.2 Nome, função, valor                 4.1.3 Mensagens de status

   OBSERVAÇÃO: o script usa "defer" (ver <head>). Por isso o tema salvo pode
   aparecer um instante depois do primeiro desenho da página. Para eliminar
   esse "piscar", seria preciso mover só a função aplicar() para um script
   curto no <head>, sem defer (melhoria opcional).
   ========================================================================== */
(function () {
  'use strict';

  const raiz = document.documentElement;   // elemento <html>

  // A classe "js" avisa o CSS de que o JavaScript está ativo. O botão do
  // painel só aparece com ela (melhoria progressiva: sem JS, o botão some,
  // em vez de ficar ali sem função). menu.js faz o mesmo; repetir é seguro.
  raiz.classList.add('js');

  const botaoAbrir = document.querySelector('#botao-acessibilidade');
  const cabecalho = document.querySelector('header');
  if (!botaoAbrir || !cabecalho) return;   // página sem o botão: não faz nada

  /* ------------------------------------------------------------------------
     1) CONFIGURAÇÕES E VALORES PERMITIDOS
     ------------------------------------------------------------------------ */
  const CHAVE = 'acessibilidade';          // nome usado no localStorage
  const CORES = ['padrao', 'vermelho-verde', 'azul-amarelo', 'monocromatico', 'contraste'];
  const TAMANHOS = ['100', '125', '150'];  // percentuais do tamanho do texto

  // Valores iniciais de uma pessoa que nunca abriu o painel.
  const PADRAO = {
    cor: 'padrao',
    tamanho: '100',
    dislexia: false,
    espacamento: false,
    esquerda: false,
    links: false,
    movimento: false
  };

  /* ------------------------------------------------------------------------
     2) LER, VALIDAR E SALVAR
     ------------------------------------------------------------------------ */

  // O sistema da pessoa já pode ter preferências (Windows, macOS, Android,
  // iOS). Respeitá-las é a melhor "primeira escolha" (WCAG 1.4.3 e 2.3.3).
  function preferenciasDoSistema() {
    const cfg = Object.assign({}, PADRAO);
    if (window.matchMedia('(prefers-contrast: more)').matches) cfg.cor = 'contraste';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) cfg.movimento = true;
    return cfg;
  }

  // localStorage pode falhar (modo privado, bloqueio): sempre try/catch.
  function lerSalvo() {
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (!bruto) return null;
      const dados = JSON.parse(bruto);
      // Validação: só aceita valores conhecidos. Evita que um dado antigo ou
      // alterado à mão quebre a página.
      const cfg = preferenciasDoSistema();
      if (CORES.indexOf(dados.cor) !== -1) cfg.cor = dados.cor;
      if (TAMANHOS.indexOf(dados.tamanho) !== -1) cfg.tamanho = dados.tamanho;
      ['dislexia', 'espacamento', 'esquerda', 'links', 'movimento'].forEach(function (k) {
        if (typeof dados[k] === 'boolean') cfg[k] = dados[k];
      });
      return cfg;
    } catch (erro) {
      return null;
    }
  }
  function salvar(cfg) {
    try { localStorage.setItem(CHAVE, JSON.stringify(cfg)); } catch (erro) { /* ignora */ }
  }
  function apagarSalvo() {
    try { localStorage.removeItem(CHAVE); } catch (erro) { /* ignora */ }
  }

  /* ------------------------------------------------------------------------
     3) APLICAR NA PÁGINA
     Cada configuração vira um atributo data-* no <html>:
       cor -> data-cor, tamanho -> data-tamanho, dislexia -> data-dislexia...
     O CSS (SEÇÃO 6) lê esses atributos e muda a aparência.
     ------------------------------------------------------------------------ */
  let cfg = lerSalvo() || preferenciasDoSistema();

  function aplicar() {
    Object.keys(cfg).forEach(function (chave) {
      raiz.setAttribute('data-' + chave, String(cfg[chave]));
    });
  }
  aplicar();   // aplica já ao carregar a página

  /* ------------------------------------------------------------------------
     4) MONTAR O PAINEL
     O painel é criado aqui (e não copiado em cada HTML) para existir em UM
     só lugar: ao melhorar o painel, todas as páginas melhoram juntas.
     ------------------------------------------------------------------------ */

  // Gera um botão de opção (radio). Os rótulos usam <label for> (WCAG 3.3.2).
  function radio(grupo, valor, titulo, dica) {
    const id = 'a11y-' + grupo + '-' + valor;
    return '<label for="' + id + '">' +
             '<input type="radio" id="' + id + '" name="a11y-' + grupo + '" value="' + valor + '" />' +
             '<span><strong>' + titulo + '</strong>' +
             (dica ? '<small>' + dica + '</small>' : '') + '</span>' +
           '</label>';
  }

  // Gera uma caixa de seleção (checkbox) ligada a uma chave de configuração.
  function caixa(chave, titulo, dica) {
    const id = 'a11y-' + chave;
    return '<label for="' + id + '">' +
             '<input type="checkbox" id="' + id + '" data-chave="' + chave + '" />' +
             '<span><strong>' + titulo + '</strong><small>' + dica + '</small></span>' +
           '</label>';
  }

  // A síntese de voz depende do navegador. Se não existir, avisamos em texto.
  const temVoz = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

  const painel = document.createElement('div');
  painel.id = 'painel-acessibilidade';
  painel.className = 'painel-a11y';
  // role="dialog" + aria-labelledby: o leitor de tela anuncia o nome do painel.
  // Não é "modal": a pessoa ainda pode sair dele com Tab ou fechar com Esc.
  painel.setAttribute('role', 'dialog');
  painel.setAttribute('aria-labelledby', 'titulo-a11y');
  painel.hidden = true;
  painel.innerHTML =
    '<div class="painel-a11y__topo">' +
      '<h2 id="titulo-a11y" tabindex="-1">Opções de acessibilidade</h2>' +
      '<button type="button" id="a11y-fechar">Fechar</button>' +
    '</div>' +
    '<p>Escolha como prefere ler este site. Suas escolhas ficam salvas neste navegador.</p>' +

    // ---- Grupo 1: cores ----
    '<fieldset>' +
      '<legend>Cores (daltonismo e contraste)</legend>' +
      radio('cor', 'padrao', 'Cores originais', 'Paleta padrão do site.') +
      radio('cor', 'vermelho-verde', 'Vermelho e verde se confundem',
            'Para protanopia e deuteranopia (o tipo mais comum). Troca verde e vermelho por azul e laranja.') +
      radio('cor', 'azul-amarelo', 'Azul e amarelo se confundem',
            'Para tritanopia (mais rara). Usa tons de vinho e verde-azulado.') +
      radio('cor', 'monocromatico', 'Sem cores (tons de cinza)',
            'Para acromatopsia ou para quem prefere menos cor.') +
      radio('cor', 'contraste', 'Alto contraste',
            'Diferença máxima entre texto e fundo. Ajuda quem tem baixa visão.') +
    '</fieldset>' +

    // ---- Grupo 2: tamanho do texto ----
    '<fieldset>' +
      '<legend>Tamanho do texto</legend>' +
      radio('tamanho', '100', 'Normal', '') +
      radio('tamanho', '125', 'Grande', 'Aumenta 25%.') +
      radio('tamanho', '150', 'Muito grande', 'Aumenta 50%.') +
    '</fieldset>' +

    // ---- Grupo 3: leitura facilitada ----
    '<fieldset>' +
      '<legend>Leitura facilitada</legend>' +
      caixa('dislexia', 'Fonte de leitura facilitada',
            'Letras mais largas e fáceis de distinguir. Ajuda na dislexia. Também alinha o texto à esquerda.') +
      caixa('espacamento', 'Mais espaço entre letras, palavras e linhas',
            'Deixa o texto menos apertado.') +
      caixa('esquerda', 'Texto alinhado à esquerda',
            'Remove o texto justificado, que cria espaços irregulares entre as palavras.') +
      caixa('links', 'Destacar links',
            'Links em negrito, com sublinhado grosso e fundo.') +
      caixa('movimento', 'Reduzir animações',
            'Desliga transições e movimentos.') +
    '</fieldset>' +

    // ---- Grupo 4: ouvir ----
    '<fieldset>' +
      '<legend>Ouvir a página</legend>' +
      (temVoz
        ? '<button type="button" id="a11y-ouvir" aria-pressed="false">Ouvir o conteúdo</button>' +
          '<p><small>A voz do seu aparelho lê os títulos e os textos. ' +
          'Se houver texto selecionado, lê só ele. Clique de novo para parar.</small></p>'
        : '<p>Seu navegador não oferece leitura em voz alta.</p>') +
    '</fieldset>' +

    '<p><button type="button" id="a11y-restaurar" class="botao-secundario">Restaurar padrões</button></p>' +

    // Região de status: o leitor de tela anuncia cada mudança (WCAG 4.1.3).
    '<p id="a11y-status" role="status" class="painel-a11y__status"></p>';

  // O painel entra logo DEPOIS do cabeçalho: a ordem do Tab continua lógica
  // (botão "Acessibilidade" -> painel -> conteúdo). WCAG 2.4.3.
  cabecalho.insertAdjacentElement('afterend', painel);

  const titulo = painel.querySelector('#titulo-a11y');
  const status = painel.querySelector('#a11y-status');
  const botaoFechar = painel.querySelector('#a11y-fechar');
  const botaoRestaurar = painel.querySelector('#a11y-restaurar');
  const botaoOuvir = painel.querySelector('#a11y-ouvir');   // null se não houver voz

  // Marca no painel as opções que estão ativas (reflete o estado atual).
  function sincronizarControles() {
    painel.querySelectorAll('input[type="radio"]').forEach(function (r) {
      const grupo = r.name.replace('a11y-', '');   // "cor" ou "tamanho"
      r.checked = (cfg[grupo] === r.value);
    });
    painel.querySelectorAll('input[type="checkbox"]').forEach(function (c) {
      c.checked = Boolean(cfg[c.dataset.chave]);
    });
  }
  sincronizarControles();

  function anunciar(texto) {
    status.textContent = texto;
  }

  /* ------------------------------------------------------------------------
     5) ABRIR E FECHAR O PAINEL (teclado e leitor de tela)
     ------------------------------------------------------------------------ */
  function abrir() {
    painel.hidden = false;
    botaoAbrir.setAttribute('aria-expanded', 'true');
    titulo.focus();   // leva o foco ao painel: o leitor de tela lê o título
  }
  function fechar(devolverFoco) {
    painel.hidden = true;
    botaoAbrir.setAttribute('aria-expanded', 'false');
    if (devolverFoco) botaoAbrir.focus();   // WCAG 2.4.3: foco volta ao botão
  }

  botaoAbrir.setAttribute('aria-expanded', 'false');
  botaoAbrir.setAttribute('aria-controls', 'painel-acessibilidade');
  botaoAbrir.setAttribute('aria-haspopup', 'dialog');

  botaoAbrir.addEventListener('click', function () {
    if (painel.hidden) abrir(); else fechar(true);
  });
  botaoFechar.addEventListener('click', function () { fechar(true); });

  // Esc fecha o painel (WCAG 2.1.2: ninguém fica "preso"). Só reage se o foco
  // estiver no painel ou no botão, para não brigar com o Esc do menu.
  document.addEventListener('keydown', function (evento) {
    if (evento.key !== 'Escape' || painel.hidden) return;
    if (painel.contains(document.activeElement) || document.activeElement === botaoAbrir) {
      fechar(true);
    }
  });

  /* ------------------------------------------------------------------------
     6) REAGIR ÀS ESCOLHAS
     Um único "ouvinte" no painel (delegação de eventos) cuida de todos os
     campos. Para adicionar uma opção nova: crie a caixa() acima, inclua a
     chave em PADRAO e escreva a regra CSS correspondente.
     ------------------------------------------------------------------------ */
  painel.addEventListener('change', function (evento) {
    const alvo = evento.target;
    const nome = alvo.closest('label').querySelector('strong').textContent;

    if (alvo.type === 'radio') {
      cfg[alvo.name.replace('a11y-', '')] = alvo.value;
      anunciar(nome + ': aplicado.');
    } else if (alvo.type === 'checkbox') {
      cfg[alvo.dataset.chave] = alvo.checked;
      anunciar(nome + ': ' + (alvo.checked ? 'ativado.' : 'desativado.'));
    }
    aplicar();
    salvar(cfg);
  });

  botaoRestaurar.addEventListener('click', function () {
    cfg = preferenciasDoSistema();   // volta ao padrão (respeitando o sistema)
    apagarSalvo();
    aplicar();
    sincronizarControles();
    pararLeitura();
    anunciar('Todas as opções voltaram ao padrão.');
  });

  /* ------------------------------------------------------------------------
     7) OUVIR O CONTEÚDO (síntese de voz do navegador)
     Ajuda pessoas com baixa visão, dislexia ou pouca prática de leitura.
     Não envia nada para a internet: a voz vem do próprio aparelho.
     ------------------------------------------------------------------------ */
  let lendo = false;
  let fila = [];

  // Monta a lista de textos a ler: só o que está VISÍVEL na página.
  function coletarTextos() {
    // Se a pessoa selecionou um trecho, lê somente ele.
    const selecao = String(window.getSelection ? window.getSelection() : '').trim();
    if (selecao) return [selecao];

    const textos = [];
    document.querySelectorAll(
      'main h2, main h3, main p, main li, main caption, main th, main td, main dt, main dd, main summary'
    ).forEach(function (el) {
      if (el.offsetParent === null) return;      // elemento escondido (ex.: <details> fechado)
      if (el.closest('.sr-only')) return;        // avisos só para leitor de tela
      const texto = el.textContent.replace(/\s+/g, ' ').trim();
      if (texto) textos.push(texto);
    });
    return textos;
  }

  // Lê um item de cada vez. Textos longos em uma só fala podem travar em
  // alguns navegadores; por isso a leitura é feita em partes.
  function falar(indice) {
    if (!lendo) return;
    if (indice >= fila.length) { pararLeitura(); return; }
    const fala = new SpeechSynthesisUtterance(fila[indice]);
    fala.lang = 'pt-BR';       // pronúncia em português do Brasil
    fala.rate = 0.95;          // um pouco mais devagar, para compreensão
    fala.onend = function () { falar(indice + 1); };
    fala.onerror = function () { pararLeitura(); };
    window.speechSynthesis.speak(fala);
  }

  function atualizarBotaoOuvir() {
    if (botaoOuvir) botaoOuvir.setAttribute('aria-pressed', String(lendo));
  }

  function iniciarLeitura() {
    fila = coletarTextos();
    if (!fila.length) { anunciar('Não há texto para ler.'); return; }
    window.speechSynthesis.cancel();
    lendo = true;
    atualizarBotaoOuvir();
    anunciar('Leitura iniciada.');
    falar(0);
  }

  function pararLeitura() {
    if (!lendo) return;
    lendo = false;               // primeiro desliga a flag (evita repetição)
    window.speechSynthesis.cancel();
    atualizarBotaoOuvir();
    anunciar('Leitura parada.');
  }

  if (botaoOuvir) {
    botaoOuvir.addEventListener('click', function () {
      if (lendo) pararLeitura(); else iniciarLeitura();
    });
    // Ao sair da página, a voz não deve continuar falando.
    window.addEventListener('pagehide', function () { window.speechSynthesis.cancel(); });
  }
})();
/* ==========================================================================
   PROJETOS.JS  |  Encontro 8: cards dinâmicos e filtro por categoria
   WCAG: 4.1.3 Mensagens de status, 1.4.1 Uso de cor
   Atenção: fetch exige servidor (Live Server ou GitHub Pages), não file://.
   ========================================================================== */
(function () {
  const lista = document.querySelector('#lista-projetos-cards');
  const filtros = document.querySelector('#filtros');
  const status = document.querySelector('#status-filtro');
  if (!lista || !filtros || !status) return;

  let projetos = [];
  const rotulos = { todos: 'Todos', web: 'Web', dados: 'Dados', gestao: 'Gestão' };

  // Evita que texto vindo do JSON seja interpretado como HTML.
  function escapar(texto) {
    const div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
  }

  // Monta o HTML de um card com template literal.
  function cardHTML(p) {
    return `
      <article>
        <h3>${escapar(p.titulo)}</h3>
        <!-- texto-justificado: classe definida em css/style.css -->
        <p class="texto-justificado">${escapar(p.descricao)}</p>
        <p><strong>Tecnologias:</strong> ${p.tecnologias.map(escapar).join(', ')}</p>
        <a href="${escapar(p.link)}">Ver projeto ${escapar(p.titulo)}</a>
      </article>`;
  }

  // Mostra os cards da categoria e anuncia o resultado (aria-live).
  function renderizar(categoria) {
    const filtrados = categoria === 'todos'
      ? projetos
      : projetos.filter(function (p) { return p.categoria === categoria; });
    lista.innerHTML = filtrados.map(cardHTML).join('');
    status.textContent = filtrados.length + ' projeto(s) exibido(s) na categoria ' + rotulos[categoria] + '.';
  }

  // Clique em um botão de filtro.
  filtros.addEventListener('click', function (evento) {
    const botao = evento.target.closest('button[data-categoria]');
    if (!botao) return;
    filtros.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === botao));
    });
    renderizar(botao.dataset.categoria);
  });

  // Carrega o JSON; se falhar, mostra mensagem amigável.
  fetch('data/projetos.json')
    .then(function (resposta) {
      if (!resposta.ok) throw new Error('HTTP ' + resposta.status);
      return resposta.json();
    })
    .then(function (dados) {
      projetos = dados;
      renderizar('todos');
    })
    .catch(function () {
      lista.innerHTML = '<p>Não foi possível carregar os projetos agora. Tente novamente mais tarde.</p>';
      status.textContent = '';
    });
})();
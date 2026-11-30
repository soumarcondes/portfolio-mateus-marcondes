/* ==========================================================================
   TEMA.JS  |  Encontro 7: alternador de tema claro/escuro
   WCAG: 1.4.1 Uso de cor, 4.1.2 Nome, função, valor (aria-pressed)
   ========================================================================== */
(function () {
  const raiz = document.documentElement;          // elemento <html>
  const botao = document.querySelector('#botao-tema');
  if (!botao) return;

  const CHAVE = 'tema';
  const sistemaEscuro = window.matchMedia('(prefers-color-scheme: dark)');

  // localStorage pode falhar (modo privado, bloqueio): sempre usar try/catch.
  function lerSalvo() {
    try { return localStorage.getItem(CHAVE); } catch (erro) { return null; }
  }
  function salvar(tema) {
    try { localStorage.setItem(CHAVE, tema); } catch (erro) { /* ignora */ }
  }

  // Aplica o tema no <html> e informa o estado ao leitor de tela.
  function aplicar(tema) {
    raiz.setAttribute('data-tema', tema);
    botao.setAttribute('aria-pressed', String(tema === 'escuro'));
  }

  // Ordem de decisão: escolha salva > preferência do sistema > claro.
  aplicar(lerSalvo() || (sistemaEscuro.matches ? 'escuro' : 'claro'));

  botao.addEventListener('click', function () {
    const novo = raiz.getAttribute('data-tema') === 'escuro' ? 'claro' : 'escuro';
    aplicar(novo);
    salvar(novo);
  });
})();
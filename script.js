// script.js (versão debugada)
document.addEventListener('DOMContentLoaded', () => {
  const lista = document.getElementById('lista-compras');
  const inputAdd = document.getElementById('add-item');
  const btnAdicionar = document.querySelector('.btn');

  const removed = document.getElementById('removed');
  if (!removed) {
    console.error('Elemento #removed não encontrado no DOM');
    return;
  }

  const removedAlign = removed.querySelector('.removed-align');
  const removedBtn = removed.querySelector('button');

  if (!removedBtn) {
    console.error('Botão de fechar dentro de #removed não encontrado');
  }

  // função que cria um <li class="item"> compatível com seu HTML
  function criarItem(nome) {
    const li = document.createElement('li');
    li.className = 'item';

    const label = document.createElement('label');
    label.className = 'item-left';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'item-check item-add';

    const span = document.createElement('span');
    span.className = 'item-text';
    span.textContent = nome;

    label.appendChild(checkbox);
    label.appendChild(span);

    const btnRemover = document.createElement('button');
    btnRemover.type = 'button';
    btnRemover.className = 'remover';
    btnRemover.setAttribute('aria-label', 'Remover');
    btnRemover.textContent = '🗑️';

    li.appendChild(label);
    li.appendChild(btnRemover);

    return li;
  }

  // adicionar item
  btnAdicionar.addEventListener('click', () => {
    const nome = inputAdd.value.trim();
    if (!nome) return;
    const novo = criarItem(nome);
    lista.appendChild(novo);
    inputAdd.value = '';
    inputAdd.focus();
  });

  inputAdd.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      btnAdicionar.click();
    }
  });

  // delegação: captura clicks nos botões .remover dentro da <ul>
  lista.addEventListener('click', (e) => {
    const btn = e.target.closest('button.remover');
    if (!btn) return;

    const li = btn.closest('li.item');
    if (!li) return;

    const span = li.querySelector('.item-text');
    const nome = span ? span.textContent.trim() : 'item';

    console.log('Removendo item:', nome);

    // remove o item
    li.remove();

    // atualiza a mensagem do popup
    const warningImg = '<img src="assets/warning.svg" alt="">';
    removedAlign.innerHTML = `${warningImg}<span>O item "${escapeHtml(nome)}" foi removido da lista</span>`;

    // mostra popup adicionando a classe show-flex (note o hífen)
    removed.classList.add('show-flex');
    removed.setAttribute('aria-hidden', 'false');

    // foco no botão fechar (melhora acessibilidade)
    if (removedBtn) removedBtn.focus();
  });

  // clicar no X fecha a popup
  if (removedBtn) {
    removedBtn.addEventListener('click', () => {
      console.log('Fechando popup manualmente');
      removed.classList.remove('show-flex');
      removed.setAttribute('aria-hidden', 'true');
    });
  }

  // tecla Esc fecha a popup
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      removed.classList.remove('show-flex');
      removed.setAttribute('aria-hidden', 'true');
    }
  });

  function escapeHtml(unsafe) {
    return String(unsafe)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  console.log('script.js carregado com sucesso');
});

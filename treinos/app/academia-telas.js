// Minha academia: a pessoa marca os aparelhos que tem, e o treino troca sozinho o que não dá para
// fazer pelo exercício mais parecido que dá (semelhanca.js), sem mexer nas trocas que ela fez.
// O catálogo e de quais aparelhos cada exercício precisa ficam em academia.js.
'use strict';

// ---------- minha academia ----------

// Set dos aparelhos marcados, ou null quando a pessoa não marcou nada (vale tudo).
const aparelhosDisponiveis = () => (estado.academia ? new Set(estado.academia) : null);
const daParaFazer = (item) => window.Academia.podeFazer(item, aparelhosDisponiveis());

// Melhor substituto para um exercício da biblioteca, entre os que dá para fazer. Guardado por
// exercício e pela lista de aparelhos, para não recalcular a cada desenho da tela.
const cacheDaAcademia = new Map();
function substitutoNaAcademia(original) {
  const disponiveis = aparelhosDisponiveis();
  if (!disponiveis || !biblioteca || !window.Semelhanca || window.Academia.podeFazer(original, disponiveis)) return null;
  const chave = `${original.id}|${estado.academia.join(',')}`;
  if (cacheDaAcademia.has(chave)) return cacheDaAcademia.get(chave);
  let melhor = null;
  for (const e of biblioteca.itens) {
    if (e.id === original.id || e.incomum || !window.Academia.podeFazer(e, disponiveis)) continue;
    const nota = window.Semelhanca.comparar(original, e).porcentagem;
    if (!melhor || nota > melhor.porcentagem) melhor = { item: e, porcentagem: nota };
  }
  // Abaixo de 55% já não é o mesmo exercício: melhor deixar o original e avisar.
  const resultado = melhor && melhor.porcentagem >= 55 ? melhor : null;
  cacheDaAcademia.set(chave, resultado);
  return resultado;
}

// Troca automática do lugar (treino, posição), ou null.
function trocaDaAcademia(treinoIdx, slot) {
  const original = originalDoLugar(treinoIdx, slot);
  if (!original) return null;
  const s = substitutoNaAcademia(original);
  return s ? s.item.id : null;
}

// O exercício do programa precisa de um aparelho que falta e não tem substituto bom?
function faltaSemSubstituto(treinoIdx, slot) {
  const original = originalDoLugar(treinoIdx, slot);
  return Boolean(original && aparelhosDisponiveis() && !daParaFazer(original) && !substitutoNaAcademia(original));
}

function contarTrocasDaAcademia() {
  let n = 0;
  programa.treinos.forEach((t, i) => t.exercicios.forEach((_, slot) => {
    if (exercicio(i, slot).porAcademia) n += 1;
  }));
  return n;
}

function abrirAcademia() {
  const A = window.Academia;
  const marcados = new Set(estado.academia || A.APARELHOS.map((a) => a.id));
  const fechar = () => modal.remove();
  const caixa = h('div', { class: 'modal-caixa folha academia-folha' });
  function desenhar() {
    caixa.replaceChildren(
      h('p', { class: 'etiqueta' }, 'Minha academia'),
      h('h2', null, 'Quais aparelhos você tem?'),
      h('p', null, 'O treino troca sozinho os exercícios que precisam de um aparelho que falta pelo mais parecido que dá para fazer. As trocas que você mesmo fez continuam valendo.'),
      h('div', { class: 'perfis-academia', role: 'group', 'aria-label': 'Marcar de uma vez' }, Object.entries(A.PERFIS).map(([id, p]) => h('button', {
        class: 'botao secundario', 'data-perfil': id,
        onclick: () => {
          marcados.clear();
          p.aparelhos.forEach((x) => marcados.add(x));
          desenhar();
        },
      }, p.nome))),
      ...A.GRUPOS.map(([grupo, titulo]) => h('fieldset', { class: 'grupo-aparelhos' },
        h('legend', null, titulo),
        A.APARELHOS.filter((a) => a.grupo === grupo).map((a) => h('label', { class: 'aparelho' },
          h('input', {
            type: 'checkbox', value: a.id, checked: marcados.has(a.id),
            onchange: (e) => {
              if (e.target.checked) marcados.add(a.id);
              else marcados.delete(a.id);
            },
          }),
          h('span', null, a.nome))))),
      h('p', { class: 'aviso' }, 'Exercícios com o peso do corpo (flexão, afundo, prancha) sempre entram.'),
      h('button', {
        class: 'botao primario salvar-academia',
        onclick: () => {
          const todos = A.APARELHOS.every((a) => marcados.has(a.id));
          estado.academia = todos ? null : A.APARELHOS.map((a) => a.id).filter((id) => marcados.has(id));
          cacheDaAcademia.clear();
          salvar();
          fechar();
          if (tela === 'treino' && estado.sessao) montarPilha(app.querySelector('.pilha'), false);
          else renderInicio();
          const n = contarTrocasDaAcademia();
          avisar(estado.academia ? `Academia salva: ${n} ${n === 1 ? 'exercício trocado' : 'exercícios trocados'} no treino` : 'Academia completa: todos os exercícios valem');
        },
      }, 'Salvar'),
      h('button', { class: 'link', onclick: fechar }, 'Cancelar'));
  }
  const modal = h('div', {
    class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Minha academia',
    onclick: (e) => {
      if (e.target === modal) fechar();
    },
  }, caixa);
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fechar();
  });
  if (!biblioteca) carregarBiblioteca();
  desenhar();
  document.body.append(modal);
  caixa.tabIndex = -1;
  caixa.focus();
}

function cartaoAcademia(aoAbrir) {
  const n = estado.academia ? estado.academia.length : null;
  return h('div', { class: 'academia-cartao' },
    h('div', null,
      h('strong', null, 'Minha academia'),
      h('span', null, n === null ? 'Todos os aparelhos. Falta algum? Marque o que tem e o treino se adapta.' : `${n} ${n === 1 ? 'aparelho marcado' : 'aparelhos marcados'}: o treino troca o que não dá para fazer.`)),
    h('button', { class: 'botao secundario', onclick: aoAbrir }, n === null ? 'Marcar' : 'Editar'));
}

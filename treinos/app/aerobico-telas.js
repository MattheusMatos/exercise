// O aeróbico depois do treino e o cronômetro em tela cheia (as contas ficam em aerobico.js).
'use strict';

// ---------- aeróbico ----------

const aerobicosDeHoje = () => estado.aerobicos.filter((a) => a.data === dataLocal(new Date()));
const minutosNaSemana = () => {
  const dias = new Set(diasDaSemanaAtual().map(dataLocal));
  return estado.aerobicos.filter((a) => dias.has(a.data)).reduce((soma, a) => soma + a.minutos, 0);
};

// Foto do aparelho ou, nos esportes, o ícone.
function figuraAerobico(m, extra) {
  return m.imagem ? h('img', { src: `fotos/${m.imagem}-0.jpg`, alt: '', ...extra })
    : h('span', { class: 'icone-esporte', 'aria-hidden': 'true' }, m.icone);
}

// Devolve os pontos ganhos: os do aeróbico (até 30 min no dia) e, se o dia virou dia ativo
// (20 min ou mais sem musculação), também os do dia de treino.
function registrarAerobico(tipo, minutos) {
  const hoje = dataLocal(new Date());
  const antes = window.Aerobico.pontos(estado.historico, estado.aerobicos);
  estado.aerobicos = [...estado.aerobicos, { data: hoje, tipo, minutos }].slice(-1500);
  medir('aerobico');
  salvar();
  return window.Aerobico.pontos(estado.historico, estado.aerobicos) - antes;
}

// No fim do treino: convite para somar aeróbico, ou o aeróbico já feito hoje.
// convite: o cartão grande do fim do treino; sem ele, o atalho da tela inicial.
function cartaoAerobico(convite) {
  const feitos = aerobicosDeHoje();
  if (feitos.length) {
    const minutos = feitos.reduce((soma, a) => soma + a.minutos, 0);
    const m = window.Aerobico.modalidade(feitos[feitos.length - 1].tipo);
    const kcal = feitos.reduce((soma, a) => soma + window.Aerobico.calorias(a.tipo, a.minutos, estado.peso), 0);
    return h('article', { class: 'aerobico-cartao feito' },
      figuraAerobico(m),
      h('div', null,
        h('p', { class: 'etiqueta' }, `Aeróbico de hoje · +${window.Aerobico.pontosDoAerobico(minutos)} pontos`),
        h('strong', null, feitos.length === 1 ? `${m.nome}, ${minutos} min` : `${minutos} min em ${feitos.length} atividades`),
        h('span', null, `Cerca de ${kcal} kcal · ${plural(pontosAtuais(), 'ponto')} no total`),
        h('button', { class: 'link', onclick: abrirAerobico }, 'Fazer mais')));
  }
  // Na tela inicial, um atalho discreto: dá para registrar um aeróbico ou um jogo à noite, em outra hora.
  if (!convite) {
    return h('button', { class: 'aerobico-atalho', onclick: abrirAerobico },
      h('span', { class: 'aerobico-atalho-mais', 'aria-hidden': 'true' }, '+'),
      h('span', null, h('strong', null, 'Aeróbico ou esporte'),
        h('span', null, ofensivaAtual().treinouHoje ? `Esteira à noite, basquete, futebol… Hoje vale até +15 pontos.` : `Esteira, basquete, futebol, natação… ${window.Aerobico.MINUTOS_DIA_ATIVO} min ou mais contam na ofensiva.`)));
  }
  return h('button', { class: 'aerobico-cartao convite', onclick: abrirAerobico },
    h('span', { class: 'mais-pontos', 'aria-hidden': 'true' }, '+15'),
    h('div', null,
      h('strong', null, 'ADD aeróbico e ganhe + pontos'),
      h('span', null, `Esteira, bicicleta, elíptico, escada ou remo, com cronômetro: +1 ponto a cada 2 min, até +15. Treino feito já valeu ${window.Aerobico.PONTOS_TREINO}.`)));
}

function abrirAerobico() {
  let escolhido = null;
  const fechar = () => modal.remove();
  const caixa = h('div', { class: 'modal-caixa folha aerobico-folha' });
  const modal = h('div', {
    class: 'modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Aeróbico',
    onclick: (e) => {
      if (e.target === modal) fechar();
    },
  }, caixa);
  // Para o que já foi feito sem o cronômetro (o jogo de basquete da noite, por exemplo).
  function campoJaFiz(m) {
    const entrada = h('input', { type: 'text', inputmode: 'numeric', placeholder: 'min', 'aria-label': `Minutos de ${m.nome}`, maxlength: '3' });
    const registrar = () => {
      const minutos = Math.round(Number(entrada.value.replace(',', '.')));
      if (!(minutos >= 1 && minutos <= window.Aerobico.MINUTOS_MAX)) {
        avisar(`Escreva de 1 a ${window.Aerobico.MINUTOS_MAX} minutos`);
        entrada.focus();
        return;
      }
      const pontos = registrarAerobico(m.id, minutos);
      fechar();
      if (tela === 'inicio') renderInicio();
      else render();
      const conta = window.Aerobico.minutosDoDia(estado.aerobicos, dataLocal(new Date())) >= window.Aerobico.MINUTOS_DIA_ATIVO;
      avisar(`${m.nome}: ${minutos} min${pontos ? ` · +${plural(pontos, 'ponto')}` : ''}${conta ? ' · conta na ofensiva 🔥' : ''}`);
    };
    entrada.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') registrar();
    });
    return h('div', { class: 'ja-fiz' },
      h('span', null, 'Já fez?'), entrada,
      h('button', { class: 'botao secundario', onclick: registrar }, 'Registrar'));
  }

  function desenhar() {
    const semana = minutosNaSemana();
    const meta = window.Aerobico.META_SEMANA;
    const opcao = (m) => {
      const aberto = m.id === escolhido;
      return h('div', { class: `aerobico-opcao${aberto ? ' aberta' : ''}` },
        h('button', {
          class: 'aerobico-linha', 'aria-expanded': String(aberto),
          onclick: () => {
            escolhido = aberto ? null : m.id;
            desenhar();
          },
        },
        figuraAerobico(m, { loading: 'lazy' }),
        h('span', { class: 'aerobico-texto' },
          h('strong', null, m.nome),
          h('span', { class: `impacto ${m.impacto}` }, window.Aerobico.IMPACTOS[m.impacto]),
          h('span', { class: 'kcal' }, `~${window.Aerobico.calorias(m.id, 30, estado.peso)} kcal em 30 min`))),
        aberto ? h('div', { class: 'aerobico-detalhe' },
          h('p', null, h('strong', null, 'Articulações: '), m.articulacoes),
          h('p', { class: 'aviso' }, `Ritmo da conta: ${m.ritmo} (${String(m.met).replace('.', ',')} METs).`),
          h('button', {
            class: 'botao primario',
            onclick: () => {
              fechar();
              abrirCronometro(m.id);
            },
          }, 'Abrir cronômetro'),
          campoJaFiz(m)) : null);
    };
    const temAparelho = (m) => !aparelhosDisponiveis() || !window.Academia.AEROBICO[m.id] || aparelhosDisponiveis().has(window.Academia.AEROBICO[m.id]);
    const doGrupo = (g) => window.Aerobico.MODALIDADES.filter((m) => window.Aerobico.grupoDe(m) === g && temAparelho(m)).map(opcao);
    const lista = [
      h('p', { class: 'rotulo aerobico-grupo' }, 'Aparelhos da academia'), doGrupo('aparelho'),
      h('p', { class: 'rotulo aerobico-grupo' }, 'Esportes'), doGrupo('esporte'),
    ];
    caixa.replaceChildren(
      h('h2', null, 'Aeróbico e esportes'),
      h('p', null, `Escolha a atividade e use o cronômetro, ou registre os minutos de algo que já fez. Feito depois da musculação, o aeróbico não atrapalha o ganho de músculo nem de força (Schumann et al., 2022). ${window.Aerobico.MINUTOS_DIA_ATIVO} minutos ou mais no dia contam na ofensiva, mesmo sem musculação; os pontos vão até 30 minutos somados.`),
      h('div', { class: 'aerobico-semana' },
        h('p', null, h('strong', null, `${semana} de ${meta} min`), ' de aeróbico esta semana'),
        h('span', { class: 'barra-tempo' }, h('i', { style: `width: ${Math.min(100, (semana / meta) * 100)}%` }))),
      h('label', { class: 'campo-peso' }, 'Seu peso, para as calorias',
        h('input', {
          type: 'number', inputmode: 'numeric', min: '30', max: '250', value: String(estado.peso),
          onchange: (e) => {
            const kg = Math.round(Number(e.target.value));
            if (kg >= 30 && kg <= 250) {
              estado.peso = kg;
              registrarPeso(kg);
              salvar();
            }
            desenhar();
          },
        }), 'kg'),
      h('div', { class: 'aerobico-lista' }, lista),
      h('details', { class: 'saiba-mais' },
        h('summary', null, 'O que dizem os estudos'),
        h('ul', null,
          h('li', null, h('strong', null, 'Quanto fazer: '), 'a OMS recomenda 150 a 300 minutos por semana de aeróbico moderado (ou 75 a 150 de intenso). Moderado é o ritmo em que dá para conversar, mas não cantar.'),
          h('li', null, h('strong', null, 'Depois da musculação: '), 'numa revisão de 43 estudos, juntar aeróbico e musculação não diminuiu o ganho de músculo nem de força máxima, com corrida ou bicicleta, no mesmo dia ou em dias separados. Só a força explosiva (salto, arranque) ganhou um pouco menos (Schumann et al., 2022).'),
          h('li', null, h('strong', null, 'Antes atrapalha o treino: '), 'aeróbico logo antes da musculação diminui as repetições do treino de força por algumas horas, principalmente o de perna (Sporer e Wenger, 2003). Por isso o app sugere fazer no fim.'),
          h('li', null, h('strong', null, 'Corrida ou bicicleta: '), 'olhando as fibras do músculo, a corrida diminuiu um pouco o crescimento das fibras do tipo I, e a bicicleta não (Lundberg et al., 2022). Os autores chamam isso de evidência preliminar. Em dia de perna, prefira bicicleta, elíptico ou caminhada.'),
          h('li', null, h('strong', null, 'Calorias: '), 'MET × peso × tempo, com os valores do Compendium of Physical Activities (Ainsworth et al., 2011). É uma média: o relógio ou o aparelho pode mostrar outro número.'))),
      h('button', { class: 'link', onclick: fechar }, 'Fechar'));
  }
  desenhar();
  document.body.append(modal);
  caixa.querySelector('.aerobico-linha').focus();
}

// Cronômetro do aeróbico em tela cheia. estado.cronoAerobico guarda { tipo, minutos, fim, restante }:
// fim é a hora de acabar enquanto corre; restante (ms), enquanto está pausado. Sobrevive a fechar o app.
let cronoIntervalo = null;

function restanteDoCrono(c) {
  return c.fim ? Math.max(0, c.fim - Date.now()) : c.restante;
}

function abrirCronometro(tipo) {
  if (!estado.cronoAerobico || estado.cronoAerobico.tipo !== tipo) {
    estado.cronoAerobico = { tipo, minutos: 20, fim: null, restante: null };
    salvar();
  }
  desenharCronometro();
}

function fecharCronometro() {
  clearInterval(cronoIntervalo);
  cronoIntervalo = null;
  const el = document.querySelector('.crono-aerobico');
  if (el) el.remove();
  if (tela !== 'treino') soltarTravaTela();
}

function desenharCronometro(fim) {
  const c = estado.cronoAerobico;
  const m = window.Aerobico.modalidade(fim ? fim.tipo : c ? c.tipo : '');
  let el = document.querySelector('.crono-aerobico');
  if (!m) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = h('div', { class: 'crono-aerobico', role: 'dialog', 'aria-modal': 'true', 'aria-label': `Cronômetro: ${m.nome}` });
    document.body.append(el);
  }
  clearInterval(cronoIntervalo);
  cronoIntervalo = null;
  const iniciado = c && (c.fim !== null || c.restante !== null);
  const topo = h('div', { class: 'crono-topo' },
    figuraAerobico(m),
    h('div', null, h('span', { class: 'rotulo' }, window.Aerobico.grupoDe(m) === 'esporte' ? 'Esporte' : 'Aeróbico'), h('strong', null, m.nome)));

  if (fim) {
    // Acabou: mostra o que somou.
    el.replaceChildren(topo,
      h('div', { class: 'crono-personagem' }, imagemDoMomento('comemora')),
      h('p', { class: 'crono-feito' }, h('strong', null, `${fim.minutos} min feitos`),
        h('span', null, `Cerca de ${window.Aerobico.calorias(m.id, fim.minutos, estado.peso)} kcal`
          + (fim.pontos ? ` · +${plural(fim.pontos, 'ponto')}` : window.Aerobico.minutosDoDia(estado.aerobicos, dataLocal(new Date())) >= window.Aerobico.MINUTOS_DIA_ATIVO ? ' · pontos do dia já no máximo' : ` · com ${window.Aerobico.MINUTOS_DIA_ATIVO} min no dia, conta na ofensiva`))),
      h('button', {
        class: 'botao primario',
        onclick: () => {
          fecharCronometro();
          render();
        },
      }, 'Ok'));
    el.querySelector('.botao').focus();
    return;
  }

  if (!iniciado) {
    // Ajuste do tempo: atalhos e − / + de 1 minuto, até 3 horas.
    const ajustar = (n) => {
      c.minutos = Math.max(1, Math.min(window.Aerobico.MINUTOS_MAX, n));
      salvar();
      desenharCronometro();
    };
    el.replaceChildren(topo,
      h('p', { class: 'crono-pergunta' }, 'Quanto tempo?'),
      h('div', { class: 'crono-ajuste' },
        h('button', { class: 'crono-passo', 'aria-label': 'Menos 1 minuto', onclick: () => ajustar(c.minutos - 1) }, '−'),
        h('p', { class: 'crono-minutos', 'aria-live': 'polite' }, h('strong', null, c.minutos), h('span', null, 'min')),
        h('button', { class: 'crono-passo', 'aria-label': 'Mais 1 minuto', onclick: () => ajustar(c.minutos + 1) }, '+')),
      h('div', { class: 'opcoes-minutos' }, [...window.Aerobico.MINUTOS, 45].map((n) => h('button', {
        'aria-pressed': String(n === c.minutos),
        onclick: () => ajustar(n),
      }, h('strong', null, `${n} min`)))),
      h('p', { class: 'crono-previsao' }, `~${window.Aerobico.calorias(m.id, c.minutos, estado.peso)} kcal · até +${window.Aerobico.pontosDoAerobico(c.minutos)} pontos`),
      h('button', {
        class: 'botao primario',
        onclick: () => {
          prepararAudio();
          c.fim = Date.now() + c.minutos * 60000;
          salvar();
          pedirTravaTela();
          desenharCronometro();
        },
      }, 'Começar'),
      h('button', {
        class: 'link',
        onclick: () => {
          estado.cronoAerobico = null;
          salvar();
          fecharCronometro();
        },
      }, 'Cancelar'));
    el.querySelector('.crono-ajuste .crono-passo + p + .crono-passo').focus();
    return;
  }

  // Correndo ou pausado.
  const encerrar = () => {
    const feitos = Math.floor((c.minutos * 60000 - restanteDoCrono(c)) / 60000);
    estado.cronoAerobico = null;
    if (feitos < 1) {
      salvar();
      fecharCronometro();
      avisar('Menos de 1 minuto: não foi registrado');
      return;
    }
    const pontos = registrarAerobico(m.id, feitos);
    desenharCronometro({ tipo: m.id, minutos: feitos, pontos });
  };
  const relogioEl = h('p', { class: 'crono-relogio', role: 'timer' });
  const barra = h('span', { class: 'barra-tempo' }, h('i'));
  const info = h('p', { class: 'crono-previsao' });
  const pausar = h('button', {
    class: 'botao secundario',
    onclick: () => {
      if (c.fim) {
        c.restante = restanteDoCrono(c);
        c.fim = null;
      } else {
        c.fim = Date.now() + c.restante;
        c.restante = null;
      }
      salvar();
      desenharCronometro();
    },
  }, c.fim ? 'Pausar' : 'Continuar');
  el.replaceChildren(topo,
    h('div', { class: 'crono-personagem' }, imagemDoPersonagem(window.Ofensiva.fase(ofensivaAtual()))),
    relogioEl, barra, info,
    h('div', { class: 'crono-botoes' }, pausar, h('button', { class: 'botao primario', onclick: encerrar }, 'Terminar')));
  el.classList.toggle('pausado', !c.fim);
  const atualizar = () => {
    const resta = restanteDoCrono(c);
    const feitos = (c.minutos * 60000 - resta) / 60000;
    relogioEl.textContent = relogio(resta / 1000);
    barra.firstChild.style.width = `${(1 - resta / (c.minutos * 60000)) * 100}%`;
    info.textContent = `${c.fim ? '' : 'Pausado · '}${Math.floor(feitos)} de ${c.minutos} min · ~${window.Aerobico.calorias(m.id, feitos, estado.peso)} kcal`;
    if (c.fim && resta <= 0) {
      apitar();
      vibrar();
      encerrar();
    }
  };
  atualizar();
  if (c.fim) cronoIntervalo = setInterval(atualizar, 250);
  pausar.focus();
}

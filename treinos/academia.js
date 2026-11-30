/*
 * Aparelhos da academia: o catálogo que a pessoa marca ("tem na minha academia") e de quais
 * aparelhos cada exercício da biblioteca precisa. Com isso o app troca, no treino, o que não dá
 * para fazer pelo exercício mais parecido que dá (semelhanca.js escolhe o parecido).
 * A biblioteca só diz "máquina" ou "cabo"; o aparelho exato sai do nome do exercício.
 * No navegador fica em window.Academia; no Node, em module.exports.
 */
(function (raiz) {
  'use strict';

  const GRUPOS = [
    ['livres', 'Pesos livres e bancos'],
    ['tronco', 'Máquinas e polias de tronco'],
    ['pernas', 'Máquinas de pernas'],
    ['cardio', 'Aeróbico'],
    ['outros', 'Outros'],
  ];

  const APARELHOS = [
    { id: 'halteres', nome: 'Halteres', grupo: 'livres' },
    { id: 'barra', nome: 'Barra e anilhas (reta e W)', grupo: 'livres' },
    { id: 'banco', nome: 'Banco reto e inclinado / supino', grupo: 'livres' },
    { id: 'rack', nome: 'Rack ou gaiola de agachamento', grupo: 'livres' },
    { id: 'banco-scott', nome: 'Banco Scott', grupo: 'livres' },
    { id: 'kettlebell', nome: 'Kettlebell', grupo: 'livres' },
    { id: 'barra-fixa', nome: 'Barra fixa', grupo: 'livres' },
    { id: 'paralelas', nome: 'Paralelas', grupo: 'livres' },
    { id: 'crossover', nome: 'Polia / crossover', grupo: 'tronco' },
    { id: 'puxador', nome: 'Puxador (puxada alta)', grupo: 'tronco' },
    { id: 'remada-baixa', nome: 'Remada baixa no cabo', grupo: 'tronco' },
    { id: 'smith', nome: 'Smith', grupo: 'tronco' },
    { id: 'voador', nome: 'Voador / peck deck', grupo: 'tronco' },
    { id: 'maquina-supino', nome: 'Supino máquina', grupo: 'tronco' },
    { id: 'maquina-ombro', nome: 'Desenvolvimento máquina', grupo: 'tronco' },
    { id: 'maquina-remada', nome: 'Remada máquina / cavalinho', grupo: 'tronco' },
    { id: 'maquinas-braco', nome: 'Máquinas de bíceps e tríceps', grupo: 'tronco' },
    { id: 'leg-press', nome: 'Leg press', grupo: 'pernas' },
    { id: 'hack', nome: 'Agachamento hack', grupo: 'pernas' },
    { id: 'extensora', nome: 'Cadeira extensora', grupo: 'pernas' },
    { id: 'flexora-sentada', nome: 'Mesa flexora sentada', grupo: 'pernas' },
    { id: 'flexora-deitada', nome: 'Mesa flexora deitada ou em pé', grupo: 'pernas' },
    { id: 'adutora-abdutora', nome: 'Cadeira adutora / abdutora', grupo: 'pernas' },
    { id: 'panturrilha-pe', nome: 'Panturrilha em pé (máquina)', grupo: 'pernas' },
    { id: 'panturrilha-sentado', nome: 'Panturrilha sentado (máquina)', grupo: 'pernas' },
    { id: 'banco-lombar', nome: 'Banco romano / lombar', grupo: 'pernas' },
    { id: 'esteira', nome: 'Esteira', grupo: 'cardio' },
    { id: 'bicicleta', nome: 'Bicicleta ergométrica', grupo: 'cardio' },
    { id: 'eliptico', nome: 'Elíptico', grupo: 'cardio' },
    { id: 'escada', nome: 'Escada (simulador)', grupo: 'cardio' },
    { id: 'remo', nome: 'Remo ergométrico', grupo: 'cardio' },
    { id: 'elastico', nome: 'Elásticos', grupo: 'outros' },
    { id: 'suspensao', nome: 'Fita de suspensão / argolas', grupo: 'outros' },
    { id: 'bola-suica', nome: 'Bola suíça', grupo: 'outros' },
    { id: 'bola-medicinal', nome: 'Bola medicinal', grupo: 'outros' },
    { id: 'rolo', nome: 'Rolo de espuma', grupo: 'outros' },
    { id: 'outras-maquinas', nome: 'Outras máquinas (abdominal, lombar, glúteo…)', grupo: 'outros' },
    { id: 'especiais', nome: 'Equipamentos especiais (trenó, correntes, barra hexagonal…)', grupo: 'outros' },
  ];
  const IDS = new Set(APARELHOS.map((a) => a.id));

  // Atalhos para marcar tudo de uma vez.
  const PERFIS = {
    completa: { nome: 'Academia completa', aparelhos: APARELHOS.map((a) => a.id) },
    pequena: {
      nome: 'Academia pequena',
      aparelhos: ['halteres', 'barra', 'banco', 'barra-fixa', 'paralelas', 'crossover', 'puxador', 'leg-press', 'extensora', 'flexora-deitada', 'esteira', 'bicicleta', 'elastico'],
    },
    casa: { nome: 'Em casa, com halteres', aparelhos: ['halteres', 'banco', 'elastico'] },
    corpo: { nome: 'Só o peso do corpo', aparelhos: [] },
  };

  // Aparelho de cada aeróbico (aerobico.js); esportes não precisam de nada da academia.
  const AEROBICO = { caminhada: 'esteira', corrida: 'esteira', bicicleta: 'bicicleta', eliptico: 'eliptico', escada: 'escada', remo: 'remo' };

  // Regras pelo nome do exercício (id da biblioteca), na ordem: a primeira que casa decide a máquina.
  const MAQUINAS = [
    [/Smith/, ['smith']],
    [/Leg_Press|Calf_Press/, ['leg-press']],
    [/^(Narrow_Stance_)?Hack_Squat/, ['hack']],
    [/Leg_Extension/, ['extensora']],
    [/Seated_Leg_Curl/, ['flexora-sentada']],
    [/Lying_Leg_Curl|Standing_Leg_Curl/, ['flexora-deitada']],
    [/^Seated_Calf_Raise/, ['panturrilha-sentado']],
    [/^Standing_Calf_Raises|Calf-Machine|Donkey_Calf/, ['panturrilha-pe']],
    [/Thigh_Ad|Thigh_Abductor/, ['adutora-abdutora']],
    [/Butterfly|Reverse_Machine_Flyes/, ['voador']],
    [/Machine_Bench_Press|Leverage_.*Chest_Press/, ['maquina-supino']],
    [/Leverage_Shoulder_Press|Machine_Shoulder/, ['maquina-ombro']],
    [/Leverage_Iso_Row|Leverage_High_Row|Lying_T-Bar_Row/, ['maquina-remada']],
    [/Machine_Bicep|Machine_Preacher|Machine_Triceps|Dip_Machine/, ['maquinas-braco']],
    [/Hyperextension|Glute_Ham_Raise|Reverse_Hyperextension/, ['banco-lombar']],
    [/Straight-Arm_Pulldown/, ['crossover']],
    [/Pulldown|Pull_Down|Lat_Pulldown/, ['puxador']],
    [/Seated_Cable_Rows|Seated_One-arm_Cable_Pulley_Rows|Elevated_Cable_Rows/, ['remada-baixa']],
    [/Suspended|Ring_Dips|Inverted_Row_with_Straps/, ['suspensao']],
    [/Knee_Hip_Raise_On_Parallel_Bars|Parallel_Bar_Dip|^Dips_/, ['paralelas']],
    [/Pull[-_]?[Uu]ps?|(?<!To_)Chin|Muscle_Up|Hanging|Bodyweight_Mid_Row|Body_Tricep_Press/, ['barra-fixa']],
    [/Band_Hamstring_Curl/, ['elastico', 'banco']],
    [/^Inverted_Row$/, ['barra', 'rack']],
    [/Weighted_Squat|London_Bridges|Trap_Bar|Sled|Chain|Battling_Ropes|Rope_Climb|Ab_Roller|Balance_Board|Neck_Resistance|Wrist_Roller|Plate_Pinch/, ['especiais']],
    [/Leverage_|Ab_Crunch_Machine|Lying_Machine_Squat|Lunge_Sprint|Chair_Squat/, ['outras-maquinas']],
  ];

  const POR_EQUIPAMENTO = {
    barra: ['barra'], 'barra-w': ['barra'], halteres: ['halteres'], cabo: ['crossover'], kettlebell: ['kettlebell'],
    faixas: ['elastico'], 'bola-de-exercicio': ['bola-suica'], 'bola-medicinal': ['bola-medicinal'], 'rolo-de-espuma': ['rolo'],
    maquina: ['outras-maquinas'], outros: [], 'peso-do-corpo': [],
  };

  // De quais aparelhos o exercício precisa (todos). item: { id, equipamento } da biblioteca.
  function aparelhosDoExercicio(item) {
    const id = item.id || '';
    const eq = item.equipamento || '';
    const maquina = MAQUINAS.find(([re]) => re.test(id));
    const lista = new Set(maquina ? maquina[1] : POR_EQUIPAMENTO[eq] || []);
    if (!maquina && eq === 'outros' && /Plate/.test(id)) lista.add('barra'); // anilha
    const livre = eq === 'barra' || eq === 'barra-w' || eq === 'halteres';
    if (livre && /Preacher/.test(id)) lista.add('banco-scott');
    else if (livre && /Bench|Incline|Decline|Lying|Seated|Hip_Thrust|Skullcrusher|Pullover|Chest_Supported|Spider|^Dumbbell_Flyes|One-Arm_Dumbbell_Row/.test(id) && !/Bench_Dip/.test(id)) lista.add('banco');
    if (eq === 'barra' && /Squat/.test(id) && !/Zercher|Hack/.test(id)) lista.add('rack');
    if (/Bench_Dips|Weighted_Bench_Dip|Step|Box/.test(id) && !lista.size) lista.add('banco');
    return [...lista];
  }

  // A academia tem tudo o que o exercício pede? disponiveis: Set de ids, ou null (tudo).
  function podeFazer(item, disponiveis) {
    if (!disponiveis) return true;
    return aparelhosDoExercicio(item).every((a) => disponiveis.has(a));
  }

  // Aparelhos que faltam para o exercício.
  const faltam = (item, disponiveis) => (disponiveis ? aparelhosDoExercicio(item).filter((a) => !disponiveis.has(a)) : []);

  const nome = (id) => (APARELHOS.find((a) => a.id === id) || { nome: id }).nome;

  const api = { GRUPOS, APARELHOS, IDS, PERFIS, AEROBICO, aparelhosDoExercicio, podeFazer, faltam, nome };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else raiz.Academia = api;
})(typeof window !== 'undefined' ? window : globalThis);

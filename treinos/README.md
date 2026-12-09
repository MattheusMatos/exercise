# Treinos

| Arquivo | O que é |
|---|---|
| [`programa_ppl.md`](programa_ppl.md) | O programa PPL explicado, com as referências científicas |
| [`programa_ppl.json`](programa_ppl.json) | Os mesmos treinos em dados, usados pelo app e pelos vídeos |
| [`programa_feminino.md`](programa_feminino.md), [`programa_feminino.json`](programa_feminino.json) | Versão com foco em pernas e glúteo, explicada e em dados |
| [`programa_iniciante_m.md`](programa_iniciante_m.md), [`programa_iniciante_f.md`](programa_iniciante_f.md) | Corpo inteiro 3x por semana, para começar (com o `.json` de cada um) |
| [`programa_avancado_m.md`](programa_avancado_m.md), [`programa_avancado_f.md`](programa_avancado_f.md) | Avançados com bi-set, tri-set, cluster, rest-pause e drop-set |
| [`programa_mobilidade.md`](programa_mobilidade.md) | Duas rotinas de mobilidade, para todos |
| [`programa_mentzer.md`](programa_mentzer.md), [`programa_outros_metodos.md`](programa_outros_metodos.md), [`metodos/`](metodos/) | Seção Experimente: estilo Mentzer, 5×5, German Volume Training, estilo Arnold, PHUL e estilo FST-7, com as ilustrações (`metodos/gerar_ilustracoes.py`) |
| [`avaliacao.js`](avaliacao.js) | Avalia o treino montado pela pessoa (volume, frequência, equilíbrio, ordem) e sugere exercícios |
| [`retrospectiva.js`](retrospectiva.js) | Calcula a retrospectiva do mês ou do ano |
| [`analise_hipertrofia.md`](analise_hipertrofia.md) | O que a literatura diz sobre volume, frequência e divisão do treino, e o volume de cada programa |
| [`index.html`](index.html), [`app.css`](app.css), [`app/`](app/) | App de cartões para seguir o treino no celular (o código, dividido por assunto; ver [Código e testes](#código-e-testes)) |
| [`semelhanca.js`](semelhanca.js) | Calcula o quanto um exercício se parece com outro, para sugerir trocas |
| [`ofensiva.js`](ofensiva.js) | Calcula a ofensiva (dias seguidos de treino), o nível e a fase do personagem |
| [`avatar.js`](avatar.js), [`personagens/`](personagens/) | Os 11 personagens, com descrição e imagens sem fundo (fases, descanso, comemoração), e o fogo da ofensiva |
| [`aerobico.js`](aerobico.js) | Opções de aeróbico e esportes (impacto nas articulações e calorias) e os pontos |
| [`manifest.webmanifest`](manifest.webmanifest), [`sw.js`](sw.js), [`icones/`](icones/) | Deixam o app instalável no celular e funcionando sem internet |
| [`fotos/`](fotos/) | Fotos dos exercícios do programa, usadas pelo app |
| [`biblioteca/`](biblioteca/) | 619 exercícios para trocar no app: dados em português e fotos em folhas |
| [`videos/`](videos/) | Um vídeo vertical por treino (720×1280, ~1 min); o app mostra só o trecho de cada exercício |
| [`gerar_videos.py`](gerar_videos.py) | Gera os vídeos |
| [`copiar_fotos.py`](copiar_fotos.py) | Copia e reduz as fotos do programa para o app |
| [`gerar_biblioteca.py`](gerar_biblioteca.py) | Monta a biblioteca do app |

## App

Cada exercício é um cartão com as fotos animadas, séries, RIR, descanso e dicas de execução:

- cada série é um cronômetro no pé do cartão: toque nele ao terminar a série e o descanso começa sozinho;
- anote a **carga** de cada exercício: ela fica salva para a próxima vez, junto com a data;
- ao tocar em **Começar treino**, abre a tela de **aquecimento**: mostra quais exercícios têm 6 repetições com 40% e 6 com 80% da carga anotada antes (Ribeiro et al., 2021), com a opção de pular o aquecimento daquele dia. Só aquece o primeiro exercício de cada região que ainda não trabalhou no treino, nem como músculo auxiliar: o supino já aquece tríceps e ombro;
- na tela inicial, toque num exercício da lista para ver a prévia: o vídeo dele (o trecho do vídeo do treino, em loop), séries, técnica e motivo. Durante o treino, **Ver vídeo** no cartão mostra o mesmo trecho;
- nos programas avançados, cada técnica aparece no cartão com como fazer e o estudo: no **bi-set** e no **tri-set**, marcar a série traz o próximo exercício do grupo sem descanso, e o descanso começa depois do último; **cluster** e **rest-pause** têm o botão **Mini-pausa**;
- o topo do treino mostra o tempo desde o começo, com os descansos;
- arraste o cartão para a direita quando terminar o exercício;
- arraste para a esquerda para deixar para depois (ele volta no fim da fila);
- logo depois de marcar Feito ou Depois, aparece **Desfazer** por 6 segundos;
- no topo, **A seguir** mostra os próximos exercícios; tocar num deles traz ele para a frente (o aparelho vagou, por exemplo);
- toque em **Trocar** para escolher outro exercício na biblioteca: os mais parecidos com o original vêm primeiro, com a porcentagem de semelhança numa escala de vermelho (pouco parecido) a verde (muito parecido);
- toque em **Adicionar exercício** (na tela inicial ou no **+** durante o treino) para incluir extras: cada treino tem recomendados com o motivo de cada um (campo `extras` de `programa_ppl.json`), e dá para escolher qualquer exercício da biblioteca, só na próxima vez (ou só hoje, durante o treino) ou sempre naquele treino;
- cada exercício do programa e cada recomendado mostra **Por quê**, com uma etiqueta da base do motivo (campos `porque`/`motivo` e `evidencia`): **Estudo de crescimento**, **Estudo de ativação** (EMG, que nem sempre prevê crescimento) ou **Princípios gerais** (nenhum estudo mediu o crescimento com o exercício em si; ele segue o que faz qualquer músculo crescer: carga, volume e séries perto da falha);
- o app lembra qual é o próximo treino, as trocas feitas e retoma um treino interrompido. Tudo fica salvo no navegador do celular, sem login.

### Primeira abertura e programas

Na primeira vez, o app pergunta como a pessoa quer ser chamada, se é homem ou mulher (só para ordenar as sugestões), depois o personagem e, por fim, há quanto tempo ela treina: com isso recomenda um treino só (**Começar com este**), e a lista completa fica em **Ver todos os treinos**. Antes do primeiro treino, a tela inicial mostra só o essencial, com o treino do dia primeiro; o armário, o aeróbico e o resto aparecem depois. A lista mostra primeiro os recomendados, depois a mobilidade e por fim os do outro sexo, que qualquer pessoa pode escolher:

| Programa | Público sugerido | Nível | Dias |
|---|---|---|---|
| [Corpo Inteiro 3x](programa_iniciante_m.md) | Homens | Iniciante | 3 |
| [Treino PPL](programa_ppl.md) | Homens | Intermediário | 3 a 6 |
| [Avançado: Superior e Inferior](programa_avancado_m.md) | Homens | Avançado | 4 |
| [Corpo Inteiro com Glúteo](programa_iniciante_f.md) | Mulheres | Iniciante | 3 |
| [Pernas e Glúteo](programa_feminino.md) | Mulheres | Intermediário | 3 a 6 |
| [Avançado: Glúteo e Pernas](programa_avancado_f.md) | Mulheres | Avançado | 4 |
| [Mobilidade](programa_mobilidade.md) | Todos | Todos | antes do treino ou no descanso |

Cada `.md` explica as escolhas com os estudos; cada exercício tem o motivo e a base no app.

### Experimente: outros métodos

No fim da lista de programas, métodos conhecidos para experimentar. Tocar num deles abre antes uma folha com uma ilustração original (sem retratar ninguém), a história, como funciona, o que funciona, o que a ciência corrigiu, o veredito e as referências; **Experimentar este treino** troca o programa. Ver [`programa_mentzer.md`](programa_mentzer.md) e [`programa_outros_metodos.md`](programa_outros_metodos.md).

| Método | Nível | Dias | Ideia |
|---|---|---|---|
| Estilo Mentzer clássico | Avançado | 2 | 1 série até a falha por exercício, pré-exaustão, 3 a 4 dias de descanso |
| Estilo Mentzer moderno | Intermediário | 3 ou 4 | 2 séries perto da falha, pré-exaustão, superior e inferior 2x por semana |
| 5×5 clássico | Iniciante | 3 | agachamento sempre, supino ou desenvolvimento, remada ou terra; carga sobe a cada treino |
| German Volume Training (10×10) | Avançado | 3 | 10 séries de 10 num exercício por músculo, descanso curto |
| Estilo Arnold (6 dias) | Avançado | 5 ou 6 | peito e costas, ombros e braços, pernas, cada um 2x por semana, muito volume |
| PHUL (força + hipertrofia) | Intermediário | 4 | superior e inferior, um dia pesado e um de volume para cada |
| Estilo FST-7 | Intermediário | 4 ou 5 | treino por grupo com 7 séries finais de 30–45 s de descanso |

A pergunta da semana respeita os dias de cada método (o clássico oferece só 2). Técnicas novas nos cartões: **pré-exaustão** (isolado e composto sem descanso, como o bi-set), **até a falha (e além)** e **FST-7**. Um método novo entra em `gerar_metodos.py` (com o campo `metodo` e `categoria: "experimente"`), no `ARQUIVOS_PROGRAMA` e no `sw.js`.

### Meu treino

Na aba Treino do perfil, **Monte seu próprio treino** abre o montador:

1. a divisão: Push/Pull/Legs, superior e inferior, corpo inteiro, ABC ou livre (1 a 6 treinos);
2. os dias por semana, que decidem quantas vezes cada treino é feito;
3. os exercícios de cada dia, da biblioteca (busca e filtro por músculo), com séries, repetições e ordem;
4. **Sugestões para o dia**: dos músculos que o dia foca, os que estão com menos séries na semana, com um exercício que ainda não está no dia (os dos programas do app vêm primeiro);
5. **Avaliação da semana**: séries por músculo na semana em barras (o ideal, 10 a 20, marcado) e avisos: músculo grande sem nada, volume baixo ou alto, músculo treinado só 1 vez por semana, mais de ~11 séries de um músculo num treino, isolado antes do composto, movimento repetido, peito contra costas, quadríceps contra posteriores, deltoide lateral esquecido e treino longo demais.

**Salvar e usar este treino** cria o programa *Meu treino*, que funciona como os outros (cartões com as fotos da biblioteca, aquecimento no primeiro exercício de cada músculo, ofensiva, cargas). Editar depois mantém o que foi montado; fechar sem salvar não muda nada.

### Fim do treino

O fim mostra um cartão com o personagem comemorando, o tempo total de treino (com os descansos), as séries, os exercícios e uma estimativa de calorias: MET × peso × tempo, com 3,5 METs para musculação, 6,0 se o treino foi pesado e 2,3 para mobilidade (Compendium of Physical Activities, Ainsworth et al., 2011).

**Compartilhar treino** monta um card em formato de story (1080 × 1920) com o personagem comemorando, o treino, o tempo, as séries, as calorias, a ofensiva e o nome da pessoa, sem link. No celular, abre o menu de compartilhar (Instagram, WhatsApp e outros); onde isso não existe, dá para salvar a imagem.

Depois, **Como foi o treino?** (Leve, Na medida, Pesado ou No limite) dá uma sugestão:

- **Leve:** subir 2,5–5% da carga (ACSM, 2009) ou parar mais perto da falha (Robinson et al., 2024), com um botão para sugerir +5% no próximo treino igual;
- **Na medida** e **Pesado:** manter;
- **No limite:** botões para **+30 s de descanso** (Schoenfeld et al., 2016; Singer et al., 2024) e **baixar 10% da carga** no próximo treino igual. O ajuste aparece no treino, vale uma vez e pode ser desfeito.

### Personagem, ofensiva e treino

Ao lado do personagem fica uma frase do dia com o nome, como "Bora, Ana! Dia bom pra treinar." ou "Vencendo o cara do espelho, João." Ela muda a cada dia e conforme a ofensiva: treino feito, ofensiva em risco ou volta depois de dias parado. O nome se troca na aba **Personagem**.

Na tela inicial fica o personagem escolhido com a **ofensiva**, os dias seguidos de treino, como no Duolingo:

- cada dia com treino soma 1, e dia de descanso não apaga;
- a ofensiva apaga quando não dá mais para bater a meta da semana (semana sem meta pede 1 treino). No dia em que é preciso treinar para não apagar, o fogo pisca e o app avisa;
- são 11 personagens ([`personagens/`](personagens/)), cada um com 4 imagens: **começando**, **no auge** (15 dias de ofensiva ou mais), **afastado** (4 dias ou mais sem treinar) e **de volta** (até uma semana depois de voltar). A fase vem de `fase()` em `ofensiva.js`;
- as imagens não têm fundo, e o personagem fica parado;
- **bloqueio de ofensiva:** todo usuário ganha 2 de presente; depois, na aba Personagem, cada um custa 50 pontos e dá para guardar até 2. Dá para usar na hora ("Usar um bloqueio hoje", na aba ou no cartão do personagem quando a ofensiva está em risco) e devolver no mesmo dia se der para treinar. Se esquecer e a ofensiva fosse apagar (viagem, doença), o app usa o bloqueio sozinho: o dia sem treino conta para a meta da semana, sem somar dia de ofensiva, e aparece com 🧊 na semana. Se os bloqueios guardados não bastam para salvar a semana, nenhum é gasto (`aplicarBloqueios` em `ofensiva.js`). Os pontos mostrados são os que sobram para gastar;
- o personagem aparece também no topo do treino, no descanso e no fim do treino. O descanso abre num cartão laranja de tela cheia, com o personagem descansando, o tempo, o que vem a seguir, **+30 s** e **Pular**; quando acaba, fica verde e ele comemora. **Minimizar** reduz o descanso a uma barra para ver o cartão do exercício, e marcar o exercício como **Feito** não encerra o descanso: ele continua, como barra, mostrando o próximo exercício, até o tempo acabar ou a primeira série do próximo começar um descanso novo.

### Aeróbico, esportes e pontos

**Armário do dia:** uma vez por dia, a tela inicial tem um armário para abrir. Ele dá +5, +10 ou +20 pontos, pontos do treino em dobro ou em triplo naquele dia (se treinar) ou um bloqueio de ofensiva (vira pontos se já houver 2 guardados). Abrindo 7 dias seguidos, vem o armário VIP, só com os prêmios melhores: triplo, +30 pontos ou bloqueio.

**Loja** (terceira aba da folha do personagem; tocar nos pontos abre ela):

- **Bloqueio de ofensiva**, 50 pontos, até 2 guardados;
- **Reparar ofensiva**, 150 pontos: se a ofensiva apagou sem bloqueio, dá para recuperá-la em até 2 dias. Os dias que faltaram para a meta ficam protegidos (`diasParaSalvar` em `ofensiva.js`);
- **Dobro ou nada**, 50 pontos: com a ofensiva acesa por 14 dias, recebe 100; se ela apagar, perde a aposta.

**Bordas da ofensiva:** o cartão do personagem e o card de compartilhar ganham borda conforme os dias de ofensiva: Madeira (3), Ferro (7), Bronze (15), Prata (30), Ouro (60) e Diamante (100). Se a ofensiva apagar, a borda volta junto. As cores do card de compartilhar (Laranja, Noite, Neon, Rosa e Dourado) são grátis, à escolha.

Cada dia de treino vale **10 pontos**. No fim do treino, o cartão **ADD aeróbico e ganhe + pontos** abre as opções; na tela inicial fica só um atalho discreto, **Aeróbico ou esporte**, para registrar algo em outra hora do dia (uma esteira à noite, um jogo de basquete). São seis aparelhos com foto (caminhada e corrida na esteira, bicicleta, elíptico, escada e remo) e sete esportes (basquete, futebol, vôlei, vôlei de praia, tênis, natação e pedal na rua). Cada opção mostra o impacto nas articulações e as calorias de 30 minutos para o peso da pessoa, e a tela mostra os minutos de aeróbico da semana contra os 150 recomendados pela OMS.

**Abrir cronômetro** leva a uma tela cheia em que a pessoa escolhe o tempo (atalhos de 15, 20, 30 e 45 min, ou − e + de 1 em 1 minuto, até 3 horas), começa, pausa e termina quando quiser. O cronômetro continua mesmo se o app for fechado. Para o que já foi feito sem cronômetro, **Já fez?** registra os minutos direto. Ao acabar, apita, vibra e registra os minutos feitos: cada 2 minutos vale 1 ponto, somando até 30 minutos (+15) por dia.

**Dia ativo.** Um dia com 20 minutos ou mais de aeróbico ou esporte, somando as atividades do dia, conta como dia de treino para a ofensiva e para os pontos (+10), mesmo sem musculação; na semana, aparece como feito, com o ícone da atividade.

| Aeróbico | METs | Impacto |
|---|---|---|
| Caminhada na esteira (5,6 km/h) | 4,3 | baixo: 1 a 1,5 vez o peso do corpo por passo |
| Corrida na esteira (8 km/h) | 8,3 | alto: 2 a 3 vezes o peso do corpo por passada |
| Bicicleta ergométrica (moderado) | 6,8 | nenhum |
| Elíptico (moderado) | 5,0 | baixo |
| Escada (simulador) | 9,0 | baixo, com o joelho trabalhando dobrado |
| Remo ergométrico (moderado) | 7,0 | nenhum |
| Basquete (jogo) | 8,0 | alto: saltos e mudanças de direção |
| Futebol (pelada) | 7,0 | alto |
| Vôlei (recreativo, em quadra) | 3,0 | alto: saltos |
| Vôlei de praia | 8,0 | baixo: a areia amortece |
| Tênis | 7,3 | alto |
| Natação (crawl, leve a moderado) | 5,8 | nenhum |
| Pedal na rua | 7,5 | nenhum |

Calorias = MET × peso (kg) × horas, com os METs do Compendium of Physical Activities (Ainsworth et al., 2011). O app explica, em **O que dizem os estudos**:

- a OMS (2020) recomenda 150 a 300 min por semana de aeróbico moderado, ou 75 a 150 de intenso;
- numa revisão de 43 estudos, juntar aeróbico e musculação não diminuiu o ganho de músculo nem de força máxima, com corrida ou bicicleta, no mesmo dia ou em dias separados; só a força explosiva ganhou um pouco menos (Schumann et al., 2022);
- aeróbico logo antes da musculação diminui as repetições do treino de força por algumas horas (Sporer e Wenger, 2003), por isso fica no fim;
- a corrida diminuiu um pouco o crescimento das fibras do tipo I, e a bicicleta não (Lundberg et al., 2022, evidência preliminar), por isso o app sugere evitar corrida em dia de perna.

Toque no personagem para trocar: a folha tem duas abas, **Treino** (primeiro homem ou mulher, que só muda a ordem das sugestões, e depois a lista de programas) e **Personagem** (o escolhido aparece grande, com a descrição). Cada programa lembra o próprio próximo treino; a ofensiva, o histórico, as cargas e a semana planejada continuam os mesmos.

### Retrospectiva

Como as retrospectivas de música: nos 7 primeiros dias de cada mês, a tela inicial convida para a **retrospectiva do mês passado**, e entre 26/12 e 10/01, para a **do ano**. Todas ficam também na aba Personagem. São telas que passam com um toque, como stories:

- treinos, dias e horas de treino, comparando com o período anterior;
- treinos favoritos e músculos que mais trabalharam (em séries);
- quantas vezes subiu a carga e a maior evolução (por exemplo, supino de 60 para 70 kg, +17%);
- recordes de carga: as 5 maiores cargas do período, com 🏆 nas que passaram da maior já anotada;
- maior ofensiva e a borda alcançada, e dias protegidos por bloqueio;
- minutos de aeróbico, calorias e aparelho favorito;
- variação do peso do corpo (com o aviso de que a balança mistura músculo, gordura e água);
- dia da semana favorito e calorias dos treinos;
- um resumo final para compartilhar como imagem.

Para isso, o app guarda o histórico de cargas (uma por exercício por dia, a partir das anotadas no treino) e do peso do corpo (campo **Seu peso** na aba Personagem, que também vale para as calorias).

### Minha academia

Na aba Treino do perfil (ou no link abaixo da lista do treino), a pessoa marca os aparelhos que tem: pesos livres e bancos, máquinas e polias, máquinas de pernas, aeróbico e outros, com atalhos (academia completa, academia pequena, em casa com halteres, só o peso do corpo).

- [`academia.js`](academia.js) diz de quais aparelhos cada exercício da biblioteca precisa. A biblioteca só traz "máquina" ou "cabo", então o aparelho exato sai do nome do exercício (leg press, extensora, flexora sentada, puxador, smith…) e o banco ou o rack, quando o exercício pede.
- No treino, um exercício que precisa de aparelho que falta é trocado sozinho pelo mais parecido que dá para fazer (`semelhanca.js`), se a semelhança for de 55% ou mais; abaixo disso, fica o original com o aviso "falta aparelho na sua academia". A lista mostra "trocado pela sua academia", e as trocas que a pessoa fez valem primeiro.
- A biblioteca, os exercícios recomendados, o montador e a lista de aeróbicos mostram só o que dá para fazer (na biblioteca dá para desligar o filtro).

Sem nada marcado, vale tudo, como antes.

### Registro por série, sugestão de carga e evolução

No cartão, ao lado da carga, há o campo de **repetições**. Tocar no cronômetro de uma série guarda a carga × repetições dela (desmarcar apaga), e a linha **Hoje: 60×10 · 60×9** mostra o que já foi feito.

- **Sugestão de carga** (progressão dupla, [`progressao.js`](progressao.js)): pela última sessão do exercício. Bateu o topo da faixa de repetições em todas as séries → sobe a carga (2,5%, no mínimo 1 kg) e volta à base da faixa; dentro da faixa → mesma carga, 1 repetição a mais; abaixo da base → 7,5% menos. A carga e as repetições sugeridas já vêm preenchidas.
- **Recorde**: um aviso 🏆 quando a série passa da melhor força estimada do exercício (1RM estimado pela fórmula de Epley, kg × (1 + reps/30), contando até 12 repetições).
- **Ver evolução**: recorde, maior carga, ganho desde o início, o gráfico da força estimada por treino (tocar num ponto mostra as séries do dia) e a tabela dos últimos treinos.

- **Plano de hoje**: na lista do treino, cada exercício com histórico ganha um selo (↑ subir, ＝ manter, ↓ baixar, ⟳ recomeçar) com a carga sugerida, e um resumo acima da lista.
- **Estagnação**: 3 sessões seguidas sem passar da melhor força estimada → a sugestão vira um recomeço (10% menos carga, topo da faixa de repetições) e, se travar de novo, trocar por uma variação.
- **Semana leve**: quando 3 ou mais exercícios do programa estagnam, a tela inicial oferece uma semana com as cargas sugeridas 10% menores e longe da falha. O app diz que a evidência é pouca: parar de vez por uma semana não ajudou (Coleman et al., 2024), por isso reduz em vez de parar.

Os dados ficam em `estado.registroSeries` (até 8000 séries).

### Lembretes, backup e uso

- **Lembretes na agenda** (no cartão da semana): um evento que se repete toda semana nos dias de treino planejados, no horário escolhido, com aviso 30 minutos antes, para o Google Agenda ou o calendário do iPhone; e o lembrete de domingo para planejar a semana. Ficam na agenda porque um site não manda notificação com o app fechado sem um servidor. Planejar antes quando e onde treinar aumenta a prática de atividade física (Bélanger-Gravel et al., 2013).
- **Backup e dados** (aba Personagem): **Baixar backup** salva tudo num arquivo `.json`; **Trazer um backup** substitui os dados do aparelho pelos do arquivo, depois de confirmar, e guarda os anteriores em `ppl:estado:antes-de-importar`. Com 10 treinos e nenhum backup (ou 30 dias desde o último), a tela inicial lembra.
- **Uso** (`app/backup.js`): `medir(evento)` conta por dia abrir o app, treinos começados e terminados, aeróbicos, compras, cards, retrospectivas e evoluções, só no aparelho (últimos 120 dias). Nada é enviado; a pessoa vê o resumo de 30 dias e pode compartilhá-lo. Com um servidor, `medir()` é o único lugar a mudar.

### Personalizar (na Loja)

- **Temas do app** (80 pontos cada): Noite, Neon, Rosa, Dourado e Roxo trocam a cor de destaque e o fundo do app inteiro; o Laranja de sempre é grátis. Na versão de uma academia não aparecem: as cores são as dela.
- **Títulos** (60 pontos): aparecem abaixo do nome no perfil e no card do story. Cinco são conquistas, liberadas de graça: Primeiro Passo (1º treino), Constante (15 dias de ofensiva), Recordista (subir a carga 10 vezes), Fera do Cardio (300 min de aeróbico ou esporte) e Centenário (100 treinos).
- **Comemoração do fim do treino** (50 pontos): fogos, chuva de anilhas, pegando fogo ou estrelas no lugar do confete; dá para desligar. Com "reduzir movimento" ligado no celular, não aparece.

O que foi comprado fica nas compras (`tema:noite`, `titulo:lenda-do-supino`…); o que está em uso, em `estado.tema`, `estado.titulo` e `estado.comemoracao` (`app/personalizar.js`).

### Código de presente

Na Loja, **Código de presente** resgata um código dado pelo dono do app (gerado com `treinos/gerar_codigo.py`): pontos e, se o código prevê, a ofensiva que apagou por último (até 30 dias atrás) de volta, com os dias que faltaram protegidos. Cada código vale uma vez por aparelho. O app guarda só o hash SHA-256 de cada código (`PRESENTES` em `app/loja.js`), calculado só com as letras e os números em maiúsculas ("volta 8gjjcv" e "VOLTA-8GJJCV" valem o mesmo); para criar um, gere esse hash e acrescente-o lá.

### Começo da semana

A sequência dos treinos continua de uma semana para a outra (no PPL, Push A, Pull A, Legs A, Push B, Pull B, Legs B), para nenhum treino ficar sempre de fora. Quando a semana cairia no meio do ciclo, a pergunta da semana e o cartão da semana (enquanto nada foi feito) oferecem **Começar com Push** (ou o treino que abre o ciclo do programa), avisando quais ficam para a próxima volta.

### Feriados

O app conhece os feriados nacionais ([`feriados.js`](feriados.js)): os fixos (Ano-Novo, Tiradentes, Dia do Trabalho, Independência, Aparecida, Finados, Proclamação da República, Consciência Negra e Natal) e a Sexta-feira Santa, que depende da Páscoa. Carnaval e Corpus Christi são ponto facultativo e ficam de fora. Num feriado que era dia de treino planejado, se a pessoa não treinou, o dia fica protegido como um bloqueio de ofensiva, mas sem gastar nenhum, e os bloqueios guardados não são usados para cobrir o que o feriado já cobre. Na véspera e no dia, a tela inicial avisa; na semana, o dia aparece como *feriado*. Se der para treinar no feriado, conta normal.

### Semana

A semana começa no domingo, pela data do celular. Na primeira abertura de cada semana o app pergunta quantos dias a pessoa pretende treinar (3, 4, 5 ou 6) e distribui os treinos da sequência nos dias:

| Meta | Dias sugeridos |
|---|---|
| 3 | segunda, quarta e sexta |
| 4 | segunda, terça, quinta e sexta |
| 5 | segunda a sexta |
| 6 | segunda a sábado |

A tira **D S T Q Q S S** mostra o treino de cada dia. Tocar num dia troca entre treino e descanso, e terminar um treino marca o dia em verde. Um dia planejado que passou sem treino aparece como "faltou", e a sequência continua no dia seguinte. A tela inicial então pergunta: **começar o treino que faltou** (recomendado, porque o que mais pesa no crescimento é o volume de cada músculo na semana, e treinar um dia depois quase não muda o resultado: Pelland et al., 2026; Schoenfeld, Grgic & Krieger, 2019) ou **pular para o seguinte**. Faltar um dia não tira o que foi ganho: quem parou 3 semanas recuperou rápido e cresceu igual a quem não parou (Ogasawara et al., 2013).

**Lembrete de domingo:** um site sem servidor não consegue mandar notificação sozinho. Por isso o botão **Lembrete todo domingo** cria um evento semanal na agenda do celular: um link para o Google Agenda (Android) e o arquivo [`lembrete-domingo.ics`](lembrete-domingo.ics) para o Calendário do iPhone, com aviso todo domingo às 9h.

### Como a semelhança é calculada

[`semelhanca.js`](semelhanca.js) compara o exercício original com cada opção da biblioteca:

| Parte | Peso | O que mede |
|---|---|---|
| Músculos | 50% | Quanto a opção cobre os músculos principais do original e quanto os músculos coincidem no todo (principal vale 1, auxiliar 0,5) |
| Movimento | 30% | Mesmo padrão de movimento vale 100%; padrões parecidos valem uma parte (agachamento e afundo, 80%) |
| Tipo | 10% | Multiarticular ou isolado |
| Equipamento | 10% | Mesmo equipamento |

Exemplos: leg press no lugar do agachamento dá 87%; cadeira extensora, 46%. O padrão de movimento vem do nome do exercício (`gerar_biblioteca.py`) e também separa o deltoide: a base chama todo exercício de ombro de "ombros", e o padrão diz se é anterior, lateral ou posterior. Algumas trocas têm a nota reduzida com base em estudos: tríceps na polia no lugar do tríceps acima da cabeça (Maeo et al., 2023), mesa flexora deitada no lugar da sentada (Maeo et al., 2021) e panturrilha sentada no lugar da em pé (Kinoshita et al., 2023). Nessas trocas, e entre cabo e halteres na elevação lateral (Larsen et al., 2025) ou entre máquina e peso livre (Haugen et al., 2023), a tela da troca mostra o que o estudo encontrou (`estudo()` em `semelhanca.js`).

Para testar no computador:

```bash
python3 -m http.server -d treinos 8000
# abra http://localhost:8000
```

## Código e testes

O app não tem build: são arquivos estáticos. O código fica em [`app/`](app/), um arquivo por assunto, carregados em ordem pelo `index.html`:

| Arquivo | O que faz |
|---|---|
| `nucleo.js` | Constantes, estado em memória e utilidades (`h()` para montar a tela, datas, avisos) |
| `estado.js` | O estado salvo no aparelho: validação, versão e migração |
| `biblioteca.js` | Exercícios do treino, trocas, extras e a biblioteca |
| `semana.js` | Plano da semana, dia que faltou e lembrete |
| `loja.js` | Bloqueio de ofensiva e a loja de pontos |
| `perfil.js` | Ofensiva, personagem, pontos, bordas, armário do dia e a folha do perfil |
| `telas.js` | Primeira abertura, tela inicial e tela do treino |
| `cartao.js` | O cartão de cada exercício: técnicas, aquecimento e carga |
| `fim.js` | Fim do treino: tempo, calorias e "Como foi o treino?" |
| `retrospectiva-telas.js` | Telas da retrospectiva e a imagem de resumo |
| `compartilhar.js` | Imagem do treino para postar |
| `aerobico-telas.js` | Aeróbico e o cronômetro em tela cheia |
| `sessao.js` | Ações durante o treino: séries, Feito/Depois, desfazer, arrastar |
| `descanso.js` | Descanso, som, vibração, tela ligada e vídeo |
| `academia-telas.js` | Minha academia: marcar os aparelhos e as trocas automáticas |
| `series.js` | Registro por série no cartão, plano do dia, semana leve e evolução |
| `backup.js` | Backup (exportar e importar) e a medição de uso |
| `montador.js` | Meu treino: o montador, as sugestões e o programa montado |
| `inicio.js` | Instalar como app e o começo: carrega os programas e desenha a primeira tela |

São scripts comuns (não módulos), então dividem o mesmo escopo global: um nome declarado num arquivo é visto nos outros e não pode se repetir. Um arquivo novo entra no `index.html` (antes do `inicio.js`) e no `ESSENCIAIS` do `sw.js`; o teste de estrutura avisa se faltar.

**Estado salvo.** Tudo fica no `localStorage`, na chave `ppl:estado`, com um número de versão (`VERSAO_ESTADO` em `estado.js`). Para mudar o formato: suba o número e acrescente em `MIGRACOES` a função que converte da versão anterior. Antes de migrar, o app guarda o original em `ppl:estado:v<versão>`; texto que não dá para ler vai para `ppl:estado:ilegivel`. Assim nenhuma mudança apaga dados.

**Testes.** Na raiz do repositório:

```bash
npm install
npx playwright install chromium   # só na primeira vez
npm test                          # tudo
npm run test:unidade              # lógica: ofensiva, bloqueios, aeróbico, retrospectiva, estrutura dos arquivos
npm run test:e2e                  # telas, num Chromium com tela de celular
```

Os testes de tela abrem o app com dados e datas fixos e falham se a página tiver qualquer erro de JavaScript. Eles rodam sozinhos no GitHub a cada push ([`.github/workflows/testes.yml`](../.github/workflows/testes.yml)); se falharem, o relatório fica nos artefatos da execução.

## Versão de academia

[`../academias/`](../academias/) tem uma pasta por academia: o mesmo app, com o logo e as cores dela. A primeira é a Feira Fitness (demonstração): [`academias/feira-fitness/`](../academias/feira-fitness/), publicada em `…/exercise/academias/feira-fitness/`.

- **Não mexe no Treino PPL.** A página da academia usa os arquivos de `treinos/` (pelo `<base>`), mas guarda os dados numa chave própria (`feira-fitness:estado`) e não instala o service worker. O mesmo celular pode ter os dois apps, cada um com os seus dados.
- **O que muda:** o logo no alto da tela inicial, a cor de destaque (`tema.css`), as cores do card do story (já escolhidas, com o logo no pé) e o nome da academia nas imagens. Ícone e nome para instalar no celular ficam no `manifest.webmanifest` da pasta.
- **Nova academia:** copie a pasta, troque `id`, `nome`, `logo` e `card` no `window.ACADEMIA` do `index.html`, a cor em `tema.css`, o logo e os ícones. O teste de estrutura confere que a página carrega os mesmos scripts do app.
- Ainda não tem login nem painel da academia: isso precisa de servidor (próximo passo, se a academia topar).

## Segurança

**Hoje** o app não tem servidor, login, pagamento nem banco de dados: cada pessoa só tem os próprios dados, no próprio celular. O que já está feito:

- **CSP** (`Content-Security-Policy` no `index.html` e nas páginas das academias): o navegador só roda scripts dos arquivos do app, nunca script embutido ou de outro site; fontes só do Google Fonts. A configuração de cada academia fica num `config.js`, não dentro do HTML.
- **Texto do usuário é sempre texto**: `h()` (em `app/nucleo.js`) monta a tela com nós de texto; o único `innerHTML` é para ícones fixos do próprio app. Nome, títulos e um backup importado passam pela validação de `estado.js`; arquivo de backup acima de 5 MB é recusado.
- **Nenhuma chave, token ou senha** no código; um teste confere (`testes/unidade/estrutura.test.js`).
- **Códigos de presente** guardam só o hash e precisam ser longos: `python3 treinos/gerar_codigo.py 300 --ofensiva` gera um código de 12 caracteres e a linha para colar em `PRESENTES`. Os dois códigos curtos usados nos testes foram retirados.

**Limite conhecido:** pontos, ofensiva e compras ficam no aparelho, então quem edita os dados do navegador consegue se dar pontos. Hoje isso só afeta a própria pessoa. **Nada que valha dinheiro ou prêmio real pode depender desses dados** até existir servidor.

### Checklist para quando houver servidor (contas, assinatura, painel das academias)

1. **Admin:** nenhuma rota de administração aberta; acesso só com papel de administrador conferido no servidor.
2. **IDs na URL:** cada pedido confere no servidor se o dado é da pessoa logada (no Supabase, RLS ligado em todas as tabelas desde o primeiro dia).
3. **Chaves de API:** só no servidor (inclusive a da IA da foto dos aparelhos), nunca no app.
4. **Preço:** o servidor define o preço; o app só mostra.
5. **Quantidades:** recusar zero, negativo e valores absurdos no servidor.
6. **Pagamento (Pix, loja):** liberar só pela confirmação do banco ou da loja (webhook assinado), nunca porque o app avisou.
7. **Cupons e códigos:** uso único conferido no servidor, com limite por pessoa.
8. **Premium:** conferido no servidor a cada pedido, não por um campo no aparelho.
9. **Cadastro:** o papel (aluno, professor, dono da academia) nunca vem do formulário.
10. **Códigos de verificação:** limite de tentativas e expiração.
11. **IA:** o texto ou a foto da pessoa nunca muda as instruções do sistema; a resposta da IA é conferida (por exemplo, o aparelho tem de estar no catálogo).
12. **Scripts maliciosos:** manter a CSP e montar a tela sem `innerHTML` com dados da pessoa.
13. **Segredos no GitHub:** chaves em variáveis do servidor, nunca no repositório; ativar a verificação de segredos do GitHub.
14. **Banco de dados:** sem acesso direto do app ao banco além do que as regras (RLS) permitem; backups automáticos.

Pontos e prêmios reais das academias só depois dos itens 2, 7 e 8. Antes de abrir para o público, repetir estes testes, de preferência com alguém de fora.

## Publicar como site (GitHub Pages)

O app é um site estático: não precisa de servidor, banco de dados nem login.

1. No GitHub, abra o repositório e vá em **Settings → Pages**.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Escolha a branch com estes arquivos e a pasta **/ (root)**, e clique em **Save**.
4. Em um ou dois minutos o site fica no ar em `https://mattheusmatos.github.io/exercise/` (a raiz leva direto ao app).

Cada push nessa branch atualiza o site sozinho.

## Instalar no celular

- **Android (Chrome):** abra o link e toque em **Instalar como app**, na tela inicial do app, ou em **Instalar app** no menu do Chrome.
- **iPhone (Safari):** abra o link, toque em **Compartilhar** e depois em **Adicionar à Tela de Início**.

Instalado, ele abre em tela cheia pelo ícone e funciona sem internet depois da primeira abertura (`sw.js` guarda o app e as fotos do programa; os vídeos precisam de internet). O progresso fica no aparelho: no iPhone, o app instalado e o Safari guardam o progresso separado, então instale antes de começar a usar.

Ao trocar fotos ou a biblioteca, mude `VERSAO` em `sw.js` para os celulares baixarem tudo de novo. Mudanças em código e no programa chegam sozinhas na próxima abertura com internet.

## Como gerar os vídeos e as fotos

Requisitos: Python 3 com Pillow, e ffmpeg (com libx264) para os vídeos.

```bash
git clone --depth 1 https://github.com/MattheusMatos/free-exercise-db ../free-exercise-db
python3 treinos/gerar_videos.py --fotos ../free-exercise-db           # todos os vídeos
python3 treinos/gerar_videos.py --fotos ../free-exercise-db pull_b    # só um
python3 treinos/copiar_fotos.py --fotos ../free-exercise-db           # fotos do app
# versão feminina: os mesmos comandos com --programa treinos/programa_feminino.json

git clone --depth 1 https://github.com/MattheusMatos/exercicios-bd-ptbr ../exercicios-bd-ptbr
python3 treinos/gerar_biblioteca.py --fotos ../free-exercise-db --ptbr ../exercicios-bd-ptbr
```

Para mudar um exercício do programa, edite `programa_ppl.json` (ou `programa_feminino.json`) e rode `gerar_videos.py` e `copiar_fotos.py` de novo. O campo `imagem` é o nome da pasta do exercício em `free-exercise-db/exercises/`; para achar pelo nome em português, procure no [`exercicios-bd-ptbr`](https://github.com/MattheusMatos/exercicios-bd-ptbr), que usa os mesmos ids.

As fotos são do [free-exercise-db](https://github.com/yuhonas/free-exercise-db), em domínio público (Unlicense).

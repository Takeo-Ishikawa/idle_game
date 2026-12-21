# Lâminas do Labirinto · Lyra

Abra `teste/index.html` no navegador, mantendo a pasta compartilhada `assets/campanha` na raiz do projeto. Para servir por HTTP, execute `python3 -m http.server 8000` na raiz e visite http://localhost:8000/teste/.

Use as setas, WASD ou toque no cenário. A entrada do labirinto fica ao norte. Após uma derrota Lyra retorna ao acampamento sem perder a progressão. No modo automático, ela sai novamente após oito segundos. Mova-se para cancelar essa partida.

O teste usa apenas `laminas.lyra.teste.v1.save` no armazenamento local. A campanha principal continua separada. O arquivo `lyra.webp` contém seis colunas de 128 px (repouso, piscada, três passos e dano) e quatro linhas (sul, oeste, leste e norte).

Com as dependências do projeto instaladas, execute `node teste/tests/lyra.cjs` na raiz para validar a campanha paralela.

## Labirinto contínuo

Cada território tem um labirinto de 79 × 83 casas. A câmara do guardião ocupa o canto noroeste. O losango dourado indica a entrada da câmara e os pontos dourados no minimapa mostram os próximos passos já visíveis. Você pode explorar desvios ou ir direto ao guardião. Ao entrar, a porta se fecha e Lyra recupera a vida. Derrote os inimigos da câmara e conclua o diálogo para abrir o portal do próximo território.

A profundidade usa o menor caminho pelos corredores até a câmara. As primeiras 49 faixas determinam a vida, o dano, as variantes dos monstros e o nível do saque de acordo com o local em que cada monstro aparece. A população fica mais densa e a chance de monstros fortes aumenta perto do guardião. A câmara ocupa a última faixa de cada território.

A cada cinco níveis conquistados desde o último marco, Lyra recupera a vida, recebe uma chave e registra um novo ponto de retorno, marcado em verde no mapa. Recuar e avançar novamente não duplica a recompensa. A derrota leva ao acampamento e a próxima partida continua do marco, com o mapa explorado e os abates preservados.

Ao carregar partidas antigas, o andar vira a profundidade inicial no novo mapa. Combates já iniciados na antiga câmara continuam até a saída pelo portal. As masmorras opcionais continuam separadas da expedição.

## Combate corpo a corpo

Lyra empunha uma espada. Aproxime-se de um inimigo para atacar ou ligue o modo automático para lutar no caminho da câmara. O corte atinge alvos à frente, respeita paredes e interrompe as linhas de tinta. O atributo de velocidade reduz o tempo entre cortes.

A folha `ataques.webp` usa quatro colunas de 224 px (guarda, preparação, corte e recuperação) e quatro linhas (sul, oeste, leste e norte). A âncora dos pés fica em (112, 177).

A migração da versão 13 para 14 equipa a melhor espada em uso, reserva 31 espaços para as demais, preserva as proteções e mantém o maior nível de treino. O ouro investido nas outras posições volta para a carteira.

## Armas dos monstros

Lyra começa com uma espada simples. O primeiro abate da campanha garante uma arma. Depois disso, monstros comuns têm 10% de chance de deixar uma espada, fortes têm 25% e chefes têm 100%. Criaturas invocadas e masmorras de recursos ficam fora dessa distribuição. O nível acompanha a vida base do andar e a habilidade de forja.

A coleta é automática. Em uma partida nova, Autoequipar começa ligado. Na mochila cheia, a espada mais fraca entre a recém-encontrada e as disponíveis é vendida por ouro. A arma empunhada, a selecionada e as protegidas ficam de fora. A versão 15 preserva o progresso e os resgates das antigas missões de fusão nas missões de coleta.

## Raridade das espadas

A raridade é sorteada depois que o monstro deixa uma espada. As probabilidades abaixo se aplicam apenas às armas que caíram.

| Raridade | Atributos extras | Comum | Forte | Chefe |
| --- | ---: | ---: | ---: | ---: |
| Comum | 0 | 55% | 25% | 0% |
| Incomum | 1 | 27% | 35% | 0% |
| Rara | 2 | 13% | 25% | 60% |
| Épica | 3 | 4% | 12% | 30% |
| Lendária | 4 | 1% | 3% | 10% |

Os atributos não se repetem na mesma arma. Os intervalos são dano de 6 a 22%, velocidade de ataque de 5 a 18%, chance de crítico de 4 a 16%, redução de dano de 4 a 16%, movimento de 4 a 14%, ouro de 10 a 35% e XP de 8 a 25%. Um crítico dobra o dano.

O DPS médio considera golpes contínuos, velocidade de ataque e críticos. A raridade desempata a seleção automática e a venda por falta de espaço. Proteja armas com bônus de utilidade para evitar a venda automática. A versão 16 mantém o nível e a proteção das armas antigas e as classifica como comuns.

## Capacetes, armaduras e calçados

Os equipamentos e a espada têm sorteios independentes desde a entrada do labirinto. O primeiro abate elegível de uma expedição garante ambos. Depois, a chance de uma peça é de 10% por monstro comum, 25% por forte e 100% por chefe. Criaturas invocadas e masmorras de recursos ficam de fora. Cada peça tem a mesma chance de ocupar um dos três espaços, começa no nível 1 e recebe um nível extra a cada 20 andares, até o nível 100.

O equipamento usa a mesma tabela de raridades das espadas. Atributos iguais se somam entre as três peças e a espada, antes dos multiplicadores de conjunto. O botão Autoequipar controla as três peças e a espada. A melhoria por fragmentos aumenta o bônus da peça sem sortear os atributos novamente. Com 48 peças guardadas, novas peças viram fragmentos. O inventário inclui as equipadas.

A versão 17 conserva os itens antigos, seus níveis, raridades, conjuntos, fragmentos e espaços equipados. O sorteio de atributos das peças anteriores é estável por identificador.

## Autoequipar

A mesma preferência do arsenal aparece no menu Equipamentos. Com Autoequipar ligado, Lyra verifica mudanças a cada segundo de combate. A seleção aguarda o fechamento do menu e o fim da inspeção de uma espada. Desligue a preferência para manter uma escolha manual. O botão **Equipar melhores agora** executa uma única avaliação sem mudar a preferência.

A avaliação considera todas as combinações disponíveis de capacete, armadura e calçado, inclusive com espaços vazios quando falta algum tipo. Para cada combinação, escolhe a espada pelo DPS médio, já com os bônus de dano, velocidade de ataque e crítico. As peças contribuem com o nível, os bônus individuais e o conjunto completo.

A pontuação multiplica o DPS pela vida efetiva relativa elevada a 0,65, pelo movimento a 0,35, pela experiência a 0,25 e pelo ouro a 0,20. A vida efetiva relativa equivale a 1 dividido pela fração de dano recebido. Empates entre combinações favorecem menos trocas. A escolha não gasta ouro ou fragmentos e não desmonta peças.

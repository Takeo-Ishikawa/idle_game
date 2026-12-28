# Lâminas do Labirinto
## Documento oficial de design do jogo

**GDD 1.2 · 27 de dezembro de 2026** · Campanha de navegador · Salvamento 22

Referência jogável desta edição · [Código da campanha](../index.html) · [Testes](../tests) · [Como executar](../README.md#desenvolvimento)

Lyra desce para libertar uma família de guardiões corrompidos. Cada tentativa coloca em risco o equipamento que ela leva consigo. Ao voltar depois de uma derrota, ela conhece melhor os inimigos, mas precisa descobrir outro caminho até a câmara.

> **Como ler.** As seções 01 a 14 descrevem a versão jogável. A seção 15 registra decisões anteriores. A seção 16 distingue pendências, propostas e conteúdo reservado. Os números são uma fotografia da versão acima. Os diálogos da seção 12 revelam a história até o marco 1000.

### Índice

| Jogo | Referência |
| --- | --- |
| [01 · Identidade e escopo](#01--identidade-e-escopo) | [09 · Inventário e saque](#09--inventário-e-saque) |
| [02 · História e universo](#02--história-e-universo) | [10 · Catálogo das 240 peças](#10--catálogo-das-240-peças) |
| [03 · Lyra e o acampamento](#03--lyra-e-o-acampamento) | [11 · Efeitos dos conjuntos](#11--efeitos-dos-conjuntos) |
| [04 · Exploração e geração](#04--exploração-e-geração) | [12 · Bestiário e campanha](#12--bestiário-e-campanha) |
| [05 · Combate e colisões](#05--combate-e-colisões) | [13 · Interface e direção artística](#13--interface-e-direção-artística) |
| [06 · Derrota e persistência](#06--derrota-e-persistência) | [14 · Arquitetura e validação](#14--arquitetura-e-validação) |
| [07 · Progressão e atributos](#07--progressão-e-atributos) | [15 · Histórico das decisões](#15--histórico-das-decisões) |
| [08 · Economia, marcos e títulos](#08--economia-marcos-e-títulos) | [16 · Planejamento e pendências](#16--planejamento-e-pendências) |

## 01 · Identidade e escopo

RPG de ação individual em visão superior, com exploração procedural, combate em tempo real e progressão persistente. O formato principal é a tela vertical de celular. A mesma campanha aceita mouse e teclado. O jogador decide onde andar, quando golpear e se vale enfrentar mais uma criatura antes do chefe.

| Escala | Conteúdo disponível |
| --- | --- |
| Mundo | Um acampamento, 20 territórios de 50 marcos, gerador geral a partir de 1001 |
| Encontros | 120 formas comuns com variantes de elite, 20 chefes e 80 ataques principais |
| Diário | 180 fichas, contando as 40 aparências adicionais de mapas gerais |
| Equipamento | 10 famílias básicas e 20 locais, oito posições por família, oito raridades |
| Progressão | Equipamentos, efeitos de conjunto, marcos, títulos, descobertas e vida por território |

**Decisões que definem a experiência**

- **Ler o espaço.** Uma fila de inimigos numa passagem pode ser mais fácil de enfrentar que o mesmo grupo numa sala. A espada atinge vários alvos à frente, mas a parede bloqueia o corte.
- **Escolher o risco.** A entrada da câmara não exige limpar o mapa. Explorar mais oferece ouro e peças, com o risco de perder o equipamento reunido.
- **Aprender com a derrota.** A distribuição do mapa muda. A ficha de cada evolução permanece estável, e o diário conserva descobertas.
- **Libertar o guardião.** Vencer a luta abre uma cena de reconhecimento. O guardião purificado autoriza a passagem e entrega uma pista sobre a família.

### Exemplo de uma primeira tentativa

Lyra parte com a espada inicial, 100 PV e 12 de ouro. Um Slime I comum tem 81 PV e rende 22 de ouro antes dos bônus. Se encontrar uma segunda peça de Pele Abissal, ela pode equipar o par para obter uma barreira ou voltar ao arco para proteger a peça no baú. Em caso de derrota, só o equipamento levado na expedição se perde.

## 02 · História e universo

### A missão e o mistério

A Dama das Águas é a primeira a pedir que Lyra salve seus irmãos e irmãs. Cada território apresenta duas faces do mesmo ser. O título hostil identifica a luta. A forma purificada é quem responde a Lyra e libera o portal.

| Marcos | Revelação e continuidade |
| --- | --- |
| 1–200 | Águas, raízes, terra e vento confirmam que os guardiões se reconhecem. A bênção das Águas e as penas indicam um caminho comum. |
| 201–400 | O Senhor das Chamas forjou armas e correntes. A Dama da Aurora viu um rosto familiar. O Senhor dos Espelhos e a Dama da Harmonia relatam o roubo de reflexos e vozes. |
| 401–600 | Uma cadeira voltada para a parede sugere um lugar esquecido. A Arquivista apagou um nome a pedido do próprio irmão. A pena, o navio Regresso e as inscrições do palácio ligam os relatos. |
| 601–800 | Passos, reflexos, sementes, chuva e nascentes ligam o caminho à recuperação do mundo. A guardiã das colheitas tentou avisar Lyra mesmo sob a corrupção. |
| 801–1000 | A bússola do Norte é reconhecida no observatório. O tempo volta a correr e a chuva cai. No festival, cada lanterna guarda um nome. A última ponte leva além do rio. |

A família ainda não está reunida ao final do festival. A identidade e as intenções de quem tomou os reflexos permanecem questões abertas. Os objetos citados nos diálogos são pistas narrativas. Apenas os itens registrados na mochila seguem as regras de equipamento.

### Desfecho de uma câmara

1. O chefe chega a zero PV. A rotina de ataques termina e começa a transformação.
2. Os inimigos restantes ainda precisam ser derrotados. Não há obrigação de derrotar os guardas antes do chefe.
3. Ao terminar a purificação e a luta, aparecem três falas. O jogador toca para avançar.
4. A última fala concede passagem. O portal fica disponível e Lyra precisa alcançá-lo para seguir.

A seção 12 preserva as falas na ordem da versão jogável. O estado da audiência e a autorização de passagem fazem parte do salvamento.

## 03 · Lyra e o acampamento

<img src="../assets/lyra-retrato.webp" width="180" alt="Lyra com chifres vermelhos, flor branca e armadura escarlate">

Lyra é uma espadachim oni. A silhueta combina cabelo preso de lado, mecha clara, flor branca, dois chifres e roupa vermelha com detalhes dourados. No inventário, a ilustração de corpo inteiro preserva essa identidade. No cenário, o sprite mostra deslocamento, repouso, piscada, reação ao dano e cortes direcionais.

O acampamento é a área externa segura. A trilha leva ao portão no norte. O jogador pode caminhar até a passagem, tocar no portão ou escolher a entrada pelo menu. Enquanto Lyra está fora, a simulação do labirinto fica suspensa. É possível abrir o inventário e organizar o baú antes de partir.

![Baú ao lado da barraca de Lyra](acampamento-bau.png)

| Ação | Toque | Computador |
| --- | --- | --- |
| Andar e apontar | Arrastar à esquerda na região inferior | WASD ou setas |
| Combo | Até três toques curtos à direita, um por golpe | Espaço ou J para cada golpe |
| Esquiva | Deslizar pelo menos 24 px na metade direita antes de completar 180 ms | Shift com a direção desejada |
| Guarda | Manter o toque na metade direita por 180 ms | Segurar K |
| Ataque carregado | Depois de iniciar a guarda, arrastar 32 px para cima e soltar quando quiser atacar | Segurar L e soltar |
| Especial | Depois de iniciar a guarda, arrastar 32 px para um dos lados | I |
| Escolher destino | Tocar num piso acessível na região superior | Clicar no piso |
| Consultar mapa | Tocar no minimapa, arrastar e usar pinça | Clicar, arrastar e ajustar o zoom |
| Avançar fala | Tocar no diálogo | Clicar no diálogo |
| Voltar pela entrada do primeiro labirinto | Aproximar-se do arco e tocar em **Voltar ao acampamento** | Clicar no botão ou pressionar E |
| Abrir o baú | Tocar no cofre junto à barraca ou no botão **Baú** | Clicar no cofre ou no botão |

Os 45% superiores da área de jogo ficam disponíveis para escolher um destino. Abaixo desse limite, cada metade recebe um controle dinâmico. O ponto inicial do joystick é neutro. Um dedo pode permanecer em movimento enquanto o outro ataca. Soltar, cancelar o toque ou perder o foco libera o respectivo controle. O joystick cancela uma rota marcada. Parada, Lyra usa a última direção apontada.

## 04 · Exploração e geração

Cada território tem um único mapa de **81 × 61 células**, com células de 48 pixels de mundo. A geração reserva o espaço da câmara, abre corredores e calcula a distância até o arco por busca em largura. A entrada fica no extremo distante. Dois locais próximos no desenho podem ter perigos diferentes se uma parede os separar.

Os 49 marcos de exploração representam progresso relativo pelos corredores. O 50º corresponde à câmara, que usa uma área local de 19 × 13 células. O mapa ampliado preserva a parte explorada ao entrar. O encontro usa coordenadas locais para os golpes do chefe. Para o território de número N, o primeiro marco é 50 × (N − 1) + 1 e a câmara fica no marco 50 × N.

| Marcos locais | Perigo | Ambiente | Chance inicial de elite | Ouro comum no território 1 |
| --- | --- | --- | --- | --- |
| 1–8 | 1 | Entrada | 13% | 22 |
| 9–16 | 2 | Entrada | 17,5% | 27 |
| 17–24 | 3 | Intermediário | 22% | 34 |
| 25–32 | 4 | Intermediário | 26,5% | 42 |
| 33–40 | 5 | Profundo | 31% | 51 |
| 41–49 | 6 | Profundo | 35,5% | 63 |

A formação final garante pelo menos uma elite em cada faixa povoada e uma na posição ocupada mais próxima da câmara na faixa final. A chance inicial, portanto, não é a proporção final garantida. A coroa marca a elite no cenário.

A névoa revela células próximas com linha de visão. O minimapa mostra a posição de Lyra, ameaças visíveis e a passagem descoberta. O mapa panorâmico suspende a ação. A revelação temporária de inimigos pelo conjunto do Observatório não explora o terreno. O perigo na tela depende da posição atual. Voltar para a entrada não desfaz o recorde.

**Exemplo.** Nos Arrozais, o marco global 683 equivale ao 33º marco local. A área já está no perigo 5. O jogador pode recuar para evitar uma emboscada ou procurar o arco que leva à Imperatriz no marco 700.

## 05 · Combate e colisões

### Combo, mira e impacto

Lyra se move e luta em oito direções. Cada comando de ataque fixa uma delas no início do golpe. Sem comando de movimento, vale a última orientação. O combate é manual. Encadear golpes exige um novo toque depois da recuperação.

| Parâmetro | Regra |
| --- | --- |
| Duração base | 0,5 s divididos pelo fator de velocidade de ataque do equipamento. Pólen ou pó ritual dobra o numerador. Piso de 0,16 s. |
| Impacto do combo | Cada golpe verifica o acerto uma vez, a 36% da animação. Sem bônus, o corte chega em 0,18 s. |
| Alcance | 32 px. O teste soma 5 px contra elites ou 22 px contra chefes. |
| Abertura | Os dois primeiros golpes cobrem cerca de 130° à frente. O terceiro gira 360°. |
| Elegibilidade | Alvo vivo dentro do arco e do alcance, com linha de visão e fora do estado aéreo que impede o golpe. |
| Recuperação | O aro dourado acompanha o ciclo. Outro ataque exige novo comando após a recuperação. |

O corte acerta todos os alvos válidos. Um inimigo pode sair da área durante a preparação. A mira não gira junto com a animação depois do comando. Pontos de contato da espada também permitem interagir com objetos específicos, como tinta, lanternas, tambores e o sino.

A janela para continuar o combo dura 0,55 s após o fim de cada movimento. O dano dos três golpes equivale a 100%, 115% e 150% da força da espada. Perder a janela reinicia a sequência.

### Técnicas de Lyra

| Técnica | Regra em combate |
| --- | --- |
| Esquiva | Dura 0,30 s e protege nos primeiros 0,21 s. Percorre até 96 px no labirinto. Pode cruzar um inimigo se houver espaço para terminar a esquiva. Paredes limitam o trajeto. A recarga de 1,2 s começa no acionamento. |
| Guarda frontal | Cobre 120° e reduz em 70% o dano dos ataques bloqueáveis que vêm desse arco. Um ataque pelas costas ainda acerta. |
| Defesa perfeita | Nos primeiros 0,20 s de guarda, anula um ataque bloqueável e inicia o contra-ataque. Para abrir outra janela perfeita, aguarde 0,85 s desde a ativação da anterior. |
| Contra-ataque | Dura 0,40 s e causa 180% do dano da espada se o alvo ainda estiver ao alcance. |
| Carga | Atinge potência máxima em 0,90 s. Soltar antes gera dano proporcional, de 100% a 300%. A execução dura 0,55 s. |
| Especial | Dura 0,78 s e tem recarga de 8 s. Os cortes de 180% e 240% ocorrem a 28% e 58% da animação. Cada um confere novamente alcance, arco e paredes. |

Lyra reage ao dano e cai na direção do golpe que executava ou na última direção para a qual estava virada. A reação visual não concede imunidade. A derrota mantém o retorno ao acampamento em três segundos.

### Ataque inimigo

Cada inimigo controla a própria recarga. Para inimigos com dano de contato convencional, o primeiro golpe exige 30% do intervalo nos corredores, 35% nas câmaras e 45% fora deles. A distância e a visão livre precisam ser mantidas. Dois atacantes podem acertar no mesmo instante. Lyra não recebe invulnerabilidade geral entre impactos e não se cura por abate. Entrada e retorno concedem proteção breve.

O contato convencional alcança 21 px normalmente, 24 para elites e 45 para chefes. A segunda forma da Forja alcança 32 px. A cadência de contato do chefe passa de 2 para 1,9 s com metade da vida. A magia tem relógio próprio. Fúria pode alterar ritmo, sequências e poses conforme o guardião. Os seis slimes e a Dama seguem os ataques próprios detalhados na [ficha do primeiro território](#territorio-01).

### Pés, paredes e perseguição

Lyra reserva 18 px abaixo do centro para os pés e a sombra. Ao norte a cabeça pode cobrir a face da parede enquanto o centro permanece no piso. A movimentação divide o deslocamento em passos de até 3 px por eixo e tenta o trecho livre antes de parar. Isso permite deslizar pela lateral sem atravessar a parede.

| Corpo | Raio contra outros corpos | Distância mínima até Lyra |
| --- | --- | --- |
| Lyra | 9 px | — |
| Comum | 11 px | 20 px |
| Elite | 13 px | 22 px |
| Chefe | 32 px | 41 px |

A distância entre dois centros usa a soma dos raios. Um comum parado a 20 px pode acertar a 21 px e receber a espada a 32 px. Os chefes têm prioridade nas investidas. A separação corrige sobreposições após pousos, invocações e retomadas. Corpos derrotados liberam a passagem.

**Caso que motivou a correção.** Lyra estava junto à parede superior, depois de uma curva. O slime via o centro dela, mas a lateral do corpo batia na quina. A perseguição agora testa a largura do trajeto, usa margens de 8 px para comuns e 10 px para elites e busca o centro do corredor antes de virar. A posição desejada também respeita a diferença entre o corpo de Lyra e o do perseguidor.

## 06 · Derrota e persistência

### O que encerra uma tentativa

| Evento | Mapa | Itens e progresso |
| --- | --- | --- |
| Portal de Retorno no território 1 | Preserva planta, posição, névoa já revelada e inimigos | Conserva vida, peças, fragmentos e ouro |
| Menu → Acampamento nos demais territórios | Suspende o mapa até a reentrada | Mantém o que Lyra carrega |
| Golpe fatal prevenido pela lanterna | Continua no encontro | Recupera a fração de PV do grau equipado e consome a carga da tentativa. |
| Derrota efetiva | Retorno em 3 s e outra planta, com a névoa restaurada | Perde as peças equipadas, as da mochila e os fragmentos. Volta com a espada inicial. |
| Nova expedição pelo comando de reinício | Recomeça a campanha no primeiro território | Reinicializa a progressão da expedição. Não usar para simplesmente voltar à fogueira. |

**Ordem de resolução.** O jogo aplica defesa e efeitos de proteção. Se a lanterna evitar a morte, mantém o equipamento. Se a vida realmente chegar a zero, interrompe o corte e o movimento, remove os itens atuais e antigos que Lyra carrega, limpa bônus, recalcula a vida máxima e salva. Durante a contagem não se recebe outro saque de equipamento. Reabrir a página nesse intervalo não recupera as peças.

Depois da contagem, a campanha escolhe outra semente, retorna ao primeiro marco do território e prepara o mapa antes de salvar o acampamento. A derrota na câmara também encerra essa tentativa. No conteúdo geral depois de 1000, o número do andar fica igual. A posição sorteada do arco pode coincidir por acaso com uma posição anterior.

| Conservado após derrota | Reiniciado ou perdido |
| --- | --- |
| Baú inteiro, ouro carregado e gemas | Peças equipadas e da mochila, inclusive armas de saque, itens antigos e fragmentos |
| Títulos, recordes e bônus da crônica | Bônus de equipamentos perdidos, graus de conjunto e recargas da tentativa |
| Descobertas, abates do bestiário e território alcançado | Exploração, situação dos inimigos, objetivos locais e progresso da câmara |

**Exemplo.** Morrer no marco 750 leva Lyra ao acampamento. Na entrada seguinte, o território continua sendo a Estepe, a partir do marco 701. O recorde 750 permanece. O seletor de desenvolvimento usa o retorno por marco para ensaiar encontros, em uma gravação separada.

### Como sair em segurança

O arco de pedra com cristal verde fica na célula inicial do Labirinto dos Slimes. A marca turquesa do mapa identifica a entrada. Mesmo ao alcançar um novo ponto de controle, o arco continua no mesmo lugar. A ação aparece até 42,24 pixels do centro, com linha de visão livre. Caminhar sobre o arco não dispara a saída. Lyra precisa estar viva e confirmar pelo botão ou pela tecla E.

No primeiro território, o menu não oferece retorno remoto. A câmara da Dama também não tem saída direta para o acampamento. Ao usar o arco, a rota e os golpes em andamento são cancelados. O portão ao norte do acampamento retoma a mesma expedição. Visitar o baú não recarrega a lanterna nem restaura PV.

## 07 · Progressão e atributos

A expedição começa com a espada inicial e 12 de ouro. Abater inimigos rende ouro e pode render peças. A decisão de manter o saque em uso ou guardar uma reserva no acampamento determina o que estará disponível depois de uma derrota.

| Atributo | Cálculo atual |
| --- | --- |
| Vida máxima | Arredondar (100 + 100 × territórios concluídos) × fator de vida do equipamento × fator legado de vida |
| Territórios concluídos | Parte inteira de (maior marco − 1) ÷ 50, limitada a 20. São 100 PV básicos no marco 50, 200 no 51 e 2.100 no 1.001. |
| Corte | Arredondar 12 × fator de dano da arma e extras × fator legado de dano × bônus de dano da crônica |
| Movimento | 135 px/s antes dos modificadores de equipamento e terreno |
| Alcance | 32 px de base, com as tolerâncias da seção 05 |

Repetir um marco não acrescenta vida. Equipar ou guardar uma peça que muda a vida máxima ajusta a vida atual proporcionalmente, com arredondamento para baixo e mínimo de 1 PV para Lyra viva. A falta de uma arma de saque libera a espada inicial. Os comandos de combate permanecem disponíveis desde a primeira partida.

A chance de crítico vem das peças e de efeitos como Vigília de Prata. O multiplicador inicial de um crítico é 1,5. Acessórios podem ampliar a chance e o dano. A ficha de ataque do inventário permite comparar o corte antes dos modificadores situacionais.

## 08 · Economia, marcos e títulos

### Ouro e gemas

Cada região usa a base da seção 04 multiplicada por 1 + 0,76 × (território − 1). A elite aplica peso 1,4. O chefe usa a sexta faixa com peso 10. Arredonde o resultado e aplique os bônus de ouro da crônica e de peças antigas. Frações de ouro passam ao próximo abate. A seção 12 mostra as bases antes desses bônus.

O ouro pode circular entre a bolsa e o baú. Ambos os saldos sobrevivem à morte. Gemas permanecem na carteira do menu. A loja e novos usos para essas moedas continuam em aberto. Fragmentos servem às peças antigas e não podem ser depositados.

### Marcos e títulos

Em **Menu → Marcos e títulos**, resgate cada etapa uma vez. Cada trilha concede 10, 20 e 35 gemas nas três metas. O percentual indicado soma-se por etapa resgatada.

| Trilha | Metas | Bônus por etapa |
| --- | --- | --- |
| Maior marco | 5 / 15 / 35 | +8% de dano |
| Monstros derrotados | 25 / 150 / 500 | +4% de ouro |
| Guardiões libertados | 1 / 5 / 15 | +4% de dano |
| Criaturas descobertas | 3 / 8 / 16 | +8% de ouro |

Os títulos são sequenciais e dependem do maior marco atingido. Os bônus da mesma categoria são somados.

| Título | Marco | Bônus | Gemas |
| --- | --- | --- | --- |
| Batedor das Ruínas | 5 | +10% de dano | 15 |
| Guardião do Portal | 12 | +10% de ouro | 25 |
| Sentinela Rúnica | 25 | +10% de ouro | 35 |
| Campeão do Labirinto | 50 | +15% de dano | 50 |
| Mestra da Espada | 80 | +15% de ouro | 65 |
| Lenda das Lâminas | 125 | +15% de dano | 80 |

Cada título também acrescenta 3% ao multiplicador de dano contra formas e chefes da campanha, exceto invocações. Depois do marco 1.000, a vida dos novos inimigos gerais é dividida por 1 + 0,03 × títulos + 0,05 × reduções resgatadas. Cada mil marcos libera outro resgate.

## 09 · Inventário e saque

### Baú do acampamento

**Com Lyra** mostra a mochila e, ao final, as peças em uso. **No baú** exibe os depósitos. Cada lado indica seu saldo. A lista carrega 48 peças por vez. É possível ter cópias do mesmo modelo com atributos distintos.

| Ação | Resultado |
| --- | --- |
| Guardar ou retirar ouro | Informe uma quantidade inteira positiva até o saldo da origem ou use **Máx.**. Confirme a transferência. |
| Guardar | Selecione a peça e confira raridade e atributos. A peça deixa a mochila e conserva sua identidade, atributos extras e conjunto. |
| Desequipar e guardar | Libera a posição e recalcula bônus, vida e efeitos de conjunto. A espada inicial é permanente e não ocupa espaço no baú. |
| Guardar mochila | Transfere todas as peças soltas. As peças em uso ficam com Lyra. |
| Retirar ou retirar todas | Devolve as peças à mochila. O jogador escolhe quais equipar no inventário. |

**Exemplo de recuperação.** Lyra volta pelo arco com 732 de ouro, guarda 500 e deposita uma arma. Se morrer com 232 de ouro na expedição seguinte, ela ainda tem 232 consigo, 500 no baú e a arma guardada. Para usá-la novamente, retire a arma e equipe-a pelo inventário.

### Percurso da peça

A mochila começa vazia. No topo, quatro espaços de cada lado cercam a ilustração fixa. A arma inicial continua utilizável sem item de saque. Abaixo aparecem ataque, vida, conjuntos, filtros e a grade de peças guardadas. A abertura suspende o combate. A grade carrega 60 itens por vez.

1. Toque em uma posição vazia para filtrar a mochila ou abra uma peça para comparar atributos.
2. Equipe a peça. A anterior volta para a mochila e os bônus são recalculados. Toque na posição ocupada para retirar.
3. Em **Conjuntos**, equipe as melhores raridades disponíveis daquela família. Posições ausentes conservam a peça atual.
4. Desmonte apenas itens da mochila. A confirmação é feita em duas etapas. Uma peça atual rende 2 × (1 + índice de raridade) fragmentos, de 2 a 16. As armaduras antigas têm cálculo próprio.

### Probabilidade por abate elegível

Há no máximo uma peça por abate. Primeiro ocorre o teste de saque. Se passar, o jogo sorteia família, posição com pesos iguais e raridade. Invocações e mapas gerais ficam fora do sorteio.

| Alvo | Sai peça | Família local se saiu | Uma peça básica específica por abate | Uma peça local específica por abate |
| --- | --- | --- | --- | --- |
| Comum | 10% | 15% | 1,0625% | 0,1875% |
| Elite | 35% | 40% | 2,625% | 1,75% |
| Chefe | 100% | 80% | 2,5% | 10% |

**Exemplo de leitura.** Contra a Dama Abissal, a chance de um anel de Pele Abissal é 1 × 0,8 ÷ 8 = 10%. A raridade Cósmico tem 0,2% entre peças de chefe. O anel local cósmico específico tem chance de 0,02% por abate, equivalente a 1 em 5.000 em média. O sorteio não garante entrega após esse número de tentativas.

### Raridade condicionada à peça obtida

| Raridade | Extras | Aumento do principal | Comum | Elite | Chefe |
| --- | --- | --- | --- | --- | --- |
| Comum | 0 | 0% | 58% | 30% | 0% |
| Incomum | 1 | 5% | 27% | 30% | 0% |
| Raro | 2 | 10% | 11% | 25% | 48% |
| Épico | 3 | 15% | 3,3% | 10% | 30% |
| Lendário | 4 | 20% | 0,7% | 4% | 14% |
| Mítico | 5 | 25% | 0% | 1% | 6% |
| Celestial | 6 | 30% | 0% | 0% | 1,8% |
| Cósmico | 7 | 35% | 0% | 0% | 0,2% |

Tier, família e raridade são independentes. Celestial designa tanto o T9 básico quanto uma raridade. Uma peça do Aprendiz pode ser cósmica. Cada cópia conserva os atributos sorteados. Os extras são distintos e não repetem o principal.

## 10 · Catálogo das 240 peças

### Escala e materiais

Cada par de territórios compartilha um tier básico. O conjunto local usa o mesmo multiplicador desse tier. O T10 conserva o nome interno Ancestral e a direção visual aprovada da Armadura da Criação.

| Tier | Territórios | Conjunto e arte | Materiais e desenho |
| --- | --- | --- | --- |
| 1 | 1–2 | [Aprendiz](../assets/equipamentos/tiers/t1-aprendiz.webp) | Couro, linho, madeira e ferro simples. |
| 2 | 3–4 | [Aventureiro](../assets/equipamentos/tiers/t2-aventureiro.webp) | Couro reforçado com placas e rebites de bronze. |
| 3 | 5–6 | [Mercenário](../assets/equipamentos/tiers/t3-mercenario.webp) | Malha de ferro, proteções rígidas e tiras de couro vermelho. |
| 4 | 7–8 | [Cavaleiro](../assets/equipamentos/tiers/t4-cavaleiro.webp) | Placas de aço temperado sobre tecido azul. |
| 5 | 9–10 | [Veterano](../assets/equipamentos/tiers/t5-veterano.webp) | Aço negro em camadas com bordas de prata. |
| 6 | 11–12 | [Guardião](../assets/equipamentos/tiers/t6-guardiao.webp) | Mitril azul-claro em placas finas e leves. |
| 7 | 13–14 | [Conquistador](../assets/equipamentos/tiers/t7-conquistador.webp) | Adamantita maciça com detalhes dourados e emblemas de leão. |
| 8 | 15–16 | [Imperial](../assets/equipamentos/tiers/t8-imperial.webp) | Oricalco vermelho com louros gravados no metal. |
| 9 | 17–18 | [Celestial](../assets/equipamentos/tiers/t9-celestial.webp) | Prata estelar, cristais translúcidos e inscrições luminosas. |
| 10 | 19–20 | [Ancestral](../assets/equipamentos/tiers/t10-ancestral.webp) | Armadura da Criação em cristal primordial, com estrelas e órbitas douradas. |

### Atributos por posição

O atributo principal da peça é a base × [1 + 0,15 × (tier − 1)] × [1 + 0,05 × índice de raridade], arredondada a duas casas. O índice vai de 0 a 7. Cada extra usa o valor fixo da linha correspondente. Os números da matriz a seguir são percentuais. Chance de crítico soma pontos percentuais.

| Posição | Principal | Base T1 | Valor como extra |
| --- | --- | --- | --- |
| Capacete | Vida máxima | 8 | 3 |
| Peitoral | Defesa | 4 | 2 |
| Calça | Resistência a efeitos | 6 | 2 |
| Botas | Movimento | 3 | 1 |
| Luvas | Velocidade de ataque | 4 | 1 |
| Arma | Dano do corte | 10 | 2 |
| Anel | Chance de crítico | 3 | 1 |
| Colar | Dano crítico | 12 | 4 |

### Matriz completa de itens

Cada cruzamento de família e posição identifica uma das 240 peças. Os valores são os principais na raridade Comum ou a base de cálculo quando a origem não sorteia Comum. Cada nome abre a folha com os oito sprites. A ordem da imagem segue as colunas da tabela, quatro por linha.

| Família | Tier | Capacete | Peitoral | Calça | Botas | Luvas | Arma | Anel | Colar |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [Aprendiz](../assets/equipamentos/tiers/t1-aprendiz.webp) | 1 | 8 | 4 | 6 | 3 | 4 | 10 | 3 | 12 |
| [Aventureiro](../assets/equipamentos/tiers/t2-aventureiro.webp) | 2 | 9,2 | 4,6 | 6,9 | 3,45 | 4,6 | 11,5 | 3,45 | 13,8 |
| [Mercenário](../assets/equipamentos/tiers/t3-mercenario.webp) | 3 | 10,4 | 5,2 | 7,8 | 3,9 | 5,2 | 13 | 3,9 | 15,6 |
| [Cavaleiro](../assets/equipamentos/tiers/t4-cavaleiro.webp) | 4 | 11,6 | 5,8 | 8,7 | 4,35 | 5,8 | 14,5 | 4,35 | 17,4 |
| [Veterano](../assets/equipamentos/tiers/t5-veterano.webp) | 5 | 12,8 | 6,4 | 9,6 | 4,8 | 6,4 | 16 | 4,8 | 19,2 |
| [Guardião](../assets/equipamentos/tiers/t6-guardiao.webp) | 6 | 14 | 7 | 10,5 | 5,25 | 7 | 17,5 | 5,25 | 21 |
| [Conquistador](../assets/equipamentos/tiers/t7-conquistador.webp) | 7 | 15,2 | 7,6 | 11,4 | 5,7 | 7,6 | 19 | 5,7 | 22,8 |
| [Imperial](../assets/equipamentos/tiers/t8-imperial.webp) | 8 | 16,4 | 8,2 | 12,3 | 6,15 | 8,2 | 20,5 | 6,15 | 24,6 |
| [Celestial](../assets/equipamentos/tiers/t9-celestial.webp) | 9 | 17,6 | 8,8 | 13,2 | 6,6 | 8,8 | 22 | 6,6 | 26,4 |
| [Ancestral](../assets/equipamentos/tiers/t10-ancestral.webp) | 10 | 18,8 | 9,4 | 14,1 | 7,05 | 9,4 | 23,5 | 7,05 | 28,2 |
| [Pele Abissal](../assets/equipamentos/territorios/01-pele-abissal.webp) | 1 | 8 | 4 | 6 | 3 | 4 | 10 | 3 | 12 |
| [Tecelão Sombrio](../assets/equipamentos/territorios/02-tecelao-sombrio.webp) | 1 | 8 | 4 | 6 | 3 | 4 | 10 | 3 | 12 |
| [Ferrão Imperial](../assets/equipamentos/territorios/03-ferrao-imperial.webp) | 2 | 9,2 | 4,6 | 6,9 | 3,45 | 4,6 | 11,5 | 3,45 | 13,8 |
| [Asas Espectrais](../assets/equipamentos/territorios/04-asas-espectrais.webp) | 2 | 9,2 | 4,6 | 6,9 | 3,45 | 4,6 | 11,5 | 3,45 | 13,8 |
| [Coração Vulcânico](../assets/equipamentos/territorios/05-coracao-vulcanico.webp) | 3 | 10,4 | 5,2 | 7,8 | 3,9 | 5,2 | 13 | 3,9 | 15,6 |
| [Presa Invernal](../assets/equipamentos/territorios/06-presa-invernal.webp) | 3 | 10,4 | 5,2 | 7,8 | 3,9 | 5,2 | 13 | 3,9 | 15,6 |
| [Reflexo de Vidro](../assets/equipamentos/territorios/07-reflexo-de-vidro.webp) | 4 | 11,6 | 5,8 | 8,7 | 4,35 | 5,8 | 14,5 | 4,35 | 17,4 |
| [Eco Profundo](../assets/equipamentos/territorios/08-eco-profundo.webp) | 4 | 11,6 | 5,8 | 8,7 | 4,35 | 5,8 | 14,5 | 4,35 | 17,4 |
| [Marfim Eterno](../assets/equipamentos/territorios/09-marfim-eterno.webp) | 5 | 12,8 | 6,4 | 9,6 | 4,8 | 6,4 | 16 | 4,8 | 19,2 |
| [Tinta Proibida](../assets/equipamentos/territorios/10-tinta-proibida.webp) | 5 | 12,8 | 6,4 | 9,6 | 4,8 | 6,4 | 16 | 4,8 | 19,2 |
| [Farol das Marés](../assets/equipamentos/territorios/11-farol-das-mares.webp) | 6 | 14 | 7 | 10,5 | 5,25 | 7 | 17,5 | 5,25 | 21 |
| [Bastião Errante](../assets/equipamentos/territorios/12-bastiao-errante.webp) | 6 | 14 | 7 | 10,5 | 5,25 | 7 | 17,5 | 5,25 | 21 |
| [Trilha de Porcelana](../assets/equipamentos/territorios/13-trilha-de-porcelana.webp) | 7 | 15,2 | 7,6 | 11,4 | 5,7 | 7,6 | 19 | 5,7 | 22,8 |
| [Colheita Lunar](../assets/equipamentos/territorios/14-colheita-lunar.webp) | 7 | 15,2 | 7,6 | 11,4 | 5,7 | 7,6 | 19 | 5,7 | 22,8 |
| [Trovão Acorrentado](../assets/equipamentos/territorios/15-trovao-acorrentado.webp) | 8 | 16,4 | 8,2 | 12,3 | 6,15 | 8,2 | 20,5 | 6,15 | 24,6 |
| [Sino de Âmbar](../assets/equipamentos/territorios/16-sino-de-ambar.webp) | 8 | 16,4 | 8,2 | 12,3 | 6,15 | 8,2 | 20,5 | 6,15 | 24,6 |
| [Norte Magnético](../assets/equipamentos/territorios/17-norte-magnetico.webp) | 9 | 17,6 | 8,8 | 13,2 | 6,6 | 8,8 | 22 | 6,6 | 26,4 |
| [Vigília de Prata](../assets/equipamentos/territorios/18-vigilia-de-prata.webp) | 9 | 17,6 | 8,8 | 13,2 | 6,6 | 8,8 | 22 | 6,6 | 26,4 |
| [Ampulheta Suspensa](../assets/equipamentos/territorios/19-ampulheta-suspensa.webp) | 10 | 18,8 | 9,4 | 14,1 | 7,05 | 9,4 | 23,5 | 7,05 | 28,2 |
| [Travessia das Chamas](../assets/equipamentos/territorios/20-travessia-das-chamas.webp) | 10 | 18,8 | 9,4 | 14,1 | 7,05 | 9,4 | 23,5 | 7,05 | 28,2 |

**Exemplo.** A arma T4 tem 14,5% na base. Na raridade Épico, recebe 15% sobre esse valor e três extras, resultando em aproximadamente 16,68% no principal. A raridade altera o poder individual. O grau do conjunto depende apenas da quantidade de peças locais vestidas.

## 11 · Efeitos dos conjuntos

Cada par da mesma família territorial libera um grau. Duas, quatro, seis e oito peças ativam os graus I a IV. Uma peça ímpar conserva os atributos individuais. Quatro pares de famílias diferentes podem coexistir. O conjunto básico de um tier não fornece grau territorial.

| Território | Conjunto | Efeito | Identidade visual |
| --- | --- | --- | --- |
| 1 | Pele Abissal | Absorção de dano | Gel verde com bolhas de âmbar em molduras de bronze. |
| 2 | Tecelão Sombrio | Envenenamento | Quitina escura, teias claras e gotas de veneno verde. |
| 3 | Ferrão Imperial | Perfuração de armadura | Placas segmentadas e ferrões de escorpião. |
| 4 | Asas Espectrais | Esquiva | Asas de mariposa translúcidas e seda lilás. |
| 5 | Coração Vulcânico | Queimadura | Basalto rachado em volta de um núcleo de magma. |
| 6 | Presa Invernal | Congelamento | Pele de lobo, presas e cristais de gelo. |
| 7 | Reflexo de Vidro | Reflexão de dano | Escamas espelhadas e serpentes de vidro. |
| 8 | Eco Profundo | Repetição de ataques | Asas de morcego e ondas sonoras em magenta. |
| 9 | Marfim Eterno | Fortificação | Galhadas, madeira petrificada e marfim esculpido. |
| 10 | Tinta Proibida | Maldição | Penas de corvo, pergaminhos e selos violetas. |
| 11 | Farol das Marés | Onda de repulsão | Cobre oxidado, cordas náuticas e medusas iluminadas pelo farol. |
| 12 | Bastião Errante | Abrigo móvel | Muralhas de basalto, telhados de barro e janelas acesas. |
| 13 | Trilha de Porcelana | Rastro cortante | Porcelana branca com desenhos em azul-cobalto e fissuras douradas. |
| 14 | Colheita Lunar | Execução | Placas de jade, espigas de arroz e lâminas em crescente. |
| 15 | Trovão Acorrentado | Raio em cadeia | Chifres de cobre, pelagem de bisão e arcos elétricos entre elos. |
| 16 | Sino de Âmbar | Purificação | Âmbar translúcido, folhas do mangue e sinos dourados. |
| 17 | Norte Magnético | Atração magnética | Couraça de magnetita com bússolas e agulhas vermelhas. |
| 18 | Vigília de Prata | Revelação | Penas de prata, olhos dourados e mapas de constelações. |
| 19 | Ampulheta Suspensa | Dilatação temporal | Élitros de escaravelho, relógios e engrenagens de latão. |
| 20 | Travessia das Chamas | Segunda chance | Máscara de raposa, caudas brancas e lanternas de fogo-fátuo. |

### Valores por grau

Cada linha descreve o resultado total do grau. Não some o grau anterior ao atual.

#### 01 · Pele Abissal

| Peças | Regra ativa |
| --- | --- |
| 2 | Barreira a cada 8 s. Absorve 4% da vida máxima. |
| 4 | Barreira a cada 8 s. Absorve 8% da vida máxima. |
| 6 | Barreira a cada 8 s. Absorve 12% da vida máxima. |
| 8 | Barreira a cada 8 s. Absorve 16% da vida máxima. |

#### 02 · Tecelão Sombrio

| Peças | Regra ativa |
| --- | --- |
| 2 | Veneno por 4 s. 5% do golpe por segundo. |
| 4 | Veneno por 4 s. 10% do golpe por segundo. |
| 6 | Veneno por 4 s. 15% do golpe por segundo. |
| 8 | Veneno por 4 s. 20% do golpe por segundo. |

#### 03 · Ferrão Imperial

| Peças | Regra ativa |
| --- | --- |
| 2 | Ignora 20% da redução por armadura. |
| 4 | Ignora 40% da redução por armadura. |
| 6 | Ignora 60% da redução por armadura. |
| 8 | Ignora 80% da redução por armadura. |

#### 04 · Asas Espectrais

| Peças | Regra ativa |
| --- | --- |
| 2 | Chance de esquiva de 4%. |
| 4 | Chance de esquiva de 8%. |
| 6 | Chance de esquiva de 12%. |
| 8 | Chance de esquiva de 16%. |

#### 05 · Coração Vulcânico

| Peças | Regra ativa |
| --- | --- |
| 2 | Queimadura por 2 s. 6% do golpe a cada 0,5 s. |
| 4 | Queimadura por 2 s. 12% do golpe a cada 0,5 s. |
| 6 | Queimadura por 2 s. 18% do golpe a cada 0,5 s. |
| 8 | Queimadura por 2 s. 24% do golpe a cada 0,5 s. |

#### 06 · Presa Invernal

| Peças | Regra ativa |
| --- | --- |
| 2 | A cada 4 golpes, congela por 0,4 s. Chefes sofrem lentidão no contato. |
| 4 | A cada 4 golpes, congela por 0,8 s. Chefes sofrem lentidão no contato. |
| 6 | A cada 4 golpes, congela por 1,2 s. Chefes sofrem lentidão no contato. |
| 8 | A cada 4 golpes, congela por 1,6 s. Chefes sofrem lentidão no contato. |

#### 07 · Reflexo de Vidro

| Peças | Regra ativa |
| --- | --- |
| 2 | Reflete 25% da vida perdida em ataques de contato. |
| 4 | Reflete 50% da vida perdida em ataques de contato. |
| 6 | Reflete 75% da vida perdida em ataques de contato. |
| 8 | Reflete 100% da vida perdida em ataques de contato. |

#### 08 · Eco Profundo

| Peças | Regra ativa |
| --- | --- |
| 2 | Repete o golpe após 0,35 s com 15% do dano. Recarga de 1,5 s. |
| 4 | Repete o golpe após 0,35 s com 30% do dano. Recarga de 1,5 s. |
| 6 | Repete o golpe após 0,35 s com 45% do dano. Recarga de 1,5 s. |
| 8 | Repete o golpe após 0,35 s com 60% do dano. Recarga de 1,5 s. |

#### 09 · Marfim Eterno

| Peças | Regra ativa |
| --- | --- |
| 2 | Cada golpe recebido dá 2% de defesa por 4 s. Até 3 acúmulos. |
| 4 | Cada golpe recebido dá 4% de defesa por 4 s. Até 3 acúmulos. |
| 6 | Cada golpe recebido dá 6% de defesa por 4 s. Até 3 acúmulos. |
| 8 | Cada golpe recebido dá 8% de defesa por 4 s. Até 3 acúmulos. |

#### 10 · Tinta Proibida

| Peças | Regra ativa |
| --- | --- |
| 2 | O alvo recebe +5% de dano por 4 s. |
| 4 | O alvo recebe +10% de dano por 4 s. |
| 6 | O alvo recebe +15% de dano por 4 s. |
| 8 | O alvo recebe +20% de dano por 4 s. |

#### 11 · Farol das Marés

| Peças | Regra ativa |
| --- | --- |
| 2 | Ao sofrer dano, repele inimigos próximos em até 12 px a cada 4 s. |
| 4 | Ao sofrer dano, repele inimigos próximos em até 24 px a cada 4 s. |
| 6 | Ao sofrer dano, repele inimigos próximos em até 36 px a cada 4 s. |
| 8 | Ao sofrer dano, repele inimigos próximos em até 48 px a cada 4 s. |

#### 12 · Bastião Errante

| Peças | Regra ativa |
| --- | --- |
| 2 | Caminhe 96 px e pare. Reduz o dano em 8% por 3 s enquanto estiver parado. |
| 4 | Caminhe 96 px e pare. Reduz o dano em 16% por 3 s enquanto estiver parado. |
| 6 | Caminhe 96 px e pare. Reduz o dano em 24% por 3 s enquanto estiver parado. |
| 8 | Caminhe 96 px e pare. Reduz o dano em 32% por 3 s enquanto estiver parado. |

#### 13 · Trilha de Porcelana

| Peças | Regra ativa |
| --- | --- |
| 2 | A cada 36 px, deixa um fragmento por 3 s. Causa 20% de um golpe médio. |
| 4 | A cada 36 px, deixa um fragmento por 3 s. Causa 40% de um golpe médio. |
| 6 | A cada 36 px, deixa um fragmento por 3 s. Causa 60% de um golpe médio. |
| 8 | A cada 36 px, deixa um fragmento por 3 s. Causa 80% de um golpe médio. |

#### 14 · Colheita Lunar

| Peças | Regra ativa |
| --- | --- |
| 2 | Executa inimigos com até 3% de vida. Contra chefes abaixo de 20%, +10% de dano. |
| 4 | Executa inimigos com até 6% de vida. Contra chefes abaixo de 20%, +20% de dano. |
| 6 | Executa inimigos com até 9% de vida. Contra chefes abaixo de 20%, +30% de dano. |
| 8 | Executa inimigos com até 12% de vida. Contra chefes abaixo de 20%, +40% de dano. |

#### 15 · Trovão Acorrentado

| Peças | Regra ativa |
| --- | --- |
| 2 | A cada 2 s, o raio salta para até 2 alvos distintos com 15% do dano. |
| 4 | A cada 2 s, o raio salta para até 3 alvos distintos com 30% do dano. |
| 6 | A cada 2 s, o raio salta para até 4 alvos distintos com 45% do dano. |
| 8 | A cada 2 s, o raio salta para até 5 alvos distintos com 60% do dano. |

#### 16 · Sino de Âmbar

| Peças | Regra ativa |
| --- | --- |
| 2 | Remove veneno, teia ou pólen a cada 8,5 s. Acelera a recuperação por 3 s. |
| 4 | Remove veneno, teia ou pólen a cada 7 s. Acelera a recuperação por 3 s. |
| 6 | Remove veneno, teia ou pólen a cada 5,5 s. Acelera a recuperação por 3 s. |
| 8 | Remove veneno, teia ou pólen a cada 4 s. Acelera a recuperação por 3 s. |

#### 17 · Norte Magnético

| Peças | Regra ativa |
| --- | --- |
| 2 | Atrai inimigos num raio de 100 px a cada 4 s. |
| 4 | Atrai inimigos num raio de 120 px a cada 4 s. |
| 6 | Atrai inimigos num raio de 140 px a cada 4 s. |
| 8 | Atrai inimigos num raio de 160 px a cada 4 s. |

#### 18 · Vigília de Prata

| Peças | Regra ativa |
| --- | --- |
| 2 | Revela inimigos a até 120 px por 4 s a cada 6 s e dá +5 pontos de crítico contra eles. |
| 4 | Revela inimigos a até 144 px por 4 s a cada 6 s e dá +10 pontos de crítico contra eles. |
| 6 | Revela inimigos a até 168 px por 4 s a cada 6 s e dá +15 pontos de crítico contra eles. |
| 8 | Revela inimigos a até 192 px por 4 s a cada 6 s e dá +20 pontos de crítico contra eles. |

#### 19 · Ampulheta Suspensa

| Peças | Regra ativa |
| --- | --- |
| 2 | A cada 8 s, reduz movimento e preparação de contato em 12% num raio de 125 px por 4 s. |
| 4 | A cada 8 s, reduz movimento e preparação de contato em 24% num raio de 125 px por 4 s. |
| 6 | A cada 8 s, reduz movimento e preparação de contato em 36% num raio de 125 px por 4 s. |
| 8 | A cada 8 s, reduz movimento e preparação de contato em 48% num raio de 125 px por 4 s. |

#### 20 · Travessia das Chamas

| Peças | Regra ativa |
| --- | --- |
| 2 | Evita uma derrota e recupera 15% da vida uma vez por expedição. |
| 4 | Evita uma derrota e recupera 30% da vida uma vez por expedição. |
| 6 | Evita uma derrota e recupera 45% da vida uma vez por expedição. |
| 8 | Evita uma derrota e recupera 60% da vida uma vez por expedição. |

### Interações e composição

- Os cortes disparam os efeitos ofensivos. O dano secundário pode matar e conceder recompensas, sem disparar novas cadeias. Veneno e fogo renovam a duração sem reiniciar a contagem do próximo pulso.
- A perfuração reduz as proteções existentes e preserva as vulnerabilidades. Não cria armadura em alvos sem proteção. A maldição beneficia os golpes da espada.
- A reflexão ocorre no contato direto. Atração e repulsão respeitam as paredes e poupam chefes. O gelo e a dilatação afetam a aproximação e o preparo do contato. Os golpes especiais dos chefes conservam os tempos originais.
- A revelação mostra inimigos no mapa sem explorar novas células. Para o sino, a prioridade é veneno, teia e pólen.
- A lanterna vale uma vez por expedição. Trocar de equipamento, recarregar a partida e atravessar o portal não restauram a carga. Uma nova campanha ou a geração do mapa após uma derrota reinicia a carga. As recargas e o uso da lanterna ficam no campo setRun do salvamento v18. Proteções, pulsos e rastros no terreno são temporários e reiniciam ao recriar a cena.
- Os conjuntos territoriais coexistem com as armaduras de gemas importadas de partidas antigas. Os itens de tier e as armaduras de gemas não contam como peças territoriais.

**Exemplo de combinação.** Quatro peças de Pele Abissal ativam barreira de 8% da vida a cada 8 s. Duas de Tecelão Sombrio aplicam 5% do golpe por segundo durante 4 s. Duas de Asas Espectrais concedem 4% de esquiva. Trocar uma peça abissal reduz a barreira ao grau I. É preciso comparar a melhoria individual com essa perda antes de confirmar.

## 12 · Bestiário e campanha

O diário registra uma criatura ao vê-la com linha de visão até 124 px, acertá-la ou abatê-la. Entrar na câmara identifica seu chefe. A ficha distingue avistamento e abates de elite. Uma derrota de Lyra conserva o registro. O painel de saque usa as mesmas regras da seção 09.

**Como ler as fichas.** Os valores antes e depois da barra são comum / elite. O intervalo em segundos é próprio da forma. PV e dano de contato vêm da ficha fixa. O ouro é a base por abate antes dos bônus do jogador. Para chefes, a referência usa uma campanha sem redução de vida por crônica. Dano de magia, proteção, fúria e invocações têm regras próprias. As falas estão transcritas do jogo. As respostas aos golpes são orientações táticas.

| Marcos | Território | Guardião | Forma liberta |
| --- | --- | --- | --- |
| 1–50 | [Labirinto dos Slimes](#territorio-01) | Dama Abissal | Dama das Águas |
| 51–100 | [Floresta Sepultada](#territorio-02) | Matriarca das Teias | Dama das Florestas |
| 101–150 | [Sepulcro do Sol](#territorio-03) | Rei Escorpião | Senhor da Terra |
| 151–200 | [Catedral dos Ventos Perdidos](#territorio-04) | Imperatriz das Mariposas | Dama dos Ventos |
| 201–250 | [Forja do Coração Adormecido](#territorio-05) | Soberano da Forja | Senhor das Chamas |
| 251–300 | [Vale dos Uivos Silenciosos](#territorio-06) | Loba do Inverno | Dama da Aurora |
| 301–350 | [Palácio das Mil Faces](#territorio-07) | Basilisco das Mil Faces | Senhor dos Espelhos |
| 351–400 | [Abismo das Vozes Roubadas](#territorio-08) | Rainha dos Ecos | Dama da Harmonia |
| 401–450 | [Jardim das Memórias Petrificadas](#territorio-09) | Rei dos Galhos Brancos | Senhor da Memória |
| 451–500 | [Arquivo dos Nomes Apagados](#territorio-10) | Arquivista das Asas Negras | Dama da Palavra |
| 501–550 | [Mar Suspenso dos Náufragos](#territorio-11) | Faroleiro das Almas | Senhor das Marés |
| 551–600 | [Cidade das Casas Errantes](#territorio-12) | Rainha das Casas Errantes | Senhora do Abrigo |
| 601–650 | [Deserto dos Passos Ocultos](#territorio-13) | Leviatã de Porcelana | Senhor dos Caminhos |
| 651–700 | [Arrozais da Lua Partida](#territorio-14) | Imperatriz das Foices de Jade | Senhora das Colheitas |
| 701–750 | [Estepe dos Trovões Acorrentados](#territorio-15) | Patriarca dos Chifres de Cobre | Senhor das Chuvas |
| 751–800 | [Manguezal dos Sinos Submersos](#territorio-16) | Rainha da Garganta de Âmbar | Senhora das Nascentes |
| 801–850 | [Minas da Bússola Partida](#territorio-17) | Rei da Couraça Magnética | Senhor do Norte |
| 851–900 | [Observatório do Céu Invertido](#territorio-18) | Rainha dos Mil Olhos | Senhora das Constelações |
| 901–950 | [Cidade das Horas Suspensas](#territorio-19) | Rei dos Instantes Perdidos | Senhor das Horas |
| 951–1000 | [Festival das Lanternas Afogadas](#territorio-20) | Imperatriz das Nove Caudas | Senhora das Travessias |

<a name="territorio-01"></a>

### 01 · Labirinto dos Slimes

**Slimes Abissais** · Marcos 1–50 · Aprendiz e Pele Abissal

Berçário de Musgo → Galerias Fósseis → Abismo de Âmbar

O musgo dá lugar a fósseis e âmbar. A primeira câmara apresenta a Dama em escala gigante no centro, com slimes menores ao redor. Abra uma rota lateral antes da próxima invocação. A purificação dá a Lyra o pedido que conduz a campanha.

| Evolução | PV | Dano do ataque | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Slime I | 81 / 101 | 5 / 6 | 1,1 | 22 / 31 |
| Slime II | 415 / 519 | 16 / 20 | 1 | 27 / 38 |
| Slime III | 764 / 955 | 21 / 26 | 1,25 | 34 / 48 |
| Slime IV | 1.225 / 1.531 | 27 / 34 | 1,15 | 42 / 59 |
| Slime V | 1.820 / 2.275 | 32 / 40 | 1,55 | 51 / 71 |
| Slime VI | 2.577 / 3.221 | 39 / 49 | 1,7 | 63 / 88 |

### Como ler os ataques dos slimes

O dano da tabela é o total base por sequência, na ordem comum / elite. Cada monstro tem seu próprio ciclo. Um golpe bloqueável pode ser aparado de frente para atordoar o atacante por 1,2 s. Os tempos abaixo consideram velocidade normal.

| Forma | Sinal e execução | Resposta de Lyra |
| --- | --- | --- |
| I · Salto Viscoso | Fixa o ponto de pouso, comprime o corpo por 0,44 s e salta por 0,26 s. | Saia da posição inicial ou apare na aterrissagem. |
| II · Mordida Abissal | Abre as mandíbulas e avança nos últimos 0,12 s antes do impacto aos 0,42 s. | Dê um passo lateral ou apare a mordida. |
| III · Investida Predatória | Mira por 0,55 s e corre em linha reta por até 0,32 s. Para ao encontrar uma parede ou um corpo. | Saia da linha e ataque durante a frenagem. |
| IV · Garras Corrosivas | Corta aos 0,36 s e 0,76 s. O primeiro golpe usa 45% do dano, arredondado para baixo. O segundo usa o restante. A corrosão é visual. | Há 0,40 s para sair entre os golpes. Aparar o primeiro cancela o segundo. |
| V · Ruptura Abissal | Ergue os braços e golpeia o chão aos 0,70 s num leque de 120° e 84 px. | Saia do leque, bloqueie ou esquive antes do impacto. Aproveite os 0,85 s de recuperação. |
| VI · Língua do Abismo | Mira por 0,62 s. A língua percorre até 144 px a 480 px/s. Um acerto sem defesa puxa Lyra por até 42 px em 0,18 s. | Saia da faixa ou defenda de frente para evitar o puxão. A aproximação respeita paredes e corpos. |

**Dama Abissal** · 24.408 PV · 630 de ouro

A Dama permanece no centro da câmara. Ela fixa a direção ao preparar cada ataque. Garras e magias ocupam momentos distintos. A esquiva no impacto evita tanto o dano quanto os efeitos secundários.

| Ataque | Resposta |
| --- | --- |
| Garras da Dama | O corte atinge um arco frontal de 120° após 0,48 s. Saia do arco, defenda ou apare. |
| Chamado da Ninhada | Acerte a Dama com carga máxima ou especial durante os 1,5 s de conjuração para cancelar a leva. Os três grupos usam as formas II e III, depois III, IV e II e por fim IV, V e VI. |
| Poços Abissais | Saia dos círculos ou esquive no impacto. A guarda não bloqueia o chão. O acerto aplica lentidão por 2,4 s. |
| Fenda do Eclipse | Saia das faixas ou defenda olhando para a Dama. O golpe sem proteção sela a espada por 1,25 s. |
| Maré de Âmbar | Afaste-se do centro ou defenda de frente para impedir a repulsão. |

A defesa perfeita contra as garras, a Fenda ou a Maré atordoa a Dama por 1,2 s. Interromper o Chamado também a atordoa. Ao chegar a 50% de vida, ela interrompe a ação para uma transformação de 1,65 s. Em fúria, os Poços tentam criar até quatro círculos extras, a Fenda passa de duas para três faixas e o raio da Maré cresce de 89 para 104 px.

Após a derrota, a Dama se dissolve e ressurge aos 1,8 s. O diálogo aguarda o fim da sequência de 4,8 s e a eliminação dos inimigos restantes. O portal só abre após as três falas.

**Após a purificação · Dama das Águas**

> Lyra, reconheço a tua força. Tua lâmina rompeu a maldição que me prendia ao abismo.
>
> Minhas irmãs e meus irmãos ainda estão presos nos andares abaixo. Por favor, salva-os como me salvaste.
>
> Eu te concedo passagem. Que as águas te guiem pelos próximos andares do labirinto.

<a name="territorio-02"></a>

### 02 · Floresta Sepultada

**Aranhas da Floresta Sepultada** · Marcos 51–100 · Aprendiz e Tecelão Sombrio

Trilha das Teias → Mata Sepultada → Ninho da Matriarca

Raízes e teias substituem a alvenaria do primeiro mapa. A Tecelã reduz a mobilidade e a Venenosa aplica toxina. Preserve uma faixa de chão livre para romper o fio da Matriarca. A guardiã purificada veste as próprias teias e mantém uma expressão preocupada.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Filhote de Aranha | 2.585 / 3.231 | 31 / 39 | 1,15 | 39 / 54 |
| Tecelã | 3.422 / 4.278 | 37 / 46 | 1,55 | 48 / 67 |
| Aranha Venenosa | 4.420 / 5.525 | 42 / 53 | 1,7 | 60 / 84 |
| Aranha Caçadora | 5.596 / 6.995 | 50 / 63 | 0,9 | 74 / 103 |
| Aranha Couraçada | 6.964 / 8.705 | 56 / 70 | 2 | 90 / 126 |
| Devoradora | 8.538 / 10.673 | 65 / 81 | 1,75 | 111 / 155 |

**Matriarca das Teias** · 65.273 PV · 1.109 de ouro

| Ataque | Resposta |
| --- | --- |
| Bote | Saia da sombra da aterrissagem |
| Fio de captura | Corra para romper o fio antes do bote |
| Marcha da cria | Atravesse a brecha na fileira |
| Presas tóxicas | Mude de direção entre rajadas |

**Após a purificação · Dama das Florestas**

> Por tantos anos teci minha própria prisão. Tua lâmina cortou o último fio, Lyra.
>
> Reconheço a bênção de minha irmã das Águas. Nossos irmãos ainda chamam por nós sob estas raízes.
>
> Eu, Dama das Florestas, abro o caminho. Segue as raízes até as profundezas e traz nossa família de volta.

<a name="territorio-03"></a>

### 03 · Sepulcro do Sol

**Escorpiões do Sepulcro** · Marcos 101–150 · Aventureiro e Ferrão Imperial

Areias Antigas → Ruínas de Cobre → Guarda Real

Arenito, cobre, obsidiana e jade distinguem a profundidade. Ferrões e veneno pressionam a movimentação. A arena alterna risco a distância com momentos em que ficar perto do rei oferece saída. A forma humana preserva sinais da carapaça.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Escorpião das Areias | 7.381 / 9.226 | 49 / 61 | 1,28 | 55 / 78 |
| Pinças de Cobre | 8.890 / 11.113 | 68 / 85 | 1,64 | 68 / 95 |
| Ferrão de Jade | 10.587 / 13.234 | 64 / 80 | 1,85 | 86 / 120 |
| Couraça de Osso | 12.483 / 15.604 | 71 / 89 | 2,1 | 106 / 148 |
| Escorpião de Obsidiana | 14.589 / 18.236 | 78 / 98 | 1,46 | 129 / 180 |
| Guarda Real | 16.914 / 21.143 | 89 / 111 | 1,7 | 159 / 222 |

**Rei Escorpião** · 120.831 PV · 1.588 de ouro

| Ataque | Resposta |
| --- | --- |
| Pinças de ouro | Saia pela lateral do esmagamento |
| Ferrão de jade | Mova-se entre os três alvos, quatro na fúria |
| Sob a areia | Espere a mira fixar e deixe o rastro |
| Ruptura solar | Entre no espaço junto ao rei ou saia do anel |

**Após a purificação · Senhor da Terra**

> Sinto as raízes de minha irmã outra vez. Por séculos, só ouvi o ruído das minhas pinças contra a pedra.
>
> Tu me libertaste, mas a terra ainda treme. Há vozes sob o templo. São nossos irmãos, Lyra. Encontra-os.
>
> Eu, Senhor da Terra, te concedo passagem. Que a pedra sustente teus passos até o último deles.

<a name="territorio-04"></a>

### 04 · Catedral dos Ventos Perdidos

**Mariposas Espectrais** · Marcos 151–200 · Aventureiro e Asas Espectrais

Claustro das Plumas → Galerias dos Lamentos → Santuário dos Céus Mortos

Penas e corredores de vento conduzem à Catedral do Último Suspiro. O pólen alonga o intervalo do corte. Atravesse a abertura da procissão antes de buscar outro ataque. As asas identificam a Imperatriz durante a transformação.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Mariposa I | 13.878 / 17.348 | 65 / 81 | 1,65 | 72 / 101 |
| Mariposa II | 16.234 / 20.293 | 73 / 91 | 1,3 | 89 / 124 |
| Mariposa III | 18.840 / 23.550 | 83 / 104 | 1,55 | 112 / 156 |
| Mariposa IV | 21.708 / 27.135 | 91 / 114 | 1,1 | 138 / 193 |
| Mariposa V | 24.847 / 31.059 | 132 / 165 | 1,85 | 167 / 234 |
| Mariposa VI | 28.275 / 35.344 | 112 / 140 | 1,45 | 207 / 289 |

**Imperatriz das Mariposas** · 190.244 PV · 2.066 de ouro

| Ataque | Resposta |
| --- | --- |
| Vendaval Fúnebre | Saia da corrente |
| Pó do Esquecimento | Evite o pó |
| Procissão das Almas | Atravesse a brecha |
| Réquiem dos Sinos | Fuja das ondas |

**Após a purificação · Dama dos Ventos**

> Por séculos, os sinos abafaram a voz dos meus irmãos. Hoje ouvi a terra chamar por mim.
>
> Ainda há quem espere por nós nas profundezas. Segue as penas que deixei nas escadas. Elas conhecem o caminho.
>
> Eu, Dama dos Ventos, concedo passagem. Que minhas asas te protejam onde meus braços já não podem alcançar.

<a name="territorio-05"></a>

### 05 · Forja do Coração Adormecido

**Salamandras Ígneas** · Marcos 201–250 · Mercenário e Coração Vulcânico

Galerias de Cinza → Fundição das Correntes → Veias do Coração

A escória é perigo quando cai e cobertura depois que endurece. Na Grande Bigorna, use-a para quebrar a linha do sopro. O martelo muda as coberturas disponíveis. O magma do Soberano se solidifica e a crosta se parte para revelar o Senhor das Chamas.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Braseiro | 22.642 / 28.303 | 81 / 101 | 1,4 | 89 / 124 |
| Cauda de Fagulha | 25.962 / 32.453 | 90 / 113 | 1,08 | 109 / 153 |
| Dorso de Ferro | 29.570 / 36.963 | 100 / 125 | 1,8 | 137 / 192 |
| Cospe-Escória | 33.479 / 41.849 | 112 / 140 | 1,65 | 170 / 238 |
| Guarda de Basalto | 37.695 / 47.119 | 159 / 199 | 2,05 | 206 / 288 |
| Ferreiro Ígneo | 42.240 / 52.800 | 176 / 220 | 1,55 | 255 / 356 |

**Soberano da Forja** · 273.060 PV · 2.545 de ouro

| Ataque | Resposta |
| --- | --- |
| Dilúvio de Escória | Afaste-se do metal |
| Hálito da Fornalha | Abrigue-se atrás da escória |
| Correntes do Cativeiro | Saia da linha |
| Martelo da Criação | Saia das fissuras |

**Após a purificação · Senhor das Chamas**

> Uma pena branca caiu nas cinzas. Depois de tantos séculos, reconheci o vento de minha irmã.
>
> Estas mãos forjaram as armas dos guardiões. Quando a corrupção me tomou, fizeram-me forjar também as correntes que prenderam meus irmãos.
>
> Leva esta chama. Onde ela arder, nenhuma corrente será eterna. Eu, Senhor das Chamas, te concedo passagem.

<a name="territorio-06"></a>

### 06 · Vale dos Uivos Silenciosos

**Lobos da Geada** · Marcos 251–300 · Mercenário e Presa Invernal

Bosque de Pinheiros → Aldeia dos Braseiros → Lago das Correntes

Pegadas, gelo e braseiros orientam a travessia. A alcateia pode seguir rastros e flanquear. No Espelho da Aurora, escolha uma rota de fuga que termine perto de uma fonte de calor antes da nevasca.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Filhote da Geada | 33.224 / 41.530 | 95 / 119 | 1,7 | 106 / 148 |
| Farejador Glacial | 37.588 / 46.985 | 106 / 133 | 1,35 | 130 / 181 |
| Batedor das Neves | 42.268 / 52.835 | 117 / 146 | 1,55 | 163 / 228 |
| Uivador Invernal | 47.278 / 59.098 | 128 / 160 | 2 | 202 / 282 |
| Presa de Vidro | 52.631 / 65.789 | 140 / 175 | 1,8 | 245 / 343 |
| Sentinela da Aurora | 58.329 / 72.911 | 149 / 186 | 1,6 | 302 / 423 |

**Loba do Inverno** · 369.030 PV · 3.024 de ouro

| Ataque | Resposta |
| --- | --- |
| Uivo da Lua Branca | Rompa o cerco |
| Caçada Subglacial | Fuja da sombra |
| Presas do Inverno | Saia da trajetória |
| Nevasca Eterna | Procure o fogo |

**Após a purificação · Dama da Aurora**

> A chama de meu irmão… Ainda reconheço seu calor. Por um instante, consegui lembrar meu próprio nome.
>
> Eu guardava as memórias de nossa família. Vi quem nos acorrentou. Tinha o rosto de um de nós, mas seu reflexo no gelo era vazio.
>
> Segue, portador da chama. Quando encontrares os outros, olha primeiro o reflexo. Eu, Dama da Aurora, abro o caminho.

<a name="territorio-07"></a>

### 07 · Palácio das Mil Faces

**Serpentes de Vidro** · Marcos 301–350 · Cavaleiro e Reflexo de Vidro

Átrio das Máscaras → Galerias de Mercúrio → Salões de Obsidiana

Mercúrio e superfícies espelhadas tornam as cópias convincentes. A ondulação na água identifica o Basilisco verdadeiro. Evite gastar a janela entre golpes perseguindo uma imagem falsa.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Lasca Viva | 45.287 / 56.609 | 106 / 133 | 1,7 | 122 / 171 |
| Víbora de Prata | 50.733 / 63.416 | 116 / 145 | 1,42 | 150 / 210 |
| Serpente Especular | 56.514 / 70.643 | 127 / 159 | 1,6 | 189 / 265 |
| Naja de Cristal | 62.642 / 78.303 | 139 / 174 | 1,65 | 234 / 327 |
| Cascavel Prismática | 69.126 / 86.408 | 152 / 190 | 1,95 | 284 / 397 |
| Guarda das Mil Faces | 75.972 / 94.965 | 164 / 205 | 1,45 | 350 / 490 |

**Basilisco das Mil Faces** · 478.035 PV · 3.503 de ouro

| Ataque | Resposta |
| --- | --- |
| Olhar Petrificante | Saia do leque |
| Reflexo Profano | Procure as ondas |
| Presas Dimensionais | Desvie do bote |
| Fragmentação Prismática | Evite os feixes |

**Após a purificação · Senhor dos Espelhos**

> A aurora ainda brilha na água. Então minha irmã conseguiu te avisar…
>
> Vi o ladrão passar por estes salões. Ele roubou o reflexo de um de nós. Até eu reconheci a voz, mas os pés dele não moviam a água.
>
> Vou guardar os espelhos que restam. Segue pela passagem, e lembra que até uma voz amada pode mentir.

<a name="territorio-08"></a>

### 08 · Abismo das Vozes Roubadas

**Morcegos do Eco** · Marcos 351–400 · Cavaleiro e Eco Profundo

Pontes de Calcário → Grutas Ressonantes → Garganta do Coro

O percurso prepara o jogador para ataques que voltam pela rota anterior. No Anfiteatro, o espaço que acabou de ficar livre pode ser atingido de novo. Mude a posição lateral e guarde espaço para o retorno da onda.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Filhote do Eco | 58.474 / 73.093 | 115 / 144 | 1,7 | 139 / 195 |
| Asa de Cobre | 65.148 / 81.435 | 128 / 160 | 1,35 | 171 / 239 |
| Orelha de Cristal | 72.190 / 90.238 | 140 / 175 | 1,8 | 215 / 301 |
| Ladrão de Vozes | 79.620 / 99.525 | 153 / 191 | 1,6 | 265 / 372 |
| Caçador de Pulsos | 87.438 / 109.298 | 164 / 205 | 1,43 | 322 / 451 |
| Arauto da Revoada | 95.655 / 119.569 | 177 / 221 | 1,52 | 398 / 557 |

**Rainha dos Ecos** · 600.028 PV · 3.982 de ouro

| Ataque | Resposta |
| --- | --- |
| Grito Ressonante | Saia da ida e da volta |
| Revoada Perseguidora | Deixe o rastro |
| Silêncio Absoluto | Escape do mergulho |
| Coro dos Condenados | Entre as ondas |

**Após a purificação · Dama da Harmonia**

> Ouvi minha própria voz chamar viajantes para o abismo. E eu não podia avisá-los.
>
> Ele roubou nossos reflexos, nossas vozes e até nossas lembranças. Agora pode entrar onde nenhum estranho seria recebido.
>
> A passagem é tua. Se ouvires alguém da nossa família pedir ajuda, pergunta pelo dia em que nos separamos. Essa lembrança eu consegui esconder.

<a name="territorio-09"></a>

### 09 · Jardim das Memórias Petrificadas

**Cervos de Marfim** · Marcos 401–450 · Veterano e Marfim Eterno

Pomares de Alabastro → Alamedas das Estátuas → Bosque das Horas Imóveis

As estátuas de alabastro funcionam como obstáculos e registros da família. Conduza os cervos contra elas para abrir atalhos. Na clareira, a investida do rei também pode revelar fragmentos da última reunião.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Corça de Giz | 73.223 / 91.529 | 124 / 155 | 1,65 | 156 / 218 |
| Cervo de Espinhos | 81.234 / 101.543 | 137 / 171 | 1,52 | 191 / 268 |
| Galheiro de Musgo | 89.657 / 112.071 | 151 / 189 | 1,82 | 241 / 337 |
| Corça das Relíquias | 98.495 / 123.119 | 165 / 206 | 1,55 | 297 / 416 |
| Cervo de Ouro Partido | 107.764 / 134.705 | 179 / 224 | 1,71 | 361 / 506 |
| Sentinela da Última Primavera | 117.468 / 146.835 | 193 / 241 | 1,32 | 446 / 624 |

**Rei dos Galhos Brancos** · 735.007 PV · 4.460 de ouro

| Ataque | Resposta |
| --- | --- |
| Investida Imperial | Desvie junto à estátua |
| Raízes do Esquecimento | Saia das raízes |
| Primavera Morta | Fuja das flores |
| Memória Petrificada | Deixe as pedras |

**Após a purificação · Senhor da Memória**

> No dia em que nos separaram, jantamos juntos pela última vez. Minha irmã guardou essa lembrança numa canção. Ainda sei a melodia.
>
> Conta as cadeiras, Lyra. Há um lugar a mais. Eu mesmo virei aquela cadeira para a parede… e já não consigo lembrar quem se sentava ali.
>
> Leva esta semente. Onde ela florescer, procura o nome que arrancaram da nossa história. A passagem está aberta.

<a name="territorio-10"></a>

### 10 · Arquivo dos Nomes Apagados

**Corvos de Tinta** · Marcos 451–500 · Veterano e Tinta Proibida

Galerias de Pergaminho → Salões dos Copistas → Índice Proibido

A tinta fresca pode ser cortada. A Câmara do Décimo Nome transforma essa ação em interrupção da Rasura Real. A frase revelada e a pena ligam o arquivo ao navio do capítulo seguinte.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Filhote de Nanquim | 89.531 / 111.914 | 135 / 169 | 1,62 | 172 / 241 |
| Corvo de Pena Cortante | 98.997 / 123.746 | 149 / 186 | 1,28 | 212 / 296 |
| Escriba de Bico Dourado | 108.909 / 136.136 | 164 / 205 | 1,78 | 267 / 373 |
| Saqueador de Letras | 119.279 / 149.099 | 176 / 220 | 1,57 | 329 / 461 |
| Vigia do Lacre | 130.112 / 162.640 | 191 / 239 | 1,84 | 400 / 560 |
| Carrasco das Páginas | 141.417 / 176.771 | 206 / 258 | 1,38 | 494 / 691 |

**Arquivista das Asas Negras** · 883.025 PV · 4.939 de ouro

| Ataque | Resposta |
| --- | --- |
| Pena de Guilhotina | Desvie das três linhas |
| Lacre de Sangue | Saia da cera |
| Margens Vivas | Volte ao centro |
| Rasura Real | Corte o traço azul |

**Após a purificação · Dama da Palavra**

> A semente abriu o livro que eu mesma fechei. Nove nomes voltaram à página. Reconheço a letra sob a décima rasura… É a minha.
>
> Foi ele quem me pediu que apagasse seu nome. Antes de partir, fez-me prometer que seus irmãos jamais se lembrariam dele.
>
> Guarda esta pena. Ela escreve mesmo onde a tinta desapareceu. Segue pelo portal e descobre o que ele tanto temia que encontrássemos.

<a name="territorio-11"></a>

### 11 · Mar Suspenso dos Náufragos

**Águas-vivas do Mar Suspenso** · Marcos 501–550 · Guardião e Farol das Marés

Cais da Maré Inversa → Cemitério de Naus → Recife das Lanternas

Acender lanternas atrai águas-vivas nos corredores. No Farol Invertido a mesma ação desvia o facho e expõe o núcleo do guardião. A rota entre as lanternas precisa continuar acessível durante a maré.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Gota de Âmbar | 107.408 / 134.260 | 144 / 180 | 1,55 | 189 / 265 |
| Sino de Sal | 118.444 / 148.055 | 159 / 199 | 1,75 | 232 / 325 |
| Véu de Correnteza | 129.964 / 162.455 | 174 / 218 | 1,48 | 292 / 409 |
| Caravela de Cobre | 141.976 / 177.470 | 190 / 238 | 1,9 | 361 / 506 |
| Sentinela do Recife | 154.490 / 193.113 | 206 / 258 | 1,28 | 439 / 614 |
| Medusa da Maré Alta | 167.514 / 209.393 | 219 / 274 | 1,84 | 542 / 759 |

**Faroleiro das Almas** · 1.044.163 PV · 5.418 de ouro

| Ataque | Resposta |
| --- | --- |
| Facho das Almas | Acenda uma lanterna |
| Maré Inversa | Aproxime-se ou recue |
| Âncoras Gêmeas | Saia das correntes |
| Naufrágio | Fuja dos redemoinhos |

**Após a purificação · Senhor das Marés**

> Eu mantinha a luz acesa para os náufragos. Quando o mar se ergueu, passei a contar os que faltavam. Nunca consegui terminar.
>
> Regresso… A pena revelou o nome do navio. Meu irmão me pediu que apagasse o dele. Lá no fundo, algo ouve cada nome pronunciado.
>
> Leva a luz do farol. O portal está aberto. Se ouvires alguém chamar por ti nas profundezas, segue em silêncio.

<a name="territorio-12"></a>

### 12 · Cidade das Casas Errantes

**Ermitões de Basalto** · Marcos 551–600 · Guardião e Bastião Errante

Rua das Janelas Acesas → Praça das Fontes Secas → Bairro das Torres Andantes

Carapaças detêm investidas. No Paço das Cem Portas o bloqueio expõe a Rainha e a queda de torres cria novas coberturas. Memorize o último abrigo disponível antes de voltar ao ataque.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Ermitão de Telha | 126.861 / 158.576 | 153 / 191 | 1,55 | 206 / 288 |
| Porteiro de Cobre | 139.585 / 174.481 | 169 / 211 | 1,78 | 253 / 354 |
| Carregador de Varandas | 152.830 / 191.038 | 185 / 231 | 1,3 | 318 / 446 |
| Demolidor de Arcos | 166.602 / 208.253 | 201 / 251 | 1,82 | 393 / 550 |
| Vigia da Torre | 180.917 / 226.146 | 218 / 273 | 1,52 | 477 / 668 |
| Bastião Errante | 195.777 / 244.721 | 235 / 294 | 1,95 | 590 / 826 |

**Rainha das Casas Errantes** · 1.218.483 PV · 5.897 de ouro

| Ataque | Resposta |
| --- | --- |
| Pinças do Paço | Saia do leque |
| Desfile das Casas | Evite as ruas marcadas |
| Queda das Torres | Saia das marcas |
| Último Abrigo | Busque uma carapaça |

**Após a purificação · Senhora do Abrigo**

> Eu lhes prometi um lar seguro. Quando as casas começaram a caminhar, pensei ter cumprido minha promessa. Há quanto tempo essas janelas estão vazias?
>
> Aproxima a pena do Regresso da porta do palácio. Vês as letras sob o cobre? É o nome do meu irmão. Ele pediu que eu guardasse a última inscrição.
>
> Não o leias em voz alta. Leva contigo a chave da minha casa. Abri o caminho. Que ela te dê abrigo onde a luz do farol já não chega.

<a name="territorio-13"></a>

### 13 · Deserto dos Passos Ocultos

**Vermes de Porcelana** · Marcos 601–650 · Conquistador e Trilha de Porcelana

Dunas de Açafrão → Aquedutos Soterrados → Necrópole das Mandíbulas

Mosaicos abafam passos e tambores desviam os vermes. No Poço do Primeiro Passo, o toque do tambor atrai a Procissão para longe de Lyra e expõe o Leviatã. A porcelana se fragmenta durante a purificação.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Larva de Louça | 147.908 / 184.885 | 164 / 205 | 1,52 | 223 / 312 |
| Escavador Cego | 162.434 / 203.043 | 179 / 224 | 1,76 | 273 / 383 |
| Serrador de Azulejos | 177.521 / 221.901 | 195 / 244 | 1,32 | 344 / 482 |
| Tambor das Dunas | 193.177 / 241.471 | 213 / 266 | 1,86 | 425 / 595 |
| Devorador de Colunas | 209.407 / 261.759 | 230 / 288 | 1,63 | 516 / 723 |
| Verme Real | 226.224 / 282.780 | 248 / 310 | 1,41 | 638 / 893 |

**Leviatã de Porcelana** · 1.406.130 PV · 6.376 de ouro

| Ataque | Resposta |
| --- | --- |
| Mandíbula do Abismo | Saia da mira |
| Procissão Subterrânea | Toque um tambor |
| Sepultamento | Evite as ruínas |
| Banquete do Leviatã | Fuja do centro |

**Após a purificação · Senhor dos Caminhos**

> Essa chave… Minha irmã ainda guarda a porta de casa? Há séculos que tento encontrar o caminho de volta.
>
> Ouvi teus passos mesmo sob a areia. Tiveste força para partir minha armadura e cuidado para poupar o que havia por baixo.
>
> Em cada estrada que perdemos, um de nós ainda espera. Segue em frente. Eu cuidarei para que todos encontrem o caminho de casa.

<a name="territorio-14"></a>

### 14 · Arrozais da Lua Partida

**Louva-a-Deus de Jade** · Marcos 651–700 · Conquistador e Colheita Lunar

Terraços de Orvalho → Canais de Bambu → Escadaria das Lanternas

Observe a água antes que as foices se movam. No Santuário da Lua Partida, desviar do corte final abre a guarda por 1,34 s. A guardiã entrega sementes que reaparecem na história da Estepe.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Ninfa de Arroz | 170.557 / 213.196 | 173 / 216 | 1,4 | 239 / 335 |
| Espreita-Folha | 187.009 / 233.761 | 190 / 238 | 1,7 | 294 / 411 |
| Ceifador de Jade | 204.057 / 255.071 | 208 / 260 | 1,65 | 370 / 518 |
| Dançarina das Espigas | 221.711 / 277.139 | 224 / 280 | 1,32 | 457 / 640 |
| Monge das Foices | 239.983 / 299.979 | 242 / 303 | 1,96 | 555 / 777 |
| Sentinela Lunar | 258.876 / 323.595 | 261 / 326 | 1,6 | 685 / 960 |

**Imperatriz das Foices de Jade** · 1.607.199 PV · 6.854 de ouro

| Ataque | Resposta |
| --- | --- |
| Corte da Lua Crescente | Saia do arco |
| Dança das Mil Lâminas | Saia da linha |
| Reflexo Traiçoeiro | Afaste-se das cópias |
| Colheita Final | Cruze entre os cortes |

**Após a purificação · Senhora das Colheitas**

> Por tantas luas, minhas mãos conheceram apenas a lâmina. Já havia esquecido que um dia elas também souberam plantar.
>
> Viste o golpe na água antes que eu pudesse desferi-lo. Mesmo presa nesta carapaça, consegui avisar-te. Agora vejo meu próprio rosto.
>
> Leva estas sementes. Onde a estrada de meu irmão terminar, planta uma delas. O caminho está aberto. Encontra os outros antes que percam a esperança.

<a name="territorio-15"></a>

### 15 · Estepe dos Trovões Acorrentados

**Bisões da Tempestade** · Marcos 701–750 · Imperial e Trovão Acorrentado

Campos de Capim Dourado → Desfiladeiro dos Para-Raios → Planalto das Correntes

No Altar da Primeira Chuva, coloque Lyra entre o Patriarca e o para-raios azul. Saia de lado quando ele baixar os chifres. Uma colisão correta dobra o dano recebido pelo chefe durante 3 s.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Bezerro de Faísca | 194.828 / 243.535 | 182 / 228 | 1,48 | 256 / 359 |
| Bisão de Sílex | 213.323 / 266.654 | 200 / 250 | 1,81 | 314 / 440 |
| Quebra-Rochas | 232.457 / 290.571 | 219 / 274 | 1,97 | 396 / 554 |
| Portador de Cobre | 252.234 / 315.293 | 238 / 298 | 1,74 | 489 / 684 |
| Arauto do Trovão | 272.663 / 340.829 | 255 / 319 | 1,56 | 594 / 831 |
| Colosso da Manada | 293.754 / 367.193 | 274 / 343 | 2,04 | 733 / 1.027 |

**Patriarca dos Chifres de Cobre** · 1.821.839 PV · 7.333 de ouro

| Ataque | Resposta |
| --- | --- |
| Investida do Patriarca | Guie a carga até o para-raios e saia para o lado |
| Pisoteio Sísmico | Evite o anel de impacto |
| Manada Fantasma | Mude para uma faixa livre |
| Julgamento da Tempestade | Saia dos pontos de descarga |

**Após a purificação · Senhor das Chuvas**

> Escuta… A chuva. Passei tantas eras com o trovão preso nos chifres que havia esquecido o som dela sobre o capim.
>
> A semente que plantaste no fim da estrada já rompeu a terra. Minha irmã reconheceria esse broto mesmo de olhos fechados.
>
> Soubeste conduzir a tempestade e quebraste minhas correntes. A passagem é tua. Vai buscar os que ainda faltam. Eu levarei água aos campos.

<a name="territorio-16"></a>

### 16 · Manguezal dos Sinos Submersos

**Rãs de Âmbar** · Marcos 751–800 · Imperial e Sino de Âmbar

Berçário das Lanternas → Passarelas Afogadas → Campanário Inundado

As raízes ajudam a resistir à atração do canto. Na Praça do Sino Mudo, acerte o sino em até 4,2 s durante o coro. A descarga é interrompida e a vulnerabilidade dura 3,2 s.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Girino de Âmbar | 220.735 / 275.919 | 191 / 239 | 1,52 | 273 / 382 |
| Rã-Lanterna | 241.397 / 301.746 | 210 / 263 | 1,72 | 335 / 469 |
| Saltadora de Lodo | 262.735 / 328.419 | 229 / 286 | 1,48 | 422 / 590 |
| Cantora das Raízes | 284.758 / 355.948 | 249 / 311 | 1,95 | 521 / 729 |
| Guarda do Brejo | 307.473 / 384.341 | 269 / 336 | 1,85 | 632 / 885 |
| Colosso do Coro | 330.888 / 413.610 | 287 / 359 | 2,1 | 781 / 1.094 |

**Rainha da Garganta de Âmbar** · 2.050.180 PV · 7.812 de ouro

| Ataque | Resposta |
| --- | --- |
| Canto do Afogamento | Use raízes contra a atração e saia do anel |
| Língua Predatória | Desvie perpendicularmente à língua |
| Salto da Soberana | Abandone a área de pouso |
| Coro dos Submersos | Corte o sino antes da descarga |

**Após a purificação · Senhora das Nascentes**

> A chuva de meu irmão atravessou as raízes. Por um instante, ouvi os sinos da aldeia como eram antes de tudo afundar.
>
> Passei tanto tempo cantando para os que se foram que esqueci de ouvir os que ainda me chamam. Há outros de nossa família lá embaixo.
>
> Leva contigo uma gota desta nascente. Onde ela tremer, um dos meus espera por ti. Tens minha bênção para seguir.

<a name="territorio-17"></a>

### 17 · Minas da Bússola Partida

**Tatus de Magnetita** · Marcos 801–850 · Celestial e Norte Magnético

Galerias da Ferrugem → Poços de Pedra-Ímã → Fundição Invertida

As investidas dos tatus abrem barricadas e deixam atalhos durante a tentativa. Na Câmara do Norte Perdido, alinhe a avalanche com o pilar de sinal contrário. A couraça rompida cria uma janela de 3,4 s.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Filhote de Ferro | 248.296 / 310.370 | 200 / 250 | 1,45 | 290 / 405 |
| Escavador de Trilhos | 271.249 / 339.061 | 220 / 275 | 1,55 | 355 / 497 |
| Rola-Rocha | 294.918 / 368.648 | 240 / 300 | 1,75 | 447 / 626 |
| Tatu de Polaridade | 319.309 / 399.136 | 261 / 326 | 1,62 | 553 / 774 |
| Guardião de Aço | 344.430 / 430.538 | 282 / 353 | 1,95 | 671 / 940 |
| Colosso de Magnetita | 370.296 / 462.870 | 300 / 375 | 2,1 | 829 / 1.161 |

**Rei da Couraça Magnética** · 2.292.383 PV · 8.291 de ouro

| Ataque | Resposta |
| --- | --- |
| Avalanche de Ferro | Atraia o Rei para o polo oposto |
| Inversão Polar | Saia do anel e compense o deslocamento |
| Cemitério de Aço | Evite os pontos de queda |
| Coração Magnético | A couraça será reforçada. Prepare a próxima colisão |

**Após a purificação · Senhor do Norte**

> Conheço essa gota que trazes contigo. Minha irmã ainda se lembra de mim. E tu atravessaste a montanha inteira para me encontrar.
>
> Eu segurava estas galerias para que meus irmãos pudessem fugir. Quando a pedra me tomou, já não sabia de que lado eles estavam.
>
> Leva minha bússola. A agulha aponta para quem ainda chama por nós. Abro a passagem para ti, viajante.

<a name="territorio-18"></a>

### 18 · Observatório do Céu Invertido

**Corujas de Prata** · Marcos 851–900 · Celestial e Vigília de Prata

Terraços do Crepúsculo → Galerias dos Astrolábios → Cúpula das Estrelas Caídas

Use os telescópios como cobertura. Na Câmara do Firmamento, a bússola e o reflexo diferenciam a Rainha das cópias. A explosão das ilusões abre 2,4 s de vulnerabilidade. As penas viram estrelas na purificação.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Filhote de Prata | 277.530 / 346.913 | 211 / 264 | 1,43 | 306 / 429 |
| Sentinela do Ocaso | 302.901 / 378.626 | 230 / 288 | 1,55 | 376 / 526 |
| Caçadora de Cometas | 329.024 / 411.280 | 251 / 314 | 1,29 | 473 / 663 |
| Vigia de Bronze | 355.909 / 444.886 | 272 / 340 | 1,78 | 585 / 818 |
| Oráculo de Plumas | 383.565 / 479.456 | 294 / 368 | 1,87 | 710 / 994 |
| Guardiã do Zênite | 412.005 / 515.006 | 316 / 395 | 1,98 | 877 / 1.228 |

**Rainha dos Mil Olhos** · 2.548.589 PV · 8.770 de ouro

| Ataque | Resposta |
| --- | --- |
| Olhar do Firmamento | Interponha um telescópio entre Lyra e a mira |
| Chuva de Constelações | Evite estrelas e segmentos que as unem |
| Caçada Silenciosa | Saia do local do mergulho |
| Mil Faces Celestes | Reconheça a verdadeira e mantenha distância das cópias |

**Após a purificação · Senhora das Constelações**

> Vi cada estrela se apagar. Vi meus irmãos sucumbirem à escuridão. Mas, entre todos os futuros que contemplei, nunca enxerguei aquele em que alguém viria nos salvar.
>
> Reconheço a bússola de meu irmão. Foi a tua coragem que trouxe a luz de volta ao nosso céu. Agora consigo ver os que ainda esperam por nós.
>
> Segue aquela estrela além da cúpula. Quando a noite se fechar, lembra que ainda estou olhando por ti. Tens minha bênção para passar.

<a name="territorio-19"></a>

### 19 · Cidade das Horas Suspensas

**Escaravelhos do Tempo** · Marcos 901–950 · Ancestral e Ampulheta Suspensa

Praça da Chuva Imóvel → Oficinas dos Ponteiros → Aquedutos da Ampulheta

As esferas percorrem o próprio rastro de volta. Atraia os escaravelhos para ele. Na Torre da Hora Morta, faça a trajetória de retorno atingir o pêndulo para expor o Rei por 3,2 s. A primeira gota de chuva marca a retomada do tempo.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Larva de Latão | 308.460 / 385.575 | 220 / 275 | 1,32 | 323 / 452 |
| Rolador de Segundos | 336.371 / 420.464 | 239 / 299 | 1,64 | 396 / 555 |
| Escaravelho de Corda | 365.075 / 456.344 | 261 / 326 | 1,23 | 499 / 699 |
| Sentinela do Pêndulo | 394.584 / 493.230 | 283 / 354 | 1,8 | 617 / 863 |
| Devorador de Minutos | 424.904 / 531.130 | 306 / 383 | 1,67 | 749 / 1.048 |
| Guardião da Última Hora | 456.045 / 570.056 | 329 / 411 | 1,94 | 925 / 1.295 |

**Rei dos Instantes Perdidos** · 2.818.958 PV · 9.248 de ouro

| Ataque | Resposta |
| --- | --- |
| Pêndulo da Eternidade | Saia do arco varrido pela haste |
| Segundos Roubados | Deixe a área fixada |
| Retrocesso | Alinhe o retorno com o pêndulo |
| Décima Terceira Badalada | Leia as três próximas marcas e reserve espaço para a última |

**Após a purificação · Senhor das Horas**

> Tentei aprisionar aquele instante para impedir que tudo fosse perdido… e acabei condenando meu povo a uma eternidade sem amanhã.
>
> Escuta. A primeira gota de chuva acaba de tocar o chão. Minha irmã viu em ti uma força que nem o tempo conseguiu deter.
>
> A torre está aberta. Vai, Lyra. Devolve aos meus irmãos e irmãs os dias que lhes foram roubados.

<a name="territorio-20"></a>

### 20 · Festival das Lanternas Afogadas

**Raposas de Fogo-Fátuo** · Marcos 951–1000 · Ancestral e Travessia das Chamas

Cais das Velas à Deriva → Mercado das Máscaras Vazias → Escadaria da Procissão

Cada raposa derrotada fornece uma chama, com limite de três. Gastá-las nas passarelas facilita o caminho. Guardá-las para os altares da câmara permite libertar três caudas por altar. Cada altar corta 15% do dano dos golpes especiais e aumenta o multiplicador ofensivo contra a Imperatriz de 0,69 em passos de 0,24. A máscara se parte e nove luzes sobem.

| Evolução | PV | Contato | Intervalo (s) | Ouro |
| --- | --- | --- | --- | --- |
| Filhote de Brasa | 341.099 / 426.374 | 229 / 286 | 1,28 | 340 / 476 |
| Raposa dos Pavios | 371.681 / 464.601 | 251 / 314 | 1,53 | 417 / 584 |
| Ladra de Chamas | 403.097 / 503.871 | 272 / 340 | 1,21 | 525 / 735 |
| Dançarina de Três Caudas | 435.355 / 544.194 | 295 / 369 | 1,68 | 648 / 908 |
| Caçadora de Seis Caudas | 468.469 / 585.586 | 318 / 398 | 1,44 | 787 / 1.102 |
| Guardiã das Máscaras | 502.443 / 628.054 | 342 / 428 | 1,8 | 973 / 1.362 |

**Imperatriz das Nove Caudas** · 3.103.661 PV · 9.727 de ouro

| Ataque | Resposta |
| --- | --- |
| Procissão dos Mortos | Atravesse a faixa sem espíritos |
| Dança das Nove Caudas | Mude de setor entre os arcos |
| Festival das Almas | Afaste as lanternas e saia antes da explosão |
| Incêndio do Outro Mundo | Evite o centro e procure um intervalo entre os setores de fogo |

**Após a purificação · Senhora das Travessias**

> Durante tanto tempo, guiei aqueles que partiram… que não percebi quando eu mesma me perdi. Obrigada por encontrar o caminho até mim.
>
> Vês as luzes subindo? Cada lanterna guarda um nome. Tua força devolveu a essas almas o direito de seguir viagem.
>
> Abro para ti a última ponte. Procura meus irmãos e irmãs além do rio. Enquanto houver uma chama, ainda haverá um caminho de volta.

### Registros adicionais

As fichas restantes são **Monstro 01 a 26**, **Monstro especial 27 a 35** e **Invasor 36 a 40**. São 26 + 9 + 5 aparências dos mapas gerais e desafios auxiliares. Usam os dados do encontro, pois não pertencem à escala fixa das seis evoluções. Não concedem peças. O filtro de elites é uma leitura adicional das fichas temáticas, sem dobrar a contagem de registros.

## 13 · Interface e direção artística

### Interface em jogo

| Superfície | Informação e comportamento |
| --- | --- |
| Faixa superior | Área, botão Baú no acampamento e Menu. Segunda linha com PV e estados temporários. |
| Cenário | Área de exploração, minimapa e avisos breves. O nome da região e o perigo aparecem na entrada ou mudança de zona e somem gradualmente em 4,5 s. |
| Controles | Invisíveis em repouso. Cada dedo tem captura independente. Aro de recuperação junto à espada. |
| Barra inferior | Inventário, Bestiário e Labirinto. |
| Câmara | Vida do chefe, indicação do ataque, transformação e retrato de diálogo. A última ação passa a ser Abrir portal. |
| Derrota | Contagem de retorno e aviso de novo labirinto com espada inicial. |

Para ampliar a área útil, saíram o cabeçalho permanente com o nome do jogo, o botão de pausa, a faixa de instruções, a linha do objetivo, a barra rosa e o painel fixo de reforço. O acampamento usa a mesma estrutura do interior. Ocultar a página interrompe a simulação. Não há pagamento pelo tempo ausente.

### Linguagem visual

Os corredores combinam arte em pixels, pedra ou matéria local, fontes de luz e uma área visível limitada. O acampamento contrasta com os interiores pela trilha aberta e a fogueira. Na interface, fundo escuro esverdeado, títulos dourados e verde-claro nos PV preservam a leitura. A coroa distingue elites mesmo quando o cenário muda de paleta.

| Recurso | Uso |
| --- | --- |
| [Movimento de Lyra](../assets/lyra.webp) | Quatro direções cardeais complementadas pelas [diagonais](../assets/lyra-diagonais.webp). |
| Lyra em combate | [Combo](../assets/lyra-combo.webp), [esquiva](../assets/lyra-esquiva.webp), [guarda e contra-ataque](../assets/lyra-defesa.webp), [carga](../assets/lyra-carga.webp), [especial](../assets/lyra-especial.webp), [dano e queda](../assets/lyra-dano-morte.webp) e [queda diagonal](../assets/lyra-queda-diagonal.webp). |
| Slimes | Seis folhas de 15 colunas e 8 linhas com células de 128 px. São 720 quadros de marcha, combate, reação, atordoamento e dissolução. |
| [Dama](../assets/dama) | Sete folhas de 4 colunas e 8 linhas com células de 256 px. São 224 quadros incluindo garras, magias, fúria, queda e purificação. As folhas de queda e retorno são solicitadas quando restam até 30% dos PV. |
| [Retrato](../assets/lyra-retrato.webp) | Ilustração com transparência, ajustada entre nome e marco. Não muda com a combinação de itens. |
| [Conjuntos](../assets/equipamentos) | Folhas WebP com quatro colunas e duas linhas. Os itens usam recortes da mesma folha. |
| [Criaturas e ambientes](../assets/campanha) | Nos demais territórios, três poses de movimento por forma comum. O ritmo acompanha a distância percorrida. Cada chefe tem efeitos, derrota e retorno próprios. |

As sombras e a ordem de desenho usam o apoio dos pés. Lyra pode aparecer atrás de uma criatura alta sem atravessar sua base. A câmera fica em 2× nos labirintos e câmaras, com enquadramento adaptado ao encontro. As dungeons usam 1×. O mapa panorâmico tem escala própria.

![Senhora das Travessias após a purificação](../assets/campanha/dama-travessias.webp)

**Direção para revisão de arte.** Preserve a leitura da área perigosa durante a antecipação, o ponto de contato na execução e a janela de resposta depois do ataque. A forma livre deve manter um elemento reconhecível do chefe. A gravidade da situação continua presente no rosto e na postura dos guardiões. A trilha e o áudio não têm especificação completa aprovada. O áudio próprio do Abismo continua pendente.

## 14 · Arquitetura e validação

### Fontes e execução

O jogo usa HTML, CSS, JavaScript e Canvas 2D. O [arquivo central](../index.html) contém interface, regras, geradores e renderização. As imagens ficam em [assets](../assets). O projeto pode ser servido como arquivos estáticos. O [gerador portátil](../tools/portatil.cjs) substitui referências de imagens por dados incorporados. O HTML de distribuição pode ser recriado sem duplicar a arte no Git.

| Alteração | Identificadores para localizar no código | Verificação principal |
| --- | --- | --- |
| Geração e entrada | `expedition`, `flood`, `exploreDepth`, `enterSanctum` | Câmara acessível, seis faixas, névoa e arco de retorno |
| Controle e golpe | `startControl`, `attackNow`, `stepSword`, `swordConnects` | Dois dedos, direção fixa, combo e impactos do especial |
| Movimento | `floorFits`, `clearPassage`, `chasePoint`, `walk`, `separateBodies` | Quinas, pouso e alcance de contato |
| Vida | `hurtHero`, `loseGear`, `stepLife`, `restartTerritory` | Lanterna, descarte, recarga e nova semente |
| Inimigos | `formStats`, `attackPeriod`, `contactDamage`, `guideName` | Mesmo valor na ficha e no combate |
| Itens | `lootRules`, `lootSets`, `findLoot`, `pieceValues`, `effectText` | Chances, extras distintos e graus |
| Chefes | `stepQueen`, `guideMoves`, `audienceStep`, `advanceAudience` | Preparação, impacto, retorno, autorização |
| Persistência | `saveGame`, `restoreGame`, `readScene` | Compatibilidade, duas abas e mapas de origem |
| Baú e saída | `atGate`, `useGate`, `openChest`, `transferStock`, `validVault` | Proximidade, transferência, recarga e falha de gravação |

### Dados e desempenho

A campanha usa `laminas.save` no armazenamento local. O formato 22 grava `vault.gold`, `vault.items` e `vault.legacy` junto com a carteira, a mochila, as posições equipadas e a cena. Os IDs continuam na sequência da mochila de origem. O carregamento valida os dois lados em conjunto. Cada transferência grava os dois saldos e listas na mesma operação. Se a gravação falhar, o jogo restaura itens, bônus e PV. Um formato anterior recebe um baú vazio. A migração de uma dungeon antiga recupera a cena de origem. As antigas graduações deixam de afetar Lyra.

A gravação verifica se outra aba alterou a partida. Em conflito, a aba desatualizada deixa de escrever. Uma troca de equipamento que falha ao gravar é desfeita. Uma origem diferente ou outro caminho de arquivo local pode apresentar uma partida vazia. Antes de trocar de distribuição, confirme a origem e mantenha o arquivo anterior até verificar o progresso.

O desenho carrega imagens por território e setores visíveis do mapa. A perseguição reaproveita o campo de distâncias e restringe o processamento aos corpos próximos. O inventário não redesenha a arena por trás. A mochila pagina 60 peças e o diário libera retratos após o fechamento. A meta de 60 quadros/s exige medição em aparelho real. Os testes de Node não medem o desempenho gráfico do celular.

### Como reproduzir a versão

Na raiz do repositório, com Node.js 24 e npm disponíveis

```sh
npm install
npm test
npm run portatil -- laminas-bau.html
python -m http.server 8000
```

Abra [a campanha](http://localhost:8000/) para testar derrota e acampamento ou [o seletor isolado](http://localhost:8000/?teste=1) para repetir um encontro. O servidor requer Python. O arquivo portátil pode ser aberto separadamente.

| Grupo de testes | O que precisa continuar funcionando |
| --- | --- |
| campanha, territorios, economia | Geração, transições, recompensas e migração |
| oni, tela, camera | Portão, controles, mira, zoom, menu e cancelamento de toques |
| colisao, quinas, curvas | Contato em 16 ângulos, 192 situações de esquina e 1.728 verificações em filas e curvas |
| diagonais, dano-morte | Oito direções de Lyra, técnicas, reação ao dano e queda |
| salto, mordida, investida, garras, ruptura, lingua, dama | Ataques por direção, defesa, esquiva, efeitos, invocação, fúria, purificação e passagem à floresta |
| lyra-derrota, novo-labirinto | Derrota e recarga, espada inicial, novo mapa, mesmo território e recorde |
| portal-retorno, bau | Retorno vivo, depósito, retirada, morte, preservação de ouro, peças antigas, recarga e falha de gravação |
| bestiario, elites, saque, inventario, conjuntos | 180 registros, sorteio, integração de equipamento, bônus e persistência |
| Testes de territórios, passos e retratos | Ataques, poses, efeitos, transformações, diálogos e portais |
| desempenho | Carga e descarte de recursos nos 20 territórios |

Os nomes correspondem aos arquivos em [tests](../tests) e aos comandos de [package.json](../package.json). Para publicar outra revisão, confira o HTML portátil e registre separadamente os testes em dispositivo físico.

## 15 · Histórico das decisões

A sequência abaixo registra as mudanças de design. Os termos antigos ainda aparecem em identificadores de código e em relatórios históricos.

| Etapa | Trabalho realizado | Resultado na versão atual |
| --- | --- | --- |
| Protótipo idle | Espadas orbitais, seleção de heróis, fusão, pets, fadas, gerentes, companheiros, invocações, cidades, artefatos e ganhos offline | O foco passou para ação manual. Os valores compatíveis de força foram reaproveitados em técnicas. |
| Primeiras criaturas | Seis evoluções de slime e uma rainha, cenário, zoom, ataques, morte, purificação e conversa | Estrutura narrativa e visual usada pelos 20 territórios. |
| Vida e dificuldade | PV de Lyra, contato com cadência por monstro, remoção da cura por abate e da imunidade geral entre golpes | Dano depende de posição, tempo e defesa. Fúria ganhou poses e ataques próprios. |
| Expansão | Aranhas, escorpiões, mariposas, salamandras, lobos, serpentes, morcegos, cervos e corvos | As primeiras dez famílias estabeleceram a progressão até o marco 500. |
| Redesenho do mapa | Antes havia 49 labirintos separados e uma arena por bloco | Um mapa contínuo por território. O perigo passa a depender do caminho até a câmara. Ouro, XP, resistência e vida foram recalibrados. |
| Segunda metade | Do Mar Suspenso ao Festival, novos obstáculos, interações e ciclos de movimento | Vinte guardiões, 120 formas comuns e continuidade até 1001. |
| Bestiário | Atributos que variavam por encontro foram substituídos por referências por forma e variante | Descobertas persistentes, registro das elites e consulta de saque por posição e raridade. |
| Equipamentos | Dez tiers, revisão da Armadura da Criação, vinte conjuntos, raridades Celestial e Cósmico | Uma mochila, oito posições, efeitos por pares e aquisição por abate. A compra de armadura saiu. |
| Migração de controle | Entrada externa e Oni do protótipo teste-lyra, substituição do ataque automático, controle fixo e depois dinâmico | Lyra, câmera ampliada, toque simultâneo, ataque direcional e menu compacto. |
| Retrato | O sprite de mapa ampliado perdeu nitidez. Uma ilustração própria o substituiu. Foi testada a sobreposição de roupas. | A sobreposição foi revertida. A imagem aprovada é fixa. |
| Risco de derrota | Primeiro saíram as peças, depois a planta passou a ser renovada | O progresso pessoal continua e a próxima tentativa começa sem o equipamento anterior. |
| Colisões | Ajuste dos pés, aproximação da parede superior, separação de corpos e navegação por largura | As filas não devem se empilhar e o perseguidor deve completar curvas sem atravessar blocos. |
| Combate em oito direções · GDD 1.1 | Técnicas de Lyra, seis evoluções e Dama dos Slimes Abissais | Os sinais de preparação permitem escolher entre reposicionamento, esquiva, defesa e interrupção. |
| Simplificação · GDD 1.2 | Retirados nível, XP, treinamento, reforço, distribuição de pontos, habilidades passivas, missões, dungeons e chaves | O protótipo intermediário de pontos por marco também foi retirado. Atributos vêm da campanha, crônica e equipamentos. |
| Retorno e baú · GDD 1.2 | Arco no início do primeiro território e cofre permanente na barraca | Equipamento guardado sobrevive. O ouro permanece protegido dentro e fora do baú. |

Os registros de vitórias do modo Auto em [Territórios](TERRITORIOS.md) são históricos. Para avaliar o equilíbrio da campanha atual, use uma partida manual, sem o equipamento de demonstração.

## 16 · Planejamento e pendências

### Situação na data desta edição

| Estado | Frente | Limite da decisão |
| --- | --- | --- |
| Entregue | Campanha até o Festival, exploração, combate manual, inventário, saque e bestiário | O gerador geral assume depois do marco 1000. Não há território temático 21 definido nesta edição. |
| Entregue | Combate em oito direções da Lyra e ataques próprios no Labirinto dos Slimes | A adaptação das criaturas dos demais territórios permanece em avaliação. |
| Pendente | Medir campanha manual completa, usabilidade em tela pequena e desempenho em celular de entrada | A cobertura automatizada não substitui essa sessão. |
| Pendente | Reavaliar dificuldade após retirar reforços e habilidades | Medir dano efetivo, tempo por combate e capacidade de avançar com equipamento de saque. A curva atual é provisória. |
| Pendente | Áudio próprio do Abismo das Vozes Roubadas | Sem data de entrega. |
| Reservado | Eclipse e Loja | O Eclipse foi adiado para uma etapa mais avançada. Não há economia de loja aprovada. |
| Em avaliação | Consumíveis, bônus temporários, rankings, configurações, códigos e transferência de progresso | Ideias sem cronograma, custos ou escopo fechados. |
| Antes de distribuição comercial | Revisar procedência e direitos dos recursos herdados | A distribuição atual é para navegador. Não há lançamento de loja confirmado. |

### Validação recomendada para a próxima revisão

Esta ordem é uma proposta de trabalho. Não representa compromisso de lançamento.

1. **Primeira sessão em celular.** Partir do acampamento, atravessar o portão, andar e atacar com dois dedos. Alternar de aplicativo durante o toque e voltar. O resultado esperado é ter os controles livres, sem golpe fantasma ou movimento preso. Testar os dois gestos a partir da guarda e verificar se um deslize rápido produz esquiva. Na câmara, conferir os avisos de ataque e a estabilidade durante as invocações.
2. **Risco e recuperação.** Voltar pelo arco com peças equipadas e soltas. Guardar a mochila, parte do ouro e uma peça em uso. Morrer, recarregar e conferir os dois saldos, a nova planta e os atributos das peças retiradas.
3. **Navegação.** Conduzir três inimigos por duas curvas em direções opostas. Testar Lyra rente às duas paredes, comum e elite em fila, salto das rãs e investidas contra para-raios e polos. Verificar se o primeiro atacante alcança Lyra e o seguinte avança quando a passagem se abre.
4. **Campanha longa.** Visitar as 20 câmaras. Concluir cada uma com o chefe derrotado antes e depois dos guardas. Reabrir a gravação no meio da purificação, no diálogo e após a autorização. Verificar todas as transições de 50 em 50 até 1000 → 1001.
5. **Equilíbrio e desempenho.** Em cada território registrar tempo até o arco, derrotas por faixa, conjunto equipado, dano, PV, peças e causa da derrota. Separar tentativas que buscam o chefe das que priorizam saque. Medir abertura, uso de memória e duração dos quadros em corredor, grupos, chefe e inventário. Registrar aparelho e navegador.
6. **Decisão posterior.** Usar as medições para decidir se o próximo ciclo precisa ajustar a dificuldade, reduzir a carga gráfica ou ampliar o conteúdo. Registrar separadamente qualquer aprovação de sistema novo.

### Manutenção do GDD

Atualize a referência da versão quando mudar uma regra. Ao mexer no saque, compare a soma das probabilidades e uma ficha real. Se uma evolução mudar, confira vida, dano, cadência, ouro e XP nas duas variantes. Um território adicional exige mapa, seis formas, chefe, quatro ataques, purificação, falas, oito itens locais, efeitos, fichas e testes de retorno e passagem para seguir o padrão atual.

**Guias de apoio** · [Lyra](LYRA.md) · [Campanha](CAMPANHA.md) · [Territórios](TERRITORIOS.md) · [Bestiário](BESTIARIO.md) · [Inventário](INVENTARIO.md) · [Conjuntos](CONJUNTOS.md) · [Desempenho](DESEMPENHO.md) · [Planejamento](PLANEJAMENTO.md)

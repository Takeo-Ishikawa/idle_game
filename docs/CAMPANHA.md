# Campanha e manutenção

O herói desfaz a corrupção que aprisionou os guardiões. Em cada encontro, a derrota da criatura revela um guardião que reconhece o herói e pede ajuda para a família. O último gesto do Senhor da Terra indica a passagem para a [Catedral dos Ventos Perdidos](CATEDRAL.md).

## Exploração e combate

- **Percurso.** `expedition` constrói um labirinto por território. `flood` calcula a distância até a câmara e a entrada fica no extremo mais distante. Veja [o mapa e as curvas de dificuldade](TERRITORIOS.md).
- **Leitura do mapa.** A névoa cobre áreas inexploradas. O minimapa abre o mapa panorâmico. Arrastar reposiciona a visão, e os controles de zoom ou gesto de pinça alteram a escala. O mapa ampliado pausa a ação. `drawActors` ordena os personagens das áreas temáticas pelo contato com o chão. O herói pode passar por trás dos chefes.
- **Vida.** `maxLife` aplica o bônus do equipamento à base `100 + 5 × (nível − 1) + 10 × Vida máxima`. A habilidade ocupa o índice 8. Ganhar capacidade preserva a proporção de PV. Abates não curam. Os ataques têm recarga individual, sem imunidade geral após um golpe. Dois inimigos podem causar dano no mesmo instante. A entrada e o retorno após derrota têm uma breve proteção.
- **Contato.** `stepContact` exige alcance e linha de visão. A preparação inicial dura 30% do intervalo nos corredores temáticos, 35% na câmara e 45% fora deles. Sair do alcance interrompe essa preparação. A cadência dos chefes passa de 2 para 1,9 s com metade da vida. As magias têm temporizadores próprios. A teia reduz o movimento e o veneno causa dano periódico.
- **Derrota de Lyra.** O golpe fatal remove as peças e os fragmentos antes de salvar. Depois de três segundos, a campanha gera outro mapa do território e volta ao acampamento. O retorno por marco fica disponível no seletor de teste. [Controles, colisões e tentativa seguinte](LYRA.md).
- **Saída.** O arco dá acesso imediato à câmara, mesmo com inimigos vivos nos corredores. Nas câmaras, `rewardKill` encerra os ataques do chefe. `audienceStep` aguarda o tempo da purificação e a eliminação dos guardas. O diálogo tem três falas. Toque para avançar. `advanceAudience` só concede passagem ao concluir a última. Então `portalOpen` permite seguir.

## Evoluções e territórios

Cada família tem seis estágios comuns e uma sétima forma soberana. As antigas faixas de andares identificam a posição no território. Cada faixa de perigo determina a evolução dos monstros locais. As câmaras são abertas e começam com oito guardas ao redor do chefe.

| Slimes | Forma predominante | Aranhas | Forma predominante | Escorpiões | Forma predominante |
| --- | --- | --- | --- | --- | --- |
| 1–8 | I | 51–58 | Filhotes | 101–108 | Areias |
| 9–16 | II | 59–66 | Tecelãs | 109–116 | Pinças de Cobre |
| 17–24 | III | 67–74 | Venenosas | 117–124 | Ferrões de Jade |
| 25–32 | IV | 75–82 | Caçadoras | 125–132 | Couraças de Osso |
| 33–40 | V | 83–90 | Couraçadas | 133–140 | Obsidiana |
| 41–49 | VI | 91–99 | Devoradoras | 141–149 | Guarda Real |

### Andar 50 · Dama Abissal

O Berçário de Musgo dá lugar às Galerias Fósseis no 17 e ao Abismo de Âmbar no 33. A Dama gigante ocupa o trono entre slimes do primeiro estágio. Expressões e poses sinalizam a fúria a partir de metade da vida. A forma purificada é a Dama das Águas.

| Golpe | Resposta |
| --- | --- |
| Chamado da ninhada | Abra espaço para enfrentar os reforços de diferentes estágios. |
| Poços abissais | Saia das áreas marcadas. |
| Fenda do eclipse | Evite as faixas que atravessam a arena. |
| Maré de âmbar | Afaste-se do centro. |

### Andar 100 · Matriarca das Teias

A Floresta Sepultada usa solo orgânico, raízes e teias. Tecelãs prendem o herói e Venenosas aplicam toxina. A Matriarca combina perseguição, salto e controle do espaço. A transformação passa por um casulo e revela a Dama das Florestas, com vestes de seda e expressão de preocupação pelos irmãos.

| Golpe | Resposta |
| --- | --- |
| Bote | Saia da sombra do salto. |
| Fio de captura | Corra para romper o fio antes do bote. |
| Marcha da cria | Atravesse a brecha na fileira. |
| Presas tóxicas | Mude de direção entre rajadas. |

### Andar 150 · Rei Escorpião

O Sepulcro do Sol usa arenito, obsidiana, ouro e jade. As Couraças de Osso ganham 18% de vida. Ferrões de Jade e Guarda Real aplicam veneno. O Rei mantém o torso humano, pinças douradas e ferrão de jade. Cada golpe tem poses e efeitos próprios. Ao entrar em fúria, ele começa pela Ruptura solar, reduz o descanso entre golpes e acrescenta uma ferroada à sequência.

| Golpe | Preparação | Dano direto por acerto | Resposta |
| --- | --- | --- | --- |
| Ferrão de jade | 0,96 s | 23 e veneno | Mantenha-se em movimento entre os três alvos sucessivos, quatro na fúria. |
| Pinças de ouro | 1,55 s | 52 | Escape pela lateral da zona de esmagamento. |
| Sob a areia | 2,35 s | 56 | Saia do rastro depois que o destino for fixado. |
| Ruptura solar | 1,95 s | 48 | Entre na área segura junto ao Rei ou saia do anel. |

![Doze poses do Rei no piso do Sepulcro do Sol](rei-escorpiao.webp)

O atlas [earthCycle.webp](../assets/campanha/earthCycle.webp) tem 4 colunas e 3 linhas de 288 × 288 pixels em ordem de leitura. Os [PNGs e dados de animação](../arte/rei-escorpiao) usam numeração a partir de zero. A base de cada quadro em `earthFeet` mantém a figura apoiada no chão.

| Quadros | Início | Ação |
| --- | --- | --- |
| 00–02 | 0 s | O Rei recua, segura o peito e cai. |
| 03–05 | 1,03 s | A carapaça fecha e forma o casulo de obsidiana. |
| 06–07 | 2,38 s | A fissura de jade se abre e expõe a forma humana. |
| 08–10 | 3,31 s | O Senhor da Terra se ajoelha, levanta e agradece com a mão no peito. |
| 11 | Terceira fala | Estende o braço. O portal permanece fechado até a confirmação. |

A animação inicial dura 4,8 s. O quadro 10 espera pelo diálogo. A duração total depende da leitura e da presença de guardas. As falas ficam em `waterLines`, `forestLines`, `earthLines` e `windLines`.

### Andar 200 · Imperatriz das Mariposas

A [Catedral dos Ventos Perdidos](CATEDRAL.md) ocupa os andares 151 a 200. O herói cruza o Claustro das Plumas, as Galerias dos Lamentos e o Santuário dos Céus Mortos até o altar da Catedral do Último Suspiro. A Imperatriz domina vento, pó, almas e sinos. Livre do casulo, a Dama dos Ventos indica o caminho ao próximo irmão. O portal leva às Galerias de Cinza.

### Andar 250 · Soberano da Forja

A [Forja do Coração Adormecido](FORJA.md) ocupa os andares 201 a 250. As salamandras ensinam a reconhecer as brasas e a escória. Na Grande Bigorna, o metal solidificado protege do sopro até que o martelo destrua a cobertura. O Senhor das Chamas revela a origem das correntes. A chama que ele entrega ao herói permite despistar os lobos.

### Andar 300 · Loba do Inverno

O [Vale dos Uivos Silenciosos](VALE.md) ocupa os andares 251 a 300. No Espelho da Aurora, a Loba convoca a alcateia, atravessa o gelo e cobre a arena de neve. A Dama da Aurora revela que o responsável pelas correntes usava um rosto familiar, mas não tinha reflexo. O portal leva ao Átrio das Máscaras.

### Andar 350 · Basilisco das Mil Faces

No [Palácio das Mil Faces](PALACIO.md), o herói distingue o Basilisco de suas cópias pelas ondas na água. O Senhor dos Espelhos revela que o ladrão roubou o reflexo de um dos guardiões. O portal leva às Pontes de Calcário.

### Andar 400 · Rainha dos Ecos

No [Abismo das Vozes Roubadas](ABISMO.md), o herói segue uma voz familiar até o Anfiteatro do Abismo. A Rainha usa ondas de retorno e uma revoada que repete o trajeto do jogador. Após a purificação, a Dama da Harmonia revela que conseguiu esconder a lembrança do dia da separação. O portal leva aos Pomares de Alabastro.

### Andar 450 · Rei dos Galhos Brancos

No [Jardim das Memórias Petrificadas](JARDIM.md), conduza as investidas dos cervos contra as estátuas para abrir atalhos. Na clareira, cada estátua quebrada revela um detalhe da última reunião da família. O Senhor da Memória oferece uma semente e pede ao herói que procure o nome esquecido. A semente germina na lombada de um livro no andar 451.

### Andar 500 · Arquivista das Asas Negras

No [Arquivo dos Nomes Apagados](ARQUIVO.md), as espadas podem cortar a tinta fresca dos corvos. Na Câmara do Décimo Nome, interromper a Rasura Real revela uma frase aos poucos. A Dama da Palavra entrega uma pena dourada e autoriza a passagem após a terceira fala. A pena revela o nome do navio no marco 501.

### Marco 550 · Faroleiro das Almas

No [Mar Suspenso dos Náufragos](MAR.md), as lâminas acendem lanternas para atrair as águas-vivas. No Farol Invertido, a mesma ação desvia o Facho das Almas e expõe o núcleo do chefe. Depois da purificação e da conversa com o Senhor das Marés, o portal leva à Cidade das Casas Errantes no marco 551.

### Marco 600 · Rainha das Casas Errantes

Na [Cidade das Casas Errantes](CIDADE.md), o herói usa carapaças para deter investidas. No Paço das Cem Portas, os bloqueios expõem a Rainha. A Queda das Torres cria novas coberturas. A Senhora do Abrigo libera a passagem para o [Deserto dos Passos Ocultos](DESERTO.md) no marco 601.

### Marco 650 · Leviatã de Porcelana

Os mosaicos abafam os passos e os tambores atraem os vermes. No Poço do Primeiro Passo, acerte um tambor para desviar a Procissão e expor o Leviatã. Após a purificação, o Senhor dos Caminhos libera a passagem aos [Arrozais da Lua Partida](JADE.md) no marco 651.

### Marco 700 · Imperatriz das Foices de Jade

Observe os reflexos na água para antecipar os golpes. No Santuário da Lua Partida, esquivar do último corte abre a guarda da Imperatriz por 1,34 s. A Senhora das Colheitas entrega sementes ao herói na despedida. O portal leva à Estepe no marco 701.

### Marco 750 · Patriarca dos Chifres de Cobre

No Altar da Primeira Chuva, fique entre o Patriarca e o para-raios azul. Saia de lado quando ele abaixar os chifres. Ao acertar a torre, ele recebe dano dobrado por três segundos. Após a derrota dos guardas e a transformação, ouça o Senhor das Chuvas para seguir ao marco 751. Veja os [golpes e a transformação](ESTEPE.md).

### Marco 800 · Rainha da Garganta de Âmbar

Na Praça do Sino Mudo, use as raízes para resistir à atração do canto. Durante o Coro dos Submersos, aproxime as espadas do sino em até 4,2 s. O acerto interrompe a descarga e deixa a Rainha vulnerável por 3,2 s. Derrote os guardas e conclua a conversa com a Senhora das Nascentes para abrir o portal ao marco 801.

Veja [marés, ataques e purificação](MANGUE.md) e [movimento dos monstros dos territórios anteriores](MOVIMENTOS.md).

### Marco 850 · Rei da Couraça Magnética

Nas [Minas da Bússola Partida](MINAS.md), as investidas dos Tatus de Magnetita quebram barricadas e abrem atalhos permanentes na expedição. O caminho até a câmara está livre desde o início.

Na Câmara do Norte Perdido, alinhe a Avalanche de Ferro com o pilar de sinal oposto e saia da trajetória. A colisão deixa o Rei vulnerável por 3,4 s. Veja os [quatro golpes e seus efeitos](COURACA.md). A purificação dura 4,8 s. Derrote os guardas e conclua a conversa com o Senhor do Norte para seguir ao marco 851.

### Marco 900 · Rainha dos Mil Olhos

No [Observatório do Céu Invertido](OBSERVATORIO.md), use os telescópios para interromper a mira das Corujas de Prata. Na Câmara do Firmamento, observe o reflexo no piso e a bússola para distinguir a Rainha das cópias. Quando as ilusões explodirem, aproveite os 2,4 segundos de vulnerabilidade.

Na derrota, as asas se fecham e as penas se tornam estrelas. A Senhora das Constelações reconhece a bússola do Senhor do Norte. Depois da purificação e da derrota dos guardas, conclua as três falas para avançar ao marco 901.

### Marco 950 · Rei dos Instantes Perdidos

Na [Cidade das Horas Suspensas](HORAS.md), as esferas voltam pelo caminho de ida. Atraia os escaravelhos para o rastro antes da volta para romper a couraça deles. Na Torre da Hora Morta, alinhe o Rei, o pêndulo e o herói durante Retrocesso. Uma esfera que acerte o pêndulo na volta deixa o Rei vulnerável por 3,2 segundos.

Quando o relógio se parte, o Senhor das Horas recupera a forma humana e a chuva volta a cair. Elimine os guardas e conclua o diálogo para liberar o marco 951.

### Marco 1000 · Imperatriz das Nove Caudas

No [Festival das Lanternas Afogadas](FESTIVAL.md), cada raposa derrotada fornece uma chama, até o limite de três. Leve as chamas aos altares para abrir passarelas ou guarde-as para o santuário. Cada altar aceso na arena liberta três caudas e enfraquece a Imperatriz.

A máscara se parte e nove luzes sobem durante a purificação. Depois de derrotar os guardas, ouça a Senhora das Travessias para seguir ao marco 1001.

## Onde alterar

| Sistema | Funções em index.html | Atlas em assets/campanha |
| --- | --- | --- |
| Andares, colisão e câmera | `mazePlan`, `generate`, `throneRoom`, `setSlimes`, `cameraView`, `drawChart` | `denProps`, `groveSheet`, `soil`, `templeSheet` |
| Slimes | `stepQueen`, `slimeArt` | `slimeAtlas`, `queenAtlas`, `castSheet`, `effectSheet`, `furySheet`, `deathAtlas`, `pureAtlas` |
| Aranhas | `paintGrove`, `metamorphosis` e `forestSpells` | `spiderSheet`, `matSheet`, `huntSheet`, `huntFx`, `leapSheet`, `cycle`, `silkLady` |
| Escorpiões | `stepSandKing`, `sandDanger`, `sandEvade`, `scorpionArt`, `drawEarthReturn` | `scorpSheet`, `kingSheet`, `sandPoses`, `sandEffects`, `earthCycle` |
| Mariposas | `paintCathedral`, `mothArt`, `stepWind`, `windEvade`, `paintWind`, `windRebirth` | `cathedral`, `moths`, `empress`, `empressCasts`, `empressFx`, `windCycle` |
| Salamandras | `paintFoundry`, `stepForge`, `forgeEvade`, `forgeFX`, `drawForgeReturn` | `newts`, `kiln`, `lord`, `forgePoses`, `forgeEffects`, `rebirthForge` |
| Lobos | `winterMap`, `snowTrail`, `packMove`, `stepIce`, `evadeIce`, `drawWolfCast`, `drawAuroraReturn` | `wolfSheet`, `iceQueen`, `winterProps`, `wolfPoses`, `wolfFx`, `auroraReturn` |
| Serpentes | `paintPalace`, `stalkGlass`, `stepGlass`, `dodgeGlass`, `glassMagic`, `drawGlassReturn` | `vipers`, `palaceArt`, `basilisk`, `maskPoses`, `maskFx`, `glassReturn` |
| Morcegos | `paintAbyss`, `batCalls`, `stepEcho`, `dodgeEcho`, `echoMagic`, `drawHarmony` | `batSheet`, `caveArt`, `echoQueen`, `echoPoses`, `echoFx`, `harmonySheet` |
| Cervos | `ivoryMap`, `paintGarden`, `deerRush`, `breakIvory`, `stepStag`, `stagSpell`, `drawMemory` | `deerSheet`, `gardenArt`, `stagKing`, `stagPoses`, `stagFx`, `memorySheet` |
| Corvos | `paintArchive`, `crowScripts`, `advanceInk`, `followInk`, `stepArchive`, `dodgeArchive`, `archiveFloor`, `drawWord` | `crowSheet`, `archivist`, `libraryArt`, `inkPoses`, `inkFx`, `wordSheet` |
| Águas-vivas | `paintSea`, `turnTide`, `beacon`, `seaRisk`, `keeperPhase`, `tideRebirth` | `seaSheet`, `keeperPoses`, `keeperMagic`, `tideReturn` |
| Ermitões | `cityFloor`, `march`, `palaceQueen`, `palacePhase`, `refugeFrame` | `houses`, `hermits`, `queenGestures`, `queenEffects`, `refugeAtlas` |
| Vermes | `duneFloor`, `vibration`, `leviathan`, `leviathanFrame`, `drawRoadReturn` | `wormArt`, `ruins`, `leviathanPoses`, `leviathanEffects`, `roadAtlas` |
| Louva-a-Deus de Jade | `riceFloor`, `riceAmbush`, `empressJade`, `jadeFrame`, `harvestFrame` | `jadeSheet`, `riceSheet`, `jadeGestures`, `jadeEffects`, `harvestAtlas` |
| Bisões da Tempestade | `steppeFloor`, `stampede`, `patriarch`, `copperFrame`, `rainFrame` | `bisonAtlas`, `steppeAtlas`, `copperPoses`, `copperEffects`, `rainAtlas` |
| Corujas de Prata | `owlActor`, `skyFight`, `eyePose`, `skyFX`, `drawStarReturn` | `corujas`, `vigilia`, `ceu`, `firmamento`, `olhos-gestos`, `olhos-efeitos`, `constelacoes` |
| Escaravelhos do Tempo | `hourStep`, `hourFight`, `tempoPose`, `hourFX`, `drawHourReturn` | `escaravelhos`, `relogios`, `instantes`, `tempo-gestos`, `tempo-efeitos`, `senhor-horas` |
| Raposas de Fogo-Fátuo | `foxStep`, `foxFight`, `foxPose`, `foxFX`, `drawFoxReturn` | `raposas`, `matsuri`, `travessias`, `caudas-gestos`, `caudas-efeitos`, `dama-travessias` |

## Persistência e testes

O formato 18 mantém a progressão compatível e lê as antigas posições das espadas como técnicas. A versão 16 fortalece os monstros da versão 15, que introduziu as recompensas por faixa nos territórios da versão 14. A versão 13 adiciona a nona habilidade e os PV. `readScene` assume 19 × 13 para partidas antigas sem dimensões. `restoreGame` recupera também o mapa de origem em uma dungeon. Em andares de chefe antigos sem câmara, a retomada começa na entrada da nova arena. Não altere o prefixo do salvamento entre builds. Na demonstração, Gerar mapa reinicia só a expedição de teste.

Execute `npm install` e `npm test` na raiz. As simulações usam Node, Canvas e uma interface simplificada. Elas cobrem progressão, dungeons, câmera, migrações, 400 mapas dos 20 territórios, recompensas, pontos de retorno, entrada livre e 5.010 mapas do gerador geral, cadência de dano, purificações, isolamento da demonstração, retomada durante a transformação e simulações de combate do Rei Escorpião, da Imperatriz, do Soberano, da Loba, do Basilisco, da Rainha dos Ecos, do Rei dos Galhos Brancos e da Arquivista a 30 e 60 atualizações por segundo. O teste do Farol verifica a passagem do Arquivo ao cais, o desvio do facho, os quatro golpes, os 12 quadros, a retomada e a saída no 551. O teste da Cidade cobre a durabilidade dos abrigos, os quatro ataques, a fúria, a transformação e o portal no 601. O teste do Deserto verifica os dois pisos, a distração por tambores, os ataques em fúria, a recarga durante a purificação e a saída para o 651. O teste dos Arrozais verifica os reflexos, a esquiva, a fúria, os 12 quadros da transformação, a retomada e a saída para o 701. O teste da Estepe cobre a sobrecarga, os golpes em fúria, a recarga durante o renascimento e a saída no 751. O teste do Manguezal cobre os atalhos de maré, o sino, a purificação e o portal no 801. Os testes das Minas verificam barricadas, golpes, fúria, retomada da purificação e portal no 851. Os testes anteriores de movimento cobrem 102 formas comuns. O teste do Observatório verifica os seis voos, a cobertura, os quatro ataques, a fúria, as 12 poses da purificação, a recarga e o portal no 901. O teste da Cidade das Horas verifica seis ciclos de movimento, reversão, pêndulo, ataques, fúria, recarga, chuva, purificação e saída para o 951. O teste do Festival verifica as passarelas, os altares, os quatro golpes, as 12 poses de ataque e as 12 de purificação, a recarga e a passagem ao 1001. Para inspeção visual, use `npm run demo -- laminas-desafio.html` e compare **Entrada**, **Perto da câmara** e **Chefe** em cada capítulo. Confira a [validação manual](PLANEJAMENTO.md).

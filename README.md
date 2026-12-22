# Lâminas do Labirinto

RPG idle de exploração com espadas orbitais. Os primeiros 1000 andares são marcos em vinte labirintos contínuos de 81 × 61 células. O herói explora os corredores e liberta vinte guardiões da mesma família. A campanha continua com labirintos procedurais depois do Festival das Lanternas Afogadas.

| Marcos | Território | Guardião | Forma purificada |
| --- | --- | --- | --- |
| 1–50 | Labirinto dos Slimes | Dama Abissal | Dama das Águas |
| 51–100 | Floresta Sepultada | Matriarca das Teias | Dama das Florestas |
| 101–150 | Sepulcro do Sol | Rei Escorpião | Senhor da Terra |
| 151–200 | [Catedral dos Ventos Perdidos](docs/CATEDRAL.md) | Imperatriz das Mariposas | Dama dos Ventos |
| 201–250 | [Forja do Coração Adormecido](docs/FORJA.md) | Soberano da Forja | Senhor das Chamas |
| 251–300 | [Vale dos Uivos Silenciosos](docs/VALE.md) | Loba do Inverno | Dama da Aurora |
| 301–350 | [Palácio das Mil Faces](docs/PALACIO.md) | Basilisco das Mil Faces | Senhor dos Espelhos |
| 351–400 | [Abismo das Vozes Roubadas](docs/ABISMO.md) | Rainha dos Ecos | Dama da Harmonia |
| 401–450 | [Jardim das Memórias Petrificadas](docs/JARDIM.md) | Rei dos Galhos Brancos | Senhor da Memória |
| 451–500 | [Arquivo dos Nomes Apagados](docs/ARQUIVO.md) | Arquivista das Asas Negras | Dama da Palavra |
| 501–550 | [Mar Suspenso dos Náufragos](docs/MAR.md) | Faroleiro das Almas | Senhor das Marés |
| 551–600 | [Cidade das Casas Errantes](docs/CIDADE.md) | Rainha das Casas Errantes | Senhora do Abrigo |
| 601–650 | [Deserto dos Passos Ocultos](docs/DESERTO.md) | Leviatã de Porcelana | Senhor dos Caminhos |
| 651–700 | [Arrozais da Lua Partida](docs/JADE.md) | Imperatriz das Foices de Jade | Senhora das Colheitas |
| 701–750 | [Estepe dos Trovões Acorrentados](docs/ESTEPE.md) | Patriarca dos Chifres de Cobre | Senhor das Chuvas |
| 751–800 | [Manguezal dos Sinos Submersos](docs/MANGUE.md) | Rainha da Garganta de Âmbar | Senhora das Nascentes |
| 801–850 | [Minas da Bússola Partida](docs/MINAS.md) | Rei da Couraça Magnética | Senhor do Norte |
| 851–900 | [Observatório do Céu Invertido](docs/OBSERVATORIO.md) | Rainha dos Mil Olhos | Senhora das Constelações |
| 901–950 | [Cidade das Horas Suspensas](docs/HORAS.md) | Rei dos Instantes Perdidos | Senhor das Horas |
| 951–1000 | [Festival das Lanternas Afogadas](docs/FESTIVAL.md) | Imperatriz das Nove Caudas | Senhora das Travessias |

[Campanha, combate e animações](docs/CAMPANHA.md) · [Planejamento e pendências](docs/PLANEJAMENTO.md) · [Quadros do Rei](arte/rei-escorpiao)

![A Imperatriz das Nove Caudas renasce como Senhora das Travessias](assets/campanha/dama-travessias.webp)

As 120 formas comuns dos 20 territórios têm três poses de movimento cada. Veja os [ciclos dos territórios 1 a 15](docs/MOVIMENTOS.md), os [saltos das Rãs de Âmbar](docs/MANGUE.md#movimento-dos-seis-monstros), as [investidas dos Tatus de Magnetita](docs/MINAS.md), os [voos das Corujas de Prata](docs/OBSERVATORIO.md), os [Escaravelhos do Tempo](docs/HORAS.md) e as [Raposas de Fogo-Fátuo](docs/FESTIVAL.md). Para gerar uma versão portátil com o seletor de territórios, use `node tools/demo-movimentos.cjs laminas-movimentos.html`.

## Como jogar e testar

Abra `index.html` mantendo a pasta `assets` ao lado. Para usar sempre a mesma origem de salvamento, execute `python -m http.server 8000` na raiz e abra [a campanha](http://localhost:8000/).

Para testar a Imperatriz das Nove Caudas diretamente, abra [o seletor de mapas](http://localhost:8000/?teste=1), escolha **20 · Chefe**, clique em **Gerar mapa** e ative **Auto** ou jogue manualmente. Gerar um mapa reinicia a expedição de teste e fornece nível e espadas de demonstração. A campanha usa `laminas.save` e os testes usam `teste-territorios.save`. Se trocar de navegador, porta ou aparelho, o progresso local não é transferido.

Com Node.js, execute `npm run demo -- laminas-desafio.html` para produzir `laminas-desafio.html`. Esse arquivo incorpora as imagens e abre no modo de teste sem servidor. Para publicar mudanças no jogo, edite a fonte e os recursos separados.

Para abrir diretamente a câmara da Imperatriz na primeira execução, gere a versão portátil com `node tools/demo-colheitas.cjs laminas-colheitas.html`. Essa demonstração usa `teste-colheitas.save`.

## Estado atual

- Use WASD, setas ou toque. Procure o arco dourado. Basta alcançá-lo para entrar na câmara. Auto segue a rota até o arco e pode parar para atacar. Dentro da câmara, derrote o chefe e os demais inimigos e conclua o diálogo para liberar o portal. Os baús continuam desativados.
- Fora das vinte famílias temáticas, os monstros usam 40 animações de quatro quadros a 6 fps e uma animação de derrota de nove quadros a 14 fps. Os tipos 1 a 26 são comuns, 27 a 35 são especiais e 36 a 40 identificam as dungeons e incursões de sorte. A aparência fica no campo opcional `monsterType` de cada inimigo.
- A câmera segue o herói com zoom fixo de 2× em labirintos e câmaras de chefes. As dungeons de recursos mostram a sala inteira. Abra o minimapa para mover a visão panorâmica, ampliar e identificar herói, inimigos e saída nas áreas reveladas.
- Interface para celular com navegação fixa e atalhos no Menu superior.
- O maior andar alcançado libera o Pet no 3, a invocação e o aprimoramento de heróis no 7 e a Cidade no 15. As liberações permanecem após renascer ou iniciar outra expedição. Maçãs e rubis acumulam desde o início. Antes do andar 3, o pet não acompanha o personagem nem concede bônus.
- Em Heróis, invoque 1 por 10 rubis ou 5 por 45. Cada sorteio entrega de 1 a 10 fragmentos de um dos 49 personagens, com chances iguais e repetições. Ao juntar 50 do mesmo herói, ele é liberado automaticamente e o excedente fica disponível. Toque no retrato para gastar 50 fragmentos por aprimoramento e ganhar 10% de dano por nível adicional enquanto o herói estiver ativo. Cada novo herói soma 5% ao bônus de dano da coleção. A coleção persiste no renascimento. O primeiro personagem é gratuito e partidas antigas também mantêm o personagem ativo, os rubis e os bônus anteriores. Os desbloqueios anteriores permanecem disponíveis.
- Toque no retrato na aba Heróis ou em Menu → Personagens para ver a caminhada e usar um herói desbloqueado. A escolha fica em `heroSkin` e a coleção em `ownedHeroes`. Todos ficam de frente ao parar, independentemente da direção anterior. A Maga Astral ocupa a posição 49. A caminhada acompanha oito direções. A Maga usa 21 quadros de 160 × 160 e aparece 50% maior, mantendo a colisão e o alcance das espadas.
- O herói começa com 100 PV, ganha 5 por nível adicional e 10 por ponto em Vida máxima. Os inimigos atacam em ritmos próprios. Ao cair, o herói retorna em três segundos ao último marco de perigo alcançado ou à entrada da câmara. A barra dos inimigos soma os PV restantes.
- Oito slots orbitais e 24 espaços no inventário. Selecione origem e destino para equipar, trocar ou fundir duas espadas iguais no inventário. Cada posição orbital tem seu próprio nível de melhoria.
- A forja ajusta todas as espadas equipadas e guardadas pela variação do nível de geração. Fusões, bônus de sorte e melhorias de posição são preservados. Redistribuir pontos remove das espadas a parte concedida pela habilidade. Partidas anteriores mantêm os níveis salvos até a próxima mudança de forja.
- Nove skills passivas com compras em lote, XP e redistribuição. Pet com 36 formas, maçãs, evolução e combate.
- Cinco dungeons em sala aberta. Ouro e XP têm 50 inimigos, Gemas tem 10 e Pet e Rubis têm 20. Todos aparecem na entrada. A saída retorna ao andar original.
- Dez missões de progresso cumulativo com recompensa manual em gemas ou rubis.
- Seis artefatos permanentes. A partir do andar 50, o renascimento concede barras antigas e retorna à metade do andar, preservando os equipamentos e a progressão do personagem.
- Salvamento automático no navegador. A expedição retoma o mapa, a posição, o equipamento e o progresso, inclusive dentro de uma dungeon. A primeira abertura migra pets, bônus das antigas fadas, dungeons, artefatos e barras da versão anterior.
- Ganhos offline são exibidos no retorno ao jogo e ficam disponíveis até a coleta manual.
- Equipamentos desbloqueiam no andar 10. Capacete, armadura e calçado podem completar conjuntos de dano, ouro e XP.
- Marcos e títulos usam recordes da conta e concedem gemas e bônus permanentes.
- A Cidade abre no andar 15 e reúne biblioteca, mina, elfos e mercado. A forja abre no andar 30.
- Trevos desbloqueiam efeitos de sorte para incursões, compras de espadas e conclusão de andares.
- Gerente de renascimento e companheiros são desbloqueados pelo recorde de andar 50.
- A aba Loja é um espaço reservado. A entrega atual é HTML para navegador.

## Arquivos e sprites

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Fonte executável atual. HTML e CSS da interface, lógica de jogo em JavaScript e renderização em Canvas. |
| `assets/campanha/` | Atlas de atores, ambientes, golpes, mortes e formas purificadas. |
| `arte/rei-escorpiao/` | Doze PNGs individuais e dados de animação do Senhor da Terra. |
| `tools/demo.cjs` | Montagem da demonstração portátil com imagens embutidas. |
| `assets/espadas-do-apk.zip` | Folha original de espadas e 806 quadros PNG de 32 × 32 na ordem do atlas. |
| `assets/personagens-pets-fadas.zip` | 48 visuais jogáveis, caminhada e ataque de 36 pets, 24 cartas de fadas, miniaturas e cartas de pets. O manifesto animacoes.json contém ordem dos quadros, origens e tempos relativos. |
| `assets/cidade-subterranea.webp` | Panorama original usado na Cidade e nas entradas dos cinco locais. |
| `tests/` | Simulações do jogo com Canvas e DOM simplificado para verificar regras, progressão e dungeons. |

Os sprites dos dois pacotes foram extraídos do APK de referência Idle Sword Master. As fadas ficam arquivadas no pacote. Antes de uma distribuição comercial, revisar a licença dos materiais herdados e substituir os que precisarem de arte própria.

## Sistemas implementados

1. **Salvar e retomar a expedição (concluído).** A chave `laminas.save` reúne o estado da partida em um salvamento versionado. Passagem pelo portal, abates e recompensas, entrada e saída de dungeons e renascimento são gravados junto com o estado que originou a mudança. Os testes simulam fechar e reabrir o jogo, migrar os dados antigos e retomar a dungeon.
2. **Melhorias nos oito slots (concluído).** Em Espadas, abra Melhorar slots. O nível é próprio de cada posição, mesmo quando ela está vazia. Cada melhoria custa 40 vezes o nível atual em ouro e soma 10 pontos percentuais ao bônus de dano da espada equipada. Os níveis vão de 1 a 100 e permanecem no salvamento, no renascimento e em novas expedições.
3. **Missões com coleta (concluído).** O botão Missões mostra as recompensas disponíveis. Cada meta acompanha abates, fusões, formas do pet, o maior andar ou vitórias em dungeons. A recompensa e o registro de coleta são gravados juntos. Os salvamentos anteriores preservam os abates da expedição atual e aproveitam os registros existentes de pet, andares e dungeons. A contagem de fusões começa com esta atualização.
4. **Ganhos offline (concluído).** Ao voltar, o painel mostra os minutos acumulados e as recompensas em ouro, XP, maçãs, gemas e rubis. A contagem começa na primeira abertura desta versão e acumula até oito horas por coleta. Por minuto são ganhos 4 + andar em ouro e 2 + metade do andar arredondada para baixo em XP, com o valor do andar limitado a 100 para esse cálculo. Cada 5, 20 e 30 minutos gera uma maçã, um rubi e uma gema, respectivamente. O botão Depois guarda o saldo no salvamento.
5. **Automação de espadas.** Os controles Auto-invocar e Auto-fusão permitem gastar ouro e combinar espadas iguais do inventário. A escolha de herói fica no menu de personagens.
6. **Equipamentos e desmontagem (concluído).** Em Espadas, abra Equipamentos após alcançar o andar 10. As três primeiras invocações são grátis e dão uma peça para cada posição. As seguintes custam 10 gemas. Há quatro raridades e três conjuntos. As peças podem ser melhoradas até o nível 100 com fragmentos. Desmontar devolve os fragmentos investidos e concede fragmentos de acordo com a raridade. Peças, posições equipadas e fragmentos permanecem no renascimento e em novas expedições.
7. **Marcos e títulos (concluído).** Abra Marcos e títulos no Menu superior. Os marcos acompanham maior andar, recorde de nível do herói, dungeons concluídas e melhor espada obtida por compra ou fusão. Cada trilha tem três metas com resgate manual de gemas e bônus permanentes. Os seis títulos exigem simultaneamente um recorde de andar e de espada. Os dois recordes e o título sobrevivem a novas expedições. Ao migrar um salvamento antigo, o registro de espada começa na melhor peça do inventário ou dos slots orbitais, e o recorde de nível começa no nível atual do herói.
8. **Cidade (concluído).** Abra Cidade no Menu superior. Minere com as dez picaretas iniciais, adquiridas depois no mercado ou nos ganhos offline desde o desbloqueio. Os topázios invocam relíquias permanentes da biblioteca e as esmeraldas melhoram as bênçãos dos elfos. O mercado troca gemas comuns e gemas de mercado por recursos. Do andar 30 em diante, a forja consome fragmentos de equipamento para temperar o escudo e reforçar conjuntos. Falhas rendem brasas para melhorar ou sortear posições do escudo.
9. **Trevos e drops de sorte (concluído).** Abra Trevos no Menu superior. O primeiro trevo vem ao alcançar o andar 15 e os seguintes a cada cinco novos andares de recorde, inclusive para salvamentos anteriores. Distribua os trevos entre incursões (até 4 ativações por dia), espadas compradas com cinco níveis extras (até 50 por dia) e achados no portal (1 por dia). Cada trevo acrescenta 3, 5 ou 4 pontos percentuais de chance, respectivamente, até 60%. É possível redistribuir os trevos uma vez por dia. Os limites viram com a data local e continuam contando após a redistribuição.
10. **Gerente e companheiros (concluído).** Abra Gerente e companheiros no Menu superior após alcançar o andar 50. O gerente renasce no andar equivalente a 80% do recorde, limitado aos andares 50 a 200. Cada renascimento preserva a progressão, devolve o jogador à metade do andar e concede barras antigas, 10 fragmentos, 2 picaretas, 10 pergaminhos e 1 XP do gerente. O nível inicial permite 10 renascimentos diários e 2 consecutivos por ativação. Cada nível acrescenta 2 ao limite diário e 1 ao consecutivo.
11. **Progressão dos companheiros.** Os oito companheiros são liberados em ordem com pergaminhos. O bônus passivo vale desde o desbloqueio. Cada equipado recebe 1 XP por abate, inclusive em dungeons, e o próximo nível pede 20 vezes o nível atual em XP. Gemas abrem até quatro vagas, e pergaminhos elevam o teto de nível inicial de 100. Os companheiros constituem um sistema próprio além do pet.

### Pontos de entrada

No HTML, procure `start` e `enterFloor` para inicialização, `update` para a simulação, `render` para o desenho e `switchTab` para navegação. Cada painel tem funções próprias, como `buildSkills`, `buildPets`, `buildHeroes`, `buildRaids` e `buildRelics`. A exploração e as dungeons compartilham o combate, mas a dungeon usa uma sala aberta e guarda o estado de origem.

### Verificação

Com Node.js 22 ou superior, execute `npm install` e `npm test`. Para mudanças de interface, teste também no navegador em largura de celular. Confira movimentação por toque, oito espadas equipadas, compra e fusão, invocações de fragmentos, desbloqueio e aprimoramento, seleção após a revelação, saída da dungeon e confirmação ou cancelamento do renascimento.

## Progressão dos labirintos

A distância pelo caminho até a câmara define seis faixas de perigo. Avançar pelos 49 marcos libera os mesmos recursos dos antigos andares. Voltar a uma área mais fácil mantém o progresso. O 50º marco de cada território corresponde à câmara.

Veja [Territórios e dificuldade](docs/TERRITORIOS.md) para consultar vida, dano, recompensas e resultados do Auto. O [guia da campanha](docs/CAMPANHA.md) descreve os vinte encontros. A partir do 1001, o gerador geral volta a criar andares independentes com saída após a eliminação dos inimigos.

O salvamento da campanha usa a versão 16. Ao retomar uma expedição antiga, termine o mapa em andamento para entrar na nova geração. Nas partidas com territórios já existentes, a migração preserva abates e a fração de vida restante dos inimigos.

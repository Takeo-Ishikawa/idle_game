# Lâminas do Labirinto · Territórios contínuos

## Jogar

Abra [o seletor de teste](http://localhost:8000/?teste=1) com o servidor do [README](../README.md). Selecione **1 · Entrada**, pressione **Gerar mapa** e use as setas, WASD, toque ou Auto. O seletor oferece uma partida equipada para a demonstração. Gerar mapa reinicia o teste. A gravação de teste usa teste-territorios.save.

Os vinte capítulos têm um mapa de 81 × 61 blocos cada. A área jogável varia conforme a semente. A saída das antigas fases desapareceu. Procure o arco dourado da câmara, indicado por um losango quando descoberto. É possível passar pelos inimigos. Ao entrar, a luta fica restrita à arena e o mapa ampliado mantém o trecho explorado. O portal para o próximo capítulo exige o chefe, os oito guardas e eventuais invocações e o fim da conversa. O conteúdo geral após o 1000 mantém a geração anterior.

## Perigo e progresso

A busca em largura mede a distância pelos corredores até a entrada da câmara no terreno inicial. O caminho mais longo define o início. Os 49 marcos são posições relativas, sem carregamento entre elas. Limites da progressão local e evolução predominante dos inimigos:

| Marcos | Perigo | Ambiente |
| --- | --- | --- |
| 1–8 | 1 | Inicial |
| 9–16 | 2 | Inicial |
| 17–24 | 3 | Intermediário |
| 25–32 | 4 | Intermediário |
| 33–40 | 5 | Avançado |
| 41–49 | 6 | Avançado |

O nível de perigo no painel acompanha a posição atual. O marco de progresso usado para desbloqueios guarda o maior avanço desta travessia. Voltar pelo mesmo caminho não duplica recompensas. Os atalhos do Jardim não rebaixam os monstros já gerados. O último marco de mudança de perigo atingido é o ponto de retorno após morrer fora da câmara.

## Ouro e experiência

| Perigo | Ouro | XP | Vida comum dos slimes sem reduções |
| --- | ---: | ---: | ---: |
| 1 | 22 | 24 | 57–238 |
| 2 | 27 | 37 | 286–522 |
| 3 | 34 | 52 | 597–900 |
| 4 | 42 | 70 | 1.008–1.399 |
| 5 | 51 | 93 | 1.545–2.039 |
| 6 | 63 | 120 | 2.235–2.952 |

Cada território após o primeiro soma 66% do ouro e 190% da XP da tabela inicial. A elite multiplica os prêmios por 1,4. Guardas e chefes usam a sexta faixa com fatores de 1,2 e 10, respectivamente. A Dama rende 630 de ouro e 1.200 XP antes dos bônus. As invocações seguem regras próprias.

## Dificuldade da campanha

Os vinte territórios têm multiplicadores fixos sobre a versão de equilíbrio. A função `corridorHP` interpola os ajustes por capítulo sobre `stageHealth` e adiciona 15% para elites. A vida de monstros comuns e elites cresce em 2,20 / 2,36 / 2,52 / 2,68 / 2,84 / 3,00 vezes conforme a faixa. Guardas recebem 2,4 vezes a vida anterior. Chefes têm o dobro de vida. A resistência das invocações deriva da vida do chefe. A Dama tem 24.408 PV sem reduções.

O dano recebido nos corredores é multiplicado por 1,8. Nas câmaras o fator começa em 2,2 e sobe 0,1 por capítulo até 3,6. Inclui contato, veneno e magias. O primeiro golpe de contato exige 30% do período de ataque nos corredores e 35% nas câmaras, antes 45%. O intervalo entre golpes continua específico de cada criatura.

O herói mantém o progresso de combate e retorna após três segundos. É possível vencer sem morrer. A entrada da câmara continua livre. Ouro, XP, habilidades e dungeons de recursos mantêm as regras anteriores.

## Resultados do Auto

Simulações a 30 atualizações por segundo. Em dez mapas com três espadas iniciais, compra e fusão de espadas, Forja e Vida, todas as travessias terminaram após 3 a 10 derrotas, com média de 4. A rotina de teste reorganiza o inventário de forma idealizada. Sem investimento, nenhuma das três tentativas fechou o primeiro território no limite de dez derrotas. Com os equipamentos do seletor, os dez primeiros capítulos foram testados separadamente em três sementes cada. Todos terminaram com 2 a 11 derrotas. No [Mar Suspenso](MAR.md), três simulações independentes com nível 385 e quatro espadas de grau 18 terminaram com quatro derrotas cada. Os resultados não medem o desempenho de jogadores humanos nem uma campanha contínua.

Na [Estepe](ESTEPE.md), o Auto completou as sementes 1 a 5 com 1, 2, 2, 1 e 2 derrotas, respectivamente. Os percursos do marco 701 ao 751 levaram de 143 a 193 segundos simulados com o equipamento do seletor, a 30 atualizações por segundo.

No [Manguezal](MANGUE.md), as sementes 1 a 5 chegaram ao marco 801 com 2, 3, 2, 1 e 2 derrotas. Os percursos levaram de 146 a 187 segundos simulados a 30 atualizações por segundo. Para reproduzir com o equipamento do seletor, execute `node tools/auto-mangue.cjs`.

Nas [Minas](MINAS.md), o Auto passou do marco 801 ao 851 com 2, 1, 1, 2 e 2 derrotas nas sementes 1 a 5. Os percursos levaram entre 125 e 213 segundos simulados a 30 atualizações por segundo. Para reproduzir com o herói de nível 595 e quatro espadas de grau 24, execute `node tools/auto-minas.cjs`. A abertura de atalhos pelas investidas é opcional.

No [Observatório](OBSERVATORIO.md), o Auto chegou do marco 851 ao 901 com 2, 1, 2, 2 e 1 derrotas nas sementes 1 a 5. Os percursos levaram de 154 a 225 segundos simulados a 30 atualizações por segundo. Execute `node tools/auto-ceu.cjs` para repetir com nível 630 e quatro espadas de grau 25.

Na [Cidade das Horas Suspensas](HORAS.md), o Auto chegou ao marco 951 com 3, 2, 3, 3 e 2 derrotas nas sementes 1 a 5. Os percursos levaram entre 183 e 203 segundos simulados a 30 atualizações por segundo. Execute `node tools/auto-horas.cjs` com o equipamento do seletor. A campanha com equipamento obtido durante a exploração ainda precisa ser avaliada.

No [Festival](FESTIVAL.md), o Auto chegou ao marco 1001 com 1, 1, 2, 2 e 2 derrotas nas sementes 1 a 5. Os percursos levaram entre 141 e 171 segundos simulados a 30 atualizações por segundo. Execute `node tools/auto-festival.cjs` para repetir com o herói de nível 700 e quatro espadas de grau 27.

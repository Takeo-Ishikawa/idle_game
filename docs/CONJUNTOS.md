# Conjuntos territoriais

Abra Inventário → Conjuntos. O botão de cada família equipa a maior raridade disponível em cada posição daquela família e mantém os itens dos espaços ausentes. A troca devolve as outras peças à mochila. A lista mostra peças vestidas, grau atual, próximo bônus e recarga. Na demonstração gerada por tools/demo-conjuntos.cjs, os 240 itens estão disponíveis e Pele Abissal começa equipado. Na campanha, a mochila começa vazia e o jogador encontra as peças ao derrotar monstros.

O grau é a quantidade de pares equipados da mesma família. Duas peças ativam o grau I, quatro o II, seis o III e oito o IV. Peças ímpares mantêm seus atributos individuais. É possível usar até quatro famílias ao mesmo tempo. Uma combinação para experimentar é Pele Abissal com quatro peças, Tecelão Sombrio com duas e Asas Espectrais com duas.

## Parâmetros em teste

Os valores abaixo são gerados pela mesma função usada no inventário. A recorrência e a força ainda podem precisar de ajustes em partidas longas.

| Território | Conjunto | Grau I · 2 peças | Grau IV · 8 peças |
| --- | --- | --- | --- |
| 1 | Pele Abissal | Barreira a cada 8 s. Absorve 4% da vida máxima. | Barreira a cada 8 s. Absorve 16% da vida máxima. |
| 2 | Tecelão Sombrio | Veneno por 4 s. 5% do golpe por segundo. | Veneno por 4 s. 20% do golpe por segundo. |
| 3 | Ferrão Imperial | Ignora 20% da redução por armadura. | Ignora 80% da redução por armadura. |
| 4 | Asas Espectrais | Chance de esquiva de 4%. | Chance de esquiva de 16%. |
| 5 | Coração Vulcânico | Queimadura por 2 s. 6% do golpe a cada 0,5 s. | Queimadura por 2 s. 24% do golpe a cada 0,5 s. |
| 6 | Presa Invernal | A cada 4 golpes, congela por 0.4 s. Chefes sofrem lentidão no contato. | A cada 4 golpes, congela por 1.6 s. Chefes sofrem lentidão no contato. |
| 7 | Reflexo de Vidro | Reflete 25% da vida perdida em ataques de contato. | Reflete 100% da vida perdida em ataques de contato. |
| 8 | Eco Profundo | Repete o golpe após 0,35 s com 15% do dano. Recarga de 1,5 s. | Repete o golpe após 0,35 s com 60% do dano. Recarga de 1,5 s. |
| 9 | Marfim Eterno | Cada golpe recebido dá 2% de defesa por 4 s. Até 3 acúmulos. | Cada golpe recebido dá 8% de defesa por 4 s. Até 3 acúmulos. |
| 10 | Tinta Proibida | O alvo recebe +5% de dano por 4 s. | O alvo recebe +20% de dano por 4 s. |
| 11 | Farol das Marés | Ao sofrer dano, repele inimigos próximos em até 12 px a cada 4 s. | Ao sofrer dano, repele inimigos próximos em até 48 px a cada 4 s. |
| 12 | Bastião Errante | Caminhe 96 px e pare. Reduz o dano em 8% por 3 s enquanto estiver parado. | Caminhe 96 px e pare. Reduz o dano em 32% por 3 s enquanto estiver parado. |
| 13 | Trilha de Porcelana | A cada 36 px, deixa um fragmento por 3 s. Causa 20% de um golpe médio. | A cada 36 px, deixa um fragmento por 3 s. Causa 80% de um golpe médio. |
| 14 | Colheita Lunar | Executa inimigos com até 3% de vida. Contra chefes abaixo de 20%, +10% de dano. | Executa inimigos com até 12% de vida. Contra chefes abaixo de 20%, +40% de dano. |
| 15 | Trovão Acorrentado | A cada 2 s, o raio salta para até 2 alvos distintos com 15% do dano. | A cada 2 s, o raio salta para até 5 alvos distintos com 60% do dano. |
| 16 | Sino de Âmbar | Remove veneno, teia ou pólen a cada 8.5 s. Acelera a recuperação por 3 s. | Remove veneno, teia ou pólen a cada 4 s. Acelera a recuperação por 3 s. |
| 17 | Norte Magnético | Atrai inimigos num raio de 100 px a cada 4 s. | Atrai inimigos num raio de 160 px a cada 4 s. |
| 18 | Vigília de Prata | Revela inimigos a até 120 px por 4 s a cada 6 s e dá +5 pontos de crítico contra eles. | Revela inimigos a até 192 px por 4 s a cada 6 s e dá +20 pontos de crítico contra eles. |
| 19 | Ampulheta Suspensa | A cada 8 s, reduz movimento e preparação de contato em 12% num raio de 125 px por 4 s. | A cada 8 s, reduz movimento e preparação de contato em 48% num raio de 125 px por 4 s. |
| 20 | Travessia das Chamas | Evita uma derrota e recupera 15% da vida uma vez por expedição. Lanterna acesa. | Evita uma derrota e recupera 60% da vida uma vez por expedição. Lanterna acesa. |

## Regras de combate

- Os cortes disparam os efeitos ofensivos. O dano secundário pode matar e conceder recompensas, sem disparar novas cadeias. Veneno e fogo renovam a duração sem reiniciar a contagem do próximo pulso.
- A perfuração reduz as proteções existentes e preserva as vulnerabilidades. Não cria armadura em alvos sem proteção. A maldição beneficia os golpes da espada.
- A reflexão ocorre no contato direto. Atração e repulsão respeitam as paredes e poupam chefes. O gelo e a dilatação afetam a aproximação e o preparo do contato. Os golpes especiais dos chefes conservam os tempos originais.
- A revelação mostra inimigos no mapa sem explorar novas células. Para o sino, a prioridade é veneno, teia e pólen.
- A lanterna vale uma vez por expedição. Trocar de equipamento, recarregar a partida e atravessar o portal não restauram a carga. Uma nova campanha ou a geração do mapa após uma derrota reinicia a carga. As recargas e o uso da lanterna ficam no campo setRun do salvamento v18. Proteções, pulsos e rastros no terreno são temporários e reiniciam ao recriar a cena.
- Os conjuntos territoriais coexistem com as armaduras de gemas importadas de partidas antigas. Os itens de tier e as armaduras de gemas não contam como peças territoriais.

## Testes

Execute npm install e npm test. O teste tests/conjuntos.cjs cobre as vinte famílias, as quantidades de uma a oito peças, combinações, efeitos sobre chefes e a persistência da lanterna. Para recriar a versão portátil, execute node tools/demo-conjuntos.cjs. A demonstração usa teste-conjuntos.save, separado da campanha e das prévias anteriores. O código parte da versão leve publicada no commit 43e6974.

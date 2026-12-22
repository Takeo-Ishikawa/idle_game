# Território 20 · Festival das Lanternas Afogadas

O portal do Senhor das Horas leva ao Festival. Execute `npm install` e `npm test` na raiz do projeto. Gere o HTML com `node tools/demo-festival.cjs laminas-festival.html`.

A demonstração começa no marco 951, usa teste-festival.save e fornece nível 700 e quatro espadas de grau 27. Selecione **20 · Chefe** e **Gerar mapa** para começar na arena. Gerar outro mapa reinicia a expedição de teste.

| Marcos | Região | Habitantes |
| --- | --- | --- |
| 951–966 | Cais das Velas à Deriva | Filhote de Brasa e Raposa dos Pavios |
| 967–982 | Mercado das Máscaras Vazias | Ladra de Chamas e Dançarina de Três Caudas |
| 983–999 | Escadaria da Procissão | Caçadora de Seis Caudas e Guardiã das Máscaras |
| 1000 | Santuário da Última Lanterna | Imperatriz das Nove Caudas e oito guardas |

## Como atravessar

O portal do Senhor das Horas leva a um mapa contínuo de 81 × 61 células. A câmara muda de posição com a semente. As raposas mais perigosas ficam perto dela. O Filhote ataca por contato. A Ladra e a Caçadora saltam sobre o alvo. As demais marcam o chão com fogo espiritual.

Cada raposa derrotada concede uma chama até o limite de três. Aproxime-se de uma lanterna de pedra para gastar uma chama e revelar uma passarela. O modo Auto recalcula a rota quando a ponte abre. É possível entrar na câmara sem acender altares. As chamas restantes acompanham o herói.

## Imperatriz das Nove Caudas

Os três altares da arena ficam à esquerda, à direita e ao sul da Imperatriz. Cada um liberta três caudas, reduz em 15 pontos percentuais o dano dos golpes especiais e aumenta o dano das espadas contra a chefe. Os guardas também fornecem chamas.

- **Procissão dos Mortos** atravessa a arena da esquerda para a direita. Procure a faixa livre entre as máscaras.
- **Dança das Nove Caudas** alterna três leques em três cortes. Troque de setor após cada golpe.
- **Festival das Almas** lança quatro lanternas perseguidoras. Saia dos círculos quando a perseguição parar.
- **Incêndio do Outro Mundo** cobre o centro e cinco setores. Procure os intervalos entre as chamas azuis.

Com metade da vida, os ataques aceleram e as lanternas passam de quatro para seis. A purificação revela a Senhora das Travessias em 12 quadros. Derrote os guardas e conclua as três falas para liberar o marco 1001.

## Arte e verificações

Os 63 PNGs do pacote de arte separado correspondem a seis atlas em assets/campanha. O arquivo raposas.webp tem seis linhas de três poses de 160 px. matsuri.webp reúne nove elementos de cenário e efeitos de 224 px. travessias.webp tem duas poses de combate, a guardiã purificada e a lanterna de ataque em quadros de 384 px.

Execute `node tests/festival.cjs` para testar movimento, atalhos, persistência, altares, ataques, fúria e passagem. Execute `node tools/auto-festival.cjs` para as sementes 1 a 5 com 30 atualizações por segundo. Os testes usam equipamento de demonstração. Falta validar em celular e com equipamento obtido durante a campanha.

## Ataques da Imperatriz das Nove Caudas

Execute `node tools/demo-caudas.cjs laminas-caudas.html` para gerar a versão que começa no marco 1000. Ela salva em teste-caudas.save. Para repetir o encontro, selecione **20 · Chefe** e **Gerar mapa**.

| Linha | Ataque | Poses | Efeitos |
| --- | --- | --- | --- |
| 1 | Procissão dos Mortos | Segura a máscara, cobre o rosto e comanda a marcha | Espírito e máscara |
| 2 | Dança das Nove Caudas | Torção, giro e corte rente ao chão | Arco e impacto |
| 3 | Festival das Almas | Reúne a chama, ergue a lanterna e abre os braços | Lanterna e explosão |
| 4 | Incêndio do Outro Mundo | Concentra o fogo, eleva e descarrega | Coluna e explosão azul |

Cada pasta de ataque em sprites contém três poses e dois efeitos. Em assets/campanha, caudas-gestos.webp usa três colunas com células de 320 × 320 px e apoio em (160, 314). caudas-efeitos.webp usa duas colunas de 224 × 224 px. A função foxPose segue o tempo de preparação e o número de cortes. Os setores, as áreas de impacto e o cálculo de dano continuam sob controle das regras de combate. O teste em tests/festival.cjs verifica as poses em combate normal e em fúria, a recarga no segundo corte e a interrupção pela derrota.

## Senhora das Travessias

Gere a versão portátil com `node tools/demo-travessias.cjs laminas-travessias.html`. Ela abre no marco 1000 em uma partida nova e usa o salvamento local teste-travessias.save. Para repetir, escolha **20 · Chefe** e **Gerar mapa**.

A derrota interrompe o ataque da Imperatriz e inicia a sequência de 4,8 segundos. A função foxFrame usa deathTime para retomar o quadro correto após recarregar a partida. Nove chamas se transformam em lanternas e sobem ao redor da guardiã. O quadro 12 fornece o retrato do diálogo. A terceira fala libera o portal ao marco 1001.

O atlas assets/campanha/dama-travessias.webp tem três colunas e quatro linhas em ordem de leitura. Cada quadro transparente tem 384 × 384 px e apoio em (192, 376). Os PNGs individuais ficam em sprites/dama-travessias. Execute `node tests/festival.cjs` para verificar a sequência, a recarga, os guardas e a liberação do portal.

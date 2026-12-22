# Território 15 — Estepe dos Trovões Acorrentados

## Instalação

Na raiz do repositório, execute os comandos abaixo para testar e gerar uma cópia portátil.

```sh
npm install
npm test
node tools/demo-estepe.cjs laminas-estepe.html
```

Abra o HTML gerado no navegador. A demonstração usa teste-estepe.save e começa no marco 701 na primeira visita. Para repetir a batalha, selecione **15 · Chefe** e **Gerar mapa**.

## Travessia

O portal dos Arrozais leva a um único labirinto. Os números representam a progressão interna. A câmara fica acessível assim que o herói encontra a entrada.

| Marcos | Região | Bisões |
|---|---|---|
| 701–716 | Campos de Capim Dourado | Bezerro de Faísca e Bisão de Sílex |
| 717–732 | Desfiladeiro dos Para-Raios | Quebra-Rochas e Portador de Cobre |
| 733–749 | Planalto das Correntes | Arauto do Trovão e Colosso da Manada |
| 750 | Altar da Primeira Chuva | Patriarca dos Chifres de Cobre |

## Combate

- Investida do Patriarca — alinhe o herói entre o chefe e o para-raios azul. A mira trava nos últimos 0,92 s. Saia de lado. A colisão deixa o Patriarca vulnerável por 3 s, com dano recebido em dobro. Procure a próxima torre acesa.
- Pisoteio Sísmico — mude de distância para escapar dos três impactos em anel.
- Manada Fantasma — encontre uma faixa livre entre as quatro rotas.
- Julgamento da Tempestade — saia das marcas de raio a cada uma das três descargas.

Na metade da vida, a fúria encurta o tempo de reação. Após derrotar o chefe e os guardas, termine a conversa com o Senhor das Chuvas para liberar a saída ao marco 751.

## Validação e limites

Os testes cobrem a entrada pelos Arrozais, seis formas, recarga da investida, sobrecarga, esquiva, fúria e portal. Em cinco simulações com equipamento de demonstração, o Auto chegou ao marco 751 com 1, 2, 2, 1 e 2 derrotas. Ainda falta validar o equilíbrio com progressão natural e testar em celular.

## Sprites de combate

O atlas [patriarca.webp](../assets/campanha/patriarca.webp) contém três poses por ataque. O atlas [trovoes.webp](../assets/campanha/trovoes.webp) contém dois efeitos por golpe. Os retângulos em pixels estão em copperRects e thunderRects no index.html.

| Golpe | Poses | Efeitos |
|---|---|---|
| Investida | Guarda, chifres baixos ao travar a mira, corrida | Rastro de cobre e descarga |
| Pisoteio | Agachamento, patas erguidas, punhos no chão | Fissuras e rochas limitadas à faixa de dano |
| Manada | Braços cruzados, evocação, comando | Duas passadas do bisão espectral |
| Julgamento | Concentração, esfera sobre os chifres, descarga | Selo e raio |

O código usa o relógio de cada golpe e mantém a pose de impacto durante o efeito de 0,38 s. Nos golpes múltiplos, a preparação recomeça na segunda pose. A corrida começa ao fim da mira. Os tempos de dano e a dificuldade permanecem iguais.

## A primeira chuva

A derrota do Patriarca inicia uma sequência de 4,8 segundos. O atlas [chuvas.webp](../assets/campanha/chuvas.webp) contém 12 quadros de 400 × 400 em três colunas. A ordem de leitura é da esquerda para a direita. O ponto de apoio local é (200, 380).

| Tempo | Quadros | Ação |
|---|---|---|
| 0 a 1,09 s | 01–03 | O Patriarca cambaleia, os chifres racham e as pontas se partem. |
| 1,09 a 2,29 s | 04–06 | As correntes se rompem e o corpo se desfaz em água. A chuva começa em 1,90 s. |
| 2,29 a 3,43 s | 07–09 | A silhueta humana se forma. O guardião se ajoelha e segura o cajado. |
| 3,43 a 4,80 s | 10–12 | Ele se levanta, sente a chuva na mão e assume a pose de diálogo. |

A função rainFrame usa o tempo salvo em deathTime, inclusive após recarga. A conversa depende do fim da sequência e da derrota dos guardas. O terceiro avanço libera o portal ao marco 751. O teste tests/estepe.cjs verifica os limites temporais, a recarga em 2,08 s, o bloqueio do portal e a saída.

Para ver a sequência em jogo, selecione **15 · Chefe** na demonstração, clique em **Gerar mapa** e derrote o Patriarca. O botão Auto permite acompanhar o combate sem controle manual.

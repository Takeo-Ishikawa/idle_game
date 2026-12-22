# Território 16 — Manguezal dos Sinos Submersos

## Versão de teste

Execute os comandos na raiz do repositório.

```sh
npm install
npm test
node tools/demo-mangue.cjs laminas-mangue.html
node tools/auto-mangue.cjs
```

O HTML portátil começa no marco 751 e usa o salvamento independente `teste-mangue.save`. Para visitar diretamente a Praça do Sino Mudo, selecione **16 · Chefe** e **Gerar mapa**. A campanha normal chega ao território pelo portal do Senhor das Chuvas.

## Exploração

O mapa contínuo tem 81 × 61 células e seis faixas de perigo. Encontrar a entrada basta para chegar à câmara.

| Marcos | Região | Rãs de Âmbar |
| --- | --- | --- |
| 751–766 | Berçário das Lanternas | Girino de Âmbar e Rã-Lanterna |
| 767–782 | Passarelas Afogadas | Saltadora de Lodo e Cantora das Raízes |
| 783–799 | Campanário Inundado | Guarda do Brejo e Colosso do Coro |

A maré alterna a cada nove segundos. As barras turquesa indicam atalhos inundados. Na vazante, os caminhos de lama com travessas douradas abrem. A rota permanente permanece acessível. Um atalho ocupado aguarda a saída do herói e das criaturas para fechar. O Auto recalcula a rota e os pontos de retorno ficam em solo permanente.

A Saltadora marca o destino do salto. A Cantora e o Colosso marcam áreas de dano. O Guarda recebe 26% menos dano das espadas.

## Marco 800 — Rainha da Garganta de Âmbar

- **Canto do Afogamento** — o primeiro canto puxa o herói. Fique junto de uma das quatro raízes para resistir e evite os três anéis.
- **Língua Predatória** — saia lateralmente da faixa anunciada para evitar a captura.
- **Salto da Soberana** — deixe o círculo antes da aterrissagem. Durante o salto, as espadas não atingem a Rainha.
- **Coro dos Submersos** — a Rainha chama até dois espíritos de guardas derrotados. A vazante da arena é ligada ao coro. Acerte o sino com uma espada em até 4,2 s para interromper a descarga e aumentar o dano recebido pela Rainha em 85% por 3,2 s.

Na metade da vida, a Rainha reduz o tempo de preparação dos ataques. Depois da vitória e da derrota dos guardas, termine a conversa com a Senhora das Nascentes para seguir às [Minas da Bússola Partida](MINAS.md) no marco 801.

## Recursos e validação

O atlas `assets/campanha/ras.webp` reúne seis formas, duas poses da Rainha e a Senhora das Nascentes. O atlas `assets/campanha/mangue.webp` traz nove elementos do cenário. Os ataques usam dois atlas exclusivos. A purificação usa um atlas próprio de 12 quadros.

O teste `tests/mangue.cjs` cobre as marés, a recarga sobre um atalho e durante o coro, os golpes, o sino, a fúria e o portal. As sementes 1 a 5 chegaram ao 801 com 2, 3, 2, 1 e 2 derrotas, respectivamente, usando o seletor com nível 560 e quatro espadas de grau 23. Faltam testes em celular e com equipamento obtido em campanha contínua.

## Ataques da Rainha da Garganta de Âmbar

Execute `node tools/demo-ambar.cjs laminas-golpes-ambar.html` para gerar a versão que abre diretamente no marco 800 e usa o salvamento `teste-ambar.save`. A campanha e a demonstração anterior conservam seus salvamentos.

Na distribuição de arte separada, cada pasta de ataque contém três poses e dois efeitos transparentes em PNG. O jogo carrega os atlas `ambar-gestos.webp` e `ambar-efeitos.webp` em assets/campanha. As coordenadas de recorte são amberRects e amberEffects em index.html.

| Pasta | Sequência | Efeitos |
| --- | --- | --- |
| canto | Inspiração, garganta inflada, emissão | Onda e explosão de âmbar |
| lingua | Mira, abertura da boca, bote | Língua e respingos |
| salto | Agachamento, salto, aterrissagem | Marca de pata e água |
| coro | Concentração, invocação, liberação | Rã espectral e sino |

A função amberFrame usa o tempo relativo do golpe, inclusive na fúria. A pose de emissão volta à inspiração curta entre as ondas. A liberação dos espíritos dura até o sino ser tocado ou a janela fechar. A câmera acompanha o salto mantendo o zoom em 2×. Os tempos, o dano e as áreas de colisão permanecem iguais aos da primeira versão do território.

## Senhora das Nascentes

Gere a demonstração com `node tools/demo-nascentes.cjs laminas-nascentes.html`. Na primeira visita, o jogo abre no marco 800, com salvamento separado em `teste-nascentes.save`. Para repetir o encontro, selecione **16 · Chefe** e **Gerar mapa**.

O arquivo `assets/campanha/nascentes.webp` contém 12 quadros em três colunas e quatro linhas, lidos da esquerda para a direita. Na distribuição de arte separada, cada PNG em `sprites/retorno` mede 400 × 400 px e usa a âncora de chão (200, 380). A função `springFrame` escolhe a pose pelo tempo de derrota salvo no jogo.

| Início | Quadros | Ação |
| --- | --- | --- |
| 0,00 s | 01–03 | O âmbar se parte e a Rainha cai. |
| 1,09 s | 04–06 | A água envolve a Rainha e surge um botão de lótus. |
| 2,28 s | 07–09 | A flor se abre e revela a guardiã. |
| 3,50 s | 10–12 | A Senhora das Nascentes se ergue com o cajado. |

O diálogo só começa após 4,8 s e a derrota dos guardas. A última fala libera o portal para o marco 801. O teste em `tests/mangue.cjs` cobre os limites dos quadros e a retomada aos 2,39 s.

## Movimento dos seis monstros

Use `node tools/demo-passos.cjs laminas-passos.html` para iniciar no marco 751 com salvamento próprio em `teste-passos.save`. As opções **16 · Entrada**, **16 · Região II** e **16 · Região III** permitem procurar os três pares de criaturas.

O atlas `assets/campanha/passos-ras.webp` reúne seis linhas de três poses. Os sprites de repouso vêm do atlas anterior. O jogo espelha as poses ao mudar de lado e reaproveita as mesmas poses nas subidas e descidas.

| Criatura | Movimento | Distância por ciclo em pixels do mapa |
| --- | --- | --- |
| Girino de Âmbar | Ondulação da cauda | 21 |
| Rã-Lanterna | Salto curto | 23 |
| Saltadora de Lodo | Salto longo | 32 |
| Cantora das Raízes | Salto com expansão das bolsas vocais | 24 |
| Guarda do Brejo | Passadas alternadas | 27 |
| Colosso do Coro | Impulso pesado e aterrissagem | 28 |

A função `frogWalk` mede o deslocamento após a colisão. `frogStride` escolhe a pose e a altura em relação à sombra. A Saltadora distribui os 14 passos de aproximação pelos últimos 280 ms da preparação do bote. A posição muda durante esse período, o que pode alterar o momento em que uma espada alcança a criatura. O dano da área continua no instante da aterrissagem. O teste `node tests/passos.cjs` verifica os ciclos, a inversão de direção, o repouso e o ponto intermediário do bote.

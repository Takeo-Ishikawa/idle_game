# Mar Suspenso dos Náufragos · Território 11

A pena da Dama da Palavra revela o nome do navio encalhado, *Regresso*. A água paira acima dos mastros. Ao atravessar o portal do [Arquivo](ARQUIVO.md), o herói chega ao Cais da Maré Inversa. O caminho até o Farol Invertido ocupa um único mapa de 81 × 61 células.

![O Faroleiro cai, a lanterna permanece e o Senhor das Marés se ergue](farol.webp)

## Como jogar

Com o servidor local do [README](../README.md), abra o [seletor](http://localhost:8000/?teste=1). Selecione **11 · Entrada** para explorar ou **11 · Chefe** para ir à câmara e pressione **Gerar mapa**. O seletor fornece nível 385 e quatro espadas de grau 18. O portal da campanha preserva o equipamento do jogador.

Uma lâmina que passa perto da lanterna acende a luz por 3,8 segundos. A lanterna recarrega em 5 segundos. Criaturas próximas com linha de visão seguem a última luz acesa. Use esse intervalo para passar ou atacar. As lâminas causam 140% do dano normal quando a criatura está baixa, 85% enquanto flutua e 55% contra alvos protegidos pela cúpula.

| Marcos | Região | Água-viva de Âmbar | Como reagir |
| --- | --- | --- | --- |
| 501–508 | Cais da Maré Inversa | Gota de Âmbar | Afaste-se da sombra antes da descida. |
| 509–516 | Cais da Maré Inversa | Sino de Sal | Espere a descarga antes de se aproximar. |
| 517–524 | Cemitério de Naus | Véu de Correnteza | Evite ficar entre o jato lateral e outro inimigo. |
| 525–532 | Cemitério de Naus | Caravela de Cobre | Saia da faixa horizontal eletrificada. |
| 533–540 | Recife das Lanternas | Sentinela do Recife | Use a luz para afastá-la de grupos distantes. |
| 541–549 | Recife das Lanternas | Medusa da Maré Alta | Atraia a Medusa para fazê-la descer e perder a proteção do grupo. |

## Marco 550 · Faroleiro das Almas

Basta alcançar o arco para entrar. Há oito guardas, três lanternas e um chefe. Os valores de dano abaixo já incluem o fator de 3,2 da câmara.

| Golpe | Dano | Resposta |
| --- | ---: | --- |
| Facho das Almas | 243 | Acenda uma lanterna antes do impacto. O facho muda de direção, deixa de causar dano e o núcleo recebe 85% a mais de dano das lâminas por quatro segundos. |
| Maré Inversa | 157 | Saia da faixa entre os raios de 68 e 124 pixels. O impacto empurra o herói. |
| Âncoras Gêmeas | 179 | Saia das duas diagonais que cruzam a posição marcada. |
| Naufrágio | 218 | Abandone os três redemoinhos antes de a espuma subir. |

A ordem inicial segue a tabela. Com metade da vida, o Faroleiro entra em fúria. Ele usa Facho, Naufrágio, Maré e Âncoras. A preparação cai de 2 para 1,48 segundo e a pausa entre golpes cai de 1,65 para 1,1 segundo.

## Purificação e continuidade

| Tempo | Quadros | Cena |
| --- | --- | --- |
| 0–0,99 s | 1–3 | O núcleo se rompe e o Faroleiro cai. |
| 0,99–2,24 s | 4–6 | A espuma envolve os tentáculos. Só a lanterna permanece. |
| 2,24–3,48 s | 7–9 | A luz abre as ondas e revela o guardião ajoelhado. |
| 3,48–4,8 s | 10–12 | O Senhor das Marés se apoia no tridente e se ergue. |

O tempo da transformação fica salvo em `deathTime`. A conversa começa após os 4,8 segundos e a derrota dos guardas. A terceira fala libera o portal para o marco 551. O gerador geral assume a partir daí. O [território 12](PLANEJAMENTO.md) está em avaliação.

## Recursos e validação

- [mar.png](../assets/campanha/mar.png) contém seis evoluções, o chefe, a forma purificada e a lanterna. Os recortes estão em `seaRects`.
- [farol-gestos.webp](../assets/campanha/farol-gestos.webp) e [farol-magias.webp](../assets/campanha/farol-magias.webp) têm uma linha por golpe, na ordem da tabela. A função `keeperPhase` usa o relógio do combate.
- [retorno-farol.webp](../assets/campanha/retorno-farol.webp) reúne os 12 quadros da transformação. Os três atlas WebP têm três colunas e quatro linhas de 384 × 384 pixels.
- Execute `npm test` para conferir a travessia e a restauração da partida. Para testar apenas esta região, execute `node tests/mar.cjs`. Para gerar um HTML portátil que abre na câmara, execute `node tools/demo-mar.cjs laminas-retorno-farol.html`. Ele usa `teste-retorno-farol.save`.

# Território 19 · Cidade das Horas Suspensas

O portal da Senhora das Constelações leva ao marco 901. Para testar, abra `index.html?teste=1` no servidor local, escolha **19 · Chefe** e clique em **Gerar mapa**. O seletor reinicia a expedição com nível 665 e quatro espadas de grau 26. A versão portátil de `demo-horas.cjs` começa no marco 901 e usa `teste-horas.save`.

| Marcos | Região | Habitantes |
| --- | --- | --- |
| 901–916 | Praça da Chuva Imóvel | Larva de Latão e Rolador de Segundos |
| 917–932 | Oficinas dos Ponteiros | Escaravelho de Corda e Sentinela do Pêndulo |
| 933–949 | Aquedutos da Ampulheta | Devorador de Minutos e Guardião da Última Hora |
| 950 | Torre da Hora Morta | Rei dos Instantes Perdidos e oito guardas |

No mapa de 81 × 61 células, a Larva ataca por contato. Os demais escaravelhos lançam esferas e o Guardião dispara três em leque. Cada esfera pausa por 0,68 s e volta pelo rastro. A volta pode atingir o herói novamente e romper a couraça dos escaravelhos por dois segundos.

## Torre da Hora Morta

- **Pêndulo da Eternidade** faz uma varredura. Passe atrás da lâmina.
- **Segundos Roubados** cria um campo turquesa por 3,7 s que desacelera o herói e suas espadas.
- **Retrocesso** lança seis esferas. Alinhe o Rei, o pêndulo dourado e o herói para que o retorno acerte o pêndulo e abra a guarda por 3,2 s.
- **Décima Terceira Badalada** percorre as doze horas e termina na posição inicial do herói.

Ao chegar à metade da vida, o Rei acelera os ataques e lança nove esferas. A derrota revela o Senhor das Horas em 12 quadros. Elimine os guardas e conclua o diálogo para liberar o 951, no [Festival das Lanternas Afogadas](FESTIVAL.md).

## Arte e validação

O jogo carrega seis atlas WebP de `assets/campanha/`. O pacote de arte separado traz 63 PNGs nas pastas `sprites/`. Os três primeiros atlas WebP usam 3 × 6 quadros de 160 px para movimento, 3 × 3 de 224 px para cenário e 2 × 2 de 384 px para Rei, forma alada, Senhor e esfera.

Execute `npm install` e `npm test`. Para repetir as cinco simulações, execute `node tools/auto-horas.cjs`. As sementes 1 a 5 chegaram ao marco 951 com 3, 2, 3, 3 e 2 derrotas em 183 a 203 segundos simulados. O teste usa 30 atualizações por segundo e equipamento de demonstração. Falta medir em celular e com progressão natural.

Para gerar o HTML, execute `node tools/demo-horas.cjs laminas-horas.html`.

## Ataques do Rei dos Instantes Perdidos

Use `node tools/demo-instantes.cjs laminas-instantes.html` para criar um HTML que começa na Torre da Hora Morta, marco 950. Essa versão salva em teste-instantes.save. Para repetir, escolha **19 · Chefe** e clique em **Gerar mapa**.

| Linha | Poses | Efeitos |
| --- | --- | --- |
| 1 · Pêndulo da Eternidade | Levanta, cruza e conclui o golpe | Lâmina pendular e arco dourado |
| 2 · Segundos Roubados | Reúne areia, segura a ampulheta e abre os braços | Mostrador e ampulheta turquesa |
| 3 · Retrocesso | Abaixa, carrega e solta as esferas | Esferas de ida e volta |
| 4 · Décima Terceira Badalada | Fecha os punhos, ergue o sino e golpeia o chão | Sino e explosão de engrenagens |

O atlas tempo-gestos.webp usa três colunas de 320 × 320 px com apoio em (160, 314). O atlas tempo-efeitos.webp usa duas colunas de 224 × 224 px. Os PNGs estão nas pastas pendulo, segundos, retrocesso e badalada. A função tempoPose acompanha o progresso do golpe e a contagem das badaladas. Execute `node tests/horas.cjs` para validar os quadros em combate normal e em fúria, a recarga durante o golpe e a interrupção pela derrota.

## Senhor das Horas

Execute `node tools/demo-relogio.cjs laminas-relogio.html` para gerar a versão com acesso direto ao marco 950 e salvamento em teste-relogio.save.

A transformação dura 4,8 segundos. A derrota interrompe o ataque e remove as esferas. O jogo retoma a pose pelo tempo salvo em deathTime. Depois da cena e da derrota dos guardas, o Senhor das Horas fala com o herói. A terceira fala libera o portal.

O arquivo assets/campanha/senhor-horas.webp tem três colunas e quatro linhas, em ordem de leitura. Os quadros de 384 × 384 px têm apoio em (192, 376). Os PNGs ficam em sprites/senhor-horas. O retrato do diálogo vem do quadro 12.

| Quadros | Início de cada pose em segundos | Ação |
| --- | --- | --- |
| 01–03 | 0 / 0,34 / 0,71 | O Rei segura o relógio e cai de joelhos. |
| 04–06 | 1,05 / 1,44 / 1,86 | As engrenagens se soltam e a couraça se fragmenta. |
| 07–09 | 2,31 / 2,73 / 3,14 | O guardião ergue a cabeça, a ampulheta reaparece e a chuva volta a cair. |
| 10–12 | 3,55 / 3,93 / 4,29 | O Senhor das Horas se levanta e o halo se forma. |

# Abismo das Vozes Roubadas · andares 351–400

O Senhor dos Espelhos avisou que uma voz familiar poderia mentir. Logo na primeira ponte, a voz da Dama da Aurora pede que o herói volte. A mensagem aparece no registro da expedição.

Abra o [modo de teste](http://localhost:8000/?teste=1) conforme o [README](../README.md). Escolha **351** para explorar ou **400** para lutar contra a Rainha. Toque em **Gerar mapa**. O teste usa um salvamento separado.

![Pontes, grutas, garganta e Rainha suspensa no anfiteatro](abismo.webp)

## Morcegos do Eco

A partir do segundo estágio, um em cada quatro inimigos conserva a forma anterior.

| Andares | Região | Forma dominante | Como reagir |
| --- | --- | --- | --- |
| 351–358 | Pontes de Calcário | Filhote do Eco | Mantenha distância para evitar o contato. |
| 359–366 | Pontes de Calcário | Asa de Cobre | Saia da linha antes da investida. |
| 367–374 | Grutas Ressonantes | Orelha de Cristal | Abandone o círculo que se fecha. |
| 375–382 | Grutas Ressonantes | Ladrão de Vozes | Aguarde a repetição antes de voltar à marca. |
| 383–390 | Garganta do Coro | Caçador de Pulsos | A investida começa após apenas 0,6 s de aviso. |
| 391–399 | Garganta do Coro | Arauto da Revoada | Afaste-se do centro da área de alcance ampliado. |

## Andar 400 · Anfiteatro do Abismo

A Rainha começa de cabeça para baixo, cercada por oito guardas. Os sinais de ataque são visuais. O capítulo ainda não tem áudio próprio.

| Golpe | Duração | Pista visual e esquiva |
| --- | --- | --- |
| Grito Ressonante | 3,6 s | As setas mudam de direção aos 2,25 s. Evite a faixa até a onda voltar. A ida e a volta podem ferir separadamente. |
| Revoada Perseguidora | 3,35 s | A trilha pontilhada registra o caminho recente. Afaste-se dela antes de o bando avançar. |
| Silêncio Absoluto | 2,6 s | A câmara escurece. Saia da linha entre a Rainha e o ponto marcado antes do mergulho. |
| Coro dos Condenados | 3,8 s | Observe os instrumentos nos cantos e procure uma abertura entre as ondas. |

Ao atingir metade dos PV, a Rainha interrompe o ataque, entra em fúria e inverte a sequência. O Coro passa de dois para quatro instrumentos. O intervalo entre golpes cai de 0,89 s para 0,53 s.

![Grito, revoada, mergulho e coro](golpes-rainha.webp)

## A Dama da Harmonia

Na queda, as asas se desfazem em partículas douradas. A luz se reúne nas mãos da guardiã e forma uma lira. A animação dura 4,8 s. O diálogo só começa após a derrota dos guardas e o fim da transformação. Conclua a terceira fala para abrir o portal do andar 401, nos [Pomares de Alabastro](JARDIM.md).

![Da queda ao retorno da guardiã com a lira](renascimento-rainha.webp)

## Recursos e testes

Os seis atlas estão em `assets/campanha`. Leia as células da esquerda para a direita, de cima para baixo.

| Arquivo | Colunas × linhas | Lado da célula | Conteúdo |
| --- | --- | --- | --- |
| bats.webp | 3 × 6 | 240 px | Três poses por evolução |
| abyss.webp | 4 × 4 | 256 px | Cenário, instrumentos e portal |
| echo-queen.webp | 3 × 3 | 384 px | Poses de base da Rainha e da Dama |
| ecos-poses.webp | 4 × 4 | 336 px | Quatro poses por golpe na ordem da tabela |
| ecos-efeitos.webp | 4 × 4 | 336 px | Quatro quadros de magia por golpe |
| rainha-harmonia.webp | 4 × 4 | 336 px | 16 quadros de queda e purificação |

Em `index.html`, `echoRisk` calcula o dano por posição e tempo. Para ajustar o ritmo visual, consulte `echoKeys` e `harmonyTimes`. Execute `npm test` para verificar os atlas, a direção das ondas, a retomada da transformação aos 3,2 s, o bloqueio do portal e a passagem automática ao 401 a 30 e 60 atualizações por segundo.

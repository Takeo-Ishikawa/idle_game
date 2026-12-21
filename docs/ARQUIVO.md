# Arquivo dos Nomes Apagados · 451–500

A semente entregue no [Jardim](JARDIM.md) germina na lombada de um livro. Um corvo arranca a primeira letra da décima linha. A resposta está na Câmara do Décimo Nome.

![Galerias de Pergaminho, Salões dos Copistas, Índice Proibido e Câmara do Décimo Nome](arquivo.webp)

## Como testar

Siga o [README](../README.md) e abra o [seletor de mapas](http://localhost:8000/?teste=1). Selecione **10 · Entrada** ou **10 · Chefe** e toque em **Gerar mapa**. Isso reinicia a expedição de teste. O seletor fornece nível 350 e quatro espadas de grau 17 nos corredores ou 16 na câmara. A entrada pelo portal preserva o equipamento da campanha.

| Andares | Região | Nova forma | Comportamento |
| --- | --- | --- | --- |
| 451–458 | Galerias de Pergaminho | Filhote de Nanquim | Persegue e ataca de perto. |
| 459–466 | Galerias de Pergaminho | Corvo de Pena Cortante | Mergulha na posição marcada. |
| 467–474 | Salões dos Copistas | Escriba de Bico Dourado | Traça uma linha transversal. |
| 475–482 | Salões dos Copistas | Saqueador de Letras | Escreve a cada 3,6 s se tiver alcance e visão. |
| 483–490 | Índice Proibido | Vigia do Lacre | A cera reduz a velocidade por 0,9 s. |
| 491–499 | Índice Proibido | Carrasco das Páginas | Combina mergulho e escrita. |
| 500 | Câmara do Décimo Nome | Arquivista das Asas Negras | Oito guardas e duas fases de combate. |

## Tinta Viva

No 467, aproxime a órbita das espadas do traço azul entre os lacres. O brilho indica o tempo que falta para secar. Após os primeiros 0,12 s, uma lâmina pode cortar o traço até ele secar aos 1,69 s. Depois, as penas ficam no chão por 1,1 s e causam 24 de dano uma vez por traço. O Auto tenta alcançar a tinta ou recuar do perigo.

## A batalha sobre o livro

![Os quatro ataques da Arquivista](golpes-penas.webp)

| Magia | Momento do impacto | Resposta |
| --- | --- | --- |
| Pena de Guilhotina | 1,04 s, 1,58 s e 2,12 s | Atravesse as linhas já disparadas. Cada acerto tira 27 PV. |
| Lacre de Sangue | 1,26 s | Saia da cera antes que se rompa. O golpe tira 39 PV e imobiliza por 0,86 s. |
| Margens Vivas | A partir de 1,96 s | Entre na moldura pontilhada e fique até a tinta recuar. Sair custa 60 PV uma vez por conjuração. |
| Rasura Real | 2,24 s | Interrompa o traço com uma espada. Se secar, a maldição tira 74 PV mesmo à distância. |

Com metade da vida, a Arquivista abre as asas, limpa os traços e começa pela Rasura Real. A pausa entre magias cai de 0,91 s para 0,55 s. A moldura encolhe e há mais lacres. Três interrupções revelam “Apague meu nome.” Recuperar a frase é opcional.

## Dama da Palavra

![A queda, o livro e o renascimento da Dama da Palavra](renascimento-arquivista.webp)

A máscara cai, as asas viram tinta e uma pena dourada surge aos 2,02 s. As páginas formam a silhueta aos 2,37 s. A Dama oferece a pena aos 4,49 s. O diálogo começa após 4,8 s e a derrota de todos os guardas. A terceira fala libera o portal para o andar 501. O portal conduz ao [Mar Suspenso dos Náufragos](MAR.md).

## Arquivos e validação

Os atlas ficam em `assets/campanha/`. Leia as grades da esquerda para a direita, de cima para baixo.

| Arquivo | Grade e lado da célula | Conteúdo |
| --- | --- | --- |
| corvos.webp | 3 × 6, 240 px | Três poses de cada evolução |
| arquivista.webp | 3 × 3, 384 px | Forma inicial, magias, fúria e poses de reserva |
| arquivo.webp | 4 × 4, 256 px | Cenário, portal e objetos |
| penas-poses.webp e penas-efeitos.webp | 4 × 4, 336 px cada | Uma linha por magia na ordem da tabela |
| dama-palavra.webp | 4 × 4, 336 px | Dezesseis quadros de morte e renascimento |

Em `index.html`, consulte `inkKeys`, `inkEffect` e `wordTimes` para ajustar os tempos visuais. Execute `npm test` para verificar a tinta com uma e oito lâminas, a retomada aos 3,2 s, as condições do portal e o Auto a 30 e 60 atualizações por segundo. Para revisão manual, gere `npm run demo -- laminas-palavra.html`. Ainda faltam testes em celular físico e de equilíbrio com equipamento obtido em campanha contínua.

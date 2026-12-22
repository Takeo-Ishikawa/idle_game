# Território 13 · Deserto dos Passos Ocultos

## Como jogar

Abra o [seletor de teste](http://localhost:8000/?teste=1) com o servidor do [README](../README.md). Escolha **13 · Entrada** ou **13 · Chefe** e clique em **Gerar mapa**. Isso reinicia a partida de demonstração.

Para testar sem servidor, execute um dos comandos na raiz do projeto e abra o HTML gerado. Cada versão tem salvamento próprio.

| Comando | Primeiro acesso | Salvamento |
| --- | --- | --- |
| `node tools/demo-deserto.cjs laminas-deserto.html` | Dunas de Açafrão, marco 601 | `teste-deserto.save` |
| `node tools/demo-caminhos.cjs laminas-caminhos.html` | Poço do Primeiro Passo, marco 650 | `teste-caminhos.save` |

## Exploração

O portal da Senhora do Abrigo conduz a um labirinto de 81 × 61 células. Os marcos representam a distância até a câmara. Basta encontrar a entrada.

| Marcos | Região | Habitantes |
| --- | --- | --- |
| 601–616 | Dunas de Açafrão | Larva de Louça e Escavador Cego |
| 617–632 | Aquedutos Soterrados | Serrador de Azulejos e Tambor das Dunas |
| 633–649 | Necrópole das Mandíbulas | Devorador de Colunas e Verme Real |

O anel dourado indica que os passos na areia atraem vermes. Parar por 1,6 s ou pisar num mosaico azul interrompe o rastro. Um verme próximo ainda pode atacar. Saia dos círculos antes que se fechem. O Escavador e o Verme Real emergem no ponto marcado. O Serrador ataca mais cedo. O Tambor das Dunas prolonga a vibração. O Devorador e o Verme Real alcançam áreas maiores.

Acerte um tambor de porcelana com uma espada. Por três segundos, ele atrai vermes à vista e pode desviar a Procissão. Cada tambor precisa de cinco segundos para recarregar.

## Marco 650 · Leviatã de Porcelana

| Golpe | Resposta |
| --- | --- |
| Mandíbula do Abismo | Afaste-se do ponto onde o chão foi marcado. |
| Procissão Subterrânea | Saia da trajetória. Um tambor ativo redireciona a investida, cancela a repetição e deixa o chefe vulnerável por três segundos. |
| Sepultamento | Passe pelos intervalos entre as cinco áreas de queda. |
| Banquete do Leviatã | Resista à atração e saia do círculo interno. |

Ao chegar a 50% dos PV, o Leviatã entra em fúria e reduz em 20% a preparação dos ataques. Os atlas de [gestos](../assets/campanha/leviata-gestos.webp) e [efeitos](../assets/campanha/leviata-efeitos.webp) usam três quadros por linha, na ordem da tabela. O terceiro coincide com a resolução do golpe.

## Senhor dos Caminhos

![Sequência de morte e renascimento no Poço do Primeiro Passo](caminhos.webp)

A porcelana se rompe e a coroa desaparece entre os cacos. Aos 1,91 s, uma luz atravessa os fragmentos. Aos 2,36 s, a silhueta do guardião surge de joelhos. Ele recupera o cajado e assume a postura final aos 4,34 s.

O [atlas da transformação](../assets/campanha/retorno-leviata.webp) contém 12 quadros de 384 × 384 px em três colunas. A âncora de chão fica em (192, 374). A função `roadFrame` usa o tempo salvo em `deathTime`. A conversa aguarda os 4,8 s da animação e a derrota dos oito guardas. A terceira fala libera o portal para o marco 651, na entrada dos [Arrozais da Lua Partida](JADE.md).

## Validação

O teste `node tests/deserto.cjs` cobre as seis formas, pisos, tambor, retomada durante a Procissão, quatro ataques, fúria, os 12 quadros, recarga aos 2,1 s da transformação, diálogo e saída. A suíte percorre 20 sementes por território. Em cinco simulações adicionais com as espadas de demonstração e Auto a 30 atualizações por segundo, o herói atravessou o território com uma ou duas derrotas em cada mapa. O balanceamento com equipamento da campanha e o desempenho em celular ainda precisam de validação.

Os atlas estão em assets/campanha/vermes.webp e dunas.webp. Consulte wormRects e ruinRects em index.html para os recortes em pixels.

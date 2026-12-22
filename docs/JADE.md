# Arrozais da Lua Partida · Território 14

O portal do Senhor dos Caminhos leva aos arrozais no marco 651. O labirinto tem 81 × 61 células e uma única entrada para o Santuário da Lua Partida. Não é preciso limpar os corredores.

## Jogar

Abra o [seletor de teste](http://localhost:8000/?teste=1) com o servidor do [README](../README.md). Escolha **14 · Entrada** ou **14 · Chefe** e clique em **Gerar mapa**. Isso reinicia a partida de demonstração.

Para testar sem servidor, execute um dos comandos na raiz do projeto e abra o HTML gerado. Cada versão tem salvamento próprio.

| Comando | Primeiro acesso | Salvamento |
| --- | --- | --- |
| `node tools/demo-jade.cjs laminas-jade.html` | Terraços de Orvalho, marco 651 | `teste-jade.save` |
| `node tools/demo-colheitas.cjs laminas-colheitas.html` | Santuário da Lua Partida, marco 700 | `teste-colheitas.save` |

## Exploração

| Marcos | Região | Criaturas |
| --- | --- | --- |
| 651–666 | Terraços de Orvalho | Ninfa de Arroz e Espreita-Folha |
| 667–682 | Canais de Bambu | Ceifador de Jade e Dançarina das Espigas |
| 683–699 | Escadaria das Lanternas | Monge das Foices e Sentinela Lunar |

O reflexo se intensifica antes do golpe. O arco, a faixa ou o círculo indica a área atingida. A Espreita-Folha se camufla à distância. A Dançarina prepara o bote mais rápido, o Monge cobre um arco largo e a Sentinela projeta uma cópia sobre a água.

## Marco 700 · Imperatriz das Foices de Jade

| Golpe | Como responder |
| --- | --- |
| Corte da Lua Crescente | Saia do leque ou passe por trás da Imperatriz. |
| Dança das Mil Lâminas | Desvie lateralmente de três projeções consecutivas. A direção muda a cada golpe. |
| Reflexo Traiçoeiro | Saia dos três círculos onde as cópias emergem. |
| Colheita Final | Entre nas lacunas entre as três faixas e troque de direção para a segunda onda. |

Quando a Imperatriz chega à metade dos PV, os avisos ficam 18% mais curtos. Esquivar do último golpe abre a guarda por 1,34 s. As espadas causam 70% mais dano nessa janela.

Os atlas de [gestos](../assets/campanha/jade-gestos.webp) e [efeitos](../assets/campanha/jade-efeitos.webp) usam três quadros por golpe na ordem da tabela. O reflexo mostra a pose final aos 78% da preparação. A Imperatriz assume essa pose no instante do impacto.

## Senhora das Colheitas

![As foices se desfazem e a Senhora das Colheitas renasce em um lótus](colheitas.webp)

As foices se partem em lascas e pétalas. Aos 1,90 s, um lótus emerge da água. Ele se abre aos 2,38 s e o arroz volta a brotar. A Senhora das Colheitas recolhe as espigas e se ergue aos 4,34 s. A conversa começa após os 4,8 s da animação e a derrota dos oito guardas. A terceira fala libera o portal para o marco 701, na [Estepe dos Trovões Acorrentados](ESTEPE.md).

O [atlas da transformação](../assets/campanha/retorno-jade.webp) tem 12 quadros de 384 × 384 px em três colunas. A âncora fica em (192, 374). A função `harvestFrame` usa `deathTime` para retomar a cena após uma recarga. Os recortes das [criaturas](../assets/campanha/jade.webp) e do [cenário](../assets/campanha/arrozais.webp) ficam em `jadeCuts` e `riceCuts`.

## Validação

Execute `npm install` e `npm test` na raiz. Para testar somente esta região, use `node tests/jade.cjs`. O teste cobre as seis formas, as emboscadas, os quatro padrões, a esquiva, a fúria, a retomada aos 2,16 s da transformação e a saída.

Em cinco simulações adicionais no Auto com equipamento de teste, as sementes 1 a 5 tiveram 2, 3, 2, 1 e 2 derrotas. A progressão com equipamento normal e o desempenho em celular ainda precisam de validação.

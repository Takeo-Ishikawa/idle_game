# Bestiário e elites

Acesse **Bestiário na barra inferior**. A consulta pausa a ação.

## Como ler as fichas

O diário reúne seis evoluções e um chefe por território, além de 40 aparências dos mapas gerais e dungeons. Um encontro ocorre ao ver um inimigo a até 124 pixels sem parede no caminho, acertá-lo, abatê-lo ou entrar na câmara do chefe. Uma derrota do herói preserva a descoberta.

Cada evolução descoberta mostra os atributos de ambas as variantes. Use **Elites vistas** para consultar as que você já enfrentou. A coroa identifica elites no cenário e os pontos dourados indicam sua posição no mapa explorado. O total de abates inclui as elites. O contador separado começa com a nova versão porque os dados antigos não distinguiam variantes.

## Balanceamento

- Os seis níveis de perigo continuam seguindo a distância por caminhos transitáveis até a câmara. A vida, o dano de contato, o intervalo de ataque e as recompensas base dependem da evolução e da variante. Guardas da mesma forma usam a mesma ficha. Habilidades, efeitos de estado e proteções próprias continuam ativos.
- A vida de referência usa o centro de cada faixa da curva anterior, exceto o Slime I, que usa o marco 2. Para as formas comuns e elites, os redutores de vida do inimigo passam a multiplicar o dano da espada pela razão entre a vida original e a reduzida.
- Uma elite tem 25% a mais de vida e dano de contato, com arredondamento. Ouro e XP recebem peso 1,4 antes dos arredondamentos e bônus do herói. A velocidade de ataque continua própria da evolução.
- A chance inicial de elite sobe de 13% para 35,5% em passos de 4,5 pontos percentuais. A geração garante ao menos uma elite por faixa povoada e uma na posição ocupada mais próxima da câmara na última faixa.
- Chefes, invocações especiais, mapas gerais e dungeons mantêm regras próprias.
- A reabertura da mesma tentativa preserva a fração de vida, os inimigos derrotados e os abates anteriores. Os valores de fichas antigas são recalculados.

## Equipamentos por abate

Abra uma ficha descoberta e expanda **Equipamentos por abate**. Escolha Comum ou Elite para ver o conjunto básico e o territorial lado a lado. Para chefes, a ficha já mostra o saque garantido. Cada coluna traz a chance total do conjunto e cada linha mostra a chance de uma peça específica daquele conjunto em um abate.

| Inimigo | Qualquer peça | Cada peça básica | Cada peça territorial | Sem peça |
| --- | ---: | ---: | ---: | ---: |
| Comum | 10% | 1,0625% | 0,1875% | 90% |
| Elite | 35% | 2,625% | 1,75% | 65% |
| Chefe | 100% | 2,5% | 10% | 0% |

Cada abate elegível rende no máximo uma peça. Por exemplo, a Dama Abissal deixa uma peça de Pele Abissal em 80% dos abates. Como as oito posições têm o mesmo peso, a chance de um anel desse conjunto é 10% por abate. **Raridade da peça obtida** considera apenas abates que deram uma peça. Invocações, dungeons e mapas gerais não rendem equipamento.

A ficha e o combate usam as mesmas regras em lootRules e lootSets. Execute node tests/saque.cjs para validar as fichas, os limites de sorteio e as chances dos 20 territórios.

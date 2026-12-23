# Equipamentos de Lâminas do Labirinto

Cada PNG contém oito ícones transparentes de 256 × 256 em uma grade de quatro colunas e duas linhas. A primeira linha contém capacete, peitoral, calça e botas. A segunda contém luvas, espada, anel e colar.

Os catálogos JSON identificam a ordem dos espaços e os arquivos de cada família. A célula de índice i, a partir de zero, começa em x = (i % 4) × 256 e y = floor(i / 4) × 256.

## Atributos e efeitos previstos

Os PNGs e catálogos são recursos de inventário. Os bônus abaixo são propostas de design. Ainda não há alterações no combate, valores numéricos ou quantidade de peças definida para ativar cada efeito.

### Equipamentos convencionais

Avançar de tier aumenta o atributo principal de cada peça. A arma equipada melhora as espadas orbitais. O T10 corresponde à Armadura da Criação.

| Peça | Atributo previsto |
| --- | --- |
| Capacete | Vida máxima |
| Peitoral | Defesa |
| Calça | Resistência a efeitos negativos |
| Botas | Velocidade de movimento |
| Luvas | Velocidade de ataque |
| Espada | Dano das espadas orbitais |
| Anel | Chance de crítico |
| Colar | Dano crítico |

| Tier | Folha de sprites | Identidade visual |
| --- | --- | --- |
| T1 | [Aprendiz](tiers/t1-aprendiz.png) | Couro, linho, madeira e ferro simples. |
| T2 | [Aventureiro](tiers/t2-aventureiro.png) | Couro reforçado com placas e rebites de bronze. |
| T3 | [Mercenário](tiers/t3-mercenario.png) | Malha de ferro, proteções rígidas e tiras de couro vermelho. |
| T4 | [Cavaleiro](tiers/t4-cavaleiro.png) | Placas de aço temperado sobre tecido azul. |
| T5 | [Veterano](tiers/t5-veterano.png) | Aço negro em camadas com bordas de prata. |
| T6 | [Guardião](tiers/t6-guardiao.png) | Mitril azul-claro em placas finas e leves. |
| T7 | [Conquistador](tiers/t7-conquistador.png) | Adamantita maciça com detalhes dourados e emblemas de leão. |
| T8 | [Imperial](tiers/t8-imperial.png) | Oricalco vermelho com louros gravados no metal. |
| T9 | [Celestial](tiers/t9-celestial.png) | Prata estelar, cristais translúcidos e inscrições luminosas. |
| T10 | [Ancestral](tiers/t10-ancestral.png) | Armadura da Criação em cristal primordial, com estrelas e órbitas douradas. |

### Equipamentos de território

A numeração indica o território de origem. Cada efeito é associado ao conjunto.

| Território | Folha de sprites | Identidade visual | Efeito previsto |
| --- | --- | --- | --- |
| 1 · Labirinto dos Slimes | [Pele Abissal](territorios/01-pele-abissal.png) | Gel verde com bolhas de âmbar em molduras de bronze. | **Absorção de dano**. Absorve parte do dano recebido em uma barreira. |
| 2 · Floresta Sepultada | [Tecelão Sombrio](territorios/02-tecelao-sombrio.png) | Quitina escura, teias claras e gotas de veneno verde. | **Envenenamento**. Golpes aplicam veneno que causa dano ao longo do tempo. |
| 3 · Sepulcro do Sol | [Ferrão Imperial](territorios/03-ferrao-imperial.png) | Placas segmentadas e ferrões de escorpião. | **Perfuração de armadura**. Os golpes ignoram parte da armadura do alvo. |
| 4 · Catedral dos Ventos Perdidos | [Asas Espectrais](territorios/04-asas-espectrais.png) | Asas de mariposa translúcidas e seda lilás. | **Esquiva**. Concede chance de evitar um golpe recebido. |
| 5 · Forja do Coração Adormecido | [Coração Vulcânico](territorios/05-coracao-vulcanico.png) | Basalto rachado em volta de um núcleo de magma. | **Queimadura**. Incendeia o alvo e causa dano periódico de fogo. |
| 6 · Vale dos Uivos Silenciosos | [Presa Invernal](territorios/06-presa-invernal.png) | Pele de lobo, presas e cristais de gelo. | **Congelamento**. Acumula frio até congelar o inimigo brevemente. |
| 7 · Palácio das Mil Faces | [Reflexo de Vidro](territorios/07-reflexo-de-vidro.png) | Escamas espelhadas e serpentes de vidro. | **Reflexão de dano**. Devolve ao atacante parte do dano recebido. |
| 8 · Abismo das Vozes Roubadas | [Eco Profundo](territorios/08-eco-profundo.png) | Asas de morcego e ondas sonoras em magenta. | **Repetição de ataques**. Repete um ataque com potência reduzida. |
| 9 · Jardim das Memórias Petrificadas | [Marfim Eterno](territorios/09-marfim-eterno.png) | Galhadas, madeira petrificada e marfim esculpido. | **Fortificação**. Ao sofrer golpes, acumula defesa temporária. |
| 10 · Arquivo dos Nomes Apagados | [Tinta Proibida](territorios/10-tinta-proibida.png) | Penas de corvo, pergaminhos e selos violetas. | **Maldição**. Amaldiçoa o alvo para aumentar o dano que ele recebe. |

## Exportação

Na raiz do projeto, execute `npm install` e `node tools/exportar-equipamentos.cjs`. O comando verifica os ícones e cria PNGs individuais e folhas de 32, 64, 128 e 256 pixels por célula em `exportados/`. Use uma pasta de destino separada das fontes.

# Lâminas do Labirinto — Inventário geral

A mochila começa vazia. Na campanha, apenas monstros e chefes deixam equipamentos, inclusive as peças do Aprendiz. A lâmina inicial continua disponível para lutar. A migração preserva peças compatíveis. Ao morrer, Lyra perde todas as peças equipadas e guardadas, inclusive armas de saque e armaduras antigas, e os fragmentos. O retrato fixo de Lyra mantém o visual original. O espaço de arma volta a mostrar a espada inicial. A consulta pausa o combate.

## Uso

- Toque em uma peça para comparar e equipar. Ao trocar, a anterior retorna para a mochila. Uma posição vazia filtra por tipo. Use Todos para limpar.
- Selecione um espaço ocupado para retirar a peça. O filtro ativo continua valendo após a troca.
- Desmontar exige duas etapas e só funciona para peças guardadas. As peças normais rendem 2 a 16 fragmentos. As armaduras de Vigia, Prospector e Erudito mantêm os custos, melhorias e limite próprios, na mesma mochila.
- A arma aumenta o dano da espada de Lyra. O ataque exibido inclui os bônus de equipamento e técnicas, antes de críticos e defesas. A animação mantém a espada da Oni.
- A cada cinco níveis, até o 35, uma nova técnica reforça o corte. A melhor contribui integralmente e as outras contribuem com 15% cada. A forja beneficia todas.

## Parâmetros iniciais para teste

| Origem | Chance de peça | Chance de conjunto local entre as peças |
| --- | ---: | ---: |
| Comum | 10% | 15% |
| Elite | 35% | 40% |
| Chefe | 100% | 80% |

Criaturas invocadas e dungeons auxiliares ficam fora do sorteio. A cada dois territórios o tier básico sobe um nível. O conjunto local recebe o mesmo valor base do tier correspondente. Veja as regras dos efeitos em [Conjuntos](CONJUNTOS.md).

Atributos principais de capacete, peitoral, calça, botas, luvas, arma, anel e colar correspondem a vida, defesa, resistência a efeitos, movimento, velocidade de ataque, dano do corte, chance e dano crítico. A defesa reduz o dano recebido. A resistência encurta pólen, teia e veneno. O crítico inicial tem multiplicador 1,5 e precisa de chance fornecida por equipamento.

Comum, Incomum, Raro, Épico, Lendário, Mítico, Celestial e Cósmico concedem de zero a sete bônus distintos e de 0% a 35% sobre o atributo principal. Os dois últimos só saem de chefes no labirinto. Cada cópia conserva seu sorteio. A visualização carrega 60 itens por vez.

## Salvamento e validação

A versão 18 mantém wardrobe, equipment e orbitRanks para os itens atuais, as armaduras antigas e as técnicas de espada. Execute node tests/inventario.cjs e node tests/ativo.cjs para conferir as trocas e a migração.

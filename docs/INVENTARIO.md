# Lâminas do Labirinto — Inventário geral

A mochila começa vazia. Na campanha, apenas monstros e chefes deixam equipamentos, inclusive as peças do Aprendiz. A lâmina inicial continua disponível para lutar. A migração preserva peças compatíveis. Ao morrer, Lyra perde todas as peças equipadas e da mochila, inclusive armas de saque e armaduras antigas, e os fragmentos. O retrato fixo de Lyra mantém o visual original. O espaço de arma volta a mostrar a espada inicial. A consulta pausa o combate.

## Uso

- Toque em uma peça para comparar e equipar. Ao trocar, a anterior retorna para a mochila. Uma posição vazia filtra por tipo. Use Todos para limpar.
- Selecione um espaço ocupado para retirar a peça. O filtro ativo continua valendo após a troca.
- Desmontar exige duas etapas e só funciona para peças da mochila. As peças normais rendem 2 a 16 fragmentos. As armaduras de Vigia, Prospector e Erudito mantêm os custos, melhorias e limite próprios, na mesma mochila.
- A arma aumenta o dano da espada de Lyra. O ataque exibido inclui os bônus de equipamento e da crônica, antes de críticos e defesas. A animação mantém a espada da Oni.

## Baú

Abra o cofre junto à barraca ou o botão **Baú** no acampamento. Em **Com Lyra**, deposite ouro ou peças. **Guardar mochila** preserva o equipamento em uso. Selecione uma peça equipada para desequipá-la e guardá-la. Em **No baú**, retire uma peça ou todas. Elas retornam à mochila com a mesma raridade e os mesmos atributos. O equipamento depositado não conta para os bônus ativos.

Ambas as abas aceitam uma quantidade inteira de ouro ou **Máx.**. A derrota preserva o ouro dos dois lados e as peças depositadas. Fragmentos não entram no baú. A espada inicial está sempre disponível. Veja o [exemplo de recuperação](GDD.md#baú-do-acampamento).

## Parâmetros iniciais para teste

| Origem | Chance de peça | Chance de conjunto local entre as peças |
| --- | ---: | ---: |
| Comum | 10% | 15% |
| Elite | 35% | 40% |
| Chefe | 100% | 80% |

Criaturas invocadas ficam fora do sorteio. A cada dois territórios o tier básico sobe um nível. O conjunto local recebe o mesmo valor base do tier correspondente. Veja as regras dos efeitos em [Conjuntos](CONJUNTOS.md).

Atributos principais de capacete, peitoral, calça, botas, luvas, arma, anel e colar correspondem a vida, defesa, resistência a efeitos, movimento, velocidade de ataque, dano do corte, chance e dano crítico. A defesa reduz o dano recebido. A resistência encurta pólen, teia e veneno. O crítico inicial tem multiplicador 1,5 e precisa de chance fornecida por equipamento.

Comum, Incomum, Raro, Épico, Lendário, Mítico, Celestial e Cósmico concedem de zero a sete bônus distintos e de 0% a 35% sobre o atributo principal. Os dois últimos só saem de chefes no labirinto. Cada cópia conserva seu sorteio. A visualização carrega 60 itens por vez.

## Salvamento e validação

O formato 22 mantém `wardrobe` e `equipment` para os itens carregados e `vault` para o baú. Execute `node tests/inventario.cjs`, `node tests/portal-retorno.cjs` e `node tests/bau.cjs` para conferir trocas, depósito, retirada, falhas de gravação e recarga após derrota.

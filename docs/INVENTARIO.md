# Lâminas do Labirinto — Inventário geral

Abra index.html mantendo assets ao lado. O arquivo portátil laminas-inventario.html é uma demonstração independente. Ele abre com os 240 modelos disponíveis, incluindo oito peças Celestiais do tier 9 já em uso, de raridades variadas. Uma campanha nova em index.html recebe as oito peças comuns do Aprendiz na mochila. Acesso pelo botão Inventário ou pela primeira aba da barra de recursos. O combate pausa durante a consulta.

## Uso

- Toque em uma peça para comparar e equipar. Ao trocar, a anterior retorna para a mochila. Uma posição vazia filtra por tipo. Use Todos para limpar.
- Selecione um espaço ocupado para retirar a peça. O filtro ativo continua valendo após a troca.
- Desmontar exige duas etapas e só funciona para peças guardadas. As peças normais rendem 2 a 16 fragmentos. As invocações de Vigia, Prospector e Erudito mantêm os custos, melhorias e limite próprios, na mesma mochila.
- A arma altera a aparência das lâminas em combate. A prévia usa o herói selecionado, com armaduras e acessórios indicados pelos ícones. O ataque soma o dano base das lâminas ativas antes do crítico e das defesas do alvo.
- A órbita é fortalecida diretamente com ouro, com até oito lâminas. O custo cresce depois de completar a órbita. A forja, melhorias de posição, sorte e progresso de missões permanecem. A compra automática e a fusão de peças de reserva saíram junto com a antiga grade.

## Parâmetros iniciais para teste

| Origem | Chance de peça | Chance de conjunto local entre as peças |
| --- | ---: | ---: |
| Comum | 10% | 15% |
| Elite | 35% | 40% |
| Chefe | 100% | 80% |

Criaturas invocadas e dungeons auxiliares ficam fora do sorteio. A cada dois territórios o tier básico sobe um nível. O conjunto local recebe o mesmo valor base do tier correspondente. Efeitos temáticos são indicados como planejados.

Atributos principais de capacete, peitoral, calça, botas, luvas, arma, anel e colar correspondem a vida, defesa, resistência a efeitos, movimento, velocidade de ataque, dano orbital, chance e dano crítico. A defesa reduz o dano recebido. A resistência encurta pólen, teia e veneno. O crítico inicial tem multiplicador 1,5 e precisa de chance fornecida por equipamento.

Comum, Incomum, Raro, Épico, Lendário, Mítico, Celestial e Cósmico concedem de zero a sete bônus distintos e de 0% a 35% sobre o atributo principal. Os dois últimos só saem de chefes no labirinto. Cada cópia conserva seu sorteio. A visualização carrega 60 itens por vez.

## Salvamento e validação

A versão 17 usa wardrobe para os novos itens, equipment para compatibilidade com as três famílias antigas e orbitRanks para as oito posições de combate. A migração mantém os níveis ativos e prioriza as reservas mais fortes, substituindo a menor posição ou subindo um nível em caso de empate. Reservas inferiores sem espaço deixam de existir. Faça uma cópia dos dados antes de testar migração. A demonstração usa teste-inventario, separado da campanha laminas. A persistência depende do armazenamento local do navegador.

O pacote contém os testes específicos e de regressão usados nesta versão. Com Node 24 e @napi-rs/canvas instalado, execute node tests/inventario.cjs. Para gerar a versão portátil, execute node tools/demo-inventario.cjs. As suítes antigas de fusão e interação com a grade removida estão fora deste pacote.

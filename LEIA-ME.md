# Lâminas do Labirinto

## Jogar

Abra index.html com a pasta assets ao lado ou use laminas-acao.html, que já contém as imagens. A campanha começa no primeiro dos 20 territórios. Use as setas, WASD ou toque no chão para escolher o destino. As lâminas giram durante o combate. Controle a distância, desvie dos golpes e procure a câmara do chefe. Consulte o mapa para ver as regiões exploradas.

## Progressão ativa

- O jogo pausa a simulação quando a página fica oculta. Não há ganhos pelo tempo ausente, exploração automática ou desvios automáticos de trajetória.
- Cada nível concede um ponto. A redistribuição é gratuita. O herói começa com uma lâmina e ganha outra nos níveis 5, 10, 15, 20, 25, 30 e 35. Gaste ouro para fortalecer a lâmina de menor nível.
- A mochila começa vazia e os equipamentos só podem ser obtidos em combate. As peças já adquiridas continuam disponíveis. Monstros deixam ouro, XP e equipamentos conforme as regras de saque. Equipe as peças em Inventário e confira os bônus em Conjuntos. Veja docs/INVENTARIO.md, docs/CONJUNTOS.md e docs/BESTIARIO.md.
- Restam as dungeons de ouro, XP e gemas. Gemas substituem os rubis nas missões que pagavam essa moeda.
- Foram removidos maçãs, rubis, pets, seleção e invocação de heróis, invocação de espadas, renascimento do jogador, barras, artefatos, trevos e gestão de cidades. As cidades da campanha e as cenas de purificação dos chefes continuam no jogo.

## Salvamento local

O formato 18 preserva a aparência anterior, o inventário, a órbita e o progresso da campanha compatível. Devolve os pontos gastos na habilidade de barras e retorna ao mapa de origem se a partida estava em uma dungeon removida. Saldos e bônus dos sistemas encerrados são descartados. Faça uma cópia do salvamento antes de migrar se quiser voltar à versão antiga.

O navegador precisa ter acesso à mesma chave laminas.save na mesma origem. Arquivos locais diferentes podem ter armazenamento separado. O modo de testes usa outra chave. Nova expedição inicia outra campanha.

## Desenvolvimento

Com Node.js 24, execute npm install e npm test. A suíte roda o código do jogo em Node com Canvas e eventos simulados. Execute npm run portatil para gerar a campanha portátil. Para testar os equipamentos separadamente, execute node tools/demo-conjuntos.cjs.

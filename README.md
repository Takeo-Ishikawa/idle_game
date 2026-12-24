# Lâminas do Labirinto

RPG de ação e exploração com espadas orbitais. Os primeiros 1000 marcos formam 20 territórios contínuos. Cada labirinto tem uma câmara de chefe. O perigo aumenta conforme diminui a distância pelo caminho até a câmara.

## Guia da campanha

- [Inventário e chances de saque](docs/INVENTARIO.md) · [20 conjuntos e efeitos](docs/CONJUNTOS.md)
- [Bestiário e variantes de elite](docs/BESTIARIO.md) · [Territórios e dificuldade](docs/TERRITORIOS.md)
- [Otimizações de desempenho](docs/DESEMPENHO.md)

## Territórios

| Marcos | Território | Guardião | Forma purificada |
| --- | --- | --- | --- |
| 1–50 | Labirinto dos Slimes | Dama Abissal | Dama das Águas |
| 51–100 | Floresta Sepultada | Matriarca das Teias | Dama das Florestas |
| 101–150 | Sepulcro do Sol | Rei Escorpião | Senhor da Terra |
| 151–200 | [Catedral dos Ventos Perdidos](docs/CATEDRAL.md) | Imperatriz das Mariposas | Dama dos Ventos |
| 201–250 | [Forja do Coração Adormecido](docs/FORJA.md) | Soberano da Forja | Senhor das Chamas |
| 251–300 | [Vale dos Uivos Silenciosos](docs/VALE.md) | Loba do Inverno | Dama da Aurora |
| 301–350 | [Palácio das Mil Faces](docs/PALACIO.md) | Basilisco das Mil Faces | Senhor dos Espelhos |
| 351–400 | [Abismo das Vozes Roubadas](docs/ABISMO.md) | Rainha dos Ecos | Dama da Harmonia |
| 401–450 | [Jardim das Memórias Petrificadas](docs/JARDIM.md) | Rei dos Galhos Brancos | Senhor da Memória |
| 451–500 | [Arquivo dos Nomes Apagados](docs/ARQUIVO.md) | Arquivista das Asas Negras | Dama da Palavra |
| 501–550 | [Mar Suspenso dos Náufragos](docs/MAR.md) | Faroleiro das Almas | Senhor das Marés |
| 551–600 | [Cidade das Casas Errantes](docs/CIDADE.md) | Rainha das Casas Errantes | Senhora do Abrigo |
| 601–650 | [Deserto dos Passos Ocultos](docs/DESERTO.md) | Leviatã de Porcelana | Senhor dos Caminhos |
| 651–700 | [Arrozais da Lua Partida](docs/JADE.md) | Imperatriz das Foices de Jade | Senhora das Colheitas |
| 701–750 | [Estepe dos Trovões Acorrentados](docs/ESTEPE.md) | Patriarca dos Chifres de Cobre | Senhor das Chuvas |
| 751–800 | [Manguezal dos Sinos Submersos](docs/MANGUE.md) | Rainha da Garganta de Âmbar | Senhora das Nascentes |
| 801–850 | [Minas da Bússola Partida](docs/MINAS.md) | Rei da Couraça Magnética | Senhor do Norte |
| 851–900 | [Observatório do Céu Invertido](docs/OBSERVATORIO.md) | Rainha dos Mil Olhos | Senhora das Constelações |
| 901–950 | [Cidade das Horas Suspensas](docs/HORAS.md) | Rei dos Instantes Perdidos | Senhor das Horas |
| 951–1000 | [Festival das Lanternas Afogadas](docs/FESTIVAL.md) | Imperatriz das Nove Caudas | Senhora das Travessias |

[Campanha, combate e animações](docs/CAMPANHA.md) · [Planejamento e pendências](docs/PLANEJAMENTO.md) · [Quadros do Rei](arte/rei-escorpiao)

![A Imperatriz das Nove Caudas renasce como Senhora das Travessias](assets/campanha/dama-travessias.webp)

As 120 formas comuns dos 20 territórios têm três poses de movimento cada. Veja os [ciclos dos territórios 1 a 15](docs/MOVIMENTOS.md), os [saltos das Rãs de Âmbar](docs/MANGUE.md#movimento-dos-seis-monstros), as [investidas dos Tatus de Magnetita](docs/MINAS.md), os [voos das Corujas de Prata](docs/OBSERVATORIO.md), os [Escaravelhos do Tempo](docs/HORAS.md) e as [Raposas de Fogo-Fátuo](docs/FESTIVAL.md). Para gerar uma versão portátil com o seletor de territórios, use `node tools/demo-movimentos.cjs laminas-movimentos.html`.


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

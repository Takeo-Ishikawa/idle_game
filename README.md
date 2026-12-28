# Lâminas do Labirinto

RPG de ação e exploração com Lyra, uma espadachim oni, e combate direcional manual. Os primeiros 1000 marcos formam 20 territórios contínuos. Cada labirinto tem uma câmara de chefe. O perigo aumenta conforme diminui a distância pelo caminho até a câmara.

[Como jogar](#jogar) · [Combate em oito direções](#combate-em-oito-direções) · [Como testar](#desenvolvimento)

**[GDD oficial 1.2 · Lâminas do Labirinto](docs/GDD.md)** — Documento de design com regras, história, fichas dos 20 territórios, equipamentos, decisões e planejamento. Contém spoilers.

## Combate em oito direções

Na metade direita da área de controles, deslize rapidamente para esquivar ou mantenha o toque para defender. A partir da guarda, arraste para cima e solte para executar a carga ou deslize para o lado para usar o especial. No teclado, use Shift, K, L e I, respectivamente.

O [primeiro território](docs/GDD.md#territorio-01) tem seis ataques próprios dos slimes e uma luta contra a Dama com invocações interrompíveis. O bestiário registra as respostas a cada ataque.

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

As seis formas dos slimes têm 15 quadros por direção. As formas comuns dos demais territórios mantêm três poses de movimento cada. Veja os [ciclos dos territórios 1 a 15](docs/MOVIMENTOS.md), os [saltos das Rãs de Âmbar](docs/MANGUE.md#movimento-dos-seis-monstros), as [investidas dos Tatus de Magnetita](docs/MINAS.md), os [voos das Corujas de Prata](docs/OBSERVATORIO.md), os [Escaravelhos do Tempo](docs/HORAS.md) e as [Raposas de Fogo-Fátuo](docs/FESTIVAL.md). Para gerar uma versão portátil com o seletor de territórios, use `node tools/demo-movimentos.cjs laminas-movimentos.html`.


## Jogar

Abra `index.html` com a pasta `assets` ao lado. No celular, prefira o [HTML portátil](#desenvolvimento), que incorpora as imagens em um único arquivo.

1. No acampamento, toque no portão ao norte ou use **Menu → Entrar no labirinto**.
2. Na região inferior da área de jogo, arraste à esquerda para andar. Aponte e toque à direita para atacar. Encadeie três golpes para executar o giro. No computador, use WASD ou as setas e ataque com **Espaço** ou **J**.
3. Toque na parte superior do cenário para traçar um caminho. Toque no minimapa para ampliar a área descoberta. Procure o arco da câmara. É possível entrar sem derrotar todos os monstros dos corredores.
4. Equipe o saque pelo **Inventário** e consulte as chances de cada peça no **Bestiário**.
5. Na câmara, derrote o guardião e os demais inimigos. Avance o diálogo após a purificação para abrir o portal.

## Retorno e derrota

No primeiro labirinto, volte ao arco turquesa da entrada. Toque em **Voltar ao acampamento** ou pressione **E** junto ao arco. O mapa, os inimigos, os PV, o saque e a exploração ficam preservados. Nos demais territórios, use **Menu → Acampamento**.

![Baú ao lado da barraca](docs/acampamento-bau.png)

Toque no cofre ou em **Baú**. Na aba **Com Lyra**, guarde ouro ou peças. **Guardar mochila** deixa os itens equipados com Lyra. Para proteger uma peça em uso, selecione **Desequipar e guardar**. Na aba **No baú**, retire ouro e equipamentos. As peças retiradas vão para a mochila.

**Ao morrer**, Lyra perde as peças em uso, a mochila e os fragmentos. Todo o ouro e o conteúdo do baú permanecem. Após três segundos, Lyra volta ao acampamento com a espada inicial. A próxima entrada começa em outro mapa do mesmo território. [Regras de recuperação](docs/GDD.md#06--derrota-e-persistência).

## Salvamento

O formato 22 usa a chave `laminas.save`. Mantenha o mesmo navegador e a mesma origem. Arquivos locais com nomes ou caminhos diferentes podem ter salvamentos separados. Confira o progresso antes de excluir uma versão anterior. O botão **Nova expedição** reinicia a campanha. O seletor de testes usa outra chave.

## Desenvolvimento

Com Node.js 24, execute na raiz do repositório

```sh
npm install
npm test
npm run portatil -- laminas-bau.html
```

O último comando gera o HTML portátil da campanha. Para servir os arquivos localmente, execute `python -m http.server 8000` na raiz e abra [a campanha](http://localhost:8000/) ou [o seletor de testes](http://localhost:8000/?teste=1). Use a campanha normal para validar o acampamento e a derrota. O seletor mantém o retorno por marco para repetir encontros.

Consulte [a documentação de Lyra](docs/LYRA.md), [os territórios](docs/TERRITORIOS.md), [o bestiário](docs/BESTIARIO.md), [o inventário](docs/INVENTARIO.md) e [os conjuntos](docs/CONJUNTOS.md).

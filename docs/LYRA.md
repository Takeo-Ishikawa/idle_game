# Lyra e a campanha de ação

## Do acampamento ao portal

Lyra, a espadachim oni, começa no acampamento. Siga a trilha até o portão ao norte, toque nele ou use a opção de entrada no menu. O acampamento e o labirinto compartilham a barra de vida, o nível, o menu e a navegação inferior. A apresentação da área desaparece gradualmente em 4,5 segundos. A câmera usa zoom 2× nos labirintos e câmaras.

A interface deixou de reservar espaço para o título permanente, a barra rosa de progresso, as instruções de toque e o painel da espada. O menu ocupa o antigo lugar de Pausar. A simulação do labirinto para enquanto Lyra está no acampamento, durante a consulta ao inventário ou ao mapa ampliado e quando a página fica oculta.

| Ação | Celular | Teclado |
| --- | --- | --- |
| Mover e apontar | Arraste na metade esquerda, abaixo dos 45% superiores do cenário | WASD ou setas |
| Atacar | Toque na metade direita da mesma região | Espaço ou J |
| Seguir até um ponto | Toque na parte superior do cenário | Use o mouse para clicar no destino |

O joystick e o botão de ataque aparecem sob os dedos. Soltar um deles mantém o outro ativo. O aro dourado indica a recuperação. O jogo aceita um golpe por toque ou pressionamento. Segurar o botão não repete o ataque. Parada, Lyra usa a última direção apontada.

## Combate e progressão

A animação tem quatro direções. A orientação fica definida no início do corte. No instante do impacto, a espada acerta uma vez cada inimigo à frente dentro do alcance e com passagem livre. A posição do inimigo nesse instante importa. É possível errar um golpe e atingir vários alvos com outro.

As antigas lâminas orbitais deram lugar a técnicas da mesma espada. Lyra começa com uma e ganha outra a cada cinco níveis até o 35. A mais forte contribui integralmente e cada uma das demais soma 15% de sua força. Em **Habilidades**, Reforçar usa ouro na técnica mais fraca e Treinar melhora a técnica escolhida. Cada nível concede um ponto e a redistribuição é gratuita.

O [inventário geral](INVENTARIO.md) reúne as oito posições, os dez tiers básicos e os vinte [conjuntos territoriais](CONJUNTOS.md). Lyra mantém a ilustração fixa em alta resolução. O equipamento altera os atributos e os ícones. A mochila começa vazia. Não há compra de armaduras. Consulte **Bestiário → Equipamentos por abate** para separar a chance de obter uma peça da distribuição de raridade entre os itens obtidos.

Permanecem missões, títulos, marcos e dungeons de ouro, experiência e gemas. Foram retirados os ganhos offline, a exploração e os ataques automáticos, maçãs, rubis, seleção e invocação de heróis, invocações de espadas e pets, renascimento do jogador, barras, artefatos, trevos e gestão de cidades. As cidades temáticas e a purificação dos chefes continuam na campanha.

## O que acontece ao sair

| Situação | Resultado |
| --- | --- |
| Voltar pelo menu | Conserva o labirinto, os inimigos, o equipamento e a exploração. |
| Sair de uma dungeon auxiliar | Encerra o desafio e recupera a cena de origem. A chave usada continua gasta. |
| Lanterna de Travessia das Chamas disponível | Evita o golpe fatal uma vez por expedição. A tentativa continua com os itens. |
| Morrer no labirinto, câmara ou dungeon auxiliar | Perde peças vestidas e guardadas, fragmentos e bônus de conjunto. Retorna após três segundos com a espada inicial. |
| Reabrir a partida durante a derrota | A perda já foi salva. A contagem termina e o jogo prepara o novo mapa. |

Nos 20 territórios, a derrota reinicia o setor na entrada do território atual. A nova geração sorteia corredores, posição da câmara e inimigos e restaura a névoa. O acampamento salva o mapa preparado. A reabertura mantém essa planta. Em mapas gerais após o marco 1000, a nova geração mantém o andar.

O maior marco, as técnicas, habilidades, nível, moedas, XP, missões e descobertas persistem. Repassar marcos conhecidos no labirinto não rende chaves duplicadas. **Nova expedição** é uma ação separada de reinício de campanha.

## Movimento e colisões

- A colisão inferior reserva 18 pixels para os pés e a sombra. Ao norte a cabeça pode cobrir a parede, mantendo o centro no piso. O movimento por eixo permite deslizar pela borda.
- Lyra, monstros comuns, elites e chefes usam raios de 9, 11, 13 e 32 pixels entre corpos. Mortos deixam de bloquear. Chefes têm prioridade em investidas. A separação resolve encontros no pouso, invocações e sobreposições de partidas antigas.
- A perseguição usa o caminho calculado por `flood`. A função `clearPassage` verifica se o corpo cabe no trajeto. Quando uma quina bloqueia a passagem, `chasePoint` conduz o monstro pelo centro do corredor antes da curva. A margem de parede é de 8 pixels para comuns e 10 para elites.

## Manutenção

As folhas `assets/lyra.webp`, `assets/ataques.webp` e o cenário `assets/acampamento.webp` vieram do protótipo da pasta teste na branch teste-lyra. O retrato usa `assets/lyra-retrato.webp`. O gerador portátil incorpora as imagens diretamente no HTML.

Rode `npm test` na raiz. Os testes usam Node.js e Canvas com eventos simulados.

| Arquivos em tests/ | Cobertura |
| --- | --- |
| oni.cjs e tela.cjs | Portão, controles simultâneos, cancelamento, ataque manual e interface |
| saque.cjs e inventario.cjs | Fichas, sorteios, trocas, filtros e migração |
| lyra-derrota.cjs e novo-labirinto.cjs | Perda de itens, nova planta, recarga, 20 territórios, chefes e chaves |
| colisao.cjs | Paredes, fila, contato em 16 ângulos e alcance do chefe |
| quinas.cjs e curvas.cjs | 192 cenários de esquina e 1.728 verificações de perseguição em grupo |

Para testar no celular, caminhe junto às paredes superior e inferior, atraia três slimes por duas curvas e ataque sem soltar o joystick. Em seguida compare uma saída voluntária com uma derrota. Confira o mapa e a mochila antes e depois de recarregar.

# Planejamento de Lâminas do Labirinto

A campanha temática alcança o andar 300. Veja o [Vale](VALE.md). O andar 301 retoma o gerador geral.

## O que já está jogável

| Entrega | Resultado |
| --- | --- |
| Base do RPG | Heróis e fragmentos, espadas orbitais, forja, inventário, fusão, melhorias por posição, automação e habilidades. |
| Progressão permanente | Pets, dungeons, artefatos, renascimento do jogador, Cidade, equipamentos, missões, títulos, marcos, trevos, gerente, companheiros e ganhos offline. |
| Exploração | Mapas por semente, escala variável, modo Auto, câmera 2×, minimapa, panorâmica com névoa e profundidade dos personagens. |
| Combate | PV, Vida máxima, retorno após derrota, ataques individuais, fúria, esquiva automática, efeitos de veneno e teia. |
| Capítulos | Seis formas comuns e um soberano por família. Seis câmaras com quatro golpes por chefe e desfechos com purificação, diálogo e autorização do portal. |
| Última entrega | Vale, seis lobos, quatro ataques da Loba, Dama da Aurora e portal do 301. |

As regras de cada encontro e os arquivos usados estão em [Campanha](CAMPANHA.md). Consulte o [README](../README.md) para economia, desbloqueios e comandos.

## Direção definida para a continuação

- A busca pelos irmãos continua após o Vale. O próximo capítulo começa no 301.
- O conceito do **Eclipse** fica reservado para uma fase mais avançada. A magia Fenda do eclipse da Dama Abissal já faz parte do primeiro encontro.
- Manter famílias coerentes com os ambientes, ataques que possam ser reconhecidos pela postura e chefes com identidades próprias. A apresentação das formas purificadas deve refletir que o restante do labirinto continua em perigo.
- Manter os baús desativados por enquanto. A passagem depende do combate e, nas câmaras, da conclusão da conversa.

## Próximas etapas propostas

1. **Validar em celular e computador.** Jogar os seis finais em modo manual e Auto. Registrar duração, mortes, dano recebido e equipamento usado antes de ajustar números. Observar se o combate continua legível com oito espadas.
2. **Definir a família do andar 301.** Avaliar a proposta das Serpentes de Vidro descrita abaixo.
3. **Fazer um primeiro encontro jogável.** Criar o piso, uma criatura comum e uma mecânica que peça uma decisão diferente de desviar dos poços, romper a teia ou sair do rastro do Rei. Verificar tamanho, sombra, colisão e leitura a 2× antes de produzir o restante dos sprites.
4. **Expandir o capítulo após aprovar o conceito.** Distribuir evoluções, calibrar a cadência, implementar a câmara e os padrões de ataque, depois produzir as animações de fúria, derrota e purificação. Escrever o diálogo e testar a transição e a retomada do salvamento.

## Proposta para os andares 301–350 · Palácio das Mil Faces

**Em avaliação.** A pista da Dama da Aurora ganha uma função no combate. Ao atravessar o lago, o herói encontra uma galeria de obsidiana inundada. Um reflexo desliza pela água antes que a primeira serpente saia de um espelho.

| Andares | Região | Serpentes de Vidro e comportamento |
| --- | --- | --- |
| 301–308 | Átrio das Máscaras | A Lasca Viva deixa ondulações nas poças. |
| 309–316 | Átrio das Máscaras | A Víbora de Prata anuncia o bote pelo reflexo. |
| 317–324 | Galerias de Mercúrio | A Serpente Especular cria uma cópia sem reflexo. |
| 325–332 | Galerias de Mercúrio | A Naja de Cristal atravessa espelhos ligados por veios de ouro. |
| 333–340 | Salões de Obsidiana | A Cascavel Prismática divide um feixe ao atingir o vidro. |
| 341–349 | Salões de Obsidiana | A Guarda das Mil Faces oculta a cabeça verdadeira entre imagens falsas. |
| 350 | Trono do Espelho Partido | O Basilisco das Mil Faces retorna como Senhor dos Espelhos. |

O chefe imita os guardiões libertos. Só o corpo verdadeiro desloca a água. Durante a fúria, o jogador pode conduzir um bote contra um espelho para quebrá-lo e reduzir o número de cópias. Após a purificação, o Senhor dos Espelhos revela que alguém roubou o reflexo de um dos irmãos.

No primeiro protótipo, testar uma serpente e uma cópia. As ondas precisam ser perceptíveis sob oito espadas a 2×. O Auto deve reagir à mesma pista visual. As cópias não contam para a abertura do portal.

## Pendências sem data definida

A Loja continua reservada. Melhorias automáticas de habilidades, consumíveis, bônus temporários, rankings, configurações, códigos e transferência de progresso permanecem em avaliação. Antes de distribuir comercialmente, conferir os direitos dos recursos herdados dos pacotes de referência. A entrega atual roda em navegador.

## Validação manual antes de uma distribuição

- [ ] Abrir uma partida antiga e conferir herói, inventário, saldo e Vida máxima. Entrar e sair de uma dungeon a partir de um mapa ampliado.
- [ ] Usar o mapa por toque, pinça e mouse. Confirmar que a névoa não revela inimigos distantes e que a câmera volta ao herói ao fechar.
- [ ] Passar atrás dos chefes e depois à frente. Conferir as patas, sombras e o ponto de apoio das formas purificadas.
- [ ] Vencer com e sem guardas vivos, aguardar o diálogo e concluir a última fala. Reabrir a partida durante a animação, durante a conversa e após abrir o portal.
- [ ] Conferir 50 → 51, 100 → 101, 150 → 151, 200 → 201, 250 → 251 e 300 → 301 em tela pequena. Medir o tempo de abertura e o uso de memória dos atlas em aparelho de entrada.

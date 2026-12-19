# Planejamento de Lâminas do Labirinto

A campanha temática alcança o andar 200. Veja o [capítulo das mariposas](CATEDRAL.md). O andar 201 retoma o gerador geral.

## O que já está jogável

| Entrega | Resultado |
| --- | --- |
| Base do RPG | Heróis e fragmentos, espadas orbitais, forja, inventário, fusão, melhorias por posição, automação e habilidades. |
| Progressão permanente | Pets, dungeons, artefatos, renascimento do jogador, Cidade, equipamentos, missões, títulos, marcos, trevos, gerente, companheiros e ganhos offline. |
| Exploração | Mapas por semente, escala variável, modo Auto, câmera 2×, minimapa, panorâmica com névoa e profundidade dos personagens. |
| Combate | PV, Vida máxima, retorno após derrota, ataques individuais, fúria, esquiva automática, efeitos de veneno e teia. |
| Capítulos | Seis formas comuns e um soberano por família. Quatro câmaras com quatro golpes por chefe e desfechos com purificação, diálogo e autorização do portal. |
| Última entrega | Catedral, seis evoluções de mariposas, Imperatriz, quatro padrões, Dama dos Ventos e portal do 201. |

As regras de cada encontro e os arquivos usados estão em [Campanha](CAMPANHA.md). Consulte o [README](../README.md) para economia, desbloqueios e comandos.

## Direção definida para a continuação

- A busca pelos irmãos continua após a Catedral. O próximo capítulo começa no 201.
- O conceito do **Eclipse** fica reservado para uma fase mais avançada. A magia Fenda do eclipse da Dama Abissal já faz parte do primeiro encontro.
- Manter famílias coerentes com os ambientes, ataques que possam ser reconhecidos pela postura e chefes com identidades próprias. A apresentação das formas purificadas deve refletir que o restante do labirinto continua em perigo.
- Manter os baús desativados por enquanto. A passagem depende do combate e, nas câmaras, da conclusão da conversa.

## Próximas etapas propostas

1. **Validar em celular e computador.** Jogar os quatro finais em modo manual e Auto. Registrar duração, mortes, dano recebido e equipamento usado antes de ajustar números. Observar se o combate continua legível com oito espadas.
2. **Definir a família do andar 201.** Avaliar a proposta das Salamandras da Forja descrita abaixo.
3. **Fazer um primeiro encontro jogável.** Criar o piso, uma criatura comum e uma mecânica que peça uma decisão diferente de desviar dos poços, romper a teia ou sair do rastro do Rei. Verificar tamanho, sombra, colisão e leitura a 2× antes de produzir o restante dos sprites.
4. **Expandir o capítulo após aprovar o conceito.** Distribuir evoluções, calibrar a cadência, implementar a câmara e os padrões de ataque, depois produzir as animações de fúria, derrota e purificação. Escrever o diálogo e testar a transição e a retomada do salvamento.

## Proposta para os andares 201–250 · Forja do Coração Adormecido

**Em avaliação.** A campanha publicada ainda usa o gerador geral após o andar 200. Esta proposta mantém o Eclipse para uma etapa posterior.

Uma pena da Dama dos Ventos desce por uma chaminé invertida. Quando toca as cinzas, uma fileira de fornos se acende. As salamandras que temperavam as armas dos guardiões voltam a se mover, presas às armaduras que forjaram.

| Andares | Ambiente | Criatura e comportamento propostos |
| --- | --- | --- |
| 201–208 | Galerias de Cinza | Braseiro, filhote que deixa pegadas incandescentes por poucos instantes |
| 209–216 | Galerias de Cinza | Cauda de Fagulha, que anuncia uma varredura lateral ao erguer a cauda |
| 217–224 | Fundição das Correntes | Dorso de Ferro, que protege a frente e expõe os flancos ao atacar |
| 225–232 | Fundição das Correntes | Cospe-Escória, que cospe metal em brasa e cria cobertura quando ele esfria |
| 233–240 | Veias do Coração | Guarda de Basalto, que rompe a cobertura com uma investida |
| 241–249 | Veias do Coração | Ferreiro Ígneo, salamandra bípede que reaquece as placas de metal |
| 250 | Câmara da Grande Bigorna | Soberano da Forja, irmão que renasce como Senhor das Chamas |

**Mecânica central.** Um veio acende gradualmente no chão. Ao esfriar, a escória forma uma barreira temporária. O jogador escolhe entre buscar abrigo e se aproximar para manter as espadas em alcance. Testar primeiro uma sala com uma única barreira. O gerador deve preservar uma rota livre e o modo Auto deve reconhecer o abrigo.

**Luta proposta.** O Soberano derrama metal, sopra fogo, quebra a cobertura com o martelo e puxa o herói com uma corrente. Na fúria, a armadura se abre e revela o coração em brasa. Após a vitória, o fogo se concentra numa pequena chama nas mãos do guardião purificado.

## Pendências sem data definida

A Loja continua reservada. Melhorias automáticas de habilidades, consumíveis, bônus temporários, rankings, configurações, códigos e transferência de progresso permanecem em avaliação. Antes de distribuir comercialmente, conferir os direitos dos recursos herdados dos pacotes de referência. A entrega atual roda em navegador.

## Validação manual antes de uma distribuição

- [ ] Abrir uma partida antiga e conferir herói, inventário, saldo e Vida máxima. Entrar e sair de uma dungeon a partir de um mapa ampliado.
- [ ] Usar o mapa por toque, pinça e mouse. Confirmar que a névoa não revela inimigos distantes e que a câmera volta ao herói ao fechar.
- [ ] Passar atrás dos chefes e depois à frente. Conferir as patas, sombras e o ponto de apoio das formas purificadas.
- [ ] Vencer com e sem guardas vivos, aguardar o diálogo e concluir a última fala. Reabrir a partida durante a animação, durante a conversa e após abrir o portal.
- [ ] Conferir 50 → 51, 100 → 101, 150 → 151 e 200 → 201 em tela pequena. Medir o tempo de abertura e o uso de memória dos atlas em aparelho de entrada.

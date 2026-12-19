# Planejamento de Lâminas do Labirinto

A campanha temática alcança o andar 400. Veja o [Abismo](ABISMO.md). O andar 401 retoma o gerador geral.

## O que já está jogável

| Entrega | Resultado |
| --- | --- |
| Base do RPG | Heróis e fragmentos, espadas orbitais, forja, inventário, fusão, melhorias por posição, automação e habilidades. |
| Progressão permanente | Pets, dungeons, artefatos, renascimento do jogador, Cidade, equipamentos, missões, títulos, marcos, trevos, gerente, companheiros e ganhos offline. |
| Exploração | Mapas por semente, escala variável, modo Auto, câmera 2×, minimapa, panorâmica com névoa e profundidade dos personagens. |
| Combate | PV, Vida máxima, retorno após derrota, ataques individuais, fúria, esquiva automática, efeitos de veneno e teia. |
| Capítulos | Seis formas comuns e um soberano por família. Oito câmaras com quatro golpes por chefe e desfechos com purificação, diálogo e autorização do portal. |
| Última entrega | Morcegos do Eco, quatro ataques da Rainha, Dama da Harmonia e portal do 401. |

As regras de cada encontro e os arquivos usados estão em [Campanha](CAMPANHA.md). Consulte o [README](../README.md) para economia, desbloqueios e comandos.

## Direção definida para a continuação

- A busca pelos irmãos continua após o Abismo. O próximo capítulo começa no 401.
- O conceito do **Eclipse** fica reservado para uma fase mais avançada. A magia Fenda do eclipse da Dama Abissal já faz parte do primeiro encontro.
- Manter famílias coerentes com os ambientes, ataques que possam ser reconhecidos pela postura e chefes com identidades próprias. A apresentação das formas purificadas deve refletir que o restante do labirinto continua em perigo.
- Manter os baús desativados por enquanto. A passagem depende do combate e, nas câmaras, da conclusão da conversa.

## Próximas etapas propostas

1. **Validar em celular e computador.** Jogar os oito finais em modo manual e Auto. Registrar duração, mortes, dano recebido e equipamento usado antes de ajustar números. Observar se o combate continua legível com oito espadas.
2. **Definir a família do andar 401.** Avaliar a proposta dos Cervos de Marfim descrita abaixo.
3. **Fazer um primeiro encontro jogável.** Criar o piso, uma criatura comum e uma mecânica que peça uma decisão diferente de desviar dos poços, romper a teia ou sair do rastro do Rei. Verificar tamanho, sombra, colisão e leitura a 2× antes de produzir o restante dos sprites.
4. **Expandir o capítulo após aprovar o conceito.** Distribuir evoluções, calibrar a cadência, implementar a câmara e os padrões de ataque, depois produzir as animações de fúria, derrota e purificação. Escrever o diálogo e testar a transição e a retomada do salvamento.

## Proposta para os andares 401–450 · Jardim das Memórias Petrificadas

**Em avaliação.** A versão publicada usa o gerador geral a partir do 401. Os Cervos de Marfim e o Jardim ainda não foram implementados.

Ao sair do Abismo, o herói encontra uma mesa de pedra posta para a família dos guardiões. Uma cadeira está virada para a parede. Quando um cervo toca a mesa com a galhada, pétalas sobem do chão e a cena revive por um instante. É o dia da separação que a Dama da Harmonia conseguiu esconder.

| Andares | Região | Forma dominante |
| --- | --- | --- |
| 401–408 | Pomares de Alabastro | Corça de Giz |
| 409–416 | Pomares de Alabastro | Cervo de Espinhos |
| 417–424 | Alamedas das Estátuas | Galheiro de Musgo |
| 425–432 | Alamedas das Estátuas | Corça das Relíquias |
| 433–440 | Bosque das Horas Imóveis | Cervo de Ouro Partido |
| 441–449 | Bosque das Horas Imóveis | Sentinela da Última Primavera |
| 450 | Clareira da Mesa Vazia | Rei dos Galhos Brancos, purificado como Senhor da Memória |

Usar marfim rachado, musgo verde, flores de pessegueiro e luz de fim de tarde. As galhadas começam como brotos e terminam como árvores inteiras com pequenos objetos da família pendurados nos ramos.

**Primeiro protótipo.** Colocar um cervo e uma estátua em uma clareira com duas saídas. O cervo abaixa a cabeça e fixa o rumo da investida. Atrair o golpe para a estátua e sair da frente rompe a pedra, abre um atalho e expõe o cervo às espadas. A rota normal deve continuar livre. Testar a leitura da postura no zoom 2× e a navegação automática após a abertura.

**Encontro final.** Quatro estátuas guardam cenas do mesmo jantar. A cada investida bem conduzida, uma delas revive e revela uma parte do acontecimento. Na última, o herói descobre quem virou a cadeira. Na purificação, a galhada floresce e deixa no chão a primeira semente viva do jardim.

## Pendências sem data definida

O áudio próprio do Abismo segue pendente. A Loja continua reservada. Melhorias automáticas de habilidades, consumíveis, bônus temporários, rankings, configurações, códigos e transferência de progresso permanecem em avaliação. Antes de distribuir comercialmente, conferir os direitos dos recursos herdados dos pacotes de referência. A entrega atual roda em navegador.

## Validação manual antes de uma distribuição

- [ ] Abrir uma partida antiga e conferir herói, inventário, saldo e Vida máxima. Entrar e sair de uma dungeon a partir de um mapa ampliado.
- [ ] Usar o mapa por toque, pinça e mouse. Confirmar que a névoa não revela inimigos distantes e que a câmera volta ao herói ao fechar.
- [ ] Passar atrás dos chefes e depois à frente. Conferir as patas, sombras e o ponto de apoio das formas purificadas.
- [ ] Vencer com e sem guardas vivos, aguardar o diálogo e concluir a última fala. Reabrir a partida durante a animação, durante a conversa e após abrir o portal.
- [ ] Conferir 50 → 51, 100 → 101, 150 → 151, 200 → 201, 250 → 251, 300 → 301, 350 → 351 e 400 → 401 em tela pequena. Medir o tempo de abertura e o uso de memória dos atlas em aparelho de entrada.

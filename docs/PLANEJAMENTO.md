# Planejamento de Lâminas do Labirinto

A campanha temática alcança o andar 350. Veja o [Palácio](PALACIO.md). O andar 351 retoma o gerador geral.

## O que já está jogável

| Entrega | Resultado |
| --- | --- |
| Base do RPG | Heróis e fragmentos, espadas orbitais, forja, inventário, fusão, melhorias por posição, automação e habilidades. |
| Progressão permanente | Pets, dungeons, artefatos, renascimento do jogador, Cidade, equipamentos, missões, títulos, marcos, trevos, gerente, companheiros e ganhos offline. |
| Exploração | Mapas por semente, escala variável, modo Auto, câmera 2×, minimapa, panorâmica com névoa e profundidade dos personagens. |
| Combate | PV, Vida máxima, retorno após derrota, ataques individuais, fúria, esquiva automática, efeitos de veneno e teia. |
| Capítulos | Seis formas comuns e um soberano por família. Sete câmaras com quatro golpes por chefe e desfechos com purificação, diálogo e autorização do portal. |
| Última entrega | Serpentes de Vidro, quatro ataques do Basilisco, Senhor dos Espelhos e portal do 351. |

As regras de cada encontro e os arquivos usados estão em [Campanha](CAMPANHA.md). Consulte o [README](../README.md) para economia, desbloqueios e comandos.

## Direção definida para a continuação

- A busca pelos irmãos continua após o Palácio. O próximo capítulo começa no 351.
- O conceito do **Eclipse** fica reservado para uma fase mais avançada. A magia Fenda do eclipse da Dama Abissal já faz parte do primeiro encontro.
- Manter famílias coerentes com os ambientes, ataques que possam ser reconhecidos pela postura e chefes com identidades próprias. A apresentação das formas purificadas deve refletir que o restante do labirinto continua em perigo.
- Manter os baús desativados por enquanto. A passagem depende do combate e, nas câmaras, da conclusão da conversa.

## Próximas etapas propostas

1. **Validar em celular e computador.** Jogar os sete finais em modo manual e Auto. Registrar duração, mortes, dano recebido e equipamento usado antes de ajustar números. Observar se o combate continua legível com oito espadas.
2. **Definir a família do andar 351.** Avaliar a proposta dos Morcegos do Eco descrita abaixo.
3. **Fazer um primeiro encontro jogável.** Criar o piso, uma criatura comum e uma mecânica que peça uma decisão diferente de desviar dos poços, romper a teia ou sair do rastro do Rei. Verificar tamanho, sombra, colisão e leitura a 2× antes de produzir o restante dos sprites.
4. **Expandir o capítulo após aprovar o conceito.** Distribuir evoluções, calibrar a cadência, implementar a câmara e os padrões de ataque, depois produzir as animações de fúria, derrota e purificação. Escrever o diálogo e testar a transição e a retomada do salvamento.

## Proposta para os andares 351–400 · Abismo das Vozes Roubadas

**Em avaliação, ainda sem implementação.** O Senhor dos Espelhos avisa que uma voz amada pode mentir. Na descida, o herói ouve a Dama da Aurora pedir ajuda. A voz vem de uma colônia de Morcegos do Eco pendurada sob uma ponte.

| Andares | Região | Forma dominante |
| --- | --- | --- |
| 351–358 | Pontes de Calcário | Filhote do Eco |
| 359–366 | Pontes de Calcário | Asa de Cobre |
| 367–374 | Grutas Ressonantes | Orelha de Cristal |
| 375–382 | Grutas Ressonantes | Ladrão de Vozes |
| 383–390 | Garganta do Coro | Caçador de Pulsos |
| 391–399 | Garganta do Coro | Arauto da Revoada |
| 400 | Anfiteatro do Abismo | Rainha dos Ecos, purificada como Dama da Harmonia |

A primeira onda atravessa a ponte e volta pela mesma rota após tocar a rocha. O herói pode atrair a primeira passagem para um lado e cruzar para o outro antes do retorno. Testar o aviso com poeira, veios de cobre acesos e setas no chão, inclusive com o som desligado. O Auto deve considerar os dois sentidos da onda.

Na câmara final, a Rainha grava o caminho recente do herói. Uma revoada repete esse trajeto após uma pausa. O jogador pode desenhar uma rota curta junto à borda para manter o centro livre. Verificar a leitura com oito espadas e zoom de 2×.

## Pendências sem data definida

A Loja continua reservada. Melhorias automáticas de habilidades, consumíveis, bônus temporários, rankings, configurações, códigos e transferência de progresso permanecem em avaliação. Antes de distribuir comercialmente, conferir os direitos dos recursos herdados dos pacotes de referência. A entrega atual roda em navegador.

## Validação manual antes de uma distribuição

- [ ] Abrir uma partida antiga e conferir herói, inventário, saldo e Vida máxima. Entrar e sair de uma dungeon a partir de um mapa ampliado.
- [ ] Usar o mapa por toque, pinça e mouse. Confirmar que a névoa não revela inimigos distantes e que a câmera volta ao herói ao fechar.
- [ ] Passar atrás dos chefes e depois à frente. Conferir as patas, sombras e o ponto de apoio das formas purificadas.
- [ ] Vencer com e sem guardas vivos, aguardar o diálogo e concluir a última fala. Reabrir a partida durante a animação, durante a conversa e após abrir o portal.
- [ ] Conferir 50 → 51, 100 → 101, 150 → 151, 200 → 201, 250 → 251, 300 → 301 e 350 → 351 em tela pequena. Medir o tempo de abertura e o uso de memória dos atlas em aparelho de entrada.

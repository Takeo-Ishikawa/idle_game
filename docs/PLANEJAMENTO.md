# Planejamento de Lâminas do Labirinto

A campanha temática alcança o andar 500. Veja o [Arquivo](ARQUIVO.md). O andar 501 retoma o gerador geral.

## O que já está jogável

| Entrega | Resultado |
| --- | --- |
| Base do RPG | Heróis e fragmentos, espadas orbitais, forja, inventário, fusão, melhorias por posição, automação e habilidades. |
| Progressão permanente | Pets, dungeons, artefatos, renascimento do jogador, Cidade, equipamentos, missões, títulos, marcos, trevos, gerente, companheiros e ganhos offline. |
| Exploração | Dez mapas contínuos por semente, seis faixas de perigo, marcos de retorno, modo Auto, câmera 2×, minimapa, panorâmica com névoa e profundidade dos personagens. |
| Combate | PV, Vida máxima, retorno após derrota, ataques individuais, fúria, esquiva automática, efeitos de veneno e teia. |
| Capítulos | Seis formas comuns e um soberano por família. Dez câmaras com quatro golpes por chefe e desfechos com purificação, diálogo e autorização do portal. |
| Território 10 | Corvos de Tinta, Tinta Viva, quatro ataques da Arquivista, renascimento da Dama da Palavra e portal do 501. |

A [última entrega](TERRITORIOS.md) ajustou vida, dano, XP e ouro nos dez territórios. Falta medir uma campanha completa sem o equipamento do seletor, comparando exploração livre e Auto em aparelhos de entrada.

As regras de cada encontro e os arquivos usados estão em [Campanha](CAMPANHA.md). Consulte o [README](../README.md) para economia, desbloqueios e comandos.

## Direção definida para a continuação

As faixas 501–549 indicam regiões planejadas de um único mapa com câmara no marco 550. Até a implementação, o jogo usa o gerador geral nessa parte.

- A busca pelos irmãos continua após o Arquivo. A Dama da Palavra sabe que um dos irmãos pediu para ser esquecido.
- O conceito do **Eclipse** fica reservado para uma fase mais avançada. A magia Fenda do eclipse da Dama Abissal já faz parte do primeiro encontro.
- Manter famílias coerentes com os ambientes, ataques que possam ser reconhecidos pela postura e chefes com identidades próprias. A apresentação das formas purificadas deve refletir que o restante do labirinto continua em perigo.
- Manter os baús desativados por enquanto. A passagem depende do combate e, nas câmaras, da conclusão da conversa.

## Próximas etapas propostas

1. **Validar em celular e computador.** Jogar os dez finais em modo manual e Auto. Registrar duração, mortes, dano recebido e equipamento usado antes de ajustar números. Observar se o combate continua legível com oito espadas.
2. **Definir a família do andar 501.** Avaliar a proposta das Águas-vivas de Âmbar descrita abaixo.
3. **Fazer um primeiro encontro jogável.** Criar o piso, uma criatura comum e uma mecânica que peça uma decisão diferente de desviar dos poços, romper a teia ou sair do rastro do Rei. Verificar tamanho, sombra, colisão e leitura a 2× antes de produzir o restante dos sprites.
4. **Expandir o capítulo após aprovar o conceito.** Distribuir evoluções, calibrar a cadência, implementar a câmara e os padrões de ataque, depois produzir as animações de fúria, derrota e purificação. Escrever o diálogo e testar a transição e a retomada do salvamento.

## Proposta para os andares 501–550 · Mar Suspenso dos Náufragos

**Em avaliação.** A família proposta é a das Águas-vivas de Âmbar. O jogo ainda usa mapas gerais a partir do 501.

A pena dourada toca a popa de um navio encalhado e revela seu nome, *Regresso*. A água paira acima dos mastros. O herói caminha pelo leito seco enquanto as sombras das criaturas denunciam onde elas vão descer.

| Andares | Ambiente | Criatura e comportamento propostos |
| --- | --- | --- |
| 501–508 | Cais da Maré Inversa | Gota de Âmbar desce sobre a própria sombra. |
| 509–516 | Cais da Maré Inversa | Sino de Sal emite uma descarga ao tocar o chão. |
| 517–524 | Cemitério de Naus | Véu de Correnteza desvia o herói com jatos laterais. |
| 525–532 | Cemitério de Naus | Caravela de Cobre conecta duas âncoras com tentáculos elétricos. |
| 533–540 | Recife das Lanternas | Sentinela do Recife procura o último farol aceso. |
| 541–549 | Recife das Lanternas | Medusa da Maré Alta protege o grupo até descarregar a cúpula. |
| 550 | Farol Invertido | Faroleiro das Almas, purificado como Senhor das Marés. |

**Primeiro protótipo.** Testar duas lanternas no cais. Uma espada em órbita acende a lanterna ao passar por ela. O cardume segue a última luz e desce perto dela por alguns segundos. O jogador escolhe entre atrair o grupo para atacar ou abrir uma passagem. Manter uma descida periódica para quem ainda não aprendeu a usar a luz. Testar com uma e oito lâminas, toque e Auto. Um pulso e a sombra no piso devem antecipar a descarga.

**Câmara do marco 550.** O Faroleiro tem torso humano e um manto translúcido de tentáculos. A cada volta do facho, uma das três lanternas pode desviar a luz e expor o núcleo de âmbar. Após a purificação, ele reconhece o *Regresso*. O irmão pediu que apagassem seu nome porque algo no fundo do mar consegue seguir qualquer pessoa cujo nome seja pronunciado.

## Pendências sem data definida

O áudio próprio do Abismo segue pendente. A Loja continua reservada. Melhorias automáticas de habilidades, consumíveis, bônus temporários, rankings, configurações, códigos e transferência de progresso permanecem em avaliação. Antes de distribuir comercialmente, conferir os direitos dos recursos herdados dos pacotes de referência. A entrega atual roda em navegador.

## Validação manual antes de uma distribuição

- [ ] Abrir uma partida antiga e conferir herói, inventário, saldo e Vida máxima. Entrar e sair de uma dungeon a partir de um mapa ampliado.
- [ ] Usar o mapa por toque, pinça e mouse. Confirmar que a névoa não revela inimigos distantes e que a câmera volta ao herói ao fechar.
- [ ] Passar atrás dos chefes e depois à frente. Conferir as patas, sombras e o ponto de apoio das formas purificadas.
- [ ] Vencer com e sem guardas vivos, aguardar o diálogo e concluir a última fala. Reabrir a partida durante a animação, durante a conversa e após abrir o portal.
- [ ] Conferir 50 → 51, 100 → 101, 150 → 151, 200 → 201, 250 → 251, 300 → 301, 350 → 351, 400 → 401, 450 → 451 e 500 → 501 em tela pequena. Medir o tempo de abertura e o uso de memória dos atlas em aparelho de entrada.

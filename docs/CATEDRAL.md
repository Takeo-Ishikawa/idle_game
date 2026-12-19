# Catedral dos Ventos Perdidos

O capítulo começa depois do portal do Senhor da Terra, no 150. Para entrar diretamente na câmara da Imperatriz, abra o [modo de teste](http://localhost:8000/?teste=1) com o servidor local em execução, selecione o andar 200 e toque em **Gerar mapa**. O botão reinicia a expedição de teste. O progresso da campanha usa `laminas.save` e o de teste usa `teste-slimes.save`.

| Andar | Local | Estágio dominante | Comportamento |
|---|---|---|---|
| 151–158 | Claustro das Plumas | Larva Espectral | Arrasta-se pelo chão |
| 159–166 | Claustro das Plumas | Mariposa Pálida | Voo rápido de aproximação |
| 167–174 | Galerias dos Lamentos | Mariposa dos Lamentos | Reduz a rotação das espadas por 1,8 s ao acertar |
| 175–182 | Galerias dos Lamentos | Devoradora de Almas | Acelera perto do herói com visão direta |
| 183–190 | Santuário dos Céus Mortos | Serafim Profanado | Ataque lento com 32% a mais de dano base |
| 191–199 | Santuário dos Céus Mortos | Arauto do Silêncio | Pó e golpes mais frequentes |
| 200 | Catedral do Último Suspiro | Imperatriz das Mariposas | Oito guardas e duas fases |

O voo respeita as paredes do labirinto. Uma em cada quatro criaturas dos corredores mantém a forma do estágio anterior. O cenário usa piso de pedra, vitrais azuis, penas, correntes de luz e abismos. A área navegável acompanha o contorno iluminado do piso.

## Como vencer a Imperatriz

- Vendaval Fúnebre. Mova-se para cima ou para baixo antes da rajada de vento horizontal.
- Pó do Esquecimento. Evite as nuvens lilases. O efeito reduz a rotação e a frequência dos acertos por 2,5 s desde o último contato.
- Procissão das Almas. Atravesse a lacuna na fileira de mariposas em voo ondulante.
- Réquiem dos Sinos. Quatro sinos emitem ondas douradas sucessivas. Cada onda pode acertar uma vez.

Aos 50% de vida a máscara se rompe, os olhos das asas se abrem e a ordem muda. A segunda fase começa com os sinos. Após a derrota, a Imperatriz fecha as asas, forma um casulo e retorna como Dama dos Ventos. Elimine os guardas restantes e conclua as três falas para abrir o portal do 201.

## Arte e integração

Os índices dos PNGs começam em zero e seguem a ordem de leitura das folhas WebP.

- moths.webp tem 3 colunas e 6 linhas de 192 px. Cada linha contém três poses de uma evolução, reproduzidas na ordem 0, 1, 2, 1.
- empress.webp tem 3 colunas e 3 linhas de 352 px. As poses 0–2 são de voo, 3–4 de conjuração, 5 de fúria, 6 de casulo e 7–8 de purificação. Os quatro golpes usam efeitos em Canvas.
- cathedral.webp tem 4 colunas e 4 linhas de 224 px. Inclui vitral, estátua, coluna, portal, sino, candelabro, casulo, estandarte, rosácea, asas, ruínas, penas, pedestal, lustre, grade e janela circular.
- empressCasts.webp reúne 16 poses de ataque em células de 304 × 304 px. empressFx.webp contém 16 efeitos de 224 × 224 px. Cada linha corresponde, na ordem, ao Vendaval, ao Pó, à Procissão e ao Réquiem.
- windCycle.webp reúne 16 quadros de 312 × 312 px. A forma purificada usa os quadros 13 a 15 durante a conversa. A versão visual corresponde à demonstração `laminas-dama-dos-ventos.html`.

![Vendaval, pó, procissão e sinos](golpes-imperatriz.webp)

## Morte, purificação e diálogo

| Quadros | Início | Evento |
| --- | --- | --- |
| 00–03 | 0 s | A Imperatriz perde altitude e dobra as asas. |
| 04–07 | 1,13 s | As asas formam um casulo que clareia e se rompe. |
| 08–12 | 2,76 s | A Dama emerge, abre as asas e aguarda em oração. |
| 13–15 | Após 4,8 s e sem guardas vivos | A Dama agradece, pede ajuda e ergue a mão. |

O quadro 15 continua visível quando a passagem é concedida. O jogador pode avançar as falas por toque ou esperar no modo Auto. O portal permanece fechado até a conclusão da última fala.

![Transformação no altar e gestos das três falas](renascimento-imperatriz.webp)

## Como verificar

Rode `npm test` na raiz. A suíte de campanha verifica os estágios, os quatro ataques, a fúria, os quadros, o bloqueio do portal e a passagem ao 201 a 30 e 60 atualizações por segundo. Para gerar a demonstração com imagens incorporadas, use `npm run demo -- laminas-dama-dos-ventos.html`. Ainda falta conferir em aparelho físico o desempenho e o balanceamento com equipamentos obtidos durante a campanha.

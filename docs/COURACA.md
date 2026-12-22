# Rei da Couraça Magnética · Ataques do marco 850

Na raiz do repositório, execute `npm install`, `npm test` e `node tools/demo-couraca.cjs laminas-couraca.html`. O HTML já gerado também funciona separadamente.

A demonstração abre na câmara e usa o salvamento `teste-couraca.save`. Para recomeçar, selecione **17 · Chefe** e **Gerar mapa**. O vídeo mostra os ataques em sequência, com velocidade de reprodução reduzida a dois terços e sem os guardas para facilitar a leitura.

| Linha e pasta em sprites | Poses | Efeitos |
| --- | --- | --- |
| 1 · avalanche | Flexão, fechamento da couraça e rolamento | Rastro de metal e faíscas da colisão |
| 2 · inversao | Garra estendida, atração e repulsão | Vórtice azul e onda vermelha |
| 3 · cemiterio | Punhos no alto, descida e impacto | Lança suspensa e espinhos de aço |
| 4 · coracao | Braços cruzados, absorção e armadura reforçada | Fragmentos de sucata e núcleo magnético |

O atlas `assets/campanha/rei-gestos.webp` contém quatro linhas de três células de 320 × 320, com apoio em (160, 314). O atlas `assets/campanha/rei-efeitos.webp` contém quatro linhas de duas células de 224 × 224 com origem central. No pacote de arte separado, os PNGs transparentes seguem a mesma ordem em cada pasta.

A função `ironFrame` usa o tempo restante de cada ataque e acompanha a preparação mais curta na fúria. A Inversão troca de cor na mudança da força. Na Avalanche, a esfera acompanha a direção de cada trecho da rota. O impacto persiste por 420 ms. O estado reforçado aparece enquanto o escudo está ativo entre golpes. O desenho da derrota e o diálogo continuam independentes dessas poses.

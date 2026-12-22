# Movimento dos monstros comuns · territórios 1 a 15


Para testar, instale as dependências com `npm install`, execute `npm test` e gere o HTML independente com `node tools/demo-movimentos.cjs laminas-movimentos.html`. A demonstração usa um salvamento separado e permite escolher o território.

## Sprites

Cada arquivo `assets/campanha/marcha-*.webp` mede 480 × 960 px. Há seis linhas em ordem de evolução e três colunas de poses. O ponto de apoio fica em (80, 156) dentro da célula de 160 × 160. No pacote de arte separado, os originais recortados estão em `sprites/campanha/<família>/<evolução>-<pose>.png`, com numeração a partir de 1. Apenas o WebP é necessário durante o jogo.

## Reprodução

- A animação avança com a distância entre atualizações. Teleportes e paradas interrompem o ciclo. A orientação horizontal é espelhada e se mantém durante o deslocamento vertical.
- As asas e as bolsas das águas-vivas acompanham a oscilação acima da sombra. O primeiro slime salta. Lobos, cervos e bisões levantam o corpo a cada passada. As serpentes mantêm o reflexo no piso.
- Ataques e estados especiais têm prioridade. O repouso usa os desenhos de cada território. Os chefes e as rãs mantêm sua lógica anterior.
- Os dados visuais ficam em um WeakMap local. Nenhum campo foi acrescentado ao salvamento. Os atlas são carregados sob demanda.
- O vídeo de demonstração separado mostra as seis formas de cada família em pistas de comparação, à mesma velocidade. Na campanha as velocidades continuam individuais.

# Lâminas do Labirinto · Lyra

Abra `teste/index.html` no navegador, mantendo a pasta compartilhada `assets/campanha` na raiz do projeto. Para servir por HTTP, execute `python3 -m http.server 8000` na raiz e visite http://localhost:8000/teste/.

Use as setas, WASD ou toque no cenário. A entrada do labirinto fica ao norte. Após uma derrota Lyra retorna ao acampamento sem perder a progressão. No modo automático, ela sai novamente após oito segundos. Mova-se para cancelar essa partida.

O teste usa apenas `laminas.lyra.teste.v1.save` no armazenamento local. A campanha principal continua separada. O arquivo `lyra.webp` contém seis colunas de 128 px (repouso, piscada, três passos e dano) e quatro linhas (sul, oeste, leste e norte).

Com as dependências do projeto instaladas, execute `node teste/tests/lyra.cjs` na raiz para validar a campanha paralela.

## Combate corpo a corpo

Lyra empunha uma espada. Aproxime-se de um inimigo para atacar ou ligue o modo automático para persegui-lo. O corte atinge alvos à frente, respeita paredes e interrompe as linhas de tinta. O atributo de velocidade reduz o tempo entre cortes.

A folha `ataques.webp` usa quatro colunas de 224 px (guarda, preparação, corte e recuperação) e quatro linhas (sul, oeste, leste e norte). A âncora dos pés fica em (112, 177).

A migração da versão 13 para 14 equipa a melhor espada em uso, reserva 31 espaços para as demais, preserva as proteções e mantém o maior nível de treino. O ouro investido nas outras posições volta para a carteira.

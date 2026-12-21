# Lâminas do Labirinto · Lyra

Abra `teste/index.html` no navegador, mantendo a pasta compartilhada `assets/campanha` na raiz do projeto. Para servir por HTTP, execute `python3 -m http.server 8000` na raiz e visite http://localhost:8000/teste/.

Use as setas, WASD ou toque no cenário. A entrada do labirinto fica ao norte. Após uma derrota Lyra retorna ao acampamento sem perder a progressão. No modo automático, ela sai novamente após oito segundos. Mova-se para cancelar essa partida.

O teste usa apenas `laminas.lyra.teste.v1.save` no armazenamento local. A campanha principal continua separada. O arquivo `lyra.webp` contém seis colunas de 128 px (repouso, piscada, três passos e dano) e quatro linhas (sul, oeste, leste e norte).

Com as dependências do projeto instaladas, execute `node teste/tests/lyra.cjs` na raiz para validar a campanha paralela.

# Cabana da Lyra · V40

Proposta pausada na V41. Este diretório preserva o trecho do protótipo HTML da V40, com sprites WebP incorporados, para uma futura retomada. O módulo depende do jogo e não é executável isoladamente.

Na V40, a bancada permitia gastar 15 madeiras para substituir a barraca em (368, 576). A obra levava quatro segundos. A bancada ia para dentro da casa, o renascimento passava para a porta e a cama ficava no quarto. A oficina aceitava uma bancada de alquimia por 6 madeiras e a cozinha recebia um fogão. O baú ficava fora.

## Como retomar

- Consultar `cabana-v40.js` para a construção, os controles internos, as colisões, a cozinha, a alquimia e o desenho das camadas. O código usa os globais do protótipo, incluindo `visit`, `bench`, `wsPanel`, `wsSprite` e `routeTo`.
- Na V40, `groveState` guardava `lodge`, `bench`, `alchemy` e `hearth`. Preservar as estações externas e evitar cobrança duplicada ao migrar novamente.
- Reintegrar o terreno sem barraca, a ordem de desenho de `paintLodge`, o minimapa, o acesso por toque, `homeDoor`, a retomada de obras e o salvamento de `camp.inside`. Validar o retorno ao acampamento e as receitas no celular.

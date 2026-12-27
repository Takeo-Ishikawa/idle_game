# Lâminas do Labirinto

## Jogar

Abra `index.html` com a pasta `assets` ao lado. No celular, prefira o [HTML portátil](#desenvolvimento), que incorpora as imagens em um único arquivo.

1. No acampamento, toque no portão ao norte ou use **Menu → Entrar no labirinto**.
2. Na região inferior da área de jogo, arraste à esquerda para andar. Aponte e toque à direita para atacar. Cada toque dá um golpe. No computador, use WASD ou as setas e ataque com **Espaço** ou **J**.
3. Toque na parte superior do cenário para traçar um caminho. Toque no minimapa para ampliar a área descoberta. Procure o arco da câmara. É possível entrar sem derrotar todos os monstros dos corredores.
4. Equipe o saque pelo **Inventário**, melhore a espada em **Habilidades** e consulte as chances de cada peça no **Bestiário**.
5. Na câmara, derrote o guardião e os demais inimigos. Avance o diálogo após a purificação para abrir o portal.

## Retorno e derrota

**Menu → Acampamento** conserva a exploração do labirinto. Sair de uma dungeon auxiliar encerra essa tentativa.

**Ao morrer**, Lyra perde os equipamentos vestidos, o conteúdo da mochila e os fragmentos. Após três segundos volta ao acampamento com a espada inicial. A próxima entrada começa em um novo mapa do mesmo território, inclusive se a derrota aconteceu na câmara. Nível, experiência, habilidades, técnicas, moedas, descobertas do bestiário e maior marco alcançado permanecem. [Veja as regras e os testes](docs/LYRA.md).

## Salvamento

O formato 18 usa a chave `laminas.save`. Mantenha o mesmo navegador e a mesma origem. Arquivos locais com nomes ou caminhos diferentes podem ter salvamentos separados. Confira o progresso antes de excluir uma versão anterior. O botão **Nova expedição** reinicia a campanha. O seletor de testes usa outra chave.

## Desenvolvimento

Com Node.js 24, execute na raiz do repositório

```sh
npm install
npm test
npm run portatil -- laminas-quinas.html
```

O último comando gera o HTML portátil da campanha. Para servir os arquivos localmente, execute `python -m http.server 8000` na raiz e abra [a campanha](http://localhost:8000/) ou [o seletor de testes](http://localhost:8000/?teste=1). Use a campanha normal para validar o acampamento e a derrota. O seletor mantém o retorno por marco para repetir encontros.

Consulte [a documentação de Lyra](docs/LYRA.md), [os territórios](docs/TERRITORIOS.md), [o bestiário](docs/BESTIARIO.md), [o inventário](docs/INVENTARIO.md) e [os conjuntos](docs/CONJUNTOS.md).

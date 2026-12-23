# Bestiário e elites

Acesse **Menu → Bestiário**. A consulta pausa a ação. Na primeira abertura, a demonstração começa no Festival, perto de uma Raposa de elite. Feche a ficha para lutar. O seletor de testes permite visitar outros territórios e usa um salvamento separado.

## Como ler as fichas

O diário reúne seis evoluções e um chefe por território, além de 40 aparências dos mapas gerais e dungeons. Um encontro ocorre ao ver um inimigo a até 124 pixels sem parede no caminho, acertá-lo, abatê-lo ou entrar na câmara do chefe. Uma derrota do herói preserva a descoberta.

Cada evolução descoberta mostra os atributos de ambas as variantes. Use **Elites vistas** para consultar as que você já enfrentou. A coroa identifica elites no cenário e os pontos dourados indicam sua posição no mapa explorado. O total de abates inclui as elites. O contador separado começa com a nova versão porque os dados antigos não distinguiam variantes.

## Balanceamento

- Os seis níveis de perigo continuam seguindo a distância por caminhos transitáveis até a câmara. A vida, o dano de contato, o intervalo de ataque e as recompensas base dependem da evolução e da variante. Guardas da mesma forma usam a mesma ficha. Habilidades, efeitos de estado e proteções próprias continuam ativos.
- A vida de referência usa o centro de cada faixa da curva anterior, exceto o Slime I, que usa o marco 2. Para as formas comuns e elites, os redutores de vida do inimigo passam a multiplicar o dano de espadas e pet pela razão entre a vida original e a reduzida.
- Uma elite tem 25% a mais de vida e dano de contato, com arredondamento. Ouro e XP recebem peso 1,4 antes dos arredondamentos e bônus do herói. A velocidade de ataque continua própria da evolução.
- A chance inicial de elite sobe de 13% para 35,5% em passos de 4,5 pontos percentuais. A geração garante ao menos uma elite por faixa povoada e uma na posição ocupada mais próxima da câmara na última faixa.
- Chefes, invocações especiais, mapas gerais e dungeons mantêm regras próprias. O bônus de sorte nos corredores concede a recompensa extra sem alterar a vida.
- A recarga preserva a fração de vida, os inimigos derrotados e os abates anteriores. Os valores de fichas antigas são recalculados.

## Desenvolvimento

Aplique este pacote sobre uma cópia do commit 0064b1ba77ec2df5f27149c188cf29fed14e3026 de Takeo-Ishikawa/idle_game. Mantenha os recursos e demais arquivos originais. Na raiz do projeto execute:

```sh
npm install
npm test
node tools/auto-festival.cjs
node tools/demo-elites.cjs laminas-elites.html
```

O index.html inicia a campanha normal. O gerador cria o HTML independente de teste.

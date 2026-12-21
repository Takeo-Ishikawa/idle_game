# Vale dos Uivos Silenciosos

O capítulo começa no andar 251, após a [Forja](FORJA.md). Com o servidor local do [README](../README.md), abra o [seletor de mapas](http://localhost:8000/?teste=1), escolha **6 · Entrada** para entrar no bosque ou **6 · Chefe** para enfrentar a Loba e toque em **Gerar mapa**. Isso reinicia a expedição de teste, que tem salvamento próprio.

## O rastro na neve

Passe a menos de 26 unidades do centro de um braseiro apagado. A chama do Senhor das Chamas apaga as pegadas por quatro segundos. O braseiro volta a ficar disponível após dez segundos. O brilho alaranjado acompanha o herói enquanto a proteção dura. O modo Auto considera braseiros próximos durante um chamado ou quando há vários inimigos por perto.

| Andares | Região | Estágio dominante | Comportamento |
|---|---|---|---|
| 251–258 | Bosque de Pinheiros Brancos | Filhote da Geada | Persegue de perto |
| 259–266 | Bosque de Pinheiros Brancos | Farejador Glacial | Segue as últimas pegadas |
| 267–274 | Aldeia dos Braseiros Apagados | Batedor das Neves | Aproxima-se pelos flancos |
| 275–282 | Aldeia dos Braseiros Apagados | Uivador Invernal | Alerta lobos em até sete casas de percurso do herói |
| 283–290 | Lago das Correntes | Presa de Vidro | Fixa a mira e desliza em linha reta |
| 291–299 | Lago das Correntes | Sentinela da Aurora | Tenta cercar o herói pelas laterais |

## Andar 300 · Espelho da Aurora

A Loba do Inverno começa com oito guardas. Abaixo de metade dos PV, o brilho da aurora envolve a pelagem e muda a sequência de golpes.

- **Uivo da Lua Branca** chama até dois batedores, três durante a fúria.
- **Caçada Subglacial** marca a posição do herói. Saia das fissuras antes de a Loba romper o gelo.
- **Presas do Inverno** anuncia três investidas com uma fileira de cristais. Atravesse a trajetória antes do salto.
- **Nevasca Eterna** reduz a visibilidade e causa lentidão e dano fora do calor dos dois braseiros.

Após a derrota, a Loba cai e a Dama da Aurora se ergue. A purificação dura 4,8 s. O diálogo aguarda a eliminação de todos os guardas e batedores. A última das três falas libera o andar 301, no [Palácio das Mil Faces](PALACIO.md).

![Uivo, mergulho, investida e nevasca](golpes-loba.webp)

## O último uivo

![A Loba se desfaz em luz e a Dama da Aurora se ergue](renascimento-loba.webp)

A corrente se rompe aos 0,32 s. Os cristais se soltam aos 1,16 s e o pingente fica suspenso aos 1,98 s. A silhueta humana aparece aos 2,51 s. A Dama começa a se erguer aos 3,64 s e assume a postura final aos 4,49 s. O mesmo pingente aparece nas duas formas.

## Arte e testes

Os seis atlas WebP em `assets/campanha` usam grades de 4 × 4 com células de 336 px, lidas da esquerda para a direita.

| Arquivo | Conteúdo |
| --- | --- |
| wolves.webp | Quatro primeiros estágios da alcateia |
| aurora.webp | Dois últimos estágios, Loba e guardiã |
| valley.webp | Vegetação, construções, cristais, braseiros e portal |
| loba-poses.webp | Quatro poses por golpe na ordem acima |
| loba-efeitos.webp | Lua, gelo, cortes e vórtice, quatro quadros por efeito |
| loba-aurora.webp | 16 quadros de derrota e renascimento |

Execute `npm test` na raiz. A suíte verifica os atlas, os braseiros, a cobertura contra o frio, as nove purificações e a passagem ao 301 em Auto a 30 e 60 atualizações por segundo. Gere a versão portátil com `npm run demo -- laminas-memoria.html`.

O seletor fornece quatro espadas de grau 13 nos corredores e grau 12 na câmara para dar tempo de observar os golpes. Entrar pelo portal preserva as espadas da campanha. Ainda falta validar em celular físico e avaliar o equilíbrio com equipamento obtido em uma campanha contínua.

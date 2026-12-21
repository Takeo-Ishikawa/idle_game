# Forja do Coração Adormecido

Primeira versão jogável dos andares 201 a 250 de Lâminas do Labirinto.

## Como testar

Com o servidor local do [README](../README.md), abra o [seletor de mapas](http://localhost:8000/?teste=1). Use **Gerar mapa** em **5 · Entrada** para começar o capítulo ou em **5 · Chefe** para enfrentar o chefe. No modo Auto, o herói procura cobertura durante o sopro. O teste usa um salvamento separado.

## Bestiário

| Andares | Região | Salamandra | Comportamento |
| --- | --- | --- | --- |
| 201–208 | Galerias de Cinza | Braseiro | Deixa brasas pelo caminho. |
| 209–216 | Galerias de Cinza | Cauda de Fagulha | Ataca rapidamente e com maior alcance. |
| 217–224 | Fundição das Correntes | Dorso de Ferro | Reduz em 20% o dano das lâminas durante a recuperação do ataque. |
| 225–232 | Fundição das Correntes | Cospe-Escória | Mira poças de metal na posição do herói. |
| 233–240 | Veias do Coração | Guarda de Basalto | Investe quando tem linha de visão e alcance. |
| 241–249 | Veias do Coração | Ferreiro Ígneo | Reacende poças anteriores. |

## Andar 250 · Câmara da Grande Bigorna

O Soberano da Forja começa acorrentado no centro, com oito guardas. A câmera mantém o zoom de 2× e ajusta o enquadramento perto da bigorna.

- **Dilúvio de Escória** cria quatro poças. Saia do metal incandescente. Ele escurece e pode endurecer se o espaço estiver livre e a saída continuar acessível.
- **Hálito da Fornalha** varre a arena. Mantenha um bloco de escória sólida entre o herói e o chefe.
- **Correntes do Cativeiro** puxam o herói quando o caminho está livre.
- **Martelo da Criação** abre seis fissuras e quebra as coberturas. Procure um novo abrigo para o próximo sopro.

Ao perder metade da vida, o Soberano rompe as correntes e muda a ordem e o intervalo dos ataques. Após a derrota, ele renasce como Senhor das Chamas. Elimine os guardas restantes para ouvir a revelação sobre as correntes que aprisionaram os irmãos. O portal leva ao [Vale dos Uivos Silenciosos](VALE.md), onde a chama do guardião acende os braseiros.

## Arte e validação

| Atlas | Colunas × linhas | Lado de cada quadro |
| --- | --- | --- |
| salamanders.webp | 3 × 6 | 192 px |
| foundry.webp | 4 × 4 | 224 px |
| sovereign.webp | 3 × 3 | 336 px |
| forge-poses.webp | 4 × 4 | 336 px |
| forge-efeitos.webp | 4 × 4 | 336 px |
| forge-rebirth.webp | 4 × 4 | 336 px |

As linhas dos dois atlas de ataque seguem a ordem dos golpes acima. Cada linha tem quatro poses e quatro efeitos correspondentes. O metal causa dano entre 0,64 e 1,80 s e pode endurecer a partir de 2,14 s. O sopro começa em 1,55 s, as correntes atingem em 1,30 s e o martelo em 1,56 s. Cada tempo parte do início do respectivo golpe.

## A última brasa

![O Soberano perde o calor, petrifica, racha e retorna como Senhor das Chamas](renascimento-soberano.webp)

A sequência de 16 quadros dura 4,8 s. O Soberano cai, esfria e fica imóvel. Aos 1,77 s, a primeira fissura aparece no peito. Aos 2,67 s, a crosta se desprende. Aos 4,28 s, o guardião ergue uma chama na palma. O diálogo aguarda o fim da animação e a derrota dos oito guardas. A terceira fala libera o portal.

Execute `npm test` na raiz. A suíte verifica os atlas, a cobertura, a rota até a saída e a passagem ao 251 a 30 e 60 atualizações por segundo. Ainda falta validar em celular físico e avaliar o equilíbrio com equipamento obtido em campanha contínua.

# Palácio das Mil Faces · andares 301–350

A Dama da Aurora descreveu um rosto conhecido sem reflexo. No Palácio, observe a água sob cada inimigo. Apenas o corpo real cria ondas.

No [modo de teste](http://localhost:8000/?teste=1), escolha **301** para explorar ou **350** para enfrentar o Basilisco. Toque em **Gerar mapa**. Veja no [README](../README.md) como iniciar o servidor e usar o salvamento separado.

![Áreas do Palácio e câmara do Basilisco](palacio.webp)

## Serpentes de Vidro

Um em cada quatro inimigos mantém o estágio anterior a partir do segundo estágio.

| Andares | Área | Forma dominante | Como reconhecer |
| --- | --- | --- | --- |
| 301–308 | Átrio das Máscaras | Lasca Viva | Aproximação para contato |
| 309–316 | Átrio das Máscaras | Víbora de Prata | Bote na direção do herói |
| 317–324 | Galerias de Mercúrio | Serpente Especular | Uma cópia ilusória |
| 325–332 | Galerias de Mercúrio | Naja de Cristal | Teleporte para perto do herói |
| 333–340 | Salões de Obsidiana | Cascavel Prismática | Três raios em leque |
| 341–349 | Salões de Obsidiana | Guarda das Mil Faces | Até duas cópias ilusórias |

## Andar 350 · Trono do Espelho Partido

| Golpe | Duração | Resposta |
| --- | --- | --- |
| Olhar Petrificante | 2,05 s | Saia do leque para evitar a imobilização de 0,78 s. |
| Reflexo Profano | 3,65 s | Aproxime-se da figura que produz ondas. Afaste-se das cópias. |
| Presas Dimensionais | 2,36 s | Cruze as linhas de ataque antes do bote. |
| Fragmentação Prismática | 2,90 s | Fique entre os segmentos de luz que ligam os espelhos. |

Ao chegar à metade dos PV, o Basilisco interrompe o golpe atual e inverte a sequência. As Presas passam a atacar de três direções. Espere a mira perto de um espelho e saia da linha. Se o alvo marcado estiver a menos de 42 unidades do espelho, ele quebra e os próximos Reflexos Profanos terão apenas uma cópia.

![Golpes do Basilisco](golpes-basilisco.webp)

## Renascimento

A máscara se rompe e as serpentes viram vidro. Aos 1,85 s, o Senhor dos Espelhos aparece na água. Aos 4,47 s, ele fica de pé. O diálogo exige 4,8 s de transformação e a derrota dos guardas. Conclua a terceira fala para abrir o portal do andar 351, nas [Pontes de Calcário](ABISMO.md).

![Da máscara ao Senhor dos Espelhos](renascimento-basilisco.webp)

## Recursos e validação

Em `assets/campanha`, `mirrors.webp` contém o cenário, `vipers.webp` as seis evoluções e `basilisk.webp` as poses de base. Os atlas `basilisco-poses.webp` e `basilisco-efeitos.webp` trazem quatro quadros por golpe. Em `basilisco-retorno.webp`, leia os 16 quadros por linha, da esquerda para a direita. Esses três atlas usam células de 336 × 336 px em grade 4 × 4. Para ajustar o ritmo da transformação, edite `glassTimes` em `index.html`.

Execute `npm test` para verificar os atlas, a sequência de purificação, o bloqueio do portal e a passagem automática ao 351 a 30 e 60 atualizações por segundo. Para revisão manual, gere a demonstração com `npm run demo -- laminas-harmonia.html`.

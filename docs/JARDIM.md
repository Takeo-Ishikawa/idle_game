# Jardim das Memórias Petrificadas · andares 401–450

Depois de libertar a Dama da Harmonia, o herói encontra vestígios da última reunião dos guardiões. Para explorar, abra o [seletor de mapas](http://localhost:8000/?teste=1), escolha **401** e toque em **Gerar mapa**. Para enfrentar o Rei diretamente, escolha **450**. Veja no [README](../README.md) como iniciar o servidor local.

![Pomares, alamedas, bosque e clareira](jardim.webp)

## Cervos de Marfim

| Andares | Região | Estágio dominante | Preparo da investida |
| --- | --- | --- | --- |
| 401–408 | Pomares de Alabastro | Corça de Giz | 1,28 s |
| 409–416 | Pomares de Alabastro | Cervo de Espinhos | 0,85 s |
| 417–424 | Alamedas das Estátuas | Galheiro de Musgo | 1,16 s |
| 425–432 | Alamedas das Estátuas | Corça das Relíquias | 1 s |
| 433–440 | Bosque das Horas Imóveis | Cervo de Ouro Partido | 0,96 s |
| 441–449 | Bosque das Horas Imóveis | Sentinela da Última Primavera | 0,73 s |

A partir do segundo estágio, um em cada quatro inimigos mantém a forma anterior. Para abrir um atalho, alinhe o herói entre um cervo e uma estátua com barra coral. Quando o círculo dourado marcar a estátua, saia da faixa. O impacto deixa o cervo atordoado por **2,25 s** e aumenta em **60%** o dano das espadas contra ele nesse intervalo.

O jogo recalcula a rota e mantém o atalho ao salvar. Todas as saídas são alcançáveis mesmo com as estátuas intactas.

## Andar 450 · Clareira da Mesa Vazia

O Rei tem oito guardas. As quatro estátuas revelam fragmentos da história quando o Rei as atinge. Quebrá-las é opcional.

| Ataque | Duração prevista | Como reagir |
| --- | --- | --- |
| Investida Imperial | 2,65 s | O Rei avança aos 1,12 s. Conduza-o até uma estátua para interromper o golpe. |
| Raízes do Esquecimento | 2,35 s | Saia dos círculos antes de 1,24 s. As raízes imobilizam por 0,78 s. |
| Primavera Morta | 3,10 s | A flor central explode primeiro. Observe a abertura dos botões ao redor para escolher a saída. |
| Memória Petrificada | 3,45 s | Afaste-se das marcas. As células livres podem virar barreiras temporárias, desde que preservem o acesso ao restante da arena. |

Ao atingir metade dos PV, o Rei interrompe o golpe atual e entra em fúria. Ele começa pela Memória Petrificada, seguida de Primavera Morta, Investida Imperial e Raízes do Esquecimento. O intervalo entre ataques cai de 0,96 s para 0,68 s.

![Os quatro ataques do Rei dos Galhos Brancos](golpes-galhos.webp)

## Senhor da Memória

A galhada floresce, a máscara se parte e o guardião recupera a forma humana. A semente dourada aparece na animação e no diálogo. Ela ainda não é um item de inventário.

![A última primavera e a semente dourada](renascimento-galhos.webp)

A transformação dura 4,8 s. O diálogo aguarda o fim da animação e a derrota dos guardas. Conclua a terceira fala para liberar o portal do andar 451 e entrar no [Arquivo dos Nomes Apagados](ARQUIVO.md).

## Recursos e validação

Os atlas estão em `assets/campanha`, em ordem de leitura.

| Arquivo | Colunas × linhas | Lado da célula | Conteúdo |
| --- | --- | --- | --- |
| cervos.webp | 3 × 6 | 240 px | Três poses por evolução |
| jardim.webp | 4 × 4 | 256 px | Cenário, estátuas, flores e portal |
| rei-marfim.webp | 3 × 3 | 384 px | Poses de base do Rei e do guardião |
| galhos-poses.webp | 4 × 4 | 336 px | Quatro poses por ataque |
| galhos-efeitos.webp | 4 × 4 | 336 px | Quatro efeitos por ataque |
| rei-memoria.webp | 4 × 4 | 336 px | 16 quadros de derrota e purificação |

Em `index.html`, consulte `stagKeys` e `memoryTimes` para os tempos visuais. Execute `npm test` para testar os atalhos, a remoção das barreiras, a retomada aos 3,2 s da transformação e a passagem automática ao andar 451 a 30 e 60 atualizações por segundo. Para revisão manual, gere a demonstração com `npm run demo -- laminas-memoria.html`.

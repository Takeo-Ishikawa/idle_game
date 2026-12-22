# Território 17 · Minas da Bússola Partida

A campanha chega às Minas pelo portal da Senhora das Nascentes. Para gerar uma demonstração independente, execute os comandos da seção de validação na raiz do repositório.

## Jogar e testar

Use o seletor para escolher **17 · Entrada** ou **17 · Chefe** e clique em **Gerar mapa**. O salvamento da demonstração usa `teste-minas.save`. O equipamento de demonstração tem quatro espadas de grau 24 e herói de nível 595.

| Marcos | Região | Criaturas e comportamento |
| --- | --- | --- |
| 801–816 | Galerias da Ferrugem | O Filhote de Ferro faz investidas curtas. O Escavador de Trilhos mergulha no solo durante a corrida. |
| 817–832 | Poços de Pedra-Ímã | O Rola-Rocha atravessa corredores em alta velocidade. O Tatu de Polaridade alterna atração e repulsão. |
| 833–849 | Fundição Invertida | O Guardião de Aço recupera a proteção quando deixa de receber golpes. O Colosso de Magnetita atinge a área ao redor da aterrissagem. |
| 850 | Câmara do Norte Perdido | Rei da Couraça Magnética e oito guardas. |

Para abrir uma passagem, alinhe-se com um tatu e uma barricada de tábuas cruzadas. Espere a linha aparecer e saia de lado. A colisão abre o atalho e o salvamento preserva a mudança. A rota normal permanece acessível.

## Câmara do Norte Perdido

- **Avalanche de Ferro.** A linha prevê a trajetória e até um ricochete. Atraia o Rei ao pilar indicado pelo sinal oposto. A couraça fica vulnerável por 3,4 s.
- **Inversão Polar.** Resista à atração e à repulsão para terminar fora da faixa entre os dois círculos.
- **Cemitério de Aço.** Evite as marcas de impacto. Na metade da vida, o Rei passa de seis a oito marcas e acelera a preparação dos ataques.
- **Coração Magnético.** O Rei reúne sucata e reduz o dano recebido durante 5,5 s.

A derrota revela o Senhor do Norte. Elimine os guardas e conclua o diálogo para abrir o portal ao marco 851. Os quatro ataques têm [poses e efeitos exclusivos](COURACA.md). A purificação tem 12 quadros próprios e dura 4,8 segundos.

## Recursos e validação

Os três atlas iniciais em `assets/campanha` contêm 18 poses de movimento, nove objetos e quatro imagens do encontro. O pacote de arte separado contém os PNGs individuais.

```sh
npm install
npm test
node tools/auto-minas.cjs
node tools/demo-minas.cjs laminas-minas.html
```

As sementes 1 a 5 alcançaram o marco 851 com 2, 1, 1, 2 e 2 derrotas em simulações a 30 atualizações por segundo. Faltam testes em aparelhos móveis e com equipamento obtido em campanha contínua.

## Renascimento do Senhor do Norte

Para testar o encontro, execute `node tools/demo-norte.cjs laminas-norte.html`. O HTML gerado abre no marco 850 e usa o salvamento separado `teste-norte.save`. Para repetir a luta, selecione **17 · Chefe** e **Gerar mapa**.

| Tempo | Quadros | Ação |
| --- | --- | --- |
| 0,00 a 1,09 s | 01–03 | O núcleo racha e o Rei cai de joelhos. |
| 1,09 a 2,46 s | 04–06 | A couraça se solta, as placas orbitam o núcleo e a bússola aparece. |
| 2,46 a 3,58 s | 07–09 | A forma humana recupera a consciência e contempla a bússola. |
| 3,58 a 4,80 s | 10–12 | O Senhor do Norte se ergue e oferece a bússola ao herói. |

O jogo lê o atlas `assets/campanha/retorno-norte.webp` em três colunas e quatro linhas. Os quadros de 384 × 384 têm apoio em (192, 376). No pacote de arte separado, os PNGs transparentes ficam em `sprites/retorno-norte`. Os fragmentos em órbita e as partículas são desenhados pelo jogo. A função `northFrame` usa o valor salvo de `deathTime` para retomar a sequência. O retrato do diálogo vem do último quadro.

A derrota interrompe o golpe atual. A conversa começa quando a transformação termina e todos os guardas estão derrotados. A terceira fala libera a passagem ao marco 851. Execute `node tests/minas.cjs` para verificar os tempos, a retomada, a espera pelos guardas e o portal.

# Território 18 · Observatório do Céu Invertido

O portal das Minas dá acesso ao 18º território. Os sete atlas WebP ficam em `assets/campanha/`. As pastas `sprites/` citadas abaixo pertencem ao pacote de arte separado.

A demonstração `node tools/demo-ceu.cjs laminas-ceu.html` começa em **18 · Entrada**, com salvamento separado em `teste-ceu.save`. Para enfrentar a Rainha, escolha **18 · Chefe** e pressione **Gerar mapa**. A demonstração fornece nível 630 e quatro espadas de grau 25. Gerar outro mapa reinicia a expedição de teste.

## Corujas de Prata

O observatório ocupa um mapa contínuo de 81 × 61 células. Encontre o acesso à câmara sem precisar limpar todos os corredores. A bússola ajuda a distinguir a verdadeira Rainha durante a luta.

| Marcos | Região | Criaturas |
| --- | --- | --- |
| 851–866 | Terraços do Crepúsculo | Filhote de Prata e Sentinela do Ocaso |
| 867–882 | Galerias dos Astrolábios | Caçadora de Cometas e Vigia de Bronze |
| 883–899 | Cúpula das Estrelas Caídas | Oráculo de Plumas e Guardiã do Zênite |
| 900 | Câmara do Firmamento | Rainha dos Mil Olhos e oito guardas |

As corujas viram a cabeça durante a vigília. Ao avistar o herói, mostram um cone pontilhado. Enquanto o cone estiver aberto, coloque uma parede ou um telescópio entre a ave e o herói para cancelar o ataque e deixá-la vulnerável. Nos últimos 0,35 s a mira se fixa. Saia da área marcada. Os telescópios bloqueiam a visão e permitem a passagem do herói.

O Filhote tem alcance curto. A Sentinela vigia de longe. A Caçadora mergulha em 0,24 s. O Vigia lança três penas em leque. O Oráculo se projeta em duas ilusões e a Guardiã atinge uma área maior.

## Rainha dos Mil Olhos

- **Olhar do Firmamento** — fique atrás dos telescópios ou entre os feixes.
- **Chuva de Constelações** — evite as estrelas e as linhas que as ligam.
- **Caçada Silenciosa** — acompanhe a sombra e desvie dos mergulhos consecutivos.
- **Mil Faces Celestes** — três cópias cercam a verdadeira Rainha. Só ela tem reflexo. A bússola no canto inferior esquerdo aponta para ela. Afaste-se das cópias antes da explosão e aproveite os 2,4 s de vulnerabilidade.

Na metade da vida, a preparação dos ataques fica 18% mais curta. A Rainha ganha feixes, estrelas e um mergulho extra. Os golpes usam atlas exclusivos. A purificação dura 4,8 s e usa 12 poses exclusivas. Após derrotar os guardas, conclua as três falas para liberar o portal ao marco 901, na [Cidade das Horas Suspensas](HORAS.md).

## Arquivos e testes

Os atlas corujas.webp e vigilia.webp reúnem 36 poses. ceu.webp contém nove objetos. firmamento.webp traz duas poses da Rainha, a guardiã purificada e a bússola. As imagens individuais em PNG estão em sprites.

```sh
npm install
npm test
node tools/auto-ceu.cjs
node tools/demo-ceu.cjs laminas-ceu.html
```

As sementes 1 a 5 chegaram ao marco 901 com 2, 1, 2, 2 e 1 derrotas a 30 atualizações por segundo. Faltam testes em celulares e em uma campanha contínua com equipamento conquistado pelo jogador.

## Sprites dos golpes da Rainha

Execute `node tools/demo-olhos.cjs laminas-olhos.html` para começar na Câmara do Firmamento, marco 900, com salvamento próprio em `teste-olhos.save`. Use **18 · Chefe** e **Gerar mapa** para repetir.

| Pasta em sprites | Poses | Efeitos |
| --- | --- | --- |
| olhar | Asas fechadas, olhos despertos e asas abertas | Olho de âmbar e feixe |
| chuva | Estrela nas mãos, elevação e lançamento | Queda e explosão estelar |
| cacada | Impulso, mergulho e pouso | Penas em movimento e corte das garras |
| faces | Asas recolhidas, lua suspensa e projeção | Olho lunar e dispersão das cópias |

O arquivo `assets/campanha/olhos-gestos.webp` contém quatro linhas de três poses de 320 × 320 px, com apoio em (160, 314). O arquivo `assets/campanha/olhos-efeitos.webp` contém quatro linhas de dois efeitos de 224 × 224 px, alinhados ao centro. Cada pasta de ataque inclui os cinco PNGs transparentes correspondentes.

A função `eyePose` acompanha o tempo do golpe atual. A Caçada usa o tempo restante do mergulho e mostra o pouso entre ataques consecutivos. As cópias usam a mesma pose da Rainha. A bússola e o reflexo continuam identificando a verdadeira. Os efeitos não mudam as áreas de dano. A suíte de testes inclui a retomada da Chuva de Constelações após recarregar uma partida.

## Senhora das Constelações

Execute `node tools/demo-estrelas.cjs laminas-estrelas.html` para começar no marco 900 com o salvamento isolado `teste-estrelas.save`. Para repetir o combate, selecione **18 · Chefe** e pressione **Gerar mapa**.

O arquivo `assets/campanha/constelacoes.webp` reúne 3 colunas e 4 linhas em ordem de leitura. Cada quadro transparente tem 384 × 384 px e apoio em (192, 376). Os originais separados ficam em `sprites/constelacoes/`.

| Quadros | Início em segundos | Ação |
| --- | --- | --- |
| 01–03 | 0 / 0,34 / 0,72 | A Rainha recua, baixa a cabeça e perde as forças. |
| 04–06 | 1,09 / 1,42 / 1,97 | As asas formam um casulo e a guardiã surge entre penas e estrelas. |
| 07–09 | 2,46 / 2,86 / 3,24 | A guardiã se apoia no chão, levanta o rosto e recebe a estrela. |
| 10–12 | 3,58 / 3,91 / 4,26 | A Senhora se ergue e assume a pose do diálogo. |

O jogo usa deathTime para retomar a cena após recarregar. O reflexo acompanha a pose. Aos 4,8 s, se todos os guardas caíram, o diálogo começa. A terceira fala libera a passagem. Execute `node tests/ceu.cjs` para verificar a sequência e o portal.

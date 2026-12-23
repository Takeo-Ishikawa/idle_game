# Equipamentos de Lâminas do Labirinto

Cada PNG contém oito ícones transparentes de 256 × 256 em uma grade de quatro colunas e duas linhas. A primeira linha contém capacete, peitoral, calça e botas. A segunda contém luvas, espada, anel e colar.

Os catálogos JSON identificam a ordem dos espaços e os arquivos de cada família. A célula de índice i, a partir de zero, começa em x = (i % 4) × 256 e y = floor(i / 4) × 256.

## Conjuntos convencionais

O diretório [tiers](tiers) preserva as versões aprovadas do Aprendiz ao Ancestral, com as revisões do Guardião, Imperial, Celestial e a Armadura da Criação no T10.

## Exportar os ícones

Na raiz do projeto, execute `npm install` e `node tools/exportar-equipamentos.cjs`. O comando valida as dimensões e a transparência e cria folhas e PNGs individuais de 32, 64, 128 e 256 pixels em `exportados/`. Use uma pasta de saída separada dos originais. Os ícones são recursos gráficos e não alteram o combate.

## Conjuntos dos territórios

Os efeitos abaixo estão planejados para o combate. A numeração identifica o território de origem.

| Território | Conjunto | Efeito previsto |
| --- | --- | --- |
| 1 · Slimes Abissais | [Pele Abissal](territorios/01-pele-abissal.png) | Absorção de dano |
| 2 · Floresta Sepultada | [Tecelão Sombrio](territorios/02-tecelao-sombrio.png) | Envenenamento |
| 3 · Sepulcro do Sol | [Ferrão Imperial](territorios/03-ferrao-imperial.png) | Perfuração de armadura |
| 4 · Catedral dos Ventos | [Asas Espectrais](territorios/04-asas-espectrais.png) | Esquiva |
| 5 · Forja do Coração | [Coração Vulcânico](territorios/05-coracao-vulcanico.png) | Queimadura |
| 6 · Vale dos Uivos | [Presa Invernal](territorios/06-presa-invernal.png) | Congelamento |
| 7 · Palácio das Mil Faces | [Reflexo de Vidro](territorios/07-reflexo-de-vidro.png) | Reflexão de dano |
| 8 · Abismo das Vozes | [Eco Profundo](territorios/08-eco-profundo.png) | Repetição de ataques |
| 9 · Jardim das Memórias | [Marfim Eterno](territorios/09-marfim-eterno.png) | Fortificação |
| 10 · Arquivo dos Nomes | [Tinta Proibida](territorios/10-tinta-proibida.png) | Maldição |

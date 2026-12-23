# Equipamentos de Lâminas do Labirinto

Cada PNG contém oito ícones transparentes de 256 × 256 em uma grade de quatro colunas e duas linhas. A primeira linha contém capacete, peitoral, calça e botas. A segunda contém luvas, espada, anel e colar.

Os catálogos JSON identificam a ordem dos espaços e os arquivos de cada família. A célula de índice i, a partir de zero, começa em x = (i % 4) × 256 e y = floor(i / 4) × 256.

## Conjuntos convencionais

O diretório [tiers](tiers) preserva as versões aprovadas do Aprendiz ao Ancestral, com as revisões do Guardião, Imperial, Celestial e a Armadura da Criação no T10.

## Exportar os ícones

Na raiz do projeto, execute `npm install` e `node tools/exportar-equipamentos.cjs`. O comando valida as dimensões e a transparência e cria folhas e PNGs individuais de 32, 64, 128 e 256 pixels em `exportados/`. Use uma pasta de saída separada dos originais. Os ícones são recursos gráficos e não alteram o combate.

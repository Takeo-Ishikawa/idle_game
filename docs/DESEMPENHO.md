# Lâminas do Labirinto — edição leve

Extraia a pasta inteira e abra index.html. Para servir localmente, mantenha assets ao lado do HTML. A campanha usa o salvamento v17. O navegador associa os dados à origem e, para arquivos locais, pode separá-los pelo caminho. Mantenha a versão anterior até conferir o progresso. O HTML portátil é uma demonstração com todos os equipamentos e chave separada teste-inventario.

## Desempenho

- O mapa solicita as imagens do território ativo. O bestiário solicita retratos visíveis e libera os demais recursos ao fechar.
- O jogo não redesenha o cenário atrás do inventário. O limite de renderização é de 60 quadros por segundo. A distância do jogador permite descartar verificações de contato e caminhada de inimigos distantes.
- O piso e as paredes dos Slimes usam blocos reutilizáveis. A aparência das pedras pode mudar sem alterar a geometria. O cache do mapa antecipa setores quando o navegador oferece tempo ocioso.
- Os vetores do mapa são preparados antes de salvar. Mudanças próximas podem ser agrupadas em janelas de até 250 ms no labirinto. Trocas de equipamentos e saída da página mantêm gravações explícitas.
- As imagens de equipamento passaram de 1024 × 512 para 512 × 256 por folha. A compressão WebP pode suavizar detalhes. Guarde as artes originais para edição.

## Validação

Os testes usam Node com @napi-rs/canvas. Execute node tests/desempenho.cjs para conferir os 20 territórios e node tests/inventario.cjs para exercitar a mochila. As medições em Node não representam a taxa de quadros do navegador. Para gerar a demonstração, execute node tools/demo-inventario.cjs.

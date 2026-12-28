# Lâminas do Labirinto — edição leve

A campanha usa o salvamento v22. A versão portátil gerada com `npm run portatil` inclui as imagens e usa a chave da campanha. As demonstrações de inventário e conjuntos são separadas. Arquivos locais podem ter armazenamentos diferentes conforme o caminho.

O retrato do inventário é carregado sob demanda. A colisão entre corpos considera os monstros próximos e reutiliza o campo de distâncias da perseguição. Veja [os testes de movimento](LYRA.md).

## Desempenho

- O mapa solicita as imagens do território ativo. O bestiário solicita retratos visíveis e libera os demais recursos ao fechar.
- O jogo não redesenha o cenário atrás do inventário. O limite de renderização é de 60 quadros por segundo. A distância do jogador permite descartar verificações de contato e caminhada de inimigos distantes.
- O piso e as paredes dos Slimes usam blocos reutilizáveis. A aparência das pedras pode mudar sem alterar a geometria. O cache do mapa antecipa setores quando o navegador oferece tempo ocioso.
- Os vetores do mapa são preparados antes de salvar. Mudanças próximas podem ser agrupadas em janelas de até 250 ms no labirinto. Trocas de equipamentos e saída da página mantêm gravações explícitas.
- As imagens de equipamento passaram de 1024 × 512 para 512 × 256 por folha. A compressão WebP pode suavizar detalhes. Guarde as artes originais para edição.

## Validação

Os testes usam Node com @napi-rs/canvas. Execute node tests/desempenho.cjs para conferir os 20 territórios e node tests/inventario.cjs para exercitar a mochila. As medições em Node não representam a taxa de quadros do navegador. Para gerar a demonstração, execute node tools/demo-inventario.cjs.

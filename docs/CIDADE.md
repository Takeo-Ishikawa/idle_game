# Território 12 · Cidade das Casas Errantes

O portal do Farol leva ao marco 551. A cidade ocupa um único labirinto de 81 × 61 células. As janelas continuam acesas, mas as casas caminham sobre as costas dos Ermitões de Basalto. Aproxime-se do arco para entrar no Paço das Cem Portas. É possível passar pelos guardas dos corredores sem derrotá-los.

## Como atravessar a cidade

| Marcos | Região | Comportamento dos ermitões |
| --- | --- | --- |
| 551–566 | Rua das Janelas Acesas | O Ermitão de Telha se recolhe por 1,3 s. Para contornar a defesa frontal do Porteiro de Cobre, ataque pelo flanco. |
| 567–582 | Praça das Fontes Secas | O Carregador de Varandas tenta cortar sua rota pela lateral. O Demolidor de Arcos investe em linha reta. Coloque uma carapaça entre vocês para expor o atacante por 2,6 s. |
| 583–599 | Bairro das Torres Andantes | O Vigia da Torre protege os aliados próximos por 2,1 s. O Bastião Errante deixa um abrigo com duas cargas e fica exposto por 1,5 s. |

As carapaças interceptam golpes e permitem a passagem do herói. O jogo salva a posição e as cargas restantes. Inimigos expostos recebem 65% a mais de dano.

## Marco 600 · Rainha das Casas Errantes

O Paço começa com quatro abrigos de duas cargas. Quando uma carapaça intercepta um golpe que atingiria o herói, ela perde uma carga e a Rainha fica exposta por 2,2 s. Aproveite para aproximar as espadas.

| Ataque | Como reagir |
| --- | --- |
| Pinças do Paço | Saia do leque ou mantenha uma carapaça entre o herói e a Rainha. |
| Desfile das Casas | Saia das três ruas marcadas ou procure cobertura acima do herói na mesma rua. |
| Queda das Torres | Saia dos três pontos de impacto. O golpe vem de cima e ignora a cobertura. Os destroços podem criar abrigos de uma carga. |
| Último Abrigo | Afaste-se da Rainha ou interponha uma carapaça para bloquear a onda. |

Com metade da vida, a Rainha interrompe o golpe atual. Após 1,3 s de fúria, a sequência passa a ser Queda das Torres, Pinças do Paço, Último Abrigo e Desfile das Casas. Os avisos ficam 20% mais curtos e o intervalo cai de 1,8 para 1,35 s.

## Senhora do Abrigo

![Do desabamento do palácio à purificação da Rainha em doze quadros](abrigo.webp)

Nos primeiros 0,96 s, as torres cedem. Aos 1,82 s, a porta de cobre se abre. A Senhora surge entre os escombros e acende a lanterna. A forma final aparece aos 4,33 s. O jogo salva o tempo da cena em `deathTime`.

A conversa começa após 4,8 s e a derrota dos guardas. A Senhora mostra ao herói a última inscrição do nome do irmão e lhe entrega a chave de casa na despedida. A terceira fala libera o portal para o marco 601, na entrada do [Deserto dos Passos Ocultos](DESERTO.md).

## Recursos e testes

- [Casas](../assets/campanha/casas.webp) e [ermitões](../assets/campanha/ermitoes.webp) usam os recortes de `houseCuts` e `crabCuts`.
- [Gestos](../assets/campanha/rainha-gestos.webp) e [efeitos](../assets/campanha/rainha-efeitos.webp) seguem a ordem da tabela, com três quadros por golpe.
- [Transformação](../assets/campanha/retorno-abrigo.webp) usa três colunas e quatro linhas de 384 × 384 px. A âncora de chão é (192, 372).
- Execute `node tests/cidade.cjs` para verificar a entrada, os bloqueios, os ataques, a fúria, os 12 quadros, a recarga aos 2,1 s e a saída após a conversa. Execute `npm test` para a suíte completa.
- Gere a demonstração com `node tools/demo-casas.cjs laminas-abrigo.html`. Ela abre a câmara na primeira execução e usa `teste-retorno-abrigo.save`.

# Forja do Errante — v0.1

RPG idle de fantasia, com combate automático e fusão de espadas. Implementação própria em HTML5, CSS, JavaScript e Canvas, sem dependências externas, anúncios ou serviços de terceiros.

## Teste
- No PC: baixe `index.html` e abra em um navegador moderno.
- Android: abra a aba Actions, selecione **Android APK**, execute o workflow (ou abra a execução automática) e baixe o artefato após sucesso. Extraia o APK do ZIP e instale.
- O pacote Android é `com.takeo.idlegame`. O APK de teste não é uma versão de publicação da Play Store.
- Para manter a assinatura entre builds, configure o secret opcional `DEBUG_KEYSTORE_B64` com um keystore de debug Android persistente codificado em Base64; sem isso os builds podem exigir reinstalação.

## Mecânicas
- Combate contínuo, cinco inimigos por fase, fases de chefe a cada cinco fases.
- Oito espaços ativos, dezesseis espaços de forja. Toque em dois espaços para mover, trocar ou fundir armas iguais.
- Compra de espadas, fusão em massa no inventário e compra/fusão/equipamento automáticos opcionais.
- Evolução de nível por XP, melhorias de dano, ouro e frequência de ataque.
- Companheiro, expedições simplificadas, relíquia e renascimento a partir da fase 10.
- Salvamento local e recompensa offline limitada a oito horas.

## Análise da referência
O APK fornecido contém `assets/www/data.json` com o título Idle Sword Master, `scripts/c3main.js`, Cordova e recursos de sprites WebP. Textos internos confirmam fusão, oito slots ativos, equipamento de capacete/armadura/calçado, pets, raids, mineração, artefatos, recompensas offline, automação e reset de estágio. Nenhum código, imagem ou áudio do APK foi incorporado.

## Próximas etapas
1. Refinar arte e animações de movimento, ataque e morte.
2. Implementar armadura, capacete, calçados e seus drops.
3. Expandir biomas, inimigos, chefes, missões, mineração e expedições jogáveis.
4. Ajustar economia, progressão e equilíbrio após testes reais em Android.
5. Preparar assinatura e publicação somente após validação.

O protótipo não é uma reprodução integral do aplicativo de referência. A análise foi estática, sem executar o APK modificado.

# AI_INSTRUCTIONS.md — BUNKERED

Referência operacional para qualquer IA, agente de código ou pessoa que altere este repositório. Leia este arquivo antes de editar o jogo.

## Missão do projeto

BUNKERED é um jogo 3D de construção, sobrevivência e gestão de uma comunidade após o colapso do mundo exterior. A OTV-IA Game Engine sustenta o jogo, mas o produto principal é a experiência de construir um lugar que as pessoas possam chamar de lar.

A direção é low-poly estilizado / cartoon cinematográfico, com leitura visual forte, silhuetas claras, materiais táteis e interface de ficção científica funcional. O bunker deve parecer construído e habitado, não uma grade de caixas vazias.

## Filosofia do jogo

1. **Abrigo antes de espetáculo.** Cada sala comunica uma função e oferece segurança, conforto ou capacidade produtiva.
2. **Sobrevivência com dignidade.** Os sobreviventes são pessoas com nomes, habilidades, relações e necessidades — não apenas números.
3. **Construção com consequências.** Expansão, energia, alimento, segurança e moral criam escolhas compreensíveis.
4. **Esperança em um mundo hostil.** O exterior é perigoso; o interior transmite progresso, calor humano e identidade.
5. **Clareza acima de ruído.** O jogador entende onde está, o que pode fazer, o que falta e por que uma ação falhou.
6. **Espaços legíveis e habitáveis.** Corredores, portas, móveis e equipamentos respeitam escala humana e deixam circulação livre.
7. **Expansão coerente.** Novas salas e assets pertencem à mesma instalação, mesmo com funções diferentes.

## Pilares de experiência

- **Construir:** desenhar, expandir e conectar salas, níveis, elevadores e escadas.
- **Gerir:** equilibrar moedas, comida, energia, moral e capacidade de trabalho.
- **Cuidar:** recrutar, personalizar e alocar sobreviventes por profissão e aptidão.
- **Explorar:** sair do abrigo, reconhecer biomas e enfrentar riscos com preparação.
- **Evoluir:** transformar uma entrada improvisada em uma comunidade subterrânea autossuficiente.

Toda mecânica nova deve fortalecer pelo menos um desses pilares.

## Direção visual

- Personagens: proporção chibi consistente, volumes simples, rosto legível, acessórios modulares e animações fáceis de ler.
- Cenários: formas blocky/low-poly, concreto modular, aço pintado, sinalização funcional, luzes de orientação e desgaste controlado.
- Materiais: paleta fria de grafite, aço e concreto; ciano/verde-água para tecnologia; âmbar para alerta; ferrugem e oliva para itens usados.
- Interface: painéis compactos, hierarquia tipográfica clara, estados selecionados evidentes, contraste, foco visível e responsividade.
- Skins: atlas UV 2D com tecido, costuras, painéis, bolsos, tiras e variação de luz; evite ruído que prejudique a leitura.

## Mapa da arquitetura

- `src/main.ts`: inicialização e coordenação do jogo. É grande e sensível; não reescreva integralmente para mudanças localizadas.
- `src/game/bunkerGrid.ts`: tipos, regras de conexão, coordenadas e dimensões das células.
- `src/game/bunkeredWorld.ts`: montagem 3D do bunker, paredes, pisos, salas, objetos e consultas espaciais.
- `src/game/bunkeredData.ts`: dados de biomas, salas, presets, NPCs e recursos.
- `src/game/bunkeredUI.ts` e `src/game/bunkered.css`: menus, construção, equipe, personalização e estilos.
- `src/entities/`: personagens, armas, catálogos de aparência e entidades interativas.
- `src/engine/modelImporter.ts`: importação de modelos externos para a engine.
- `src/engine/`: editor, viewport, projetos, programação visual, i18n e configurações gráficas.
- `src/physics/`, `src/world/`, `src/camera/`, `src/render/`: sistemas de suporte.
- `public/assets/`: novos assets organizados por tipo.
- `public/textures/`: assets legados; mantenha até todos os consumidores migrarem.

## Regras técnicas obrigatórias

1. Preserve TypeScript estrito, tipagem explícita e módulos com responsabilidade clara.
2. Não introduza dependências para resolver tarefas que cabem nas APIs existentes.
3. Não duplique regras de grade. Use `CELL_SIZE`, `FLOOR_HEIGHT`, `cellToWorld` e `worldToCell`.
4. Se dimensões de sala mudarem, atualize portas, escadas, piso, paredes, iluminação, consultas de altura e colisores em conjunto.
5. Não altere IDs persistidos, chaves de save, IDs de NPC, IDs de sala ou enums sem migração compatível.
6. Não remova caminhos legados de assets sem atualizar todos os consumidores e fornecer compatibilidade.
7. Não versionar builds, caches, dependências ou segredos.
8. Em loops de construção, reutilize materiais e geometrias sempre que possível e libere recursos ao descartar cenas.
9. Evite alocações desnecessárias no loop de atualização; reutilize vetores e materiais.
10. Interface precisa funcionar em desktop e mobile, ter foco visível e respeitar `prefers-reduced-motion`.

## Escala e Blockbench

- **16 unidades Blockbench = 1 metro no mundo do jogo.**
- Uma célula de bunker mede **128 × 128 unidades** (8 × 8 m).
- A altura entre pisos mede **67,2 unidades** (4,2 m).
- Salve modelos em `public/assets/models/blockbench/*.bbmodel`.
- Use cubos nomeados, grupos coerentes, pivôs explícitos e a paleta de materiais da engine.
- Salve skins em `public/assets/skins/`; os atlas medem **1024 × 1024 px**, numa grade 8 × 8 de 128 px por célula.
- Use `public/assets/textures/world/` para materiais de ambiente e `public/assets/ui/` para artes da interface.
- `.bbmodel` é o formato nativo de projeto do Blockbench, versionado e sujeito a mudanças. O importador do jogo cobre cubos e rotações/pivôs; não presuma suporte a todos os recursos avançados do editor.

## Fluxo recomendado para IAs

1. Leia este arquivo, `README.md` e a documentação relacionada à tarefa.
2. Identifique consumidores e contratos antes de alterar uma função pública.
3. Faça a menor mudança coesa possível; prefira constantes compartilhadas a duplicação.
4. Preserve saves e conteúdo. Para mudanças de formato, crie migração ou fallback.
5. Adicione testes para regras determinísticas.
6. Revise visualmente estados importantes e tamanhos de tela afetados.
7. Execute `npm ci`, `npm run typecheck`, `npm run build` e `npm run verify:build` quando o ambiente permitir.
8. Relate arquivos alterados, decisões, testes realmente executados e limitações.

## Critérios de qualidade

A mudança está pronta quando o jogo inicia sem erros, sistemas existentes mantêm seus contratos, a solução é fácil de estender, assets têm formatos e pastas claras, escala e colisões permanecem alinhadas, a interface comunica estados sem ruído e a documentação descreve apenas o que realmente existe.

## Evite

- reescrever `src/main.ts` sem necessidade;
- criar sistemas paralelos de coordenadas;
- misturar skins, modelos, texturas de mundo e artes de UI;
- usar posições mágicas quando há constantes compartilhadas;
- adicionar dependências ou abstrações sem justificar seu custo;
- afirmar que testes ou builds passaram sem executá-los.

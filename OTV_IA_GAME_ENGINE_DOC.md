# Otv IA Game Engine — Documentação Completa da Arquitetura e Recursos

## 1. Visão Geral
A **Otv IA Game Engine** é uma engine 3D estilizada (Cel-Shaded / Cartoon HD com contornos escuros) construída em **TypeScript + Three.js + Vite**, inspirada na arquitetura da **Godot Engine** (Project Manager, Scene Tree, FileSystem, Inspector, VisualScript em blocos e edição real de código-fonte).

---

## 2. Gerenciador de Projetos (`src/engine/projectManager.ts`)
- **Tela inicial exclusiva** para seleção, criação e importação de projetos.
- **Criar Novo Projeto**: inicia **em branco (`sandbox`)** por padrão, com opção de escolher outros modelos (`arena`, `combat`) e renderizador (`Forward+`, `Mobile`, `Compatibility`).
- **Procurar Pasta Local**: integração com `showDirectoryPicker()` (com fallback `webkitdirectory`) para abrir pastas reais do computador.
- **Multi-idioma (`src/engine/i18n.ts`)**: suporte completo em **Português (BR)**, **English** e **中文 (简体)**.

---

## 3. Editor 3D Estilo Godot (`src/engine/editorUI.ts` & `src/engine/viewportControls.ts`)
- **Workspaces**: alternância entre **3D**, **Blocos (VisualScript)** e **Código-Fonte**.
- **Viewport 3D Interativa**:
  - Seleção de nós por clique esquerdo com `BoxHelper` e `AxesHelper`.
  - Ferramentas **Selecionar (Q)**, **Mover (W)**, **Rotacionar (E)**, **Escala (R)** com opção de **Grade (Snap)**.
  - Câmera de voo livre (**Botão Direito + WASD**) e zoom no scroll.
- **Árvore de Cenas (`Scene Tree`)**: hierarquia pai/filho (`World -> Personagens / Props`), visibilidade (`ON/OFF`), atalho de script (`VS`) e criação de novos nós 3D (`Box`, `Sphere`, `Cylinder`, `PointLight`, `Pessoa`, `SpiderBot`).
- **Sistema de Arquivos (`FileSystem`) & Código-Fonte**: leitura e gravação real de arquivos do projeto no disco via middleware `/engine-api/*` (`vite.config.ts`).
- **Inspetor (`Inspector`)**: edição em tempo real de `Transform` (Posição, Rotação, Escala), `Visível`, `Colisão` (ativa, escalável, altura em blocos), `Acessórios` (Jaqueta, Chapéu, Arma), `IA`, `HP` e `Cor`.

---

## 4. Hierarquia Orientada a Objetos (`src/core/GameObjects.ts`)
```text
GameObject (Objeto)
 ├── PropObject (Objeto -> Prop3D / PointLight3D)
 └── Character (Objeto -> Personagem)
      ├── Person (Objeto -> Personagem -> Pessoa — base única "Chibi de 3 Bolas")
      │    ├── PlayerPerson (Player — IA = 'player')
      │    ├── PolicePerson (Policial — IA = 'police', equipado com 'pistol')
      │    └── CivilianPerson (Civil — IA = 'civilian', sem arma 'none')
      └── Bot (Objeto -> Personagem -> Bot)
           └── SpiderBot (Spider Bot — 4 braços simétricos em X + laser partícula)
```
- **Player e NPCs idênticos**: todos usam a mesma classe `Person` (`createChibiCharacter.ts`), diferenciando-se apenas por textura, acessórios e `aiMode`.
- **Regra de Arma vs Soco**: personagens com arma equipada atiram pelo cano real da arma; personagens **sem arma (`'none'`)** não atiram e executam ataque corpo a corpo com animação de **soco (`triggerPunch()`)**.
- **Remoção ao morrer**: quando um NPC ou `SpiderBot` morre (após explodir e desligar colisão), o objeto pai é removido da cena e da hierarquia (`removeDeadObject`).

---

## 5. Programação em Blocos (`src/engine/blockProgramming.ts`)
- Blocos categorizados (**Eventos**, **Movimento**, **Combate**, **Condições**, **Propriedades & IA**).
- Parâmetros por **seleção (`<select>`)** populados automaticamente com os objetos reais da cena, velocidades, distâncias, armas e modos de IA.
- Compilação para TypeScript em `src/engine/generatedSceneData.ts` com hidratação automática na inicialização.

---

## 6. Física, Câmera, Mundo Contínuo e Rede
- **Colisão 3D (`src/physics/collision.ts`)**: `Box3` real dos modelos 3D com separação pelo eixo de menor penetração, pouso no topo e escalada de até 3 blocos (`X` ou pulo).
- **Física de objetos (`src/physics/objectPhysics.ts`)**: todo objeto dinâmico (props `Prop3D`, NPCs e SpiderBots) usa o mesmo passo de física: gravidade, queda até a altura real do terreno, apoio sobre o topo de blocos e de outros objetos (empilhar) e empurrão para fora de paredes/degraus. Corpos parados e apoiados "dormem" (reavaliados a cada 8 frames). Blocos de construção (`ground_blk_*`) colocados pelo jogador continuam fixos na grade. Luzes pontuais não são corpos físicos.
- **Câmera em Camadas (`src/camera/cameraController.ts`)**: 1ª e 3ª pessoa usam **apenas a câmera** (sem arma imaginária); em 1ª pessoa apenas a cabeça é movida para a camada 1, mantendo corpo, braços e arma reais visíveis.
- **Mundo Contínuo (`src/world/wrapWorld.ts` & `planetCurvature.ts`)**: mapa contínuo `96m x 96m` com curvatura planetária no shader.
- **Multiplayer (`src/net/multiplayerClient.ts` e `src/net/firebaseDb.ts`)**: cliente baseado em Firebase Firestore. A conexão é iniciada na execução pelo Vite na porta `5173` e depende das variáveis `VITE_FIREBASE_API_KEY` e `VITE_FIREBASE_PROJECT_ID`; sem configuração, o jogo permanece local.

---

## 7. BUNKERED — Jogo de construção e gerenciamento
**BUNKERED** é o jogo 3D desenvolvido sobre a OTV-IA Game Engine. Seu ciclo principal combina construção de abrigo, gerenciamento de sobreviventes e exploração de um mundo devastado.

- **Construção em vários níveis** (`src/game/bunkerGrid.ts`, `src/game/bunkeredWorld.ts`): grade de construção, salas conectadas, elevadores e escadas, com suporte a até três níveis subterrâneos (`-1`, `-2` e `-3`).
- **Biomas** (`src/game/bunkeredData.ts`, `src/game/bunkerTextures.ts`): deserto, praia, nave, vale e neve; o exterior devastado tem identidade visual própria.
- **Equipe e personalização** (`src/game/bunkeredData.ts`, `src/entities/characterCatalog.ts`): sobreviventes com profissão, salário, preferência de sala, traços mentais e aparência personalizável.
- **Economia e salas**: moedas, comida, energia e moral; dormitórios, cozinha, enfermaria, horta, segurança, tesouraria, gerador e laboratório.
- **Ação** (`src/entities/weapons.ts` e `src/entities/projectileSystem.ts`): arsenal com pistola tática, carabina EMP e escopeta de pulso, além de personagens e inimigos 3D.
- **Interface** (`src/game/bunkeredUI.ts`): fluxo de slots, criação de bunker, seleção de bioma, equipe, aparência e ferramentas de construção.

Os recursos documentados refletem os sistemas presentes no código do projeto. O documento não pressupõe que todos estejam finalizados nem que exista uma campanha narrativa completa.

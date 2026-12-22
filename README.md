# BUNKERED

**Build. Survive. Manage.**

BUNKERED é um jogo 3D de construção e gerenciamento de abrigos subterrâneos em um mundo destruído. O jogador projeta e expande seu bunker, recruta sobreviventes, administra recursos e prepara a equipe para os perigos do exterior. O projeto também inclui a **OTV-IA Game Engine**, a engine 3D usada para construir o jogo e criar outros projetos.

## O jogo

- **Construção subterrânea em 3D:** organize salas em uma grade, conecte os andares com elevadores e escadas e expanda o abrigo até três níveis subterrâneos.
- **Biomas:** escolha entre deserto, praia, nave, vale e neve. O mundo também apresenta uma área externa devastada.
- **Sobreviventes personalizáveis:** recrute personagens com profissões, características mentais e opções de aparência, incluindo pele, cabelo, roupas, chapéus e expressões.
- **Gestão do bunker:** construa dormitórios, cozinha, enfermaria, horta, segurança, tesouraria, gerador e laboratório. Administre moedas, comida, energia e moral.
- **Ação e combate:** explore o ambiente com personagens 3D, equipamentos e armas como pistola tática, carabina EMP e escopeta de pulso.
- **Visual estilizado:** personagens chibi, materiais cartoon e configurações gráficas ajustáveis para diferentes capacidades de hardware.

BUNKERED está em desenvolvimento. Os sistemas descritos representam recursos presentes no projeto; não implicam que exista uma campanha narrativa completa ou que todos os sistemas estejam finalizados.

## OTV-IA Game Engine

Além do jogo, o repositório contém uma engine e um editor 3D para criar projetos:

- viewport 3D com seleção, movimentação, rotação e escala;
- árvore de cenas, hierarquia de objetos e inspetor de propriedades;
- criação e edição de objetos, personagens, luzes e componentes;
- programação visual por blocos e edição de código-fonte;
- gerenciador de projetos e suporte a modelos iniciais;
- renderização com Three.js e código em TypeScript.

## Tecnologias

- TypeScript
- Three.js
- Vite
- Electron para desktop
- Capacitor para Android
- Firebase Firestore para o cliente multiplayer opcional

## Executar localmente

Requisitos: Node.js 24.12 ou superior e npm.

```bash
npm ci
npm run dev
```

Abra o endereço local informado pelo Vite.

### Verificação e build

```bash
npm run typecheck
npm run build
npm run verify:build
```

O build de produção é gerado em `dist/`. Esse diretório é recriado pelo comando `npm run build` e não precisa ser enviado ao Git.

### Desktop Windows

Em um ambiente Windows:

```bash
npm ci
npm run desktop:dist
```

O instalador NSIS x64 será criado em `release/`.

### Android

Requisitos: Android Studio, Android SDK e JDK 21.

```bash
npm ci
npm run android:sync
npm run android:open
```

No Android Studio, use **Build > Build Bundle(s) / APK(s) > Build APK(s)**. O APK de depuração fica em `android/app/build/outputs/apk/debug/`.

## Integração contínua e releases

O workflow `.github/workflows/build-apps.yml` compila e verifica os aplicativos para Windows, Linux e Android.

- Testes de build são executados em pushes para `main`, pull requests para `main` e execuções manuais.
- Os artefatos de cada execução ficam disponíveis no GitHub Actions por 14 dias.
- Para publicar uma release, crie e envie uma tag, por exemplo: `git tag v0.2.0 && git push origin v0.2.0`.
- A release reúne os instaladores desktop e o APK de depuração Android.

O APK automático é destinado a testes e instalação manual. Para publicação na Play Store, configure assinatura de release e gere um Android App Bundle (`.aab`). Os instaladores desktop não são assinados por certificado.

## Multiplayer

O cliente de rede usa Firebase Firestore quando as variáveis `VITE_FIREBASE_API_KEY` e `VITE_FIREBASE_PROJECT_ID` estão configuradas. No estado atual, a conexão é iniciada apenas quando a aplicação roda na porta local `5173`; nos builds publicados, o jogo permanece em modo local.

## Estrutura do repositório

- `src/game/`: dados, grade, interface e construção do mundo BUNKERED.
- `src/engine/`: editor, gerenciador de projetos, programação visual e configurações gráficas.
- `src/entities/`, `src/physics/`, `src/world/` e `src/render/`: personagens, armas, física, mundo e renderização.
- `public/textures/`: texturas usadas pelo jogo; esses arquivos fazem parte dos recursos de execução.
- `electron/`: aplicativo desktop.
- `capacitor.config.ts`: configuração do aplicativo Android.
- `scripts/`: geração de texturas e validação do build.
- `.github/workflows/`: automação de build e publicação.

## Higiene e tamanho do repositório

As dependências e os resultados de compilação não são código-fonte e não devem ser versionados. O arquivo `.gitignore` exclui `node_modules/`, `dist/`, `release/` e saídas locais de Android. Use `npm ci` para reconstruir as dependências a partir do `package-lock.json`, e `npm run build` para gerar novamente os arquivos de produção.


## Filosofia, IA e assets

- [AI_INSTRUCTIONS.md](./AI_INSTRUCTIONS.md): instruções para agentes de IA e ferramentas de desenvolvimento.
- [AGENTS.md](./AGENTS.md): ponto de entrada para agentes que reconhecem convenções de repositório.
- [docs/GAME_DESIGN_PHILOSOPHY.md](./docs/GAME_DESIGN_PHILOSOPHY.md): pilares de design, tom narrativo e experiência desejada.
- [docs/ASSETS_AND_BLOCKBENCH.md](./docs/ASSETS_AND_BLOCKBENCH.md): organização de assets, escala 3D e fluxo Blockbench.

Os novos assets ficam em `public/assets/`: skins 2D em `skins/`, modelos nativos em `models/blockbench/`, texturas de cenário em `textures/world/` e artes de interface em `ui/`. Os arquivos existentes em `public/textures/` continuam disponíveis para expressões e compatibilidade com conteúdo legado.

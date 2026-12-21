# OTV-IA Game Engine

Engine 3D de criação e execução de projetos, construído com Three.js, TypeScript e Vite.

## Plataformas

- **Web:** navegador moderno; em hospedagem HTTPS, pode ser instalado como PWA.
- **Windows:** instalador x64 `.exe` com Electron.
- **Android:** APK de teste com Capacitor.

## Desenvolvimento

Requisitos: Node.js 24.12+ e npm.

```bash
npm install
npm run dev
```

Acesse o endereço informado pelo Vite. Valide alterações com:

```bash
npm run typecheck
npm run build
```

Os scripts chamam os binários do TypeScript e Vite por Node diretamente, evitando dependência das permissões de execução dos links em `node_modules/.bin` em runners Linux.

## Aplicativo Windows

Em Windows:

```bash
npm install
npm run desktop:dist
```

O instalador NSIS será gerado em `release/`. A janela Electron usa isolamento de contexto, sandbox, sem Node integration e bloqueia navegação externa dentro da janela.

## Aplicativo Android

Requisitos: Android Studio, Android SDK e JDK 17+.

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

No Android Studio, use **Build > Build Bundle(s) / APK(s) > Build APK(s)**. O APK de depuração fica em `android/app/build/outputs/apk/debug/`.

## Builds automáticos

O workflow `.github/workflows/build-apps.yml` compila Windows e Android em runners separados.

- Para teste, abra **GitHub > Actions > Build desktop and Android apps > Run workflow** e selecione a branch.
- Cada execução armazena os dois artefatos por 14 dias.
- Para publicar uma Release com os dois instaladores, crie e envie uma tag: `git tag v0.2.0 && git push origin v0.2.0`.
- A central **BAIXAR APLICATIVOS** da aplicação aponta para a página de Releases. Os links passam a disponibilizar os arquivos depois que a pipeline de publicação terminar.

O APK gerado automaticamente é de depuração, adequado para testes e instalação manual. Para Play Store, configure assinatura de release e gere um Android App Bundle (`.aab`). O instalador Windows não é assinado; o SmartScreen pode exibir um aviso até que exista certificado de assinatura.

## Funcionamento e limitações conhecidas

- Projetos e rascunhos de código são persistidos localmente no dispositivo. Em instalações empacotadas, a edição de arquivos usa rascunhos no armazenamento local; para editar arquivos físicos, abra uma pasta com suporte a File System Access API ou execute o servidor de desenvolvimento.
- O painel de arquivos lista arquivos iniciais quando a API local não está disponível. A API `/engine-api` é fornecida pelo plugin do servidor Vite e não faz parte dos aplicativos distribuídos.
- O multiplayer atual é um servidor WebSocket de desenvolvimento Vite para testes na mesma rede. Os aplicativos publicados entram em modo local e não tentam conectar a um servidor inexistente. Partidas públicas exigem backend dedicado, hospedado e protegido.
- A instalação PWA requer HTTPS e suporte do navegador. O service worker usa escopo relativo, adequado a hospedagens em subdiretórios como GitHub Pages.

## Estrutura multiplataforma

- `electron/`: janela desktop segura.
- `capacitor.config.ts`: configuração do app Android.
- `public/manifest.webmanifest` e `public/sw.js`: metadados e cache PWA.
- `.github/workflows/build-apps.yml`: compilação e publicação automatizadas.

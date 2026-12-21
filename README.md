# OTV-IA Game Engine

Engine 3D de criação e execução de projetos, construído com Three.js, TypeScript e Vite.

## Plataformas

- **Web:** navegador moderno; em hospedagem HTTPS, pode ser instalado como PWA.
- **Windows:** instalador `.exe` com Electron.
- **Android:** APK com Capacitor.

## Desenvolvimento

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

Acesse o endereço informado pelo Vite. Valide alterações com:

```bash
npm run typecheck
npm run build
```

## Aplicativo Windows

Em Windows:

```bash
npm install
npm run desktop:dist
```

O instalador NSIS será gerado em `release/`.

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
- Para publicar uma Release com os dois instaladores, crie e envie uma tag: `git tag v0.2.0 && git push origin v0.2.0`.
- A área **BAIXAR APLICATIVOS** da aplicação aponta para a página de Releases. Os links passam a disponibilizar os arquivos depois que a pipeline terminar.

## Limitações que ainda precisam de implementação

- O multiplayer atual usa um WebSocket do servidor de desenvolvimento Vite. Não é um servidor de produção nem fornece partidas públicas na versão distribuída. Para isso, é necessário um servidor dedicado com salas, autenticação, validação e sincronização.
- A API `/engine-api` do editor também é fornecida pelo plugin de desenvolvimento Vite. A interface de projetos possui persistência local via navegador, mas operações do editor que leem e gravam arquivos do projeto precisam de uma camada nativa/backend antes de serem consideradas funcionais nos instaladores.
- O APK gerado automaticamente é de depuração para testes. Para Play Store, configure assinatura de release e gere um Android App Bundle (`.aab`). Assine o instalador Windows antes de distribuição pública para reduzir alertas do SmartScreen.

## Estrutura adicionada

- `electron/`: janela desktop segura, sem Node integration no renderer.
- `capacitor.config.ts`: configuração do app Android.
- `public/manifest.webmanifest` e `public/sw.js`: metadados e suporte de instalação web.
- `.github/workflows/build-apps.yml`: pipeline multiplataforma.

# OTV-IA Game Engine

Experiência 3D em Three.js com suporte a navegador, desktop Windows e Android.

## Plataformas

- **Web:** execute no navegador; em hospedagem HTTPS compatível, a aplicação pode ser instalada como PWA.
- **Windows:** instalador NSIS `.exe`, gerado com Electron.
- **Android:** pacote `.apk`, gerado com Capacitor.

## Desenvolvimento

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

Acesse o endereço mostrado pelo Vite. Para validar o projeto:

```bash
npm run typecheck
npm run build
```

## Gerar aplicativo Windows

Em Windows:

```bash
npm install
npm run desktop:dist
```

O instalador será salvo em `release/`.

## Gerar aplicativo Android

Requisitos: Android Studio, Android SDK, JDK 17+ e ambiente Android configurado.

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

No Android Studio, gere o APK em **Build > Build Bundle(s) / APK(s) > Build APK(s)**. O APK de depuração fica em `android/app/build/outputs/apk/debug/`.

## Builds automáticos

O workflow `.github/workflows/build-apps.yml` compila Windows e Android em runners separados.

- Execute manualmente em **GitHub > Actions > Build desktop and Android apps > Run workflow** para gerar artefatos de teste.
- Para publicar os instaladores em uma Release, crie e envie uma tag: `git tag v0.2.0 && git push origin v0.2.0`.
- A Release recebe o instalador Windows e o APK Android.

A central **BAIXAR APLICATIVOS** da tela inicial aponta para a página de Releases. Os arquivos aparecem ali depois que a pipeline de publicação terminar.

## Limitação atual do multiplayer

O WebSocket existente é fornecido pelo plugin de desenvolvimento do Vite e funciona como multiplayer de rede local durante o desenvolvimento. Ele **não é um servidor de produção** e não fornece partidas online entre usuários da versão publicada ou dos aplicativos nativos. Para multiplayer público, será necessário implementar e hospedar um servidor WebSocket dedicado, com salas, autenticação, validação de estado e sincronização.

## Segurança e distribuição

O pacote Android gerado pelo workflow é um APK de depuração, adequado para testes e instalação manual. Para distribuição na Play Store, configure assinatura de release e gere um Android App Bundle (`.aab`). O instalador Windows também deve ser assinado antes de distribuição pública para reduzir alertas do SmartScreen.

type BootWindow = Window & {
  otvShowBootError?: (reason: unknown) => void;
};

const bootWindow = window as BootWindow;
const timeoutId = window.setTimeout(() => {
  bootWindow.otvShowBootError?.(
    'A inicialização passou de 25 segundos. Verifique a conexão, o WebGL e o Console do navegador (F12).',
  );
}, 25_000);

void import('./main')
  .then(() => {
    window.clearTimeout(timeoutId);
    window.dispatchEvent(new Event('otv-ia-ready'));
  })
  .catch((error: unknown) => {
    window.clearTimeout(timeoutId);
    console.error('Falha ao iniciar a OTV-IA Game Engine:', error);
    bootWindow.otvShowBootError?.(error);
  });

import { defineConfig, type Plugin } from 'vite';
import { WebSocketServer, type WebSocket } from 'ws';

function localMultiplayerPlugin(): Plugin {
  return {
    name: 'local-multiplayer-ws',
    configureServer(server) {
      if (!server.httpServer) return;
      const wss = new WebSocketServer({ noServer: true });
      const clients = new Map<WebSocket, string>();
      let nextId = 1;

      server.httpServer.on('upgrade', (req, socket, head) => {
        if (req.url !== '/ws') return;
        wss.handleUpgrade(req, socket, head, (ws) => {
          wss.emit('connection', ws, req);
        });
      });

      const broadcast = (sender: WebSocket | null, payload: unknown): void => {
        const msg = JSON.stringify(payload);
        for (const client of clients.keys()) {
          if (client !== sender && client.readyState === 1) {
            client.send(msg);
          }
        }
      };

      wss.on('connection', (ws) => {
        const id = `p${nextId++}`;
        clients.set(ws, id);

        ws.send(
          JSON.stringify({
            type: 'welcome',
            id,
            peers: Array.from(clients.values()).filter((pid) => pid !== id),
          }),
        );

        broadcast(ws, { type: 'peer_join', id });

        ws.on('message', (raw) => {
          try {
            const data = JSON.parse(raw.toString()) as Record<string, unknown>;
            data.id = id;
            broadcast(ws, data);
          } catch {
            // Ignore malformed packets
          }
        });

        ws.on('close', () => {
          clients.delete(ws);
          broadcast(null, { type: 'peer_leave', id });
        });
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [localMultiplayerPlugin()],
  server: {
    host: true,
    port: 5173,
  },
});

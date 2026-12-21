import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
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

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk: Buffer) => {
      raw += chunk.toString('utf8');
      if (raw.length > 2_000_000) reject(new Error('Body too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, data: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function engineFsPlugin(): Plugin {
  const rootDir = process.cwd();

  const resolveSafe = (relPath: string): string | null => {
    const clean = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
    const target = path.resolve(rootDir, clean);
    if (!target.startsWith(rootDir + path.sep) && target !== rootDir) {
      return null;
    }
    return target;
  };

  const listProjectFiles = (dir: string, relBase = ''): string[] => {
    const out: string[] = [];
    if (!fs.existsSync(dir)) return out;
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (['node_modules', 'dist', '.git'].includes(entry.name)) continue;
      const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...listProjectFiles(full, rel));
      } else if (/\.(ts|tsx|js|mjs|json|html|css)$/i.test(entry.name)) {
        out.push(rel);
      }
    }
    return out.sort();
  };

  return {
    name: 'otv-engine-fs',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const urlObj = new URL(req.url || '/', 'http://localhost');
        if (!urlObj.pathname.startsWith('/engine-api/')) {
          next();
          return;
        }

        try {
          if (req.method === 'GET' && urlObj.pathname === '/engine-api/files') {
            const files = listProjectFiles(rootDir);
            sendJson(res, 200, { rootPath: rootDir, files });
            return;
          }

          if (req.method === 'GET' && urlObj.pathname === '/engine-api/read') {
            const rel = urlObj.searchParams.get('path') || '';
            const target = resolveSafe(rel);
            if (!target || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
              sendJson(res, 404, { error: 'File not found' });
              return;
            }
            const content = fs.readFileSync(target, 'utf8');
            sendJson(res, 200, { path: rel, content });
            return;
          }

          if (req.method === 'POST' && urlObj.pathname === '/engine-api/write') {
            const body = await readJsonBody(req);
            const rel = String(body.path || '');
            const content = String(body.content ?? '');
            const target = resolveSafe(rel);
            const normalized = rel.replace(/\\/g, '/').replace(/^\/+/, '');
            const allowed =
              normalized.startsWith('src/') ||
              normalized.startsWith('projects/') ||
              normalized === 'project.otv.json' ||
              normalized === 'index.html';
            if (!target || !allowed) {
              sendJson(res, 403, { error: 'Write restricted to src/, projects/, index.html, project.otv.json' });
              return;
            }
            fs.mkdirSync(path.dirname(target), { recursive: true });
            fs.writeFileSync(target, content, 'utf8');
            sendJson(res, 200, { ok: true, path: normalized });
            return;
          }

          if (req.method === 'GET' && urlObj.pathname === '/engine-api/projects') {
            const regPath = resolveSafe('projects/registry.json');
            let customProjects: unknown[] = [];
            if (regPath && fs.existsSync(regPath)) {
              try {
                customProjects = JSON.parse(fs.readFileSync(regPath, 'utf8')) as unknown[];
              } catch {
                customProjects = [];
              }
            }
            sendJson(res, 200, { rootPath: rootDir, projects: customProjects });
            return;
          }

          if (req.method === 'POST' && urlObj.pathname === '/engine-api/projects') {
            const body = await readJsonBody(req);
            const regPath = resolveSafe('projects/registry.json');
            if (!regPath) {
              sendJson(res, 400, { error: 'Invalid path' });
              return;
            }
            fs.mkdirSync(path.dirname(regPath), { recursive: true });
            fs.writeFileSync(regPath, JSON.stringify(body.projects ?? [], null, 2), 'utf8');
            if (body.createSlug && body.projectMeta) {
              const slug = String(body.createSlug).replace(/[^a-zA-Z0-9_-]/g, '_');
              const metaPath = resolveSafe(`projects/${slug}/project.otv.json`);
              if (metaPath) {
                fs.mkdirSync(path.dirname(metaPath), { recursive: true });
                fs.writeFileSync(metaPath, JSON.stringify(body.projectMeta, null, 2), 'utf8');
              }
            }
            sendJson(res, 200, { ok: true });
            return;
          }

          sendJson(res, 404, { error: 'Unknown endpoint' });
        } catch (err) {
          sendJson(res, 500, { error: err instanceof Error ? err.message : 'Server error' });
        }
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [localMultiplayerPlugin(), engineFsPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
  },
});

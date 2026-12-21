import { LANGUAGE_LABELS, onLanguageChange, setLanguage, getLanguage, t, type LanguageCode } from './i18n';
import {
  getGraphicsSettings,
  onGraphicsSettingsChange,
  QUALITY_ORDER,
  updateGraphicsSettings,
  type WorldQualityLevel,
} from './graphicsSettings';

export type ProjectTemplate = 'arena' | 'sandbox' | 'combat';

export interface EngineProject {
  id: string;
  name: string;
  path: string;
  template: ProjectTemplate;
  renderer: 'Forward+' | 'Mobile' | 'Compatibility';
  updatedAt: string;
  isBuiltin?: boolean;
  localFiles?: string[];
  dirHandle?: FileSystemDirectoryHandle;
}

export interface ProjectManagerCallbacks {
  onOpenProjectEngine: (project: EngineProject) => void;
  onRunProject: (project: EngineProject) => void;
}

const STORAGE_KEY = 'otv_ia_projects_v2';

export function createProjectManagerUI(callbacks: ProjectManagerCallbacks): {
  root: HTMLDivElement;
  show: () => void;
  hide: () => void;
  getSelectedProject: () => EngineProject | null;
} {
  let rootWorkspacePath = 'otv-ia-game-engine (Local Workspace)';
  let projects: EngineProject[] = loadStoredProjects();
  let selectedId: string = projects[0]?.id ?? 'builtin_arena';
  let activeTab: 'local' | 'templates' = 'local';
  let searchQuery = '';

  function loadStoredProjects(): EngineProject[] {
    const builtin: EngineProject = {
      id: 'builtin_arena',
      name: 'Otv IA Arena 3D (Chibi & SpiderBot)',
      path: rootWorkspacePath,
      template: 'arena',
      renderer: 'Forward+',
      updatedAt: new Date().toLocaleDateString(),
      isBuiltin: true,
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as EngineProject[];
        const others = parsed.filter((p) => p.id !== 'builtin_arena');
        return [builtin, ...others];
      }
    } catch {
      // ignore storage errors
    }
    return [builtin];
  }

  function persistProjects(createSlug?: string, projectMeta?: EngineProject): void {
    const serializable = projects.map(({ dirHandle: _h, ...rest }) => rest);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    void fetch('/engine-api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projects: serializable.filter((p) => !p.isBuiltin),
        createSlug,
        projectMeta: projectMeta ? { ...projectMeta, dirHandle: undefined } : undefined,
      }),
    }).catch(() => {});
  }

  // Sync workspace path & server-side projects if running under Vite dev server
  void fetch('/engine-api/projects')
    .then((r) => (r.ok ? r.json() : null))
    .then((data: { rootPath?: string; projects?: EngineProject[] } | null) => {
      if (!data) return;
      if (data.rootPath) {
        rootWorkspacePath = data.rootPath;
        const builtin = projects.find((p) => p.isBuiltin);
        if (builtin) builtin.path = data.rootPath;
      }
      if (Array.isArray(data.projects)) {
        for (const sp of data.projects) {
          if (!projects.some((p) => p.id === sp.id)) {
            projects.push(sp);
          }
        }
      }
      renderList();
    })
    .catch(() => {});

  const root = document.createElement('div');
  root.id = 'godot-project-manager';
  root.style.cssText = `
    position: fixed; inset: 0; z-index: 50;
    background: radial-gradient(circle at 20% 10%, #242a36 0%, #171b22 65%, #11141a 100%);
    color: #e2e8f0; display: flex; flex-direction: column;
    font-family: 'Segoe UI', system-ui, sans-serif;
  `;

  // --- Header (Godot style) ---
  const header = document.createElement('div');
  header.style.cssText = `
    height: 54px; background: #1c2029; border-bottom: 1px solid #2e3442;
    display: flex; align-items: center; justify-content: space-between; padding: 0 20px;
    gap: 16px;
  `;

  const brand = document.createElement('div');
  brand.style.cssText = 'display:flex;align-items:center;gap:10px;';
  brand.innerHTML = `
    <svg width="34" height="34" viewBox="0 0 64 64" style="border-radius:7px;border:2px solid #0b0e14;background:#1e293b;flex-shrink:0;">
      <rect x="8" y="10" width="48" height="46" rx="8" fill="#f0b890" stroke="#141016" stroke-width="4"/>
      <path d="M6 22 Q20 6 36 12 Q52 6 58 22 L56 26 Q38 18 10 26 Z" fill="#593625" stroke="#141016" stroke-width="3"/>
      <rect x="15" y="28" width="12" height="14" rx="3" fill="#ffffff" stroke="#141016" stroke-width="2.5"/>
      <rect x="37" y="28" width="12" height="14" rx="3" fill="#ffffff" stroke="#141016" stroke-width="2.5"/>
      <circle cx="21" cy="35" r="4" fill="#11131a"/>
      <circle cx="43" cy="35" r="4" fill="#11131a"/>
      <path d="M23 47 Q32 54 41 47" fill="none" stroke="#9c5636" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
    <div>
      <div id="pm-title" style="font-size:14px;font-weight:700;letter-spacing:0.6px;color:#f8fafc;"></div>
      <div id="pm-sub" style="font-size:11px;color:#8fa1b8;"></div>
    </div>
  `;

  const topTabs = document.createElement('div');
  topTabs.style.cssText = 'display:flex;gap:6px;';
  const tabLocal = document.createElement('button');
  const tabTemplates = document.createElement('button');
  topTabs.append(tabLocal, tabTemplates);

  const rightHeader = document.createElement('div');
  rightHeader.style.cssText = 'display:flex;align-items:center;gap:8px;flex-wrap:wrap;';

  const qualLbl = document.createElement('span');
  qualLbl.style.cssText = 'font-size:12px;color:#94a3b8;font-weight:600;';
  const qualSelect = document.createElement('select');
  qualSelect.style.cssText = `
    background:#141820;color:#f1f5f9;border:1px solid #3b4456;border-radius:5px;
    padding:5px 8px;font-size:12px;cursor:pointer;
  `;
  const qualKeys: Record<WorldQualityLevel, string> = {
    ultra_low: 'qualUltraLow',
    low: 'qualLow',
    medium: 'qualMedium',
    high: 'qualHigh',
    ultra_high: 'qualUltraHigh',
  };
  for (const q of QUALITY_ORDER) {
    const opt = document.createElement('option');
    opt.value = q;
    qualSelect.appendChild(opt);
  }
  qualSelect.onchange = () => updateGraphicsSettings({ quality: qualSelect.value as WorldQualityLevel });

  const btnRealistic = document.createElement('button');
  btnRealistic.type = 'button';
  btnRealistic.style.cssText = `
    background:#141820;color:#f1f5f9;border:1px solid #3b4456;border-radius:5px;
    padding:5px 9px;font-size:12px;font-weight:600;cursor:pointer;
  `;
  btnRealistic.onclick = () => {
    updateGraphicsSettings({ realisticLighting: !getGraphicsSettings().realisticLighting });
  };

  const syncGraphicsUI = () => {
    const gs = getGraphicsSettings();
    qualLbl.textContent = `${t('graphicsQuality')}:`;
    Array.from(qualSelect.options).forEach((opt) => {
      opt.textContent = t(qualKeys[opt.value as WorldQualityLevel]);
    });
    qualSelect.value = gs.quality;
    btnRealistic.textContent = `${t('realisticLighting')}: ${gs.realisticLighting ? 'ON' : 'OFF'}`;
    btnRealistic.style.borderColor = gs.realisticLighting ? '#42d9e8' : '#3b4456';
    btnRealistic.style.color = gs.realisticLighting ? '#9df2fa' : '#94a3b8';
  };
  onGraphicsSettingsChange(syncGraphicsUI);

  const langLbl = document.createElement('span');
  langLbl.style.cssText = 'font-size:12px;color:#94a3b8;font-weight:600;';
  const langSelect = document.createElement('select');
  langSelect.style.cssText = `
    background:#141820;color:#f1f5f9;border:1px solid #3b4456;border-radius:5px;
    padding:5px 8px;font-size:12px;cursor:pointer;
  `;
  (['pt-BR', 'en', 'zh-CN'] as LanguageCode[]).forEach((code) => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = LANGUAGE_LABELS[code];
    langSelect.appendChild(opt);
  });
  langSelect.value = getLanguage();
  langSelect.onchange = () => setLanguage(langSelect.value as LanguageCode);
  rightHeader.append(qualLbl, qualSelect, btnRealistic, langLbl, langSelect);

  header.append(brand, topTabs, rightHeader);

  // --- Main Body ---
  const body = document.createElement('div');
  body.style.cssText = `
    flex: 1; display: flex; flex-direction: column; padding: 16px 24px 12px;
    max-width: 1180px; width: 100%; margin: 0 auto; min-height: 0; gap: 12px;
  `;

  // Toolbar
  const toolbar = document.createElement('div');
  toolbar.style.cssText = 'display:flex;gap:10px;align-items:center;flex-wrap:wrap;';
  const searchInp = document.createElement('input');
  searchInp.type = 'text';
  searchInp.style.cssText = `
    flex:1;min-width:220px;background:#13161d;color:#f8fafc;border:1px solid #333b4d;
    border-radius:5px;padding:8px 12px;font-size:13px;outline:none;
  `;
  searchInp.oninput = () => {
    searchQuery = searchInp.value.trim().toLowerCase();
    renderList();
  };

  const makeToolBtn = (bg = '#272c38', border = '#3e4759') => {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = `
      background:${bg};color:#f8fafc;border:1px solid ${border};border-radius:5px;
      padding:8px 14px;font-size:13px;font-weight:600;cursor:pointer;
    `;
    return b;
  };

  const btnNew = makeToolBtn('#2d6da3', '#478cbf');
  const btnImport = makeToolBtn('#282e3b', '#414b5e');
  const btnDownloadApp = makeToolBtn('#1f6f43', '#2ea05f');
  toolbar.append(searchInp, btnNew, btnImport, btnDownloadApp);

  let deferredInstallPrompt: { prompt: () => Promise<void> } | null = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e as unknown as { prompt: () => Promise<void> };
  });

  btnDownloadApp.onclick = async () => {
    if (deferredInstallPrompt) {
      await deferredInstallPrompt.prompt();
      deferredInstallPrompt = null;
      return;
    }
    const launcherHtml = `<!doctype html><html><head><meta charset="utf-8"><title>Otv IA Game Engine</title><script>location.href=${JSON.stringify(window.location.href)};</script></head><body>Abrindo Otv IA Game Engine...</body></html>`;
    const blob = new Blob([launcherHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Otv-IA-Game-Engine.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Split: List + Right Action Column
  const split = document.createElement('div');
  split.style.cssText = 'flex:1;display:flex;gap:14px;min-height:0;';

  const listPanel = document.createElement('div');
  listPanel.style.cssText = `
    flex:1;background:#14171f;border:1px solid #2b3240;border-radius:6px;
    padding:8px;overflow-y:auto;display:flex;flex-direction:column;gap:6px;
  `;

  const sideActions = document.createElement('div');
  sideActions.style.cssText = `
    width: 195px; display:flex; flex-direction:column; gap:8px;
  `;
  const btnEdit = makeToolBtn('#2d6da3', '#478cbf');
  const btnRun = makeToolBtn('#1f6f43', '#2ea05f');
  const btnRemove = makeToolBtn('#3b2226', '#7f353d');
  const hintBox = document.createElement('div');
  hintBox.style.cssText = 'margin-top:auto;font-size:11px;color:#7d8ea6;line-height:1.45;background:#161a23;border:1px solid #283040;border-radius:5px;padding:10px;';
  sideActions.append(btnEdit, btnRun, btnRemove, hintBox);

  split.append(listPanel, sideActions);
  body.append(toolbar, split);

  // Hidden folder input fallback for browsers without showDirectoryPicker
  const folderInput = document.createElement('input');
  folderInput.type = 'file';
  (folderInput as HTMLInputElement & { webkitdirectory?: boolean }).webkitdirectory = true;
  folderInput.multiple = true;
  folderInput.style.display = 'none';
  root.appendChild(folderInput);

  // --- Create Project Modal ---
  const modalOverlay = document.createElement('div');
  modalOverlay.style.cssText = `
    position:fixed;inset:0;background:rgba(8,10,14,0.72);backdrop-filter:blur(3px);
    display:none;align-items:center;justify-content:center;z-index:70;
  `;
  const modalCard = document.createElement('div');
  modalCard.style.cssText = `
    width:min(92vw,470px);background:#1f242e;border:1px solid #478cbf;border-radius:8px;
    padding:18px 20px;display:flex;flex-direction:column;gap:12px;box-shadow:0 20px 50px rgba(0,0,0,0.65);
  `;
  const modalTitle = document.createElement('div');
  modalTitle.style.cssText = 'font-size:16px;font-weight:700;color:#f8fafc;border-bottom:1px solid #2e3646;padding-bottom:8px;';

  const lblName = document.createElement('label');
  lblName.style.cssText = 'font-size:12px;color:#9fb0c7;font-weight:600;';
  const inpName = document.createElement('input');
  inpName.value = 'Meu Jogo 3D';
  inpName.style.cssText = 'width:100%;background:#12151c;color:#fff;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:13px;';

  const lblPath = document.createElement('label');
  lblPath.style.cssText = 'font-size:12px;color:#9fb0c7;font-weight:600;';
  const pathRow = document.createElement('div');
  pathRow.style.cssText = 'display:flex;gap:6px;';
  const inpPath = document.createElement('input');
  inpPath.value = 'projects/meu_jogo_3d';
  inpPath.style.cssText = 'flex:1;background:#12151c;color:#cbd5e1;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:12px;';
  const btnModalBrowse = makeToolBtn('#293140', '#414c61');
  btnModalBrowse.style.padding = '6px 10px';
  pathRow.append(inpPath, btnModalBrowse);

  const lblTemplate = document.createElement('label');
  lblTemplate.style.cssText = 'font-size:12px;color:#9fb0c7;font-weight:600;';
  const selTemplate = document.createElement('select');
  selTemplate.style.cssText = 'background:#12151c;color:#fff;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:13px;';
  const optT2 = document.createElement('option');
  optT2.value = 'sandbox';
  const optT1 = document.createElement('option');
  optT1.value = 'arena';
  const optT3 = document.createElement('option');
  optT3.value = 'combat';
  selTemplate.append(optT2, optT1, optT3);
  selTemplate.value = 'sandbox';

  const lblRenderer = document.createElement('label');
  lblRenderer.style.cssText = 'font-size:12px;color:#9fb0c7;font-weight:600;';
  const selRenderer = document.createElement('select');
  selRenderer.style.cssText = 'background:#12151c;color:#fff;border:1px solid #3c4659;border-radius:4px;padding:7px 10px;font-size:13px;';
  (['Forward+', 'Mobile', 'Compatibility'] as const).forEach((r) => {
    const o = document.createElement('option');
    o.value = r;
    o.textContent = r;
    selRenderer.appendChild(o);
  });

  const modalFooter = document.createElement('div');
  modalFooter.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;margin-top:6px;';
  const btnModalCancel = makeToolBtn('#272c38', '#3e4759');
  const btnModalCreate = makeToolBtn('#2d6da3', '#478cbf');
  modalFooter.append(btnModalCancel, btnModalCreate);

  modalCard.append(
    modalTitle,
    lblName,
    inpName,
    lblPath,
    pathRow,
    lblTemplate,
    selTemplate,
    lblRenderer,
    selRenderer,
    modalFooter,
  );
  modalOverlay.appendChild(modalCard);

  let pendingModalHandle: FileSystemDirectoryHandle | undefined;

  async function pickLocalFolder(): Promise<{
    name: string;
    pathLabel: string;
    files: string[];
    dirHandle?: FileSystemDirectoryHandle;
  } | null> {
    const win = window as unknown as {
      showDirectoryPicker?: () => Promise<FileSystemDirectoryHandle>;
    };
    if (typeof win.showDirectoryPicker === 'function') {
      try {
        const dirHandle = await win.showDirectoryPicker();
        const files: string[] = [];
        for await (const entry of (dirHandle as unknown as AsyncIterable<[string, FileSystemHandle]>)) {
          files.push(entry[0]);
          if (files.length >= 120) break;
        }
        return {
          name: dirHandle.name,
          pathLabel: `local://${dirHandle.name}`,
          files,
          dirHandle,
        };
      } catch {
        return null;
      }
    }

    return new Promise((resolve) => {
      folderInput.value = '';
      folderInput.onchange = () => {
        const list = Array.from(folderInput.files ?? []);
        if (list.length === 0) {
          resolve(null);
          return;
        }
        const firstRel = (list[0] as File & { webkitRelativePath?: string }).webkitRelativePath || list[0].name;
        const folderName = firstRel.split('/')[0] || 'LocalProject';
        const files = list.slice(0, 120).map((f) => (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name);
        resolve({ name: folderName, pathLabel: `local://${folderName}`, files });
      };
      folderInput.click();
    });
  }

  btnModalBrowse.onclick = async () => {
    const picked = await pickLocalFolder();
    if (!picked) return;
    inpPath.value = picked.pathLabel;
    pendingModalHandle = picked.dirHandle;
    if (!inpName.value.trim() || inpName.value === 'Meu Jogo 3D') {
      inpName.value = picked.name;
    }
  };

  btnImport.onclick = async () => {
    const picked = await pickLocalFolder();
    if (!picked) return;
    const proj: EngineProject = {
      id: `local_${Date.now()}`,
      name: picked.name,
      path: picked.pathLabel,
      template: 'arena',
      renderer: 'Forward+',
      updatedAt: new Date().toLocaleDateString(),
      localFiles: picked.files,
      dirHandle: picked.dirHandle,
    };
    projects.unshift(proj);
    selectedId = proj.id;
    persistProjects(proj.name, proj);
    renderList();
  };

  btnNew.onclick = () => {
    pendingModalHandle = undefined;
    modalOverlay.style.display = 'flex';
  };

  btnModalCancel.onclick = () => {
    modalOverlay.style.display = 'none';
  };

  inpName.oninput = () => {
    if (!pendingModalHandle) {
      const slug = inpName.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_') || 'projeto';
      inpPath.value = `projects/${slug}`;
    }
  };

  btnModalCreate.onclick = () => {
    const name = inpName.value.trim() || 'Novo Projeto 3D';
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '_') || `proj_${Date.now()}`;
    const proj: EngineProject = {
      id: `proj_${Date.now()}`,
      name,
      path: inpPath.value.trim() || `projects/${slug}`,
      template: selTemplate.value as ProjectTemplate,
      renderer: selRenderer.value as EngineProject['renderer'],
      updatedAt: new Date().toLocaleDateString(),
      dirHandle: pendingModalHandle,
    };
    projects.unshift(proj);
    selectedId = proj.id;
    persistProjects(slug, proj);
    modalOverlay.style.display = 'none';
    renderList();
    callbacks.onOpenProjectEngine(proj);
  };

  function getSelectedProject(): EngineProject | null {
    return projects.find((p) => p.id === selectedId) ?? projects[0] ?? null;
  }

  btnEdit.onclick = () => callbacks.onOpenProjectEngine(getSelectedProject());
  btnRun.onclick = () => callbacks.onRunProject(getSelectedProject());
  btnRemove.onclick = () => {
    const cur = getSelectedProject();
    if (!cur || cur.isBuiltin) return;
    projects = projects.filter((p) => p.id !== cur.id);
    selectedId = projects[0]?.id ?? '';
    persistProjects();
    renderList();
  };

  const renderTabButtons = () => {
    const styleTab = (b: HTMLButtonElement, active: boolean) => {
      b.style.cssText = `
        background:${active ? '#2b3342' : 'transparent'};
        color:${active ? '#60a5fa' : '#94a3b8'};
        border:1px solid ${active ? '#478cbf' : 'transparent'};
        border-radius:5px;padding:6px 14px;font-size:13px;font-weight:600;cursor:pointer;
      `;
    };
    styleTab(tabLocal, activeTab === 'local');
    styleTab(tabTemplates, activeTab === 'templates');
  };

  tabLocal.onclick = () => {
    activeTab = 'local';
    renderTabButtons();
    renderList();
    syncGraphicsUI();
  };
  tabTemplates.onclick = () => {
    activeTab = 'templates';
    renderTabButtons();
    renderList();
    syncGraphicsUI();
  };

  function renderList(): void {
    listPanel.innerHTML = '';

    if (activeTab === 'templates') {
      const templates: Array<{ template: ProjectTemplate; title: string; desc: string }> = [
        { template: 'arena', title: t('pmTemplateArena'), desc: 'Player Chibi + Jaqueta/Chapéu + NPC Policial + NPC Civil + Robô Aranha 3D + Multiplayer LAN' },
        { template: 'combat', title: t('pmTemplateCombat'), desc: 'Foco em combate 3D com IA do Policial vs Robô Aranha Quadrupede' },
        { template: 'sandbox', title: t('pmTemplateSandbox'), desc: 'Mundo plano infinito estilo esfera pronto para adicionar novos nós 3D e blocos' },
      ];
      for (const tpl of templates) {
        const card = document.createElement('div');
        card.style.cssText = `
          background:#1b202b;border:1px solid #2e3748;border-radius:6px;padding:12px 14px;
          display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;
        `;
        card.innerHTML = `
          <div>
            <div style="font-size:14px;font-weight:700;color:#f8fafc;">${tpl.title}</div>
            <div style="font-size:12px;color:#8ea1ba;margin-top:3px;">${tpl.desc}</div>
          </div>
          <span style="background:#2d6da3;color:#fff;padding:5px 10px;border-radius:4px;font-size:12px;font-weight:600;">${t('pmNewProject')}</span>
        `;
        card.onclick = () => {
          selTemplate.value = tpl.template;
          activeTab = 'local';
          renderTabButtons();
          modalOverlay.style.display = 'flex';
        };
        listPanel.appendChild(card);
      }
      return;
    }

    const filtered = projects.filter(
      (p) =>
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery) ||
        p.path.toLowerCase().includes(searchQuery),
    );

    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.style.cssText = 'padding:28px;text-align:center;color:#7f90a8;font-size:13px;';
      empty.textContent = t('pmNoMatch');
      listPanel.appendChild(empty);
      return;
    }

    for (const proj of filtered) {
      const active = proj.id === selectedId;
      const card = document.createElement('div');
      card.style.cssText = `
        background:${active ? '#233147' : '#1a1f29'};
        border:1px solid ${active ? '#478cbf' : '#2a3140'};
        border-radius:6px;padding:10px 14px;display:flex;align-items:center;
        justify-content:space-between;gap:12px;cursor:pointer;transition:background 0.12s;
      `;

      const left = document.createElement('div');
      left.style.cssText = 'display:flex;align-items:center;gap:12px;min-width:0;';

      const icon = document.createElement('div');
      icon.style.cssText = `
        width:42px;height:42px;border-radius:7px;flex-shrink:0;
        background:${proj.isBuiltin ? 'linear-gradient(135deg,#478cbf,#22517a)' : 'linear-gradient(135deg,#3b82f6,#1d4ed8)'};
        display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:#fff;
      `;
      icon.textContent = proj.template === 'sandbox' ? '3D' : 'AR';

      const info = document.createElement('div');
      info.style.cssText = 'min-width:0;';
      const filesExtra = proj.localFiles ? ` • ${proj.localFiles.length} ${t('pmFilesCount')}` : '';
      info.innerHTML = `
        <div style="font-size:14px;font-weight:700;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${proj.name}</div>
        <div style="font-size:11px;color:#8fa3bd;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${proj.path}${filesExtra}</div>
      `;
      left.append(icon, info);

      const meta = document.createElement('div');
      meta.style.cssText = 'display:flex;align-items:center;gap:8px;flex-shrink:0;font-size:11px;';
      meta.innerHTML = `
        <span style="background:#0f172a;border:1px solid #334155;padding:3px 7px;border-radius:4px;color:#93c5fd;">${proj.renderer}</span>
        <span style="color:#7d8ea6;">${proj.updatedAt}</span>
      `;

      card.append(left, meta);
      card.onclick = () => {
        selectedId = proj.id;
        btnRemove.disabled = Boolean(proj.isBuiltin);
        btnRemove.style.opacity = proj.isBuiltin ? '0.45' : '1';
        renderList();
      };
      card.ondblclick = () => {
        selectedId = proj.id;
        callbacks.onOpenProjectEngine(proj);
      };
      listPanel.appendChild(card);
    }

    const cur = getSelectedProject();
    btnRemove.disabled = Boolean(cur?.isBuiltin);
    btnRemove.style.opacity = cur?.isBuiltin ? '0.45' : '1';
  }

  function applyTranslations(): void {
    const titleEl = root.querySelector('#pm-title');
    const subEl = root.querySelector('#pm-sub');
    if (titleEl) titleEl.textContent = t('engineTitle');
    if (subEl) subEl.textContent = t('pmSubtitle');
    tabLocal.textContent = t('pmTabLocal');
    tabTemplates.textContent = t('pmTabTemplates');
    langLbl.textContent = `${t('options')} (${t('language')}):`;
    searchInp.placeholder = t('pmSearchPlaceholder');
    btnNew.textContent = t('pmNewProject');
    btnImport.textContent = t('pmImportFolder');
    btnDownloadApp.textContent = t('pmDownloadApp');
    btnEdit.textContent = t('pmEdit');
    btnRun.textContent = t('pmRun');
    btnRemove.textContent = t('pmRemove');
    hintBox.textContent = t('pmOpenHint');

    modalTitle.textContent = t('pmModalCreateTitle');
    lblName.textContent = t('pmProjectName');
    lblPath.textContent = t('pmProjectPath');
    btnModalBrowse.textContent = t('pmBrowseFolder');
    lblTemplate.textContent = t('pmTemplateLabel');
    optT1.textContent = t('pmTemplateArena');
    optT2.textContent = t('pmTemplateSandbox');
    optT3.textContent = t('pmTemplateCombat');
    lblRenderer.textContent = t('pmRendererLabel');
    btnModalCancel.textContent = t('pmCancel');
    btnModalCreate.textContent = t('pmCreateAndEdit');

    renderTabButtons();
    renderList();
    syncGraphicsUI();
  }

  root.append(header, body, modalOverlay);
  onLanguageChange(applyTranslations);
  applyTranslations();

  return {
    root,
    show: () => {
      root.style.display = 'flex';
      renderList();
    },
    hide: () => {
      root.style.display = 'none';
    },
    getSelectedProject,
  };
}

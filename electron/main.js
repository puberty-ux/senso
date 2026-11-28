// Senso Bar for Windows: wraps the offline app in its own window, prints
// receipts, and saves backups and exports in Documents\Senso Bar or a folder the owner picks.
const { app, BrowserWindow, ipcMain, shell, Menu, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

if (!app.requestSingleInstanceLock()) app.quit();

let win = null;
const FOLDERS = ['Backups', 'Exports'];
const defaultBase = () => path.join(app.getPath('documents'), 'Senso Bar');
// The owner can pick another folder (a second drive, a USB stick, a synced folder).
const configFile = () => path.join(app.getPath('userData'), 'config.json');
function readConfig() { try { return JSON.parse(fs.readFileSync(configFile(), 'utf8')) || {}; } catch (_) { return {}; } }
function writeConfig(c) { fs.mkdirSync(path.dirname(configFile()), { recursive: true }); fs.writeFileSync(configFile(), JSON.stringify(c, null, 2)); }
const base = () => { const d = readConfig().dataDir; return d && fs.existsSync(d) ? d : defaultBase(); };
function folderPath(folder) {
  if (!FOLDERS.includes(folder)) throw new Error('Unknown folder');
  return path.join(base(), folder);
}
function filePath(folder, name) {
  const safe = path.basename(String(name || '')).replace(/[\\/:*?"<>|]/g, '-');
  if (!safe || safe.startsWith('.')) throw new Error('Bad file name');
  return path.join(folderPath(folder), safe);
}

function createWindow() {
  win = new BrowserWindow({
    width: 1360, height: 860, minWidth: 380, minHeight: 560,
    backgroundColor: '#1A1714', title: 'Senso Bar', show: false, autoHideMenuBar: true,
    icon: path.join(__dirname, '..', 'build', 'icon.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false },
  });
  win.loadFile(path.join(__dirname, '..', 'app', 'index.html'));
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file://')) e.preventDefault(); });
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

ipcMain.handle('senso:print', (event, opts) => new Promise(resolve => {
  event.sender.print({ silent: !!(opts && opts.silent), printBackground: true, margins: { marginType: 'none' } }, (ok, reason) => resolve({ ok, reason }));
}));
ipcMain.handle('senso:where', () => base());
ipcMain.handle('senso:place', () => { const d = readConfig().dataDir; return { dir: base(), custom: !!d, missing: !!d && !fs.existsSync(d), fallback: defaultBase() }; });
ipcMain.handle('senso:pickFolder', async (_e, title) => {
  const r = await dialog.showOpenDialog(win, { title: title || 'Senso Bar', defaultPath: base(), properties: ['openDirectory', 'createDirectory', 'promptToCreate'] });
  if (r.canceled || !r.filePaths[0]) return null;
  const dir = r.filePaths[0];
  await fs.promises.mkdir(path.join(dir, 'Backups'), { recursive: true }); // fails here, not later, if the folder is read-only
  const c = readConfig(); c.dataDir = dir; writeConfig(c);
  return dir;
});
ipcMain.handle('senso:resetFolder', () => { const c = readConfig(); delete c.dataDir; writeConfig(c); return base(); });
ipcMain.handle('senso:saveAs', async (_e, name, text, title) => {
  if (typeof text !== 'string') throw new Error('Nothing to save');
  const r = await dialog.showSaveDialog(win, { title: title || 'Senso Bar', defaultPath: path.join(app.getPath('documents'), path.basename(String(name))), filters: [{ name: 'Senso Bar', extensions: [path.extname(String(name)).slice(1) || 'json'] }, { name: '*', extensions: ['*'] }] });
  if (r.canceled || !r.filePath) return null;
  await fs.promises.writeFile(r.filePath, text, 'utf8');
  return r.filePath;
});
ipcMain.handle('senso:openFile', async (_e, title) => {
  const r = await dialog.showOpenDialog(win, { title: title || 'Senso Bar', defaultPath: path.join(base(), 'Backups'), properties: ['openFile'], filters: [{ name: 'Senso Bar backup', extensions: ['json'] }, { name: '*', extensions: ['*'] }] });
  if (r.canceled || !r.filePaths[0]) return null;
  const st = await fs.promises.stat(r.filePaths[0]);
  if (st.size > 300 * 1024 * 1024) throw new Error('File too large');
  return { name: path.basename(r.filePaths[0]), data: await fs.promises.readFile(r.filePaths[0], 'utf8') };
});
ipcMain.handle('senso:saveTo', async (_e, folder, name, text) => {
  if (typeof text !== 'string' || text.length > 300 * 1024 * 1024) throw new Error('File too large');
  const file = filePath(folder, name);
  await fs.promises.mkdir(path.dirname(file), { recursive: true });
  await fs.promises.writeFile(file + '.tmp', text, 'utf8');
  await fs.promises.rename(file + '.tmp', file);
  return file;
});
ipcMain.handle('senso:list', async (_e, folder) => {
  const dir = folderPath(folder);
  try {
    const names = (await fs.promises.readdir(dir)).filter(n => !n.startsWith('.') && !n.endsWith('.tmp'));
    return Promise.all(names.map(async name => { const st = await fs.promises.stat(path.join(dir, name)); return { name, size: st.size, mtime: st.mtimeMs }; }));
  } catch (_) { return []; }
});
ipcMain.handle('senso:read', (_e, folder, name) => fs.promises.readFile(filePath(folder, name), 'utf8'));
ipcMain.handle('senso:remove', (_e, folder, name) => fs.promises.unlink(filePath(folder, name)));
ipcMain.handle('senso:openFolder', async (_e, folder) => {
  const dir = folderPath(folder);
  await fs.promises.mkdir(dir, { recursive: true });
  return shell.openPath(dir);
});

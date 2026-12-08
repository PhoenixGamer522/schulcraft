// Schulcraft als Desktop-App: oeffnet das Spiel (web/index.html, dieselbe Datei wie die Web-Version) in einem
// eigenen Fenster. Die Seite wird ueber das eigene Schema schulcraft:// geladen, damit sie wie eine normale
// sichere Webseite laeuft (Speicher fuer Welten, Ton, Mehrspieler-Verbindungen).
const { app, BrowserWindow, Menu, net, protocol, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const WEB = path.join(__dirname, 'web');
const START = 'schulcraft://app/index.html';

protocol.registerSchemesAsPrivileged([
  { scheme: 'schulcraft', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, corsEnabled: true } }
]);

// Laptops mit zwei Grafikchips: die schnellere Grafikkarte nehmen
app.commandLine.appendSwitch('force_high_performance_gpu');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  let win = null;

  function createWindow() {
    win = new BrowserWindow({
      width: 1280,
      height: 800,
      minWidth: 800,
      minHeight: 500,
      title: 'Schulcraft',
      backgroundColor: '#000000',
      icon: path.join(__dirname, 'build', 'icon.png'),
      autoHideMenuBar: true,
      show: false,
      webPreferences: { contextIsolation: true, sandbox: true }
    });
    win.once('ready-to-show', () => win.show());
    win.loadURL(START);

    // Links nach draussen (z. B. Credits) im normalen Browser oeffnen, nicht in der App
    const external = (url) => { if (/^https?:\/\//i.test(url)) shell.openExternal(url); };
    win.webContents.setWindowOpenHandler(({ url }) => { external(url); return { action: 'deny' }; });
    win.webContents.on('will-navigate', (e, url) => {
      if (!url.startsWith('schulcraft://')) { e.preventDefault(); external(url); }
    });

    // F11 schaltet Vollbild um (das Spiel selbst benutzt F1 und F3, nicht F11)
    win.webContents.on('before-input-event', (e, input) => {
      if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
    });
    win.on('closed', () => { win = null; });
  }

  app.on('second-instance', () => {
    if (!win) return;
    if (win.isMinimized()) win.restore();
    win.focus();
  });

  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    protocol.handle('schulcraft', (req) => {
      const rel = decodeURIComponent(new URL(req.url).pathname);
      const file = path.normalize(path.join(WEB, rel));
      // nur Dateien aus web/ ausliefern
      if (!file.startsWith(WEB + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
        return new Response('', { status: 404 });
      }
      return net.fetch(pathToFileURL(file).toString());
    });
    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });

  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}

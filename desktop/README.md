# Schulcraft als Desktop-App

Die App öffnet genau dieselbe `index.html` wie die Web-Version in einem eigenen Fenster
(Electron). Welten werden in der App gespeichert, Mehrspieler-Beitritt per Raumcode funktioniert wie im Browser.

## Fertige Pakete

Im GitHub-Tab **Actions → „Desktop-App bauen“ → „Run workflow“** starten. Danach liegen am Lauf unter „Artifacts“:

| Datei | Wofür |
|---|---|
| `Schulcraft-Setup-<version>.exe` | Windows-Installer (Startmenü- und Desktop-Verknüpfung, ohne Admin-Rechte) |
| `Schulcraft-<version>-portable.exe` | Windows, ohne Installation: einfach starten (z. B. vom USB-Stick) |
| `Schulcraft-<version>-win.zip` | Windows, entpacken und `Schulcraft.exe` starten |
| `Schulcraft-<version>.dmg` | macOS |
| `Schulcraft-<version>.AppImage` | Linux |

Wird ein Tag wie `v0.4.21` gepusht, entstehen die Dateien zusätzlich als GitHub-Release.

Die Pakete sind nicht signiert: Windows zeigt beim ersten Start „Der Computer wurde durch Windows geschützt“
(„Weitere Informationen“ → „Trotzdem ausführen“), macOS verlangt Rechtsklick → „Öffnen“.

## Selbst bauen

```bash
cd desktop
npm install
npm start          # App direkt starten
npm run dist:win   # Windows-Pakete (Installer nur auf Windows oder mit Wine)
```

Vor jedem Start und Build kopiert `scripts/copy-web.js` die aktuelle Web-Version nach `desktop/web/`.
Änderungen am Spiel also immer in der `index.html` im Hauptordner machen.

Tasten: **F11** schaltet Vollbild um.

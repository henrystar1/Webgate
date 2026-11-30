# WebGate – GitHub Pages Edition

Diese Version ist eine reine statische Website. Sie benötigt weder Node.js noch einen Server.

## Auf GitHub veröffentlichen

1. Erstelle auf GitHub ein neues Repository mit dem Namen `WebGate`.
2. Lade `index.html`, `style.css`, `app.js` und `.nojekyll` direkt in das Hauptverzeichnis (`root`) hoch.
3. Öffne im Repository **Settings → Pages**.
4. Bei **Build and deployment** wähle **Deploy from a branch**.
5. Wähle Branch `main` und Ordner `/ (root)`, dann **Save**.
6. Warte kurz. GitHub zeigt dir anschließend die veröffentlichte Website an.

Die Adresse sieht ungefähr so aus:
`https://DEIN-BENUTZERNAME.github.io/WebGate/`

## Funktionen
- Browser-ähnliche Oberfläche
- Tabs, Navigation und Favoriten
- Favoriten werden im lokalen Browser gespeichert
- Websites können in einem iframe angezeigt werden, sofern sie das erlauben
- Alternativ kann die Adresse in einem neuen Tab geöffnet werden

## Grenzen
GitHub Pages hostet nur statische Dateien. Es führt keinen Node.js-Server aus und bietet keinen eigenen Proxy. Websites, die Einbettung per Content-Security-Policy oder X-Frame-Options verbieten, können deshalb nicht innerhalb des WebGate-Fensters dargestellt werden. WebGate hebt keine Netzwerk- oder Zugriffsregeln auf.

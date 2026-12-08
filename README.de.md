# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop-Werkzeug für die plattformübergreifende Produktbeschaffung mit einem Klick

**3.4.0** · Ein Desktop-Werkzeug für die plattformübergreifende Produktbeschaffung mit einem Klick. Suchen Sie Waren auf Beschaffungs- und Einzelhandels-Sites, wobei der Anmeldestatus je Plattform erhalten bleibt.

- Suche und Vergleich mit einem Klick auf mehreren E-Commerce-Plattformen.
- Fügen Sie eine Plattform hinzu, indem Sie `src/platforms.js` mit Such-URL, Anmelde-Cookie und Fähigkeitsmatrix bearbeiten.
- Jede Plattform erhält eine Sitzung `persist:<id>` (Taobao / Tmall / Xianyu teilen sich `persist:taobao`). Daten liegen unter Windows in `%APPDATA%/维维找货`.

- Electron
- JavaScript

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm start
```

- [Forschung zu Industrieclustern](产业带研究.md)
Hinweise und Pull-Anfragen sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Melden Sie Schwachstellen privat über [SECURITY.md](SECURITY.md). Dieses Projekt folgt [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

In diesem Repository ist keine LICENSE-Datei enthalten; die Lizenz ist unbestimmt.

## Screenshots

![Suchstartseite (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Suchstartseite (v3.3)*

![Suchergebnisse für eine Thermoskanne (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Suchergebnisse für eine Thermoskanne (v3.3)*

![Produktvergleich (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Produktvergleich (v3.3)*

![Einstellungen: Allgemein (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Einstellungen: Allgemein (v3.3)*

## Funktionen

- Suche und Vergleich mit einem Klick über mehrere E-Commerce-Plattformen.
- Fügen Sie eine Plattform hinzu, indem Sie `src/platforms.js` mit Such-URL, Anmelde-Cookie und Fähigkeitsmatrix bearbeiten.
- Jede Plattform erhält eine Sitzung `persist:<id>` (Taobao / Tmall / Xianyu teilen sich `persist:taobao`). Daten liegen unter Windows in `%APPDATA%/维维找货`.

## Voraussetzungen

- Electron
- JavaScript

## Installation

Der Quellcode liegt im Wurzelverzeichnis des Repositories. Dieses Repository enthält keine Installer.

```bash
npm install
npm start
```

## Technik

- Electron
- JavaScript

## Mitwirken

Issues und Pull Requests sind willkommen. Siehe [CONTRIBUTING.md](CONTRIBUTING.md). Falls [SECURITY.md](SECURITY.md) vorhanden ist, melden Sie Sicherheitsprobleme vertraulich gemäß dieser Datei, und halten Sie sich beim Mitwirken an [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Lizenz

Dieses Repository enthält keine LICENSE-Datei; die Lizenz ist daher nicht angegeben.

## 版本检查与更新

- **当前版本**：见本仓库 `package.json` / `VERSION` / 应用关于对话框中的版本号。
- **检查最新版**：打开 [GitHub Releases](https://github.com/gatesenman/wewei-zhaohuo/releases/latest)，或在桌面应用中使用 **帮助 → 检查更新…**（若提供）。
- **在线更新**：桌面安装版可从关于/帮助入口下载最新 Release 安装包并打开安装；库与 CLI 请使用对应包管理器或 `git pull` 后按文档重新安装。
- **命令行检查（可选）**：

```bash
curl -s https://api.github.com/repos/gatesenman/wewei-zhaohuo/releases/latest | python3 -c "import sys,json; d=json.load(sys.stdin); print(d.get('tag_name'), d.get('html_url'))"
```

## 版权说明

Copyright © 2026 gaosichun540（ken · https://x.com/gaosichun540）


# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Herramienta de escritorio para el aprovisionamiento de productos multiplataforma de un clic

**3.4.0** · Una herramienta de escritorio para el aprovisionamiento de productos entre plataformas con un clic. Busque bienes en sitios de compras y venta al por menor, con el estado de inicio persistido por plataforma.

- Búsqueda y comparación de un clic en varias plataformas de comercio electrónico.
- Añada una plataforma editando `src/platforms.js` con su URL de búsqueda, cookie de inicio de sesión y matriz de capacidades.
- Cada plataforma tiene una sesión `persist:<id>` (Taobao / Tmall / Xianyu comparten `persist:taobao`). Los datos viven en `%APPDATA%/维维找货` en Windows.

- Electron
- JavaScript

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm start
```

- [Estudio de agrupaciones industriales](产业带研究.md)
Se agradece informar de incidencias y solicitudes de incorporación. Véase [CONTRIBUTING.md](CONTRIBUTING.md). Informe las vulnerabilidades en privado a través de [SECURITY.md](SECURITY.md). Este proyecto sigue [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

No se incluye un archivo LICENSE en este repositorio; la licencia no está especificada.

## Capturas de pantalla

![Inicio de búsqueda (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Inicio de búsqueda (v3.3)*

![Resultados de búsqueda de un termo (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Resultados de búsqueda de un termo (v3.3)*

![Comparación de productos (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Comparación de productos (v3.3)*

![Ajustes: preferencias generales (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Ajustes: preferencias generales (v3.3)*

## Funciones

- Búsqueda y comparación de un clic en varias plataformas de comercio electrónico.
- Añada una plataforma editando `src/platforms.js` con su URL de búsqueda, cookie de inicio de sesión y matriz de capacidades.
- Cada plataforma tiene una sesión `persist:<id>` (Taobao / Tmall / Xianyu comparten `persist:taobao`). Los datos viven en `%APPDATA%/维维找货` en Windows.

## Requisitos

- Electron
- JavaScript

## Instalación

El código está en la raíz del repositorio. Este repositorio no incluye instaladores.

```bash
npm install
npm start
```

## Stack tecnológico

- Electron
- JavaScript

## Contribuir

Se aceptan incidencias y solicitudes de incorporación. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Si existe [SECURITY.md](SECURITY.md), informe los problemas de seguridad en privado según ese documento, y siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) al participar.

## Licencia

Este repositorio no incluye un archivo LICENSE, por lo que la licencia no está especificada.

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


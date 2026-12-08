# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Português** · [Русский](README.ru.md)

Ferramenta de ambiente de trabalho para o aprovisionamento de produtos multiplataforma com um clique

**3.4.0** · Uma ferramenta de ambiente de trabalho para o aprovisionamento transplataforma de produtos com um clique. Pesquise bens em sítios de compras e de retalho, com o estado de início persistido por plataforma.

- Pesquisa e comparação com um clique em várias plataformas de comércio eletrónico.
- Adicione uma plataforma editando `src/platforms.js` com o respetivo URL de pesquisa, cookie de início de sessão e matriz de capacidades.
- Cada plataforma tem uma sessão `persist:<id>` (Taobao / Tmall / Xianyu partilham `persist:taobao`). Os dados vivem em `%APPDATA%/维维找货` no Windows.

- Electron
- JavaScript

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm start
```

- [Estudo de agrupamentos industriais](产业带研究.md)
Problemas e pedidos de incorporação são bem-vindos. Ver [CONTRIBUTING.md](CONTRIBUTING.md). Reporte vulnerabilidades em privado através de [SECURITY.md](SECURITY.md). Este projeto segue [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

Não está incluído um ficheiro LICENSE neste repositório; a licença não está especificada.

## Capturas de ecrã

![Início da pesquisa (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Início da pesquisa (v3.3)*

![Resultados da pesquisa de um termo (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Resultados da pesquisa de um termo (v3.3)*

![Comparação de produtos (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Comparação de produtos (v3.3)*

![Definições: preferências gerais (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Definições: preferências gerais (v3.3)*

## Funcionalidades

- Pesquisa e comparação com um clique em várias plataformas de comércio eletrónico.
- Adicione uma plataforma editando `src/platforms.js` com o respetivo URL de pesquisa, cookie de início de sessão e matriz de capacidades.
- Cada plataforma tem uma sessão `persist:<id>` (Taobao / Tmall / Xianyu partilham `persist:taobao`). Os dados vivem em `%APPDATA%/维维找货` no Windows.

## Requisitos

- Electron
- JavaScript

## Instalação

O código está na raiz do repositório. Este repositório não inclui instaladores.

```bash
npm install
npm start
```

## Stack tecnológica

- Electron
- JavaScript

## Contribuir

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md). Se existir [SECURITY.md](SECURITY.md), reporte problemas de segurança em privado conforme esse ficheiro, e siga [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) ao participar.

## Licença

Este repositório não inclui um ficheiro LICENSE, pelo que a licença não está especificada.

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


# Weiwei Zhaohuo

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

Desktop tool for one-click cross-platform product sourcing

**3.4.0** · A desktop tool for one-click cross-platform product sourcing. Search goods across procurement and retail sites, with login state persisted per platform.

- One-click search and comparison across multiple e-commerce platforms.
- Add a platform by editing `src/platforms.js` with its search URL, login cookie, and capability matrix.
- Each platform gets a `persist:<id>` session (Taobao / Tmall / Xianyu share `persist:taobao`). Data lives in `%APPDATA%/维维找货` on Windows.

- Electron
- JavaScript

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm start
```

- [Industry-cluster research](产业带研究.md)
Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report vulnerabilities privately via [SECURITY.md](SECURITY.md). This project follows [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

## Screenshots

![Search home (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Search home (v3.3)*

![Search results for a thermos (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Search results for a thermos (v3.3)*

![Product comparison (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Product comparison (v3.3)*

![Settings: general preferences (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Settings: general preferences (v3.3)*

## Features

- One-click search and comparison across multiple e-commerce platforms.
- Add a platform by editing `src/platforms.js` with its search URL, login cookie, and capability matrix.
- Each platform gets a `persist:<id>` session (Taobao / Tmall / Xianyu share `persist:taobao`). Data lives in `%APPDATA%/维维找货` on Windows.

## Requirements

- Electron
- JavaScript

## Installation

Source is at the repository root. This repository does not include installers.

```bash
npm install
npm start
```

## Tech stack

- Electron
- JavaScript

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security issues privately as described in [SECURITY.md](SECURITY.md), and follow [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) when participating.

## Security

Please report vulnerabilities privately via [GitHub Security Advisories](https://github.com/gatesenman/wewei-zhaohuo/security/advisories/new). Do not open public issues for security reports. See [SECURITY.md](SECURITY.md).

## License

This project is licensed under the MIT license. See the [LICENSE](LICENSE) file for details.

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


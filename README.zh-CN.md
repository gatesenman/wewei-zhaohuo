# 维维找货

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

维维找货 — 跨电商平台一键找货桌面工具

**3.4.0** · 跨电商平台一键找货桌面工具：在多个采购与零售平台上搜索货源，登录态按平台持久化。

- 一键在多个电商平台找货、比对。
- 新增平台：编辑 `src/platforms.js`，补充搜索 URL、登录 Cookie 与能力矩阵。
- 每个平台独立 `persist:<id>` 会话（淘宝 / 天猫 / 闲鱼共享 `persist:taobao`），数据在 `%APPDATA%/维维找货`。

- Electron
- JavaScript

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm start
```

- [产业带研究](产业带研究.md)
欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

## 界面截图

![搜索首页（v3.3）](docs/screenshots/01-workbench-v3.3.png)

*搜索首页（v3.3）*

![保温杯搜索结果（v3.3）](docs/screenshots/02-results-card-v3.3.png)

*保温杯搜索结果（v3.3）*

![商品对比（v3.3）](docs/screenshots/03-compare-v3.3.png)

*商品对比（v3.3）*

![设置：常规选项（v3.3）](docs/screenshots/04-settings-v3.3.png)

*设置：常规选项（v3.3）*

## 功能特性

- 一键在多个电商平台找货、比对。
- 新增平台：编辑 `src/platforms.js`，补充搜索 URL、登录 Cookie 与能力矩阵。
- 每个平台独立 `persist:<id>` 会话（淘宝 / 天猫 / 闲鱼共享 `persist:taobao`），数据在 `%APPDATA%/维维找货`。

## 运行环境

- Electron
- JavaScript

## 安装

源码在仓库根目录。本仓库不包含安装包。

```bash
npm install
npm start
```

## 技术栈

- Electron
- JavaScript

## 贡献

欢迎通过 Issue 和 Pull Request 参与，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告。参与时请遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全

请通过 [GitHub Security Advisories](https://github.com/gatesenman/wewei-zhaohuo/security/advisories/new) 私下报告安全漏洞，不要在公开 Issue 中报告。详见 [SECURITY.md](SECURITY.md)。

## 许可证

本项目使用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。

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


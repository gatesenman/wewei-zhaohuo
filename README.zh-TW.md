# 維維找貨

[English](README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

維維找貨 — 跨電商平臺一鍵找貨桌面工具

**3.4.0** · 跨電商平臺一鍵找貨桌面工具：在多個採購與零售平臺上搜尋貨源，登入態按平臺持久化。

- 一鍵在多個電商平臺找貨、比對。
- 新增平臺：編輯 `src/platforms.js`，補充搜尋 URL、登入 Cookie 與能力矩陣。
- 每個平臺獨立 `persist:<id>` 會話（淘寶 / 天貓 / 閒魚共享 `persist:taobao`），資料在 `%APPDATA%/維維找貨`。

- Electron
- JavaScript

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm start
```

- [產業帶研究](产业带研究.md)
歡迎通過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下報告。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## 介面截圖

![搜尋首頁（v3.3）](docs/screenshots/01-workbench-v3.3.png)

*搜尋首頁（v3.3）*

![保溫杯搜尋結果（v3.3）](docs/screenshots/02-results-card-v3.3.png)

*保溫杯搜尋結果（v3.3）*

![商品對比（v3.3）](docs/screenshots/03-compare-v3.3.png)

*商品對比（v3.3）*

![設定：常規選項（v3.3）](docs/screenshots/04-settings-v3.3.png)

*設定：常規選項（v3.3）*

## 功能特色

- 一鍵在多個電商平臺找貨、比對。
- 新增平臺：編輯 `src/platforms.js`，補充搜尋 URL、登入 Cookie 與能力矩陣。
- 每個平臺獨立 `persist:<id>` 會話（淘寶 / 天貓 / 閒魚共享 `persist:taobao`），資料在 `%APPDATA%/維維找貨`。

## 執行環境

- Electron
- JavaScript

## 安裝

源碼在倉庫根目錄。本倉庫不包含安裝包。

```bash
npm install
npm start
```

## 技術棧

- Electron
- JavaScript

## 貢獻

歡迎透過 Issue 和 Pull Request 參與，詳見 [CONTRIBUTING.md](CONTRIBUTING.md)。安全問題請按 [SECURITY.md](SECURITY.md) 私下回報。參與時請遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。

## 安全性

請透過 [GitHub Security Advisories](https://github.com/gatesenman/wewei-zhaohuo/security/advisories/new) 私下回報安全漏洞，不要在公開 Issue 中回報。詳見 [SECURITY.md](SECURITY.md)。

## 授權條款

本專案使用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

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


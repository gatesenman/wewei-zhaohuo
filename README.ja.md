# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

ワンクリックの越境商品調達向けデスクトップツール

**3.4.0** · ワンクリックで複数プラットフォームの商品調達をするデスクトップツール。調達・小売サイトで商品を検索し、ログイン状態はプラットフォームごとに残されます。

- 複数の E コマースプラットフォームでワンクリック検索と比較。
- `src/platforms.js` を編集して検索 URL、ログイン Cookie、能力マトリクスを書けば、プラットフォームを追加できます。
- 各プラットフォームは `persist:<id>` セッションを持ちます（淘宝 / 天猫 / 闲鱼 は `persist:taobao` を共有）。データは Windows では `%APPDATA%/维维找货` にあります。

- Electron
- JavaScript

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm start
```

- [産業帯の研究](产业带研究.md)
Issue とプルリクエストを歓迎します。[CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。脆弱性は [SECURITY.md](SECURITY.md) 経由で非公開に報告してください。本プロジェクトは [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) に従います。

本リポジトリに LICENSE ファイルは含まれておらず、ライセンスは未指定です。

## スクリーンショット

![検索ホーム（v3.3）](docs/screenshots/01-workbench-v3.3.png)

*検索ホーム（v3.3）*

![魔法瓶の検索結果（v3.3）](docs/screenshots/02-results-card-v3.3.png)

*魔法瓶の検索結果（v3.3）*

![商品比較（v3.3）](docs/screenshots/03-compare-v3.3.png)

*商品比較（v3.3）*

![設定：一般（v3.3）](docs/screenshots/04-settings-v3.3.png)

*設定：一般（v3.3）*

## 機能

- 複数の EC プラットフォームを横断したワンクリック検索と比較。
- `src/platforms.js` を編集して検索 URL、ログイン Cookie、能力マトリクスを書けば、プラットフォームを追加できます。
- 各プラットフォームは `persist:<id>` セッションを持ちます（淘宝 / 天猫 / 闲鱼 は `persist:taobao` を共有）。データは Windows では `%APPDATA%/维维找货` にあります。

## 動作環境

- Electron
- JavaScript

## インストール

ソースはリポジトリのルートにあります。本リポジトリにインストーラーは含まれません。

```bash
npm install
npm start
```

## 技術スタック

- Electron
- JavaScript

## 貢献

Issue とプルリクエストを歓迎します。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。 [SECURITY.md](SECURITY.md) がある場合は、その手順に従ってセキュリティ問題を非公開で報告し、参加時は [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) を守ってください。

## ライセンス

このリポジトリには LICENSE ファイルがなく、ライセンスは未指定です。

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


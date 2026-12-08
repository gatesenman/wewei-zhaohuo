# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · **Русский**

Настольный инструмент для поиска товаров на нескольких площадках в один клик

**3.4.0** · Настольный инструмент для одноклавишного кроссплатформенного поиска товаров. Ищите товары на площадках закупок и розницы, состояние входа сохраняется по площадкам.

- Поиск и сравнение одним нажатием на нескольких площадках электронной коммерции.
- Добавьте площадку, отредактировав `src/platforms.js`: поисковый URL, cookie входа и матрица возможностей.
- У каждой площадки сессия `persist:<id>` (Taobao / Tmall / Xianyu делят `persist:taobao`). Данные в Windows хранятся в `%APPDATA%/维维找货`.

- Electron
- JavaScript

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm start
```

- [Исследование промышленных кластеров](产业带研究.md)
Сообщения о проблемах и запросы на включение приветствуются. См. [CONTRIBUTING.md](CONTRIBUTING.md). Сообщайте об уязвимостях конфиденциально через [SECURITY.md](SECURITY.md). Этот проект следует [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

Файл LICENSE в этот репозиторий не входит; лицензия не указана.

## Снимки экрана

![Главная поиска (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*Главная поиска (v3.3)*

![Результаты поиска термоса (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*Результаты поиска термоса (v3.3)*

![Сравнение товаров (v3.3)](docs/screenshots/03-compare-v3.3.png)

*Сравнение товаров (v3.3)*

![Настройки: общие (v3.3)](docs/screenshots/04-settings-v3.3.png)

*Настройки: общие (v3.3)*

## Возможности

- Поиск и сравнение в один клик на нескольких площадках электронной торговли.
- Добавьте площадку, отредактировав `src/platforms.js`: поисковый URL, cookie входа и матрица возможностей.
- У каждой площадки сессия `persist:<id>` (Taobao / Tmall / Xianyu делят `persist:taobao`). Данные в Windows хранятся в `%APPDATA%/维维找货`.

## Требования

- Electron
- JavaScript

## Установка

Исходный код в корне репозитория. В этом репозитории установщиков нет.

```bash
npm install
npm start
```

## Технологии

- Electron
- JavaScript

## Участие

Приветствуются обращения и запросы на слияние. См. [CONTRIBUTING.md](CONTRIBUTING.md). Если есть [SECURITY.md](SECURITY.md), сообщайте о проблемах безопасности конфиденциально по описанной там процедуре и соблюдайте [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензия

В этом репозитории нет файла LICENSE, поэтому лицензия не указана.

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


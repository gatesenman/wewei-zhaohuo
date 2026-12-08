# Weiwei Zhaohuo

[English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Русский](README.ru.md)

한 번의 크로스 플랫폼 상품 소싱을 위한 데스크톱 도구

**3.4.0** · 한 번의 클릭으로 여러 플랫폼에서 상품을 조달하는 데스크톱 도구. 조달·소매 사이트에서 상품을 검색하며, 로그인 상태는 플랫폼별로 유지됩니다.

- 여러 전자상거래 플랫폼에서 한 번의 클릭 검색과 비교.
- `src/platforms.js`를 편집해 검색 URL, 로그인 쿠키, 능력 행렬을 넣으면 플랫폼을 추가할 수 있습니다.
- 각 플랫폼은 `persist:<id>` 세션을 갖습니다(타오바오 / 티몰 / 셴위는 `persist:taobao`를 공유). 데이터는 Windows에서 `%APPDATA%/维维找货`에 있습니다.

- Electron
- JavaScript

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm start
```

- [산업 벨트 연구](产业带研究.md)
이슈와 풀 요청을 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)를 보세요. 취약점은 [SECURITY.md](SECURITY.md)를 통해 비공개로 보고하세요. 이 프로젝트는 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 따릅니다.

이 저장소에는 LICENSE 파일이 포함되지 않으며, 라이선스는 지정되지 않았습니다.

## 스크린샷

![검색 홈 (v3.3)](docs/screenshots/01-workbench-v3.3.png)

*검색 홈 (v3.3)*

![보온병 검색 결과 (v3.3)](docs/screenshots/02-results-card-v3.3.png)

*보온병 검색 결과 (v3.3)*

![상품 비교 (v3.3)](docs/screenshots/03-compare-v3.3.png)

*상품 비교 (v3.3)*

![설정: 일반 (v3.3)](docs/screenshots/04-settings-v3.3.png)

*설정: 일반 (v3.3)*

## 기능

- 여러 전자상거래 플랫폼을 가로지르는 한 번의 검색과 비교.
- `src/platforms.js`를 편집해 검색 URL, 로그인 쿠키, 능력 행렬을 넣으면 플랫폼을 추가할 수 있습니다.
- 각 플랫폼은 `persist:<id>` 세션을 갖습니다(타오바오 / 티몰 / 셴위는 `persist:taobao`를 공유). 데이터는 Windows에서 `%APPDATA%/维维找货`에 있습니다.

## 요구 사항

- Electron
- JavaScript

## 설치

소스는 저장소 루트에 있습니다. 이 저장소에는 설치 프로그램이 포함되지 않습니다.

```bash
npm install
npm start
```

## 기술 스택

- Electron
- JavaScript

## 기여

이슈와 풀 리퀘스트를 환영합니다. 자세한 내용은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요. [SECURITY.md](SECURITY.md)가 있으면 그 안내에 따라 보안 문제를 비공개로 보고하고, 참여 시 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)를 지켜 주세요.

## 라이선스

이 저장소에는 LICENSE 파일이 없어 라이선스가 지정되지 않았습니다.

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


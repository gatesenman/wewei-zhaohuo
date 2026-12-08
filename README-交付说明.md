# 维维找货 · 交付说明

版本：**3.1.0**（最终交付）  
时区：Asia/Shanghai

## 本文件夹里有什么

| 文件 | 说明 |
|---|---|
| `WeiWeiZhaoHuo-3.1.0-win-x64.exe` | Windows 安装程序（推荐） |
| `WeiWeiZhaoHuo-3.1.0-portable.exe` | 绿色版，双击即可运行 |
| `WeiWeiZhaoHuo-3.1.0-win-x64.zip` | 解压后运行「维维找货.exe」 |
| `weiwei-zhaohuo-src-3.1.0.zip` | 源码（不含 node_modules / dist） |
| `parts-final/` | 绿色版 + 源码的分卷（每片 < 20 MB）及 `合并说明.txt` |
| `ui-review-2.2.md` / `ui-review-3.0.md` / `ui-review-3.1.md` | 各版本 UI 走查报告 |

## 怎么用

1. 双击安装程序或绿色版，打开「维维找货」。
2. 左侧勾选要搜的平台（可切换「全部 / 零售 / 批发货源」）。
3. 输入关键词，点「一键找货」；也可以拖入图片做以图搜货。
4. 需要登录的平台：点进度条上的「去登录」，登录后会话会保持。
5. 卡片可收藏、对比、导出 CSV/Excel；「用这张图找同款」可一键反向搜图。

## 版本演进

- **v2.2**：内嵌浏览器多窗格，移动端/电脑端、错误提示、AI 入口修复。
- **v3.0**：原生统一结果卡片（不再是丑陋的内嵌浏览器样式），批发货源、排序筛选、对比收藏导出。
- **v3.1**：找同款、全网最低价入口、首批结果耗时、平台超时可调、启动预热、图片防盗链占位。

## 网络说明

测试机在中国大陆以外，淘宝/京东/拼多多等常要求登录或风控；国内网络登录后识别率会明显更高。义乌购、苏宁、网易严选、1688、中国制造网在测试中可直接出结果。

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


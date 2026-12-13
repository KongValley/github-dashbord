# KongValley · 开源作品集展示站

集中展示 [@KongValley](https://github.com/KongValley) 构建的 14 款纯本地开源应用与 Chrome 扩展（涵盖 11 款 Flutter 3 跨平台应用与 3 款 Chrome Manifest V3 扩展），提供版本发行矩阵、核心特性与工程细节、跨平台安装包直链下载、图片懒加载及明暗主题切换。

## 展示项目列表

1. **PDF 编辑器** (`pdf-editor-flutter`) — PDF / OFD 桌面与移动阅读标注工作台 (`v2.5.0`)
2. **SnapCast** (`chrome-screenshot`，私有仓库) — 现代化 Chrome Manifest V3 截图与录屏工作室 (`v1.0.3`)
3. **Lumen Tab** (`chrome-new-tab`) — 纯净克制的现代化 Chrome 新标签页扩展 (`v1.4.2`)
4. **ProxyPilot · 代理管家** (`chrome-proxy-tool`) — 高颜值现代 Chrome 智能分流代理管理扩展 (`v1.0.1`)
5. **bitecss-ime** (`bitecss-ime`) — 现代极简隐私优先 Android 中英输入法 (`v2.3.0`)
6. **MonoNote** (`notebook-flutter`) — 温润纸感与轻透磨砂块级 Markdown 笔记 (`v1.3.1`)
7. **快传助手** (`phone-pc-sync-flutter`) — 手机与电脑局域网极速互传工具 (`v1.0.0`)
8. **极简记账** (`jizhang-flutter`) — 纯本地个人账单、预算与资产负债管理 (`v1.3.11`)
9. **拾卷 · ShiJuan** (`xiaoshuo-app`) — 东方书卷美学本地多格式电子书阅读器 (`v1.3.2`)
10. **漫阅 · Manhua Reader** (`manhua-reader`) — 深色低光多格式漫画阅读器 (`v1.10.0`)
11. **运动打卡** (`timmer-flutter`) — 跨平台倒计时、往返循环与运动激励工具 (`v1.4.1`)
12. **扫描件工坊** (`saomiao-flutter`) — 纯本地文档扫描矫正、OCR 与 PDF 工具 (`v1.2.0`)
13. **TXT 编辑器** (`txt-editor-flutter`) — 双端原生编码与小说整理纯文本编辑器 (`v1.1.1`)
14. **BioClock** (`bioclock-flutter`) — 纯本地生物制剂注射记录与依从性管理 (`v1.1.3`)

## 本地开发与构建

```bash
npm install
npm run dev
npm run build
```

构建输出位于 `dist/`，已配置相对路径 `base: './'` 与 `.github/workflows/pages.yml`，可直接部署到 GitHub Pages 或任意静态托管平台。

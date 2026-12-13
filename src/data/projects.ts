export type ProjectCategory = 'docs' | 'extension' | 'reading' | 'lifestyle';

export type PlatformId = 'windows' | 'android' | 'chrome' | 'web' | 'macos' | 'ios';

export interface ReleaseAsset {
  label: string;
  platform: 'windows' | 'android' | 'chrome';
  fileName: string;
  sizeLabel: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  order: number;
  name: string;
  subtitle: string;
  englishName: string;
  folderName: string;
  repoName: string;
  repoUrl: string;
  isPrivateRepo?: boolean;
  liveDemoUrl?: string;
  category: ProjectCategory;
  categoryLabel: string;
  version: string;
  releaseTag?: string;
  releaseUrl?: string;
  releasePublishedAt?: string;
  lastUpdated: string;
  tagline: string;
  summary: string;
  icon: string;
  accentColor: string;
  accentSoft: string;
  platforms: PlatformId[];
  platformNote: string;
  highlights: string[];
  features: {
    title: string;
    detail: string;
  }[];
  engineeringNotes: string[];
  techStack: string[];
  localStorageModel: string;
  assets: ReleaseAsset[];
  featured?: boolean;
}

export const AUTHOR_PROFILE = {
  name: '大鹏',
  handle: 'KongValley',
  location: '中国 · 浙江宁波',
  bio: "console.log('Hello World!');",
  tagline: '专注于纯本地、零服务端、高响应的跨平台效率与生活工具',
  githubUrl: 'https://github.com/KongValley',
  blogUrl: 'https://bitecss.cn/',
  blogName: 'BiteCss',
  blogHost: 'bitecss.cn',
  avatarUrl: './assets/avatar.jpg',
};

export const CATEGORY_FILTERS: { id: 'all' | ProjectCategory; label: string; description: string }[] = [
  { id: 'all', label: '全部作品', description: '全部 14 款纯本地应用与 Chrome 扩展' },
  { id: 'docs', label: '文档与工具', description: 'PDF/OFD、输入法、纯文本编码、扫描矫正与局域网互传' },
  { id: 'extension', label: '浏览器扩展', description: 'Chrome Manifest V3 截图录屏、极简新标签页与智能分流代理管家' },
  { id: 'reading', label: '阅读与创作', description: '块级笔记、本地漫画阅读器与多格式电子书卷' },
  { id: 'lifestyle', label: '生活与健康', description: '纯本地记账、运动打卡计时与生物制剂记录提醒' },
];

export const PLATFORM_LABELS: Record<PlatformId, string> = {
  windows: 'Windows',
  android: 'Android',
  chrome: 'Chrome 扩展',
  web: 'Web 在线',
  macos: 'macOS',
  ios: 'iOS',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pdf-editor',
    order: 1,
    featured: true,
    name: 'PDF 编辑器',
    subtitle: 'PDF / OFD 桌面与移动阅读标注工作台',
    englishName: 'PDF Editor Flutter',
    folderName: 'pdf-editor-flutter',
    repoName: 'pdf-editor-flutter',
    repoUrl: 'https://github.com/KongValley/pdf-editor-flutter',
    category: 'docs',
    categoryLabel: '文档与工具',
    version: 'v2.5.0',
    releaseTag: 'v2.5.0',
    releaseUrl: 'https://github.com/KongValley/pdf-editor-flutter/releases/tag/v2.5.0',
    releasePublishedAt: '2026-12-06',
    lastUpdated: '2026-12-06',
    tagline: '基于 Flutter 与 PDFium 的跨平台本地 PDF/OFD 阅读、批注与页面处理工作台。',
    summary:
      '从 Windows 桌面工作台演进至 Windows + Android 双端支持，集成 PDFium 高清渲染、完整矢量批注工具、国家标准 OFD 版式文档与电子签章解析、多标签页独立会话及密文涂黑（Redact）能力。',
    icon: './assets/icons/pdf-editor.png',
    accentColor: '#1D63EB',
    accentSoft: 'rgba(29, 99, 235, 0.12)',
    platforms: ['windows', 'android'],
    platformNote: 'Windows x64 便携包 · Android 多 ABI 安装包',
    highlights: ['PDFium + OFD', '17 种批注工具', '密文涂黑与压缩', 'Ctrl+K 命令面板'],
    features: [
      {
        title: '专业级批注与绘制工具链',
        detail: '内置选择、高亮、下划线、删除线、波浪线、矩形/椭圆、自由墨迹、橡皮擦、箭头、测量标尺、文字、便签、签名、图章、插图与密文涂黑等工具。',
      },
      {
        title: '原生 OFD 文档与电子签章查看',
        detail: '内置纯 Dart OFD 归档解析、字体映射、几何绘制与电子签章元数据解析器，支持将 OFD 桥接转换为 PDF 查看与另存。',
      },
      {
        title: '多标签页与页面工程操作',
        detail: '支持 Win11 风格多文档标签独立会话、PDF 合并、图片转 PDF、PDF 压缩、大纲编辑、加解密处理与按页码范围导出 PNG / 拼接长图 / 流式打印。',
      },
      {
        title: '桌面端与移动端双态适配',
        detail: '桌面端具备 Linear 风格极简工作台、左右缩略图/检查器与拖拽打开；v2.5.0 起完善 Android 移动壳层、CJK 字体回退与底部胶片式页条。',
      },
    ],
    engineeringNotes: [
      '采用 pdfrx + pdfium_dart FFI 底层渲染，支持大文档流式打印与字体回退预热',
      '通过 Sidecar 服务、NativeBridge 与系统字体目录枚举保证中文字体兼容',
      '桌面与移动采用响应式断点自动切换工作台外壳',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'pdfrx', 'pdfium_dart', 'pdf', 'ffi', 'desktop_drop', 'xml', 'archive'],
    localStorageModel: '纯本地文件读写与 Sidecar 辅助存储，不上传任何文档内容。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'pdf-editor-flutter-v2.5.0-windows-x64.zip',
        sizeLabel: '17.6 MB',
        url: 'https://github.com/KongValley/pdf-editor-flutter/releases/download/v2.5.0/pdf-editor-flutter-v2.5.0-windows-x64.zip',
      },
      {
        label: 'Android ARM64 APK',
        platform: 'android',
        fileName: 'pdf-editor-flutter-v2.5.0-android-arm64-v8a.apk',
        sizeLabel: '28.7 MB',
        url: 'https://github.com/KongValley/pdf-editor-flutter/releases/download/v2.5.0/pdf-editor-flutter-v2.5.0-android-arm64-v8a.apk',
      },
      {
        label: 'Android ARMv7 APK',
        platform: 'android',
        fileName: 'pdf-editor-flutter-v2.5.0-android-armeabi-v7a.apk',
        sizeLabel: '25.0 MB',
        url: 'https://github.com/KongValley/pdf-editor-flutter/releases/download/v2.5.0/pdf-editor-flutter-v2.5.0-android-armeabi-v7a.apk',
      },
    ],
  },
  {
    id: 'snapcast',
    order: 2,
    featured: true,
    name: 'SnapCast',
    subtitle: '现代化 Chrome Manifest V3 截图与录屏工作室',
    englishName: 'SnapCast MV3',
    folderName: 'chorme-Screenshot',
    repoName: 'chrome-screenshot',
    repoUrl: 'https://github.com/KongValley/chrome-screenshot',
    isPrivateRepo: true,
    category: 'extension',
    categoryLabel: '浏览器扩展',
    version: 'v1.0.3',
    releaseTag: 'v1.0.3',
    releaseUrl: 'https://github.com/KongValley/chrome-screenshot/releases/tag/v1.0.3',
    releasePublishedAt: '2026-12-13',
    lastUpdated: '2026-12-13',
    tagline: '内置可视化标注工作室与多路音画录制导出器的 Chrome 扩展，全流程本地完成处理与导出。',
    summary:
      '基于 Chrome Manifest V3、React 19 与 Tailwind CSS 4 构建的一站式网页截图与录屏工具。支持可视区、区域框选及全页滚动拼接截图，截后即入 Studio 标注画板，并支持标签页/窗口/屏幕与摄像头、系统/麦克风双音频录制及 MP4/WebM/GIF 导出。',
    icon: './assets/icons/snapcast.png',
    accentColor: '#5B5CEB',
    accentSoft: 'rgba(91, 92, 235, 0.12)',
    platforms: ['chrome'],
    platformNote: 'Chrome / Chromium Manifest V3 扩展 · 离线 ZIP 解压加载',
    highlights: ['全页滚动 & 区域截图', '可视化矢量标注工作室', 'MP4 / WebM / GIF 录制', '快捷键 & 本地零上传'],
    features: [
      {
        title: '三模式网页截图与快捷触发',
        detail: '支持当前可视区截取（Alt+Shift+V）、任意选区截取（Alt+Shift+S）及全页自动滚动拼接截取（Alt+Shift+F），触发干脆顺滑。',
      },
      {
        title: '截后即时可视化标注 Studio',
        detail: '截图完成后直接进入全功能 Studio 画板，提供选框图形、自由画笔、马赛克遮罩与文字批注工具，支持一键复制剪贴板或保存图像。',
      },
      {
        title: '多源音画录制与多格式编码导出',
        detail: '支持标签页、桌面窗口与屏幕录制，可叠加摄像头画中画与系统/麦克风音频混合；内置 gifenc 本地 GIF 编码，支持 MP4、WebM 与 GIF 导出。',
      },
      {
        title: '明暗主题适配与纯本地编解码',
        detail: '内置清爽浅色与护眼深色双主题；所有图片拼接、打码标注与媒体封装均在本地扩展环境运行，无云端账号与上传依赖。',
      },
    ],
    engineeringNotes: [
      '通过固定 manifest 公钥锁定扩展 ID（mjkebgbihpgceohhjgmfcfeomhkfjded），确保本地打包与升级存储结构一致',
      '基于 Chrome MV3 Offscreen Document、MediaRecorder 与 gifenc 管道完成高帧率媒体采集与转码',
      '注：KongValley/chrome-screenshot 当前在 GitHub 为私有仓库，仅授权账号可拉取源码或公开资产',
    ],
    techStack: ['Chrome MV3', 'React 19', 'TypeScript 5.7', 'Vite 6.2', 'Tailwind CSS 4', 'gifenc', 'lucide-react'],
    localStorageModel: '截图与录制视频全程在本地扩展沙盒内编解码并由用户保存，用户设置存放于本地扩展存储。',
    assets: [
      {
        label: 'Chrome 扩展 ZIP',
        platform: 'chrome',
        fileName: 'SnapCast-v1.0.3.zip',
        sizeLabel: '128 KB',
        url: 'https://github.com/KongValley/chrome-screenshot/releases/download/v1.0.3/SnapCast-v1.0.3.zip',
      },
    ],
  },
  {
    id: 'lumen-tab',
    order: 3,
    featured: true,
    name: 'Lumen Tab',
    subtitle: '纯净克制的现代化 Chrome 新标签页扩展',
    englishName: 'Lumen Tab',
    folderName: 'chrome-new-tab',
    repoName: 'chrome-new-tab',
    repoUrl: 'https://github.com/KongValley/chrome-new-tab',
    category: 'extension',
    categoryLabel: '浏览器扩展',
    version: 'v1.4.2',
    releaseTag: 'v1.4.2',
    releaseUrl: 'https://github.com/KongValley/chrome-new-tab/releases/tag/v1.4.2',
    releasePublishedAt: '2026-12-13',
    lastUpdated: '2026-12-13',
    tagline: '零广告追踪的新标签页仪表盘，集合中文时段时钟、多引擎搜索、精选壁纸、实时天气、待办便签与番茄钟。',
    summary:
      '基于 Manifest V3 与 React 19 构建的高质感浏览器起始页。集成 24/12 小时与中文时段动态时钟、多引擎切换搜索与联想建议、自定义捷径导航、12 套精选渐变/16 套纯色/Bing 及本地壁纸，以及多源天气、待办便签、番茄钟与 JSON 备份恢复。',
    icon: './assets/icons/lumen-tab.png',
    accentColor: '#4F46E5',
    accentSoft: 'rgba(79, 70, 229, 0.12)',
    platforms: ['chrome'],
    platformNote: 'Chrome / Chromium Manifest V3 新标签页 · 支持 chrome.storage.sync',
    highlights: ['多引擎聚合搜索', '12 渐变 & Bing 壁纸', '多源实时天气', '番茄钟 & JSON 备份'],
    features: [
      {
        title: '中文时段时钟与多引擎搜索联想',
        detail: '支持 24/12 小时制切换与中文晨昏时段展示；提供主流搜索引擎自由切换、快捷指令及带降级兜底策略的实时搜索建议联想。',
      },
      {
        title: '捷径网格管理与丰富视觉背景',
        detail: '内置轻量网站捷径卡片管理；提供 12 款精选渐变、16 款纯色背景、每日 Bing 壁纸及本地自定义图片上传，自动适配透明玻璃对比度。',
      },
      {
        title: '天气卡片、灵感便签与番茄专注钟',
        detail: '整合多源实时天气查询回退机制，同步配备日常 Todo 待办清单、即时记录便签与番茄工作法计时器，兼顾效率与克制感。',
      },
      {
        title: '零追踪隐私保护与跨端配置备份',
        detail: '不植入任何埋点与广告脚本；依赖 chrome.storage.sync 自动同步偏好设置，并支持导出与导入完整 JSON 配置快照。',
      },
    ],
    engineeringNotes: [
      '利用固定 manifest 公钥锁定扩展 ID（ibmdmlkgclilebkfbnmadphcalekimmn），保障多设备 sync 数据结构兼容',
      '基于 React 19.1 + Vite 6.3 + Tailwind CSS 4.1 精细摇树构建，完整安装包仅 135 KB 毫秒启动',
      '搜索建议与天气数据源均设计多通道降级逻辑，弱网或离线状态下仍可立即渲染本地起始页',
    ],
    techStack: ['Chrome MV3', 'React 19.1', 'TypeScript 5.8', 'Vite 6.3', 'Tailwind CSS 4.1', 'chrome.storage.sync', 'lucide-react'],
    localStorageModel: '捷径列表、便签待办与主题配置保存于 Chrome 本地及 sync 存储，支持离线 JSON 备份与恢复。',
    assets: [
      {
        label: 'Chrome 扩展 ZIP',
        platform: 'chrome',
        fileName: 'lumen-tab-v1.4.2.zip',
        sizeLabel: '135 KB',
        url: 'https://github.com/KongValley/chrome-new-tab/releases/download/v1.4.2/lumen-tab-v1.4.2.zip',
      },
    ],
  },
  {
    id: 'proxypilot',
    order: 4,
    featured: true,
    name: 'ProxyPilot · 代理管家',
    subtitle: '高颜值现代 Chrome 智能分流代理管理扩展',
    englishName: 'ProxyPilot',
    folderName: 'chrome-proxy-tool',
    repoName: 'chrome-proxy-tool',
    repoUrl: 'https://github.com/KongValley/chrome-proxy-tool',
    category: 'extension',
    categoryLabel: '浏览器扩展',
    version: 'v1.0.1',
    releaseTag: 'v1.0.1',
    releaseUrl: 'https://github.com/KongValley/chrome-proxy-tool/releases/tag/v1.0.1',
    releasePublishedAt: '2026-12-13',
    lastUpdated: '2026-12-13',
    tagline: '基于 Manifest V3 与 PAC 规则引擎的 Chrome 代理切换扩展，支持 4 种模式、当前域名一键分流与 AutoProxy 导入诊断。',
    summary:
      '为日常浏览与研发调试设计的现代轻量级代理扩展。提供直接连接、智能分流、全局代理、系统代理四种工作模式，弹窗与右键菜单可一键将当前域名加入代理或直连列表，支持 HTTP/HTTPS/SOCKS5/SOCKS4 多节点管理、AutoProxy 规则导入及 PAC 脚本预览诊断。',
    icon: './assets/icons/proxypilot.png',
    accentColor: '#0EA5E9',
    accentSoft: 'rgba(14, 165, 233, 0.12)',
    platforms: ['chrome'],
    platformNote: 'Chrome / Chromium Manifest V3 扩展（chrome.proxy API）',
    highlights: ['4 种运行模式快切', '当前域名一键分流', 'AutoProxy ||/@@|| 导入', 'PAC 脚本预览诊断'],
    features: [
      {
        title: '四种工作模式实时切换',
        detail: '内置「直接连接」「智能分流」「全局代理」「系统代理」四档核心模式，打开弹窗即可洞察当前标签页匹配状态并一键切换策略。',
      },
      {
        title: '当前标签页域名一键放行/分流',
        detail: '自动识别当前活动标签页的 Host 与主域名，支持一键添加或移除分流规则，并配备浏览器右键上下文菜单快捷加入规则列表。',
      },
      {
        title: '多协议代理节点与认证回调',
        detail: '支持添加并切换多组 HTTP、HTTPS、SOCKS5 及 SOCKS4 代理服务器配置，集成 `webRequestAuthProvider` 自动应答带鉴权的代理节点。',
      },
      {
        title: 'AutoProxy 规则解析与 PAC 诊断',
        detail: '支持导入常规 AutoProxy `||`（走代理）与 `@@||`（直连例外）规则清单，并提供生成后的实时 PAC 代码预览及域名匹配诊断。',
      },
    ],
    engineeringNotes: [
      '零运行时三方框架依赖，纯原生 ESM 与 Chrome proxy / tabs / storage / contextMenus API 构建',
      '通过 manifest 固定公钥锁定扩展 ID，代理规则调整后秒级重编 PAC 并下发生效',
      '仓库内置 Playwright Core 端到端测试与 Sharp 图标自动化管线',
    ],
    techStack: ['Chrome MV3', 'Vanilla JS (ESM)', 'chrome.proxy / PAC', 'webRequestAuthProvider', 'Playwright Core', 'Sharp'],
    localStorageModel: '代理服务器配置、分流名单与 AutoProxy 规则均保存在浏览器本地 `chrome.storage`，无外部服务器。',
    assets: [
      {
        label: 'Chrome 扩展 ZIP',
        platform: 'chrome',
        fileName: 'ProxyPilot-1.0.1.zip',
        sizeLabel: '129 KB',
        url: 'https://github.com/KongValley/chrome-proxy-tool/releases/download/v1.0.1/ProxyPilot-1.0.1.zip',
      },
    ],
  },
  {
    id: 'bitecss-ime',
    order: 5,
    featured: true,
    name: 'bitecss-ime',
    subtitle: '现代极简隐私优先 Android 中英输入法（Flutter + Kotlin）',
    englishName: 'BiteCss IME',
    folderName: 'android-ime-flutter',
    repoName: 'bitecss-ime',
    repoUrl: 'https://github.com/KongValley/bitecss-ime',
    category: 'docs',
    categoryLabel: '文档与工具',
    version: 'v2.3.0',
    releaseTag: 'v2.3.0',
    releaseUrl: 'https://github.com/KongValley/bitecss-ime/releases/tag/v2.3.0',
    releasePublishedAt: '2026-12-12',
    lastUpdated: '2026-12-12',
    tagline: '基于 Flutter 与 Kotlin 原生 InputMethodService 构建的 Android 拼音/英文输入法，支持单手模式、22,674 条离线词频与端级防窃取隐私保护。',
    summary:
      'v2.3.0 带来左/右手单手模式、独立数字行、26 键首排上滑输数字与长按候选词删除记忆；内置 22,674 条离线词频并支持全简混输、平翘舌模糊音与纠错，融合极简经典/复古像素双皮肤与 Keystore AES-256-GCM 硬件加密及零网络权限。',
    icon: './assets/icons/bitecss-ime.png',
    accentColor: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.12)',
    platforms: ['android'],
    platformNote: 'Android 移动端（原生 IME 服务 + 伴生设置管理 App）',
    highlights: ['单手模式 & 独立数字行', '22,674 条词库 & 模糊音纠错', '极简/复古像素双皮肤', '防草稿窃取 & Keystore 加密'],
    features: [
      {
        title: '26/9 键全简混输与 22,674 条离线词库（v2.3.0）',
        detail: '支持全拼整句、全简混输、平翘舌模糊音与拼音纠错；内置 22,674 条精选离线词频库，冷启动加载高频 Tier-1 词库，后台 Isolate 懒加载全量 CJK 词条。',
      },
      {
        title: '单手模式、独立数字行与个人记忆清理（v2.3.0）',
        detail: '新增左/右手单手模式、独立数字行开关以及 26 键首排上滑快输数字手势；支持长按候选词直接删除个人打字记忆，并持续优化自造词与二元上下文联想。',
      },
      {
        title: '端级防窃取与 24h 剪贴板自动清理（v2.2.0–v2.3.0）',
        detail: '默认不上送未确认 `setComposingText` 草稿，配合 `FLAG_SECURE`、`HIDE_OVERLAY_WINDOWS` 防劫持、自动密码无痕输入及可选 24 小时自动清理未置顶剪贴板记录。',
      },
      {
        title: '极简经典 / 复古像素双皮肤与伴生管理',
        detail: '内置「极简经典」与「复古像素」（8-bit 硬边框 + `DepartureMono` 等宽字体）两套皮肤，支持浅/深色跟随系统、3 档键盘高度、空格滑动移光标及统计排查。',
      },
    ],
    engineeringNotes: [
      '打字记忆与剪贴板/常用语通过 Android Keystore AES-256-GCM 硬件密钥本地加密，禁止云备份并支持 24h 自动清理未置顶条目',
      '键盘端与伴生设置 App 通过独立 `MethodChannel` 实时同步单手布局、数字行、词库记忆与隐私开关',
      '自动识别密码框与 `IME_FLAG_NO_PERSONALIZED_LEARNING` 触发无痕输入，停用学习与按键放大气泡',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'Kotlin InputMethodService', 'pinyin', 'Android Keystore AES-256-GCM', 'Isolate 词库引擎'],
    localStorageModel: '零网络权限与零云备份，词频记忆与剪贴板使用 Android Keystore 硬件加密本地存储。',
    assets: [
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'app-release.apk',
        sizeLabel: '59.6 MB',
        url: 'https://github.com/KongValley/bitecss-ime/releases/download/v2.3.0/app-release.apk',
      },
    ],
  },
  {
    id: 'mononote',
    order: 6,
    featured: true,
    name: 'MonoNote',
    subtitle: '温润纸感与轻透磨砂块级 Markdown 笔记',
    englishName: 'MonoNote Block Editor',
    folderName: 'notebook-flutter',
    repoName: 'notebook-flutter',
    repoUrl: 'https://github.com/KongValley/notebook-flutter',
    liveDemoUrl: 'https://kongvalley.github.io/notebook-flutter/',
    category: 'reading',
    categoryLabel: '阅读与创作',
    version: 'v1.3.1',
    releaseTag: 'v1.3.1',
    releaseUrl: 'https://github.com/KongValley/notebook-flutter/releases/tag/v1.3.1',
    releasePublishedAt: '2026-12-06',
    lastUpdated: '2026-12-06',
    tagline: '兼具「温润纸感画布」与「轻透磨砂浮层」美学的跨平台块级 Markdown 笔记工作台。',
    summary:
      '支持打开与保存标准 UTF-8 本地 Markdown 文件，提供块级拖拽排序、行内样式浮岛、代码块高亮、PNG 长图与 A4 PDF 导出，以及离线优先的可选 Turso 三向合并云同步。',
    icon: './assets/icons/mononote.png',
    accentColor: '#C26D4A',
    accentSoft: 'rgba(194, 109, 74, 0.12)',
    platforms: ['windows', 'android', 'web', 'macos'],
    platformNote: 'Windows / Android 发布包 · GitHub Pages 在线体验 · macOS 源码支持',
    highlights: ['块级拖拽编辑', '导出 PNG / A4 PDF', 'Turso 三向同步', 'Web 版免装试玩'],
    features: [
      {
        title: '双层空间材质分离美学',
        detail: '导航与浮动侧栏采用轻透暖调磨砂，写作画布保持高可读「晨曦素笺」与「松烟夜读」印刷纸感配色，配陶釉赤铜视觉焦点。',
      },
      {
        title: '纯正 Markdown 块级工作流',
        detail: '点击文字块即时编辑，拖动块左侧手柄调整顺序，支持粗体/斜体/删除线/行内代码浮动工具栏、待办勾选与代码块语法高亮。',
      },
      {
        title: '无损本地文件与长图 / PDF 导出',
        detail: '表格、链接、图片保留标准 Markdown 源文，支持打开和保存本机 `.md` 文件，一键导出完整笔记为高清 PNG 长图或分页 A4 PDF。',
      },
      {
        title: '离线缓存 + Turso 三向合并同步',
        detail: 'v1.3.x 新增可选 Turso 云同步，支持三向自动合并、冲突副本保留、墓碑删除标记及移动端自动同步。',
      },
    ],
    engineeringNotes: [
      '采用 Riverpod 状态管理 + WindowManager 无边框自定义桌面标题栏',
      'Web 版通过 GitHub Actions 编译 Wasm 与子集化 Noto Sans SC 字体，浏览器本地处理文件',
      '命令面板（Ctrl/Cmd+K）与全套键盘快捷键覆盖编辑与导出流程',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'flutter_riverpod', 'window_manager', 'markdown', 're_highlight', 'pdf', 'lucide_icons_flutter'],
    localStorageModel: '标准 UTF-8 Markdown 本地文件 + 离线缓存（可选 Turso 同步）。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'MonoNote-v1.3.1-windows-x64.zip',
        sizeLabel: '15.0 MB',
        url: 'https://github.com/KongValley/notebook-flutter/releases/download/v1.3.1/MonoNote-v1.3.1-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'MonoNote-v1.3.1-android.apk',
        sizeLabel: '64.8 MB',
        url: 'https://github.com/KongValley/notebook-flutter/releases/download/v1.3.1/MonoNote-v1.3.1-android.apk',
      },
    ],
  },
  {
    id: 'phone-pc-sync',
    order: 7,
    name: '快传助手',
    subtitle: '手机与电脑局域网极速互传工具',
    englishName: 'Phone-PC Sync Flutter',
    folderName: 'phone-pc-sync-flutter',
    repoName: 'phone-pc-sync-flutter',
    repoUrl: 'https://github.com/KongValley/phone-pc-sync-flutter',
    category: 'docs',
    categoryLabel: '文档与工具',
    version: 'v1.0.0',
    releaseTag: 'v1.0.0',
    releaseUrl: 'https://github.com/KongValley/phone-pc-sync-flutter/releases/tag/v1.0.0',
    releasePublishedAt: '2026-12-06',
    lastUpdated: '2026-12-06',
    tagline: '免配对局域网极速互传文件、照片、文件夹与剪贴板，深度适配小米澎湃超级岛实时动效。',
    summary:
      '面向 Android 与 Windows 同一 Wi-Fi / 热点环境的轻量互传工具，采用 HTTP 流式分片传输大文件零内存缓冲，同时提供扫码浏览器网页互传和 Android 16 / 小米澎湃超级岛全状态动画。',
    icon: './assets/icons/kuaichuan.png',
    accentColor: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.12)',
    platforms: ['windows', 'android'],
    platformNote: 'Windows x64 便携包 · Android APK（含小米澎湃超级岛原生适配）',
    highlights: ['UDP 免配对发现', '流式分片零缓冲', '小米超级岛实况', '内置 Web 扫码互传'],
    features: [
      {
        title: '免配对自动发现与内置 Web 互传',
        detail: '通过 UDP 广播与网段探测自动发现局域网设备；对方未装客户端时，也可浏览器扫码直连内置 Web 互传页。',
      },
      {
        title: '大文件流式分片与文件夹批量传',
        detail: 'HTTP 流式分片写入，大体积视频与压缩包零整包内存占用，支持文件夹直传、Windows 拖拽发送、信任设备免确认与双向取消。',
      },
      {
        title: '剪贴板与文本双向实时同步',
        detail: '支持一键发送输入文字或本机剪贴板，并可配置「收到文字自动写入本机剪贴板」，所有历史传输可按关键词回溯检索。',
      },
      {
        title: '小米澎湃超级岛 & 后台传输保活',
        detail: '原生对接 Android 16 Promoted Live Updates 与小米焦点通知协议，覆盖等待确认、进度胶囊、完成庆祝与失败告警动画，辅以 WakeLock / WifiLock 保活。',
      },
    ],
    engineeringNotes: [
      '传输过程完全在局域网内完成，无外部中继服务器或云端账号',
      '内置 Dual Bridge 双端互联品牌套件与灵动岛无重叠矢量状态图标',
      'Release 附带 SHA256SUMS.txt 校验文件保障安装包完整性',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'desktop_drop', 'file_picker', 'qr_flutter', 'mime', 'UDP / HTTP Streaming', 'HyperOS Focus API'],
    localStorageModel: '局域网点对点直传落盘，仅本地 `shared_preferences` 保存配置与传输历史。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'phone-pc-sync-flutter-v1.0.0-windows-x64.zip',
        sizeLabel: '11.9 MB',
        url: 'https://github.com/KongValley/phone-pc-sync-flutter/releases/download/v1.0.0/phone-pc-sync-flutter-v1.0.0-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'phone-pc-sync-flutter-v1.0.0-android.apk',
        sizeLabel: '51.9 MB',
        url: 'https://github.com/KongValley/phone-pc-sync-flutter/releases/download/v1.0.0/phone-pc-sync-flutter-v1.0.0-android.apk',
      },
    ],
  },
  {
    id: 'jizhang',
    order: 8,
    name: '极简记账',
    subtitle: '纯本地个人账单、预算与资产负债管理',
    englishName: 'JiZhang Flutter',
    folderName: 'jizhang-flutter',
    repoName: 'jizhang-flutter',
    repoUrl: 'https://github.com/KongValley/jizhang-flutter',
    category: 'lifestyle',
    categoryLabel: '生活与健康',
    version: 'v1.3.11',
    releaseTag: 'v1.3.11',
    releaseUrl: 'https://github.com/KongValley/jizhang-flutter/releases/tag/v1.3.11',
    releasePublishedAt: '2026-12-06',
    lastUpdated: '2026-12-06',
    tagline: '由 React PWA 重构而来的纯本地个人记账本，整数「分」精度存储，v4 JSON 与网页版 100% 互通。',
    summary:
      '零网络请求、零账号体系，支持自然语言智能速记、自绘收支/资产/还款多维图表、还款日历与月供反推、15 枚成就徽章及原子级防损坏落盘保护。',
    icon: './assets/icons/jizhang.png',
    accentColor: '#4F46E5',
    accentSoft: 'rgba(79, 70, 229, 0.12)',
    platforms: ['windows', 'android'],
    platformNote: 'Windows x64（560px 居中单栏） · Android 移动端',
    highlights: ['自然语言智能速记', '资产负债 & 还款预测', '68 枚手绘 SVG 图标', '零静默丢数据保护'],
    features: [
      {
        title: '智能速记与四类账单语义隔离',
        detail: '支持 `午饭 35 微信` 等自然语言速记与快捷模板，严格隔离支出、收入、转账与余额校准四类流水，避免虚增收支。',
      },
      {
        title: 'CustomPainter 全套自绘统计视图',
        detail: '包含分类环形占比图、单分类 6 个月趋势、收支柱状图、每日支出热力图、固定支出识别、月度小结与年度总结。',
      },
      {
        title: '资产负债曲线与还款日历',
        detail: '追踪净资产 / 总资产 / 总负债变化，提供还款日历、到期提醒与基于年利率和目标月份的月供反推计算。',
      },
      {
        title: '原子落盘与损坏只读保护',
        detail: '金额全程以整数「分」运算；读取到损坏 JSON 时自动备份至 `.corrupt` 并进入只读保护横幅，杜绝静默覆盖丢失账目。',
      },
    ],
    engineeringNotes: [
      '采用「平衡切环 Precision Orbit」品牌图标系统与 68 个线性手绘图标',
      '400ms 防抖异步写入 + 生命周期退出前 flush，单次遍历计算余额与预算',
      '完整支持 CSV 导出、JSON v4 双向备份恢复与 15 枚成就徽章',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'CustomPainter', 'flutter_svg', 'path_provider', 'file_picker', 'url_launcher'],
    localStorageModel: '本机应用目录原子文件存储，兼容 `jizhang-app` v4 JSON 备份。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'jizhang-v1.3.11-windows-x64.zip',
        sizeLabel: '12.4 MB',
        url: 'https://github.com/KongValley/jizhang-flutter/releases/download/v1.3.11/jizhang-v1.3.11-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'jizhang-v1.3.11-android.apk',
        sizeLabel: '55.4 MB',
        url: 'https://github.com/KongValley/jizhang-flutter/releases/download/v1.3.11/jizhang-v1.3.11-android.apk',
      },
    ],
  },
  {
    id: 'shijuan',
    order: 9,
    name: '拾卷 · ShiJuan',
    subtitle: '东方书卷美学本地多格式电子书阅读器',
    englishName: 'ShiJuan Reader',
    folderName: 'xiaoshuo-app',
    repoName: 'xiaoshuo-app',
    repoUrl: 'https://github.com/KongValley/xiaoshuo-app',
    category: 'reading',
    categoryLabel: '阅读与创作',
    version: 'v1.3.2',
    releaseTag: 'v1.3.2',
    releaseUrl: 'https://github.com/KongValley/xiaoshuo-app/releases/tag/v1.3.2',
    releasePublishedAt: '2026-12-07',
    lastUpdated: '2026-12-07',
    tagline: '支持 TXT、EPUB、MOBI、AZW3、Word 与文字层 PDF 的纯本地电子书库，内置 Gzip 压缩与朱砂篆刻印章。',
    summary:
      '为静心阅读打造的跨端书库：集成高鲁棒性多规则竞争分章引擎、智能段落重排、Gzip 正文压缩节省 50%-75% 空间、三套内置 OFL 中文字体及宽屏双页对开排版。',
    icon: './assets/icons/shijuan.png',
    accentColor: '#C1442D',
    accentSoft: 'rgba(193, 68, 45, 0.12)',
    platforms: ['windows', 'android'],
    platformNote: 'Windows x64 便携包 · Android APK（内置文楷/宋体/黑体子集）',
    highlights: ['TXT/EPUB/MOBI/DOCX/PDF', 'Gzip 压缩省 75% 空间', '多规则智能分章', '双页对开 + 8 枚篆刻印章'],
    features: [
      {
        title: '全格式离线导入与编码清洗',
        detail: '支持 `.txt`、`.epub`、`.mobi/.azw/.azw3/.prc`、`.docx/.doc` 与文字层 `.pdf`，自动识别 UTF-8/UTF-16/GBK 并清理站点头尾水印。',
      },
      {
        title: '多规则竞争评分分章引擎',
        detail: '兼容中文数字/阿拉伯数字章节、区间章、长标题、序章/番外与电子书内嵌 TOC，自动补漏缺号并拆解超长单章。',
      },
      {
        title: '透明 Gzip 压缩与批量书库管理',
        detail: '正文透明压缩为 `content.txt.gz` 节约一半以上空间，实时统计磁盘占用，支持多选批量管理、快速重置进度与旧库一键压缩迁移。',
      },
      {
        title: '沉浸对开排版与拾卷印记',
        detail: '内置霞鹜文楷 / 思源宋 / 思源黑三款授权字体与 5 套纸墨主题，支持宽屏双页对开、页缘丝带书签夹、8 枚朱砂印章与合卷仪式。',
      },
    ],
    engineeringNotes: [
      'v1.3.2 全新设计「印卷 S 门 · Scroll Seal S」品牌标志与多端防糊切版（16/24/32px 专用轮廓）',
      '索引采用临时文件原子替换 + `.bak` 备份副本与孤儿目录扫描恢复兜底',
      '桌面端内置本地多格式文件浏览器，Android 端通过 SAF 导入并自动清理缓存',
      '完整键盘快捷键（M/T/B/S/N/H/Esc）与无障碍支持',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'archive', 'enough_convert', 'html', 'unseal', 'url_launcher'],
    localStorageModel: '本机私有目录 `ShijuanReader/`（`library.json` + `content.txt.gz` + 备份索引）。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'shijuan-reader-v1.3.2-windows-x64.zip',
        sizeLabel: '19.9 MB',
        url: 'https://github.com/KongValley/xiaoshuo-app/releases/download/v1.3.2/shijuan-reader-v1.3.2-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'shijuan-reader-v1.3.2-android.apk',
        sizeLabel: '68.5 MB',
        url: 'https://github.com/KongValley/xiaoshuo-app/releases/download/v1.3.2/shijuan-reader-v1.3.2-android.apk',
      },
    ],
  },
  {
    id: 'manhua',
    order: 10,
    name: '漫阅 · Manhua Reader',
    subtitle: '深色低光多格式漫画阅读器',
    englishName: 'Manhua Reader',
    folderName: 'manhua-app',
    repoName: 'manhua-reader',
    repoUrl: 'https://github.com/KongValley/manhua-reader',
    category: 'reading',
    categoryLabel: '阅读与创作',
    version: 'v1.10.0',
    releaseTag: 'v1.10.0',
    releaseUrl: 'https://github.com/KongValley/manhua-reader/releases/tag/v1.10.0',
    releasePublishedAt: '2026-12-04',
    lastUpdated: '2026-12-04',
    tagline: '支持 PDF、MOBI、CBZ 与图片相册的本地漫画阅读器，含仿真纸张卷页、双页配对与加密 PDF 记忆解锁。',
    summary:
      '针对手机、折叠屏、平板与 Windows 桌面优化的深色低光漫阅工具：支持按页懒加载 100MB+ MOBI、自动裁边、拼音首字母搜书、年度阅读热力图及流式 `.mrbackup` 完整书架备份。',
    icon: './assets/icons/manhua.png',
    accentColor: '#FFB35C',
    accentSoft: 'rgba(255, 179, 92, 0.14)',
    platforms: ['windows', 'android', 'ios', 'web'],
    platformNote: 'Windows / Android 官方发行包 · 单包自适应手机/平板（2–6 列）',
    highlights: ['PDF/MOBI/CBZ/相册', '仿真纸张卷页翻页', '年度阅读热力图', 'DPAPI/Keystore 密码记忆'],
    features: [
      {
        title: '四大漫画格式与懒加载流式解析',
        detail: 'PDFium 渲染扫描/矢量 PDF（含加密解锁），自研 MOBI/PalmDB 解析器按需抽样读取、CBZ 中央目录随机读图、本地图片相册零复制引用。',
      },
      {
        title: '专业漫画阅读器交互体验',
        detail: '支持横向仿真纸张卷页、纵向连续滚动、单双页及封面配对偏移、从右向左阅读、自动裁空白边、暖色滤镜与自定义命名/备注书签。',
      },
      {
        title: '系列合集、文件夹与拼音搜索',
        detail: '支持递归文件夹导入、系列合集自动聚合与续读下一卷、收藏置顶、批量管理及基于 `lpinyin` 的拼音首字母秒搜。',
      },
      {
        title: '年度热力图与 `.mrbackup` 全量备份',
        detail: '记录每日翻页与有效阅读时长，提供可按年份切换的年度阅读热力图，并支持流式 ZIP（`.mrbackup`）备份与恢复完整漫画库。',
      },
    ],
    engineeringNotes: [
      '记住 PDF 密码时通过 Windows DPAPI 与 Android Keystore 独立加密，绝不写入书架 JSON 或备份',
      '单包适配手机/折叠屏/平板/桌面（2–6 列动态网格与英雄卡片横排）',
      '配套 192 项完整单元与 Widget 回归测试保障序列化与并发安全',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'pdfrx', 'archive', 'lpinyin', 'desktop_drop', 'Custom MOBI Parser'],
    localStorageModel: '本机私有书架目录 `ManhuaReader/`，密码凭证交由系统安全存储隔离保管。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'ManhuaReader-1.10.0-Windows-x64.zip',
        sizeLabel: '16.9 MB',
        url: 'https://github.com/KongValley/manhua-reader/releases/download/v1.10.0/ManhuaReader-1.10.0-Windows-x64.zip',
      },
      {
        label: 'Android 自适应 APK',
        platform: 'android',
        fileName: 'ManhuaReader-1.10.0-Android.apk',
        sizeLabel: '75.6 MB',
        url: 'https://github.com/KongValley/manhua-reader/releases/download/v1.10.0/ManhuaReader-1.10.0-Android.apk',
      },
    ],
  },
  {
    id: 'timmer',
    order: 11,
    name: '运动打卡',
    subtitle: '跨平台倒计时、往返循环与运动激励工具',
    englishName: 'Timmer Flutter',
    folderName: 'timmer-flutter',
    repoName: 'timmer-flutter',
    repoUrl: 'https://github.com/KongValley/timmer-flutter',
    category: 'lifestyle',
    categoryLabel: '生活与健康',
    version: 'v1.4.1',
    releaseTag: 'v1.4.1',
    releaseUrl: 'https://github.com/KongValley/timmer-flutter/releases/tag/v1.4.1',
    releasePublishedAt: '2026-12-05',
    lastUpdated: '2026-12-05',
    tagline: '基于目标时间戳精准计时的运动倒计时与往返循环打卡应用，支持真 120Hz 高刷与小米超级岛。',
    summary:
      '支持单次倒计时与多阶段往返循环（如「高抬腿 30秒 ⇄ 深蹲 30秒」），结合 7 级运动段位 XP、近 28 天热力图、8 枚成就徽章、组间快捷休息与双端高频流畅动画。',
    icon: './assets/icons/timmer.png',
    accentColor: '#1D63EB',
    accentSoft: 'rgba(29, 99, 235, 0.12)',
    platforms: ['windows', 'android'],
    platformNote: 'Windows 双栏桌面版 · Android 三栏高刷手势版',
    highlights: ['往返循环多阶段', 'targetEnd 离线恢复', '真 120Hz+ 高刷重采样', '7 级段位 & 28 天热力图'],
    features: [
      {
        title: '单次倒计时 & 往返循环双模式',
        detail: '支持自由设定多阶段名称、时长、排序与无限/指定轮数循环，运行中可快捷加时、切下一阶段或开启「休息 1 分钟」组间恢复。',
      },
      {
        title: 'targetEnd 精准计时与离线补记',
        detail: '以目标结束时间戳锚定计时，暂停/继续零偏移；重启应用时按 O(1) 轮次跨度同步当前往返阶段或自动补记离线完成记录。',
      },
      {
        title: '游戏化正反馈打卡激励',
        detail: '包含每日运动目标（10–60 分钟）、连续打卡连胜、7 级运动段位 XP 成长体系、近 28 天打卡热力图、8 枚成就徽章与彩色礼花弹窗。',
      },
      {
        title: '真 120Hz+ 高刷 & 小米超级岛适配',
        detail: '启用 `GestureBinding.instance.resamplingEnabled` 匹配高刷屏幕，原生适配小米超级岛实时状态与双端平滑滑切导航动效。',
      },
    ],
    engineeringNotes: [
      'Windows 宽屏采用左右双栏工作区，支持 Space 启停、R 重置与 Esc 弹窗/提示条收起',
      '内置 6 组开箱即用运动预设，支持拖拽排序与一键另存为新预设',
      '平台级提示音与触感反馈：Windows 系统提示音 / Android 原生通知铃声与振动',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'shared_preferences', 'url_launcher', '120Hz Pointer Resampling', 'HyperOS Super Island'],
    localStorageModel: '全部训练预设、计时状态与历史打卡全量本地持久化保存。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'timmer-flutter-v1.4.1-windows-x64.zip',
        sizeLabel: '12.6 MB',
        url: 'https://github.com/KongValley/timmer-flutter/releases/download/v1.4.1/timmer-flutter-v1.4.1-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'timmer-flutter-v1.4.1-android.apk',
        sizeLabel: '51.9 MB',
        url: 'https://github.com/KongValley/timmer-flutter/releases/download/v1.4.1/timmer-flutter-v1.4.1-android.apk',
      },
    ],
  },
  {
    id: 'saomiao',
    order: 12,
    name: '扫描件工坊',
    subtitle: '纯本地跨平台文档扫描矫正、OCR 与 PDF 工具',
    englishName: 'SaoMiao Studio',
    folderName: 'saomiao-flutter',
    repoName: 'saomiao-flutter',
    repoUrl: 'https://github.com/KongValley/saomiao-flutter',
    category: 'docs',
    categoryLabel: '文档与工具',
    version: 'v1.2.0',
    releaseTag: 'v1.2.0',
    releaseUrl: 'https://github.com/KongValley/saomiao-flutter/releases/tag/v1.2.0',
    releasePublishedAt: '2026-11-25',
    lastUpdated: '2026-11-25',
    tagline: '全程设备本地处理、零上传的智能文档扫描器，自研纯 Dart 透视矫正/去阴影/二值化管线与离线 OCR。',
    summary:
      '将手机拍歪或阴影严重的文档照本地还原为平整印刷扫描件：支持自动四角检测与放大镜微调、离线 OCR 识字、证件双面合成、书籍对开拆页、签名水印与多页 PDF 打包。',
    icon: './assets/icons/saomiao.png',
    accentColor: '#2563EB',
    accentSoft: 'rgba(37, 99, 235, 0.12)',
    platforms: ['windows', 'android'],
    platformNote: 'Windows 宽屏双栏检验 · Android 相机连拍/选图与离线 OCR',
    highlights: ['Otsu + PCA 四角检测', '背景照度去阴影', '本地离线 OCR', '证件合成 & 书籍拆页'],
    features: [
      {
        title: '无依赖纯 Dart 视觉扫描引擎',
        detail: '内置 Otsu + 最大连通域 + 凸包 PCA 四角检测、8×8 单应性透视矫正、倾角纠偏（Deskew）、背景照度场去阴影与 Sauvola 局部二值化。',
      },
      {
        title: '高精度交互与 Isolate 后台渲染',
        detail: '拖动四角时在屏幕对侧显示局部像素放大镜与三分参考线；使用 Dart `compute()` 在独立 Isolate 渲染并用 SHA-256 指纹 LRU 缓存。',
      },
      {
        title: 'v1.2.0 丰富文档办公组件',
        detail: '集成多文档分组库、本地离线 OCR 文本提取、手写签名与批注水印、身份证件正反面拼合及书籍对开跨页自动裁拆。',
      },
      {
        title: '自研 PDF 1.4 打包导出',
        detail: '内置零第三方依赖的 PDF 1.4 生成器，支持 `/DCTDecode` JPEG 流式多页封装与 UTF-16BE 中文标题，无需联网上传服务器。',
      },
    ],
    engineeringNotes: [
      '从原 Expo 版重造为 Flutter Material 3 架构，保持核心算法 100% 一致同时大幅提速',
      '支持宽屏（>=840dp）双栏工作区与窄屏底部抽屉自适应切换',
      '内置演示文档生成器，桌面无相机环境也可直接拖拽图片或使用示例体验',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'Pure Dart CV Engine', 'Isolate compute()', 'camera', 'pdfrx', 'image', 'desktop_drop'],
    localStorageModel: '本机存储 `pages.json`、原图 `orig/` 与渲染缓存，全程零云端传输。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'saomiao-flutter-v1.2.0-windows-x64.zip',
        sizeLabel: '16.8 MB',
        url: 'https://github.com/KongValley/saomiao-flutter/releases/download/v1.2.0/saomiao-flutter-v1.2.0-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'saomiao-flutter-v1.2.0-android.apk',
        sizeLabel: '108.5 MB',
        url: 'https://github.com/KongValley/saomiao-flutter/releases/download/v1.2.0/saomiao-flutter-v1.2.0-android.apk',
      },
    ],
  },
  {
    id: 'txt-editor',
    order: 13,
    name: 'TXT 编辑器',
    subtitle: '双端原生编码与小说整理纯文本编辑器',
    englishName: 'TXT Editor Flutter',
    folderName: 'txt-editor-flutter',
    repoName: 'txt-editor-flutter',
    repoUrl: 'https://github.com/KongValley/txt-editor-flutter',
    category: 'docs',
    categoryLabel: '文档与工具',
    version: 'v1.1.1',
    releaseTag: 'v1.1.1',
    releaseUrl: 'https://github.com/KongValley/txt-editor-flutter/releases/tag/v1.1.1',
    releasePublishedAt: '2026-12-07',
    lastUpdated: '2026-12-07',
    tagline: '面向 Windows 与 Android 的极简纯 `.txt` 编辑器，原生 Win32/SAF 文件桥接、全编码转换与 OpenCC 繁转简排版。',
    summary:
      'v1.1.0–v1.1.1 全面补齐 Windows PC 原生桌面支持与 Notion × Linear 极简 UI 重设计：内置无边框桌面标题栏、工作区侧栏、MiSans 桌面字体，集成多编码原位读写、OpenCC 繁转简与小说一键排版工具。',
    icon: './assets/icons/txt-editor.png',
    accentColor: '#2B59FF',
    accentSoft: 'rgba(43, 89, 255, 0.12)',
    platforms: ['windows', 'android'],
    platformNote: 'Windows x64 便携包 · Android APK（Win32 C++ / Android SAF 双端通道）',
    highlights: ['Windows + Android 双端', 'GB18030 / UTF-16 / Big5', 'OpenCC 繁转简 & 排版', '正则 $1 捕获替换'],
    features: [
      {
        title: '双端原生文件与代码页通道',
        detail: 'Windows 调用原生文件框、Win32 C++ 代码页 `54936/936/950/932` 转换及拖拽 `.txt` 打开；Android 通过 SAF 原位读写本地/云盘文件并支持从微信/QQ直接打开。',
      },
      {
        title: 'Notion × Linear 桌面工作台与多编码支持',
        detail: '提供自定义无边框标题栏、工作区侧栏、跟随系统及 4 套护眼配色主题；无损切换 UTF-8/BOM、GB18030、UTF-16 LE/BE、Big5、Shift-JIS 与 LF/CRLF/CR。',
      },
      {
        title: 'OpenCC 繁转简与小说一键排版',
        detail: '集成通用 / 台湾 / 香港三种繁转简标准（后台 Isolate 异步转换）；内置「小说阅读 / 紧凑小说 / 修复硬断行 / 顶格空行」预设并支持一键撤销。',
      },
      {
        title: '双端专属输入与正则查找替换',
        detail: '手机键盘上方配备撤销、Tab、单字微调 `◀/▶` 与成对标点包裹快捷条；PC 端覆盖完整 `Ctrl` 快捷键、MiSans 桌面字体与匹配计数实时高亮。',
      },
    ],
    engineeringNotes: [
      '「Split-Page T」精工品牌视觉规范，同步统一 Windows `.ico` 与 Android 自适应启动图标',
      'v1.1.1 优化标题栏控件贴右对齐与查找输入框内匹配计数徽章垂直居中，附带 SHA256SUMS.txt 校验',
      '支持正则捕获组 `$1` 替换、局部选中排版撤销及本地草稿自动恢复',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'flutter_opencc_plus', 'shared_preferences', 'Android SAF (Kotlin)', 'Win32 C++ Bridge'],
    localStorageModel: '原位读写用户选定本地 `.txt` 文件 + 本地草稿与设置缓存。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'txt-editor-v1.1.1-windows-x64.zip',
        sizeLabel: '12.5 MB',
        url: 'https://github.com/KongValley/txt-editor-flutter/releases/download/v1.1.1/txt-editor-v1.1.1-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'txt-editor-v1.1.1-android.apk',
        sizeLabel: '54.8 MB',
        url: 'https://github.com/KongValley/txt-editor-flutter/releases/download/v1.1.1/txt-editor-v1.1.1-android.apk',
      },
    ],
  },
  {
    id: 'bioclock',
    order: 14,
    name: 'BioClock',
    subtitle: '纯本地生物制剂注射记录与依从性管理',
    englishName: 'BioClock Flutter',
    folderName: 'bioclock-flutter',
    repoName: 'bioclock-flutter',
    repoUrl: 'https://github.com/KongValley/bioclock-flutter',
    category: 'lifestyle',
    categoryLabel: '生活与健康',
    version: 'v1.1.3',
    releaseTag: 'v1.1.3',
    releaseUrl: 'https://github.com/KongValley/bioclock-flutter/releases/tag/v1.1.3',
    releasePublishedAt: '2026-12-07',
    lastUpdated: '2026-12-07',
    tagline: '纯本地存储的生物制剂注射排程、部位轮换推荐、症状时间线与 PDF 就诊报告工具。',
    summary:
      '面向需要规律使用阿达木单抗、司库奇尤单抗等生物制剂的患者，提供本地 SQLite 安全档案、负荷/维持多阶段方案排程、身体部位轮换图、应用锁保护与导出 PDF 临床就诊报告。',
    icon: './assets/icons/bioclock.png',
    accentColor: '#2B6CB0',
    accentSoft: 'rgba(43, 108, 176, 0.12)',
    platforms: ['windows', 'android', 'ios'],
    platformNote: 'Windows x64 / Android 发行包 · 支持换机备份恢复',
    highlights: ['多阶段负荷/维持排程', '8 部位轮换推荐图', 'PDF 就诊报告导出', '生物识别应用锁'],
    features: [
      {
        title: '完整生物制剂目录与多阶段方案',
        detail: '内置阿达木单抗、依那西普、英夫利西单抗、戈利木单抗等常见目录及自定义药物，支持负荷剂量与维持剂量多阶段和实际/计划锚点。',
      },
      {
        title: '身体部位轮换图与本地提醒',
        detail: '覆盖腹部四象限、左右大腿与左右上臂共 8 个部位轮换推荐与距脐提示；支持提前提醒天数与冷藏药提前 30 分钟回温提示。',
      },
      {
        title: '口服药、疼痛 NRS 评分与依从性趋势',
        detail: '同时记录口服打卡、NRS 0–10 疼痛评分、体温与自定义症状标签时间线，统计按时率、平均偏差天数与连续按时记录。',
      },
      {
        title: '隐私锁与多格式报告 / 换机备份',
        detail: '集成指纹/面容/系统凭据应用锁（`local_auth`），支持导出医生查阅友好的 PDF 就诊报告、Excel / CSV 及 `.json` 完整换机恢复包。',
      },
    ],
    engineeringNotes: [
      'v1.1.3 升级全新「Sundial Drop 渐变版」品牌 Logo 与全平台图标体系（含 Web/iOS/Windows/Android）',
      '采用 SQLite + `sqflite_common_ffi` 跨桌面与移动端本地关系数据库存储，内置 4 字重 MiSans 字体',
      '明确声明仅做个人健康记录与提醒工具，不替代医嘱诊断，无云端上传',
    ],
    techStack: ['Flutter 3', 'Dart ^3.13.5', 'sqflite / FFI', 'flutter_local_notifications', 'local_auth', 'pdf', 'printing', 'excel'],
    localStorageModel: '纯本地 SQLite 数据库存储，健康数据不联网不上传，支持 `.json` 换机迁移。',
    assets: [
      {
        label: 'Windows x64 便携版',
        platform: 'windows',
        fileName: 'bioclock-flutter-v1.1.3-windows-x64.zip',
        sizeLabel: '40.2 MB',
        url: 'https://github.com/KongValley/bioclock-flutter/releases/download/v1.1.3/bioclock-flutter-v1.1.3-windows-x64.zip',
      },
      {
        label: 'Android APK',
        platform: 'android',
        fileName: 'bioclock-flutter-v1.1.3-android.apk',
        sizeLabel: '84.2 MB',
        url: 'https://github.com/KongValley/bioclock-flutter/releases/download/v1.1.3/bioclock-flutter-v1.1.3-android.apk',
      },
    ],
  },
];

# 谁还不会转码

`谁还不会转码` 是一个供个人使用的 Windows 10 x64 桌面视频转码工具。它把常见视频文件批量转换为兼容性较好的 MP4，内置 FFmpeg，不要求用户另外安装编码器，也不要求理解复杂参数。

当前版本：`1.1.1`

项目仓库：<https://github.com/wen1us/who-cant-transcode>

## 适合什么场景

- 手机、相机或下载的视频格式不统一，希望统一转换成 MP4。
- 需要一次加入多个文件或一个文件夹，按顺序处理，不想反复手动导出。
- 希望在本机离线处理视频，不上传到第三方在线网站。
- 只需要一套稳妥、易播放的固定参数，而不是专业剪辑软件的大量选项。

## 下载与运行

已编译的 Windows 便携版发布在 GitHub Releases 页面：

<https://github.com/wen1us/who-cant-transcode/releases>

可用版本：

- 最新版 `v1.1.1`：优化窗口布局、底部控制栏、转换清单滚动空间，并新增应用内更新历史。[前往下载](https://github.com/wen1us/who-cant-transcode/releases/tag/v1.1.1)
- `v1.1.0`：岛屿主题新界面、日夜模式、滚动队列与完整帮助信息。[前往下载](https://github.com/wen1us/who-cant-transcode/releases/tag/v1.1.0)
- 历史版 `v1.0.0`：原始界面与基础转码功能，供需要旧版外观或回退时使用。[前往下载](https://github.com/wen1us/who-cant-transcode/releases/tag/v1.0.0)

`v1.1.1` 的 GitHub Release 下载附件名：

```text
who-cant-transcode-1.1.1-win10-x64-personal.exe
```

本地执行构建脚本时，生成文件名仍为 `谁还不会转码-1.1.1-win10-x64-personal.exe`；Release 采用英文附件名以保证 GitHub 下载链接在不同系统中稳定显示。

运行要求：

- Windows 10 64 位或更新的 64 位 Windows 系统。
- 便携版，无需安装；下载完成后直接双击运行。
- 第一次运行如遇 Windows SmartScreen 提示，这是因为个人版未购买代码签名证书；请仅从本仓库 Releases 下载，并自行确认文件校验值。

`v1.1.1` 便携包 SHA-256：

```text
6164924113cd835b6ec4501bfe8766e27a1d09febdd69d65da8dae08ca1c7797
```

在 PowerShell 中核验下载文件：

```powershell
Get-FileHash .\who-cant-transcode-1.1.1-win10-x64-personal.exe -Algorithm SHA256
```

## 界面说明

### 首页结构

界面采用温暖的岛屿主题视觉，由以下区域组成：

1. 顶部标题区：左侧为打字机效果的应用标题，右侧显示日夜模式开关与英文 HUD 时间组件。
2. 左侧状态区：展示当前任务总数、已完成数量、剩余时间，以及固定输出方案入口。
3. 准备区：用按钮选择视频来源与输出目录；“带什么来转换？”和“存到哪里？”会循环打字提示。
4. 拖拽区：支持把视频直接拖入应用；原创状态插画会在等待、转换与完成时切换反馈。
5. 转换清单：显示每个文件的大小、任务状态、进度和剩余时间。添加大量视频时该区域会独立滚动，不会被底部操作栏遮挡。
6. 底部控制区：显示总进度，提供使用说明、开源规则、更新历史、暂停、取消和开始转换操作。

### v1.1.1 布局优化

- 最大化窗口时，顶部“视频来源”和“输出位置”区域会均衡铺开，不再在“添加视频”按钮右侧留下明显空白。
- 窗口未最大化时，底部控制区会自动换行，转换清单保留可见滚动空间，避免“清空列表”和任务条目被遮挡。
- 新增“更新历史”卡片按钮，软件内即可查看最近版本变化。

### 白天与夜间模式

- 每天 `06:00` 至 `18:59` 默认显示白天模式。
- 每天 `19:00` 至次日 `05:59` 默认显示夜间模式。
- 可通过右上角 `Switch` 手动切换，手动切换后当前运行期间保持用户选择。

### 状态反馈

- 队列为空时，拖拽区引导添加视频。
- 已加入任务但尚未开始时，主按钮提示可以开始转换。
- 转换进行时，文件进度条、主按钮和状态插画提供轻量动态反馈。
- 全部完成后，页面会显示完成结果卡，可直接打开输出文件夹或开始新任务。

## 功能列表

### 文件与任务管理

- 选择一个或多个视频文件。
- 选择文件夹并递归加入其中的支持视频文件。
- 拖拽视频文件加入队列。
- 选择输出目录并打开输出目录。
- 从尚未运行的队列移除单个视频，或清空任务清单。
- 多任务按队列顺序转换，避免个人电脑同时编码过多任务而卡顿。

### 转换控制与反馈

- 开始转换、暂停、继续、取消。
- 每个视频显示当前转换进度与预计剩余时间。
- 显示整批任务总进度、完成数量和汇总剩余时间。
- 开始、完成与错误音效提示。
- 转换失败时弹窗提示错误信息，便于定位不兼容文件。

### 帮助与许可

- 应用内置使用说明弹窗。
- 应用内置开源规则弹窗。
- 发布包中包含 `OPEN_SOURCE_NOTICES.txt`，用于说明核心依赖与内置 FFmpeg 来源。

## 使用方法

1. 启动 `谁还不会转码-1.1.0-win10-x64-personal.exe`。
2. 点击“添加视频”选择一个或多个文件，或点击“添加文件夹”批量加入视频。
3. 也可将视频文件直接拖入中部虚线区域。
4. 在“输出位置”卡片中点击“选择输出路径”。如果不更改，默认路径为当前用户目录下的 `Videos/Converted/MP4`。
5. 检查转换清单后点击“开始转换”。
6. 转换中可点击“暂停”临时暂停当前 FFmpeg 进程，点击“继续”恢复；点击“取消”会终止当前批次。
7. 全部任务完成后，点击结果卡或底部入口中的“打开文件夹”查看 MP4 文件。

## 支持的视频格式

可导入的扩展名：

- `.avi`
- `.mkv`
- `.mov`
- `.flv`
- `.wmv`
- `.webm`
- `.mp4`
- `.m4v`
- `.mpeg`
- `.mpg`
- `.ts`

输出格式统一为 `.mp4`。如果输出目录内已有同名文件，程序自动追加数字后缀，例如 `video_1.mp4`，不会直接覆盖原文件。

## 默认转码配方

此个人版采用固定方案，目标是保持操作简单与播放兼容性稳定：

| 项目 | 设置 |
| --- | --- |
| 容器 | MP4 |
| 视频编码器 | H.264 / `libx264` |
| 视频码率 | `1000k` |
| 预设 | `medium` |
| H.264 Profile / Level | `high` / `4.1` |
| 像素格式 | `yuv420p` |
| 音频编码器 | AAC-LC / FFmpeg `aac` |
| 音频码率 | `128k` |
| 网页/移动播放优化 | `+faststart` |

核心 FFmpeg 参数：

```bash
ffmpeg -i input \
  -map 0:v:0? -map 0:a:0? \
  -c:v libx264 -preset medium -profile:v high -level 4.1 \
  -b:v 1000k -pix_fmt yuv420p \
  -c:a aac -profile:a aac_low -b:a 128k \
  -movflags +faststart output.mp4
```

说明：当前版本优先提供简单、稳定的日常转码体验。若以后需要保留原始清晰度、自定义码率、硬件加速或字幕轨处理，应作为独立功能扩展，并同时补充测试。

## 技术架构

### 主要技术

- Electron：桌面窗口、文件选择、IPC 和便携应用封装。
- React 18 + Vite：`renderer/` 下的现代界面渲染与生产构建。
- `animal-island-ui@^0.9.4`：个人非商业使用场景下的视觉组件与主题基础，可从 npm 安装以保证仓库可复现构建。
- FFmpeg：实际音视频编码工作，由便携包内的 Windows 可执行文件完成。
- electron-builder：生成 Windows x64 portable exe。

### 目录结构

```text
.
├── renderer/                 # React UI 源码
│   ├── index.html
│   └── src/
│       ├── App.jsx           # 页面、任务交互与 IPC 状态联动
│       ├── main.jsx          # React 入口
│       └── styles.css        # 日夜主题、布局与动画样式
├── src/
│   ├── main.js               # Electron 主进程、FFmpeg 队列、文件系统操作
│   └── preload.js            # 安全暴露给渲染层的 IPC API
├── OPEN_SOURCE_NOTICES.txt   # 随发布包分发的依赖/许可说明
├── BUILD_NOTES.md            # 打包说明与参数摘要
├── CHANGELOG.md              # 版本更新记录
├── vite.config.mjs           # UI 生产构建配置
└── package.json              # 脚本、依赖和 electron-builder 配置
```

### 数据与隐私

- 视频处理在用户本机执行，不上传视频文件。
- 程序仅在用户选择的输出目录写入转换结果。
- 应用不包含账号系统、遥测上传或云端同步功能。

## 本地开发

### 环境准备

推荐环境：

- Node.js 20 LTS 或兼容版本。
- npm。
- 若只开发界面，可在 Linux/macOS/Windows 环境使用 Vite 构建。
- 若需要生成 Windows 发布包，可在 Windows 构建，或在可运行 electron-builder Windows 目标流程的 Linux 环境交叉构建。

在 Windows 上安装依赖：

```bash
npm install
```

本项目将 Windows 版 FFmpeg 作为运行依赖。若在 Linux 上交叉构建 Windows 发行包，npm 会因平台检查阻止安装，需要使用：

```bash
npm install --force
```

构建 React 渲染层：

```bash
npm run build:renderer
```

启动 Electron 应用进行本机测试：

```bash
npm start
```

生成 Windows 10 x64 便携版：

```bash
npm run dist:win
```

输出文件默认位于：

```text
dist/谁还不会转码-1.1.0-win10-x64-personal.exe
```

### 构建说明

- 发布包将 `renderer-dist/`、主进程代码、音效、图标与 `OPEN_SOURCE_NOTICES.txt` 封装到应用资源中。
- FFmpeg 作为额外资源放入 `resources/bin/ffmpeg.exe`，应用运行时优先使用该内置文件。
- 当前 Linux 构建配置禁用了 Windows 资源编辑和代码签名，因此便携 exe 可能使用 Electron 默认可执行图标，也不会显示受信任发布者签名。
- 二进制发布包体积较大，不应直接提交进 Git 历史；请使用 GitHub Releases 附件进行分发。

## 发布流程

建议的 `v1.1.0` 发布步骤：

1. 完成源码修改并运行 `npm run build:renderer`。
2. 运行 `npm run dist:win` 生成便携版。
3. 在可用 Windows 10 机器上执行一次启动、选取文件、转码、暂停/继续和打开目录的验收测试。
4. 计算 exe 的 SHA-256 并记录在 Release 说明中。
5. 提交源码与文档到 `main`。
6. 创建 GitHub Release，将 exe 作为 Release Asset 上传，不把大型二进制提交到 Git 仓库。

## 开源与第三方说明

本项目代码以 **GNU General Public License v3.0 only** 发布，详见 [LICENSE](./LICENSE)。

### FFmpeg

本应用通过 FFmpeg 完成转换，发布包内置的 Windows 二进制来自 `@ffmpeg-installer/win32-x64`。该 npm 包声明为 GPLv3，因此应用发行包按 GPL-3.0-only 提供相应开源说明。

- FFmpeg 官网：<https://ffmpeg.org/>
- FFmpeg 法律/许可说明：<https://ffmpeg.org/legal.html>

### Electron 与 React

桌面容器与渲染层使用 Electron、React 与 Vite。各项目版权及许可归原作者所有，具体版本与依赖树以 `package-lock.json` 为准。

### animal-island-ui

`v1.1.0` 的界面使用 `animal-island-ui` 构建。感谢项目作者 [guokaigdg](https://github.com/guokaigdg) 开源这套自然、轻松而完整的 React UI 组件库，本次重制中的 `Button`、`Card`、`Switch`、`Modal`、`Time`、`Typewriter` 等界面基础能力均受益于该项目。

- 项目仓库：<https://github.com/guokaigdg/animal-island-ui>
- npm 包：<https://www.npmjs.com/package/animal-island-ui>

按照该组件库项目说明，本应用版本定位为个人、学习研究和非商业用途。若计划将软件收费发布、商用分发或用于商业服务，应先重新审查组件库许可及视觉资产授权范围。

### Nero AAC Encoder

本项目不包含 Nero AAC Encoder。它并非 FFmpeg 的开源内置组件，并有独立许可与分发约束；当前软件使用 FFmpeg 内置 AAC 编码器输出 LC-AAC 音频。

## 版本记录

详细变更见 [CHANGELOG.md](./CHANGELOG.md)。

- `1.1.0`：以 `animal-island-ui` 重做界面，新增日夜模式、循环打字提示、滚动队列、完成结果反馈和详细开源说明。
- `1.0.0`：初始 Windows 便携版，提供基本视频队列与固定 MP4 转码能力；历史安装包已恢复到 GitHub Releases 下载页。

## 已知限制

- 当前编码参数固定，不支持 GUI 内调整分辨率、码率、编码器或字幕处理。
- 当前任务按顺序处理，未提供并行转换。
- Linux 构建环境无法替代 Windows 10 实机验收；发布前仍建议在 Windows 上跑一次完整流程。
- 未配置商业代码签名证书，Windows 可能显示未知发布者提示。

## 版权

Copyright (c) 2026 Bowen Inc.

本项目在 GPL-3.0-only 许可下开放源代码，第三方依赖与资源仍受其各自许可证和使用条款约束。

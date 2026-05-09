# 谁还不会转码

一个面向 Windows 10 64 位的傻瓜式视频转码工具：把常见视频格式转换为 MP4。

> 感谢 FFmpeg 项目。没有 FFmpeg，这个小工具就不会这么简单可靠。

## 下载 / 运行

已编译好的无密码版可执行文件在：

```text
dist/谁还不会转码-1.0.0-win10-x64-i5-8th-no-password.exe
```

运行平台：

- Windows 10 64 位
- 面向 Intel i5 第八代处理器做了稳妥参数配置
- 绿色便携版，无需安装

## 功能

- 添加单个视频
- 添加整个文件夹中的视频
- 支持拖拽添加视频
- 选择输出路径
- 打开输出路径
- 单个视频清除
- 清空列表
- 开始转换
- 暂停 / 继续
- 单个视频进度条
- 总进度条
- 单个视频剩余时间
- 总剩余时间
- 已添加视频数量统计
- 开始 / 完成 / 错误音效
- 使用说明弹窗
- 开源协议弹窗

## 默认转码参数

本软件参数固定，不需要用户手动配置：

- 输出格式：MP4
- 视频编码：H.264 / x264 / libx264
- 视频码率：1000 kbps
- 音频编码：LC-AAC
- 音频码率：128 kbps
- 像素格式：yuv420p
- MP4 优化：faststart
- x264 preset：medium
- H.264 profile：high
- H.264 level：4.1

实际 FFmpeg 参数核心如下：

```bash
ffmpeg -i input \
  -map 0:v:0? -map 0:a:0? \
  -c:v libx264 -preset medium -profile:v high -level 4.1 \
  -b:v 1000k -pix_fmt yuv420p \
  -c:a aac -profile:a aac_low -b:a 128k \
  -movflags +faststart output.mp4
```

## 使用方法

1. 打开软件。
2. 点击「添加单个视频」选择一个或多个视频。
3. 或点击「添加文件夹」批量导入一个文件夹内的视频。
4. 也可以直接把视频拖到软件中间的虚线框里。
5. 点击「选择输出路径」设置 MP4 保存目录。
6. 点击「开始转换」。
7. 转换中可以点击「暂停」，再次点击可继续。
8. 转换完成后，点击「打开输出路径」查看生成的 MP4 文件。

## 支持格式

输入支持常见视频格式，例如：

- AVI
- MKV
- MOV
- FLV
- WMV
- WEBM
- MP4
- M4V
- MPEG / MPG
- TS

输出统一为：

- MP4

## 技术栈

- Electron
- Node.js
- FFmpeg
- electron-builder

## 本地开发

安装依赖：

```bash
npm install --force
```

启动开发版：

```bash
npm start
```

构建 Windows 10 x64 便携版：

```bash
npm run dist:win
```

如果在 Linux 上交叉构建 Windows exe，并且需要写入 exe 图标资源，需要安装 Wine：

```bash
sudo dpkg --add-architecture i386
sudo apt update
sudo apt install -y wine wine32:i386 wine64
```

然后构建：

```bash
WINEPREFIX="$PWD/.wine32-build" WINEARCH=win32 npm run dist:win
```

## 开源协议

本项目采用 **GNU General Public License v3.0 only** 开源。

详见 [LICENSE](./LICENSE)。

## FFmpeg 致谢与协议说明

本软件基于 FFmpeg 完成音视频转码能力，向 FFmpeg 项目及其贡献者致谢。

- FFmpeg 官网：https://ffmpeg.org/
- FFmpeg License 说明：https://ffmpeg.org/legal.html

本项目打包的 Windows FFmpeg 二进制来自 `@ffmpeg-installer/win32-x64`，该包声明协议为 GPLv3。因此本项目使用 GPL-3.0-only 发布。

请注意：不同 FFmpeg 编译配置可能对应 LGPL 或 GPL。本项目随 exe 打包的 FFmpeg 二进制按其上游 npm 包声明以 GPLv3 对待。

## 关于 Nero AAC Encoder

早期界面原型中提到过 Nero Encoder。由于 Nero AAC Encoder 并非 FFmpeg 的开源内置组件，且有独立许可/分发限制，本公开版本不打包 Nero AAC Encoder。当前实现使用 FFmpeg 内置 AAC 编码器输出 LC-AAC 音频。

## 版权

Copyright © 2026 Bowen Inc. 保留所有权利。

本项目在 GPL-3.0-only 条款下开放源代码。

# 谁还不会转码 v1.1.1

这是一次布局修正版本，重点处理窗口非最大化时底部控制栏遮挡转换清单的问题，同时优化最大化窗口下顶部操作区的横向空间。

## 下载

Windows 10 x64 便携版：`who-cant-transcode-1.1.1-win10-x64-personal.exe`

SHA-256：

```text
6164924113cd835b6ec4501bfe8766e27a1d09febdd69d65da8dae08ca1c7797
```

可在 PowerShell 中校验：

```powershell
Get-FileHash .\who-cant-transcode-1.1.1-win10-x64-personal.exe -Algorithm SHA256
```

## 更新内容

- 优化最大化窗口时的顶部操作区，视频来源与输出路径卡片更均衡地占满横向空间。
- 优化非最大化窗口下的底部控制栏，使用说明、开源规则、更新历史、总进度、暂停、取消和开始转换会自动换行排布。
- 转换清单保留独立滚动区域，并增加底部预留空间，避免清空列表和队列内容被底栏遮挡。
- 新增应用内“更新历史”入口，可直接查看 `1.1.1`、`1.1.0` 与 `1.0.0` 的主要变化。
- 继续保留 `animal-island-ui` 岛屿主题界面、日夜模式、打字机标题和循环提示。

## 说明

- 本 Release 仅包含个人版公开包。
- 本地付费版没有上传到 GitHub Release。
- 已检查公开 Releases 附件，未发现付费版安装包。

## 验证情况

- React/Vite 生产构建通过。
- Electron Builder Windows x64 portable 打包通过。
- 当前构建环境为 Linux 交叉构建；建议在 Windows 10 实机上执行一次启动和转码验收。

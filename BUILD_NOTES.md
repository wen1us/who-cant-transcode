# 谁还不会转码 · Build Notes

## Output

- Portable Windows 10 x64 executable: `dist/谁还不会转码-1.0.0-win10-x64-i5-8th-no-password.exe`

## Runtime

- Electron desktop app
- Bundled FFmpeg: `resources/bin/ffmpeg.exe`
- Target platform: Windows 10 64-bit

## Encoding defaults

- Format: MP4
- Video: H.264 via x264/libx264
- Video bitrate: 1000 kbps
- Audio: LC-AAC via FFmpeg AAC encoder, 128 kbps
- x264 preset: medium, profile high, level 4.1, yuv420p, faststart

## License notes

- Project license: GPL-3.0-only
- Bundled FFmpeg package: `@ffmpeg-installer/win32-x64`, declared GPLv3
- Nero AAC Encoder is not bundled because it has separate licensing/distribution terms.

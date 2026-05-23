# 谁还不会转码 · Build Notes

## Output
- Portable Windows 10 x64 executable: `dist/谁还不会转码-1.1.0-win10-x64-personal.exe`

## Runtime
- Electron desktop app
- Bundled FFmpeg: `resources/bin/ffmpeg.exe`
- Target platform: Windows 10 64-bit
- React renderer built with Vite and public npm dependency `animal-island-ui@^0.9.4` for personal non-commercial use

## Interface update in 1.1.0
- Replaced the Windows mockup page with a warm island-style desktop workspace.
- Kept the existing native file selection, folder import, output selection, progress, pause, cancel, and open-output actions.
- Added drag-and-drop importing, queue summary, fixed-recipe panel, and clearer completion state.

## Interface refinement in 1.1.0
- Added automatic day mode from 06:00 through 18:59 and night mode from 19:00 through 05:59, plus a manual `Switch` override.
- Kept direct button actions for video input source and output location.
- Added `Modal` panels for usage instructions and open-source rules.
- Added a `Typewriter` product title and card-style help/legal entrances while retaining the original English HUD clock.
- Added an original island-guide status illustration, completion result card, stage-aware primary action, and restrained motion feedback.
- Made the video queue independently scrollable so large batches remain visible above the fixed action dock.
- Added looping `Typewriter` prompts for video input and output-location actions.
- Reduced top-bar clutter, moved utility actions to the footer, and split preparation into two item-style cards.
- Elevated drag-and-drop as the empty-state focal point, strengthened status colors, and deepened the nighttime island atmosphere.
- Added `OPEN_SOURCE_NOTICES.txt` to the package for bundled FFmpeg, Electron, and UI-library notices.

## Encoding defaults
- Container/format: MP4
- Video: H.264 via x264/libx264
- Video bitrate: 1000 kbps
- Audio: LC-AAC via FFmpeg AAC encoder, 128 kbps
- x264 preset: medium, profile high, level 4.1, yuv420p, faststart

## Notes
- The build disables Windows resource editing/signing because the Linux build host cannot execute the required Windows resource editor. The app UI still uses the provided logo; the portable exe may show the default Electron icon.
- Nero AAC Encoder is not bundled because it is not an open-source FFmpeg dependency and has separate licensing/distribution terms. The app uses FFmpeg's built-in AAC encoder to produce LC-AAC audio.

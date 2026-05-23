const { app, BrowserWindow, dialog, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn, execFile } = require('child_process');

let mainWindow;
let queue = [];
let current = null;
let currentProcess = null;
let paused = false;
let cancelled = false;
let outputDir = path.join(os.homedir(), 'Videos', 'Converted', 'MP4');
const VIDEO_EXTS = new Set(['.avi', '.mkv', '.mov', '.flv', '.wmv', '.webm', '.mp4', '.m4v', '.mpeg', '.mpg', '.ts']);

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1180, height: 760, minWidth: 1060, minHeight: 680,
    title: '谁还不会转码', icon: path.join(__dirname, '..', 'logo.png'),
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: false }
  });
  mainWindow.setMenuBarVisibility(false);
  const rendererPage = path.join(__dirname, '..', 'renderer-dist', 'index.html');
  mainWindow.loadFile(rendererPage);
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });

function ffmpegPath() {
  const bundled = path.join(process.resourcesPath || '', 'bin', 'ffmpeg.exe');
  if (process.platform === 'win32' && fs.existsSync(bundled)) return bundled;
  try { return require('@ffmpeg-installer/win32-x64').path; } catch (_) {}
  return 'ffmpeg';
}
function uniqueOutput(input, dir) {
  const base = path.basename(input, path.extname(input)).replace(/[<>:"/\\|?*]+/g, '_');
  let out = path.join(dir, `${base}.mp4`), i = 1;
  while (fs.existsSync(out)) out = path.join(dir, `${base}_${i++}.mp4`);
  return out;
}
function walkVideos(dir) {
  const out = [], stack = [dir];
  while (stack.length) {
    const currentDir = stack.pop();
    for (const name of fs.readdirSync(currentDir)) {
      const full = path.join(currentDir, name);
      const st = fs.statSync(full);
      if (st.isDirectory()) stack.push(full);
      else if (VIDEO_EXTS.has(path.extname(name).toLowerCase())) out.push(full);
    }
  }
  return out;
}
function parseTimeToSeconds(s) { const m = /time=(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(s); return m ? Number(m[1])*3600+Number(m[2])*60+Number(m[3]) : null; }
function parseDuration(s) { const m = /Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/.exec(s); return m ? Number(m[1])*3600+Number(m[2])*60+Number(m[3]) : null; }
function send(channel, data) { if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send(channel, data); }

function suspendResumeWindows(pid, resume = false) {
  const fn = resume ? 'NtResumeProcess' : 'NtSuspendProcess';
  const script = `$code=@"\nusing System;using System.Runtime.InteropServices;public class P{[DllImport("ntdll.dll")]public static extern int ${fn}(IntPtr h);[DllImport("kernel32.dll")]public static extern IntPtr OpenProcess(int a,bool i,int p);[DllImport("kernel32.dll")]public static extern bool CloseHandle(IntPtr h);}\n"@;Add-Type $code -ErrorAction SilentlyContinue;$h=[P]::OpenProcess(0x0800,$false,${pid});if($h -ne [IntPtr]::Zero){[P]::${fn}($h)|Out-Null;[P]::CloseHandle($h)|Out-Null}`;
  return new Promise(resolve => execFile('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', script], () => resolve()));
}
async function setPaused(value) {
  if (!currentProcess) return false;
  paused = value;
  if (process.platform === 'win32') await suspendResumeWindows(currentProcess.pid, !value);
  else currentProcess.kill(value ? 'SIGSTOP' : 'SIGCONT');
  return true;
}
function runNext() {
  if (cancelled) return;
  const item = queue.shift();
  if (!item) { current = null; currentProcess = null; send('transcode:done', { allDone: true }); return; }
  current = item; paused = false; fs.mkdirSync(outputDir, { recursive: true });
  const out = uniqueOutput(item.path, outputDir);
  const args = ['-hide_banner','-y','-i',item.path,'-map','0:v:0?','-map','0:a:0?','-c:v','libx264','-preset','medium','-profile:v','high','-level','4.1','-b:v','1000k','-pix_fmt','yuv420p','-c:a','aac','-profile:a','aac_low','-b:a','128k','-movflags','+faststart',out];
  const started = Date.now(); let duration = item.duration || null;
  currentProcess = spawn(ffmpegPath(), args, { windowsHide: true });
  currentProcess.stderr.on('data', buf => {
    const text = buf.toString('utf8'); duration = duration || parseDuration(text); const seconds = parseTimeToSeconds(text);
    if (seconds != null && duration) { const percent = Math.max(0, Math.min(100, seconds / duration * 100)); const elapsed = (Date.now() - started) / 1000; const eta = percent > 1 ? elapsed * (100 - percent) / percent : null; send('transcode:progress', { id:item.id, input:item.path, output:out, percent, eta, duration, seconds }); }
  });
  currentProcess.on('error', err => send('transcode:error', { id:item.id, message:err.message }));
  currentProcess.on('close', code => {
    const finished = current; currentProcess = null; if (cancelled) return;
    if (code === 0) { send('transcode:progress', { id:finished.id, input:finished.path, output:out, percent:100, eta:0 }); send('transcode:done', { id:finished.id, output:out }); }
    else send('transcode:error', { id:finished.id, message:`FFmpeg exited with code ${code}` });
    runNext();
  });
}

ipcMain.handle('dialog:selectFiles', async () => {
  const res = await dialog.showOpenDialog(mainWindow, { title:'添加单个视频', properties:['openFile','multiSelections'], filters:[{ name:'Video Files', extensions:[...VIDEO_EXTS].map(e=>e.slice(1)) }] });
  if (res.canceled) return [];
  return res.filePaths.map(file => ({ path:file, name:path.basename(file), size:fs.statSync(file).size }));
});
ipcMain.handle('dialog:selectFolder', async () => {
  const res = await dialog.showOpenDialog(mainWindow, { title:'添加文件夹', properties:['openDirectory'] });
  if (res.canceled || !res.filePaths[0]) return [];
  return walkVideos(res.filePaths[0]).map(file => ({ path:file, name:path.basename(file), size:fs.statSync(file).size }));
});
ipcMain.handle('dialog:selectOutput', async () => {
  const res = await dialog.showOpenDialog(mainWindow, { title:'选择输出路径', properties:['openDirectory','createDirectory'] });
  if (!res.canceled && res.filePaths[0]) outputDir = res.filePaths[0];
  return outputDir;
});
ipcMain.handle('settings:getOutputDir', async () => outputDir);
ipcMain.handle('shell:openOutput', async (_event, dir) => { const target = dir || outputDir; fs.mkdirSync(target, { recursive:true }); await shell.openPath(target); return target; });
ipcMain.handle('transcode:start', async (_event, payload) => { cancelled = false; outputDir = payload.outputDir || outputDir; queue = (payload.items || []).map(x => ({ id:x.id, path:x.path, duration:x.duration || null })); if (!queue.length) throw new Error('没有可转换的视频'); if (!currentProcess) runNext(); return true; });
ipcMain.handle('transcode:pause', async () => setPaused(true));
ipcMain.handle('transcode:resume', async () => setPaused(false));
ipcMain.handle('transcode:cancel', async () => { cancelled = true; queue = []; if (currentProcess) currentProcess.kill('SIGKILL'); currentProcess = null; current = null; return true; });

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Button,
  Card,
  Cursor,
  Divider,
  Footer,
  Icon,
  Modal,
  Switch,
  Time,
  Typewriter,
} from 'animal-island-ui';

const bridge = window.BowenTranscoder;
const VIDEO_EXTENSIONS = /\.(avi|mkv|mov|flv|wmv|webm|mp4|m4v|mpeg|mpg|ts)$/i;
const VERSION = '1.1.1';

function isDaylight(date = new Date()) {
  const minute = date.getHours() * 60 + date.getMinutes();
  return minute >= 360 && minute < 1140;
}

function formatSize(size) {
  if (!Number.isFinite(size)) return '--';
  if (size >= 1024 * 1024 * 1024) return `${(size / (1024 ** 3)).toFixed(2)} GB`;
  if (size >= 1024 * 1024) return `${(size / (1024 ** 2)).toFixed(1)} MB`;
  return `${(size / 1024).toFixed(0)} KB`;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '--:--';
  const total = Math.ceil(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
}

function newItem(file) {
  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    path: file.path,
    name: file.name,
    size: file.size,
    progress: 0,
    eta: null,
    state: '等待开始',
  };
}

function sound(filename) {
  const player = new Audio(`../${filename}`);
  player.volume = 0.42;
  player.play().catch(() => {});
}

function LoopingTypewriter({ children, speed = 76, pause = 1500 }) {
  const [cycle, setCycle] = useState(0);
  const restartTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(restartTimer.current), []);

  function restart() {
    window.clearTimeout(restartTimer.current);
    restartTimer.current = window.setTimeout(() => setCycle((value) => value + 1), pause);
  }

  return <Typewriter trigger={cycle} speed={speed} onDone={restart}>{children}</Typewriter>;
}

function GuideContent() {
  return (
    <div className="modal-copy">
      <p className="modal-lead">三步完成视频转换，所有处理都在本机进行。</p>
      <ol>
        <li>点击“添加视频”选择文件，或点击“添加文件夹”批量加入。</li>
        <li>点击“选择输出路径”更换保存位置，也可保持默认目录。</li>
        <li>点击“开始转换”，可在任务期间暂停、继续或取消。</li>
      </ol>
      <p>默认输出：MP4 / H.264 / AAC，适合直接播放与分享。</p>
    </div>
  );
}

function LicenseContent() {
  return (
    <div className="modal-copy license-copy">
      <p className="modal-lead">个人使用版本说明</p>
      <p>本应用基于 Electron 与 FFmpeg 构建，界面使用 animal-island-ui 作为个人非商业用途的视觉组件库。</p>
      <p><b>FFmpeg：</b>本程序携带的 Windows FFmpeg 包声明为 GPLv3，发行包已附 `OPEN_SOURCE_NOTICES.txt` 说明来源与许可链接。</p>
      <p><b>animal-island-ui：</b>按项目说明仅用于个人学习、研究与非商业展示，不将本版本用于收费发布或商业运营。</p>
    </div>
  );
}

function RecipeContent() {
  return (
    <div className="modal-copy">
      <p className="modal-lead">通用 MP4 · 清晰均衡</p>
      <p>视频：H.264 / libx264 / 1000 kbps / High Profile / Level 4.1</p>
      <p>音频：AAC-LC / 128 kbps</p>
      <p>兼容：Windows、手机、网页和多数电视播放器。</p>
    </div>
  );
}

function UpdateHistoryContent() {
  return (
    <div className="modal-copy history-copy">
      <p className="modal-lead">v1.1.1 - 2026-05-24</p>
      <p>优化最大化时顶部操作区，视频来源与输出路径卡片更均衡地铺满横向空间。</p>
      <p>优化窗口非最大化布局，底部控制栏会自动换行，转换清单保留更稳定的滚动空间。</p>
      <p>新增“更新历史”入口，可在软件内直接查看版本变化。</p>
      <p className="modal-lead">v1.1.0 - 2026-05-23</p>
      <p>使用 React、Vite 与 animal-island-ui 重制岛屿主题界面，加入日夜模式、打字机标题、循环提示、滚动队列、完成结果卡和应用内说明。</p>
      <p className="modal-lead">v1.0.0 - 2026-05-10</p>
      <p>首次公开版本，提供 Windows 10 x64 便携应用、视频/文件夹导入、拖拽导入、暂停继续和固定 MP4 转码方案。</p>
    </div>
  );
}

export default function App() {
  const [videos, setVideos] = useState([]);
  const [outputDir, setOutputDir] = useState('');
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [night, setNight] = useState(() => !isDaylight());
  const [themeManual, setThemeManual] = useState(false);
  const [modal, setModal] = useState(null);
  const dragDepth = useRef(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!themeManual) setNight(!isDaylight());
    }, 60000);
    return () => window.clearInterval(timer);
  }, [themeManual]);

  useEffect(() => {
    if (!bridge) {
      setModal({ title: '预览模式', body: '当前正在浏览界面预览。请启动桌面应用后添加视频并开始转码。' });
      return undefined;
    }
    bridge.getOutputDir().then(setOutputDir);
    const stopProgress = bridge.onProgress((data) => {
      setVideos((items) => items.map((item) => (
        String(item.id) === String(data.id)
          ? { ...item, progress: data.percent, eta: data.eta, output: data.output, state: '正在转换' }
          : item
      )));
    });
    const stopDone = bridge.onDone((data) => {
      if (data.allDone) {
        setRunning(false);
        setPaused(false);
        sound('end.wav');
        return;
      }
      setVideos((items) => items.map((item) => (
        String(item.id) === String(data.id)
          ? { ...item, progress: 100, eta: 0, output: data.output, state: '转换完成' }
          : item
      )));
    });
    const stopError = bridge.onError((data) => {
      setVideos((items) => items.map((item) => (
        String(item.id) === String(data.id) ? { ...item, state: '转换失败' } : item
      )));
      setModal({ title: '转换失败', body: data.message || 'FFmpeg 无法处理当前视频。' });
      sound('fault.wav');
    });
    return () => {
      stopProgress?.();
      stopDone?.();
      stopError?.();
    };
  }, []);

  const overall = useMemo(() => (
    videos.length ? videos.reduce((sum, item) => sum + item.progress, 0) / videos.length : 0
  ), [videos]);
  const remaining = useMemo(() => videos.reduce((sum, item) => sum + (item.eta || 0), 0), [videos]);
  const completed = videos.filter((item) => item.progress >= 100).length;
  const allDone = videos.length > 0 && completed === videos.length && !running;
  const mascotState = running ? 'working' : allDone ? 'celebrating' : 'waiting';
  const actionLabel = running ? '正在转换' : allDone ? '再次转换' : videos.length ? '开始转换' : '先添加视频';
  function addItems(files) {
    const additions = files.filter((item) => item.path && VIDEO_EXTENSIONS.test(item.name || item.path)).map(newItem);
    if (!additions.length) {
      setModal({ title: '没有可添加的视频', body: '请添加 AVI、MKV、MOV、FLV、WMV、WEBM 或 MP4 等视频文件。' });
      return;
    }
    setVideos((items) => [...items, ...additions]);
  }

  async function selectFiles() {
    if (!bridge || running) return;
    addItems(await bridge.selectFiles());
  }

  async function selectFolder() {
    if (!bridge || running) return;
    addItems(await bridge.selectFolder());
  }

  async function chooseOutput() {
    if (!bridge || running) return;
    setOutputDir(await bridge.selectOutput());
  }

  async function start() {
    if (!videos.length) {
      setModal({ title: '队列还是空的', body: '先添加视频，再开始今天的转换任务。' });
      sound('fault.wav');
      return;
    }
    if (!bridge) return;
    const reset = videos.map((item) => ({ ...item, progress: 0, eta: null, output: '', state: '排队等待' }));
    setVideos(reset);
    setRunning(true);
    setPaused(false);
    sound('start.wav');
    try {
      await bridge.start({ items: reset, outputDir });
    } catch (error) {
      setRunning(false);
      setModal({ title: '无法开始', body: error.message || '启动转换任务失败。' });
    }
  }

  async function togglePause() {
    if (!bridge || !running) return;
    if (paused) await bridge.resume();
    else await bridge.pause();
    setPaused(!paused);
  }

  async function cancel() {
    if (!bridge || !running) return;
    await bridge.cancel();
    setRunning(false);
    setPaused(false);
    setVideos((items) => items.map((item) => item.progress < 100 ? { ...item, state: '已取消' } : item));
  }

  function drop(event) {
    event.preventDefault();
    dragDepth.current = 0;
    setDragging(false);
    if (!bridge || running) return;
    const files = [...event.dataTransfer.files].map((file) => ({
      path: bridge.getPathForFile(file),
      name: file.name,
      size: file.size,
    }));
    addItems(files);
  }

  return (
    <Cursor>
      <main
        className={`app ${night ? 'theme-night' : 'theme-day'}`}
        onDragEnter={(event) => { event.preventDefault(); dragDepth.current += 1; setDragging(true); }}
        onDragLeave={(event) => { event.preventDefault(); dragDepth.current -= 1; if (dragDepth.current <= 0) setDragging(false); }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={drop}
      >
        {night && <div className="night-sky" aria-hidden="true"><i /><i /><i /><i /><i /></div>}
        <header className="header">
          <div className="identity">
            <div className="leaf-mark"><Icon name="icon-diy" size={42} /></div>
            <div>
              <p className="eyebrow">BOWEN'S VIDEO WORKSHOP</p>
              <h1><Typewriter speed={100}>谁还不会转码</Typewriter></h1>
              <p className="subtitle">把各种视频轻松收进 MP4 小岛</p>
            </div>
          </div>
          <div className="top-tools">
            <div className="theme-toggle">
              <span>{night ? '夜间模式' : '白天模式'}</span>
              <Switch
                checked={night}
                checkedChildren="夜"
                unCheckedChildren="日"
                onChange={(value) => { setThemeManual(true); setNight(value); }}
              />
            </div>
            <Time />
          </div>
        </header>
        <Divider type={night ? 'line-teal' : 'wave-yellow'} />

        <section className="layout">
          <aside className="sidebar">
            <Card className="summary-card" color={night ? 'app-blue' : 'app-teal'}>
              <p className="card-label">今日队列</p>
              <div className="summary-total">{videos.length}</div>
              <p>个视频准备出发</p>
              <div className="summary-row"><span>已完成</span><strong>{completed}</strong></div>
              <div className="summary-row"><span>剩余时间</span><strong>{formatTime(remaining)}</strong></div>
            </Card>
            <Card className="settings-card">
              <p className="card-label">输出方案</p>
              <div className="recipe-summary">
                <Icon name="icon-camera" size={34} />
                <div><b>通用 MP4</b><span>清晰均衡 · 易播放</span></div>
              </div>
              <Button type="text" onClick={() => setModal({ title: '固定配方', body: <RecipeContent /> })}>查看参数</Button>
            </Card>
          </aside>

          <section className="workspace">
            <section className="setup-cards">
              <Card className="choice-card source-card">
                <div className="choice-title"><Icon name="icon-camera" size={32} /><div><label>视频来源</label><b className="typing-prompt"><LoopingTypewriter>带什么来转换？</LoopingTypewriter></b></div></div>
                <div className="choice-actions">
                  <Button type="primary" onClick={selectFiles} disabled={running}>添加视频</Button>
                  <Button onClick={selectFolder} disabled={running}>添加文件夹</Button>
                </div>
              </Card>
              <Card className="choice-card destination-card">
                <div className="choice-title"><Icon name="icon-map" size={32} /><div><label>输出位置</label><b className="typing-prompt"><LoopingTypewriter pause={1850}>存到哪里？</LoopingTypewriter></b></div></div>
                <p className="output-path" title={outputDir}>{outputDir || 'Videos / Converted / MP4'}</p>
                <div className="choice-actions">
                  <Button type="primary" onClick={chooseOutput} disabled={running}>选择输出路径</Button>
                  <Button onClick={() => bridge?.openOutput(outputDir)}>打开目录</Button>
                </div>
              </Card>
            </section>

            <Card className={`drop-card ${videos.length ? 'compact' : 'hero'} ${dragging ? 'dragging' : ''}`} type="dashed">
              <div className={`island-guide ${mascotState}`} aria-hidden="true">
                <div className="guide-sprout"><i /><i /></div>
                <div className="guide-face"><i /><i /><b /></div>
                <div className="guide-reel"><i /></div>
              </div>
              <div>
                <h2>{dragging ? '松手即可加入队列' : running ? '正在把视频装进 MP4' : allDone ? '今天的转换完成啦' : videos.length ? '继续拖入更多视频' : '把视频放到这座小岛'}</h2>
                <p>{running ? '请稍等，进度会实时更新' : allDone ? '可以打开输出目录，或开始新一批任务' : videos.length ? '支持继续批量加入文件' : '拖拽到这里即可开始准备转换，也可从上方选择来源'}</p>
              </div>
            </Card>

            <section className="queue">
              {allDone && (
                <Card className="result-card" color="app-green">
                  <div className="result-copy">
                    <Icon name="icon-miles" size={30} />
                    <div><b>已完成 {completed} 个视频</b><span>文件已安全保存到输出目录</span></div>
                  </div>
                  <div className="result-actions">
                    <Button onClick={() => bridge?.openOutput(outputDir)}>打开文件夹</Button>
                    <Button type="text" onClick={() => setVideos([])}>开始新任务</Button>
                  </div>
                </Card>
              )}
              <div className="queue-head"><h2>转换清单</h2><Button type="text" danger disabled={running || !videos.length} onClick={() => setVideos([])}>清空列表</Button></div>
              <div className="queue-list">
                {videos.map((video) => (
                  <article className={`video-item ${video.progress >= 100 ? 'done' : video.state === '转换失败' ? 'failed' : video.state === '正在转换' ? 'active' : ''}`} key={video.id}>
                    <div className="video-icon"><Icon name={video.progress >= 100 ? 'icon-miles' : 'icon-camera'} size={34} /></div>
                    <div className="video-meta">
                      <b title={video.path}>{video.name}</b>
                      <span>{formatSize(video.size)} · {video.state}</span>
                      <div className="progress"><i style={{ width: `${video.progress}%` }} /></div>
                    </div>
                    <strong className="percent">{Math.round(video.progress)}%</strong>
                    <span className="eta">{video.progress >= 100 ? '完成' : formatTime(video.eta)}</span>
                    <Button type="text" disabled={running} onClick={() => setVideos((items) => items.filter((item) => item.id !== video.id))}>移除</Button>
                  </article>
                ))}
              </div>
            </section>
          </section>
        </section>

        <footer className="controls">
          <div className="footer-links">
            <Card
              className="utility-card"
              color="app-teal"
              role="button"
              tabIndex={0}
              onClick={() => setModal({ title: '使用说明', body: <GuideContent /> })}
              onKeyDown={(event) => event.key === 'Enter' && setModal({ title: '使用说明', body: <GuideContent /> })}
            >
              <Icon name="icon-chat" size={22} /><span>使用说明</span>
            </Card>
            <Card
              className="utility-card"
              color="app-yellow"
              role="button"
              tabIndex={0}
              onClick={() => setModal({ title: '开源规则', body: <LicenseContent /> })}
              onKeyDown={(event) => event.key === 'Enter' && setModal({ title: '开源规则', body: <LicenseContent /> })}
            >
              <Icon name="icon-diy" size={22} /><span>开源规则</span>
            </Card>
            <Card
              className="utility-card"
              color="app-blue"
              role="button"
              tabIndex={0}
              onClick={() => setModal({ title: '更新历史', body: <UpdateHistoryContent /> })}
              onKeyDown={(event) => event.key === 'Enter' && setModal({ title: '更新历史', body: <UpdateHistoryContent /> })}
            >
              <Icon name="icon-chat" size={22} /><span>更新历史</span>
            </Card>
            <span className="version">个人版 v{VERSION}</span>
          </div>
          <div className="overall">
            <div><span>总进度 · 剩余 {formatTime(remaining)}</span><strong>{Math.round(overall)}%</strong></div>
            <div className="total-track"><i style={{ width: `${overall}%` }} /></div>
          </div>
          {running && <Button type="text" danger onClick={cancel}>取消</Button>}
          <Button size="large" disabled={!running} onClick={togglePause}>{paused ? '继续' : '暂停'}</Button>
          <Button
            className={`primary-action ${allDone ? 'complete' : videos.length ? 'ready' : 'empty'}`}
            type="primary"
            size="large"
            loading={running && !paused}
            disabled={running || !videos.length}
            onClick={start}
          >
            {actionLabel}
          </Button>
        </footer>
        <Footer type={night ? 'tree' : 'sea'} className="scene-footer" />
      </main>
      <Modal open={Boolean(modal)} title={modal?.title} typewriter={false} onClose={() => setModal(null)} onOk={() => setModal(null)}>
        {modal?.body}
      </Modal>
    </Cursor>
  );
}

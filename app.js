(() => {
  'use strict';

  // === 中英双语词典 (支持 ?lang=en / ?lang=zh 及 localStorage 记忆) ===
  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'Hub Intro Studio — 原片级片头 Logo 动画生成器',
      brandSub: '原片级片头动画复刻器',
      langSwitch: 'EN',
      fullscreen: '全屏纯净',
      fullscreenTitle: '纯净全屏播放 (F)',
      exportPng: '导出 PNG',
      exportPngTitle: '下载当前画面为 PNG',
      exportVideo: '导出视频',
      exportVideoTitle: '导出高清动画视频',
      recording: '录制中...',
      preparingExport: '准备渲染导出...',
      recordingProgress: (pct) => `正在录制导出 ${pct}%`,
      fullscreenHint: '按 <kbd>Space</kbd> 播放/暂停 · <kbd>R</kbd> 重播 · <kbd>ESC</kbd> 退出全屏',
      shortcutsMeta: '快捷键：<kbd>Space</kbd> / <kbd>R</kbd> / <kbd>F</kbd>',
      playPauseTitle: '播放 / 暂停 (Space)',
      replayTitle: '从头重播 (R)',
      loopTitle: '循环播放',
      soundTitle: '开启 / 关闭鼓点与点击音效',
      cardText: '文字内容',
      labelLeft: '左侧主文字（白字）',
      labelRight: '右侧徽章（黑字）',
      labelSub: '下方副标题（可选）',
      labelStatus: '开场状态词',
      phLeft: '输入左侧文字',
      phRight: '输入徽章文字',
      phSub: '留空则隐藏',
      cardAnim: '动画与时长',
      labelDuration: '动画总时长（秒）',
      durSnappy: '2.0s 快切',
      durReplica: '3.0s 原片',
      durSmooth: '4.5s 舒展',
      durSlow: '6.0s 慢放',
      labelStyle: '动画风格',
      styleStory: '原片复刻',
      styleClassic: '经典弹入',
      styleSlide: '撞击汇聚',
      styleType: '打字弹出',
      labelLayout: '排列方向',
      layoutH: '横排',
      layoutV: '竖排',
      labelRatio: '画面比例',
      optSheen: '徽章高光扫过',
      optFadeOut: '结尾平滑淡出',
      optBreathe: '定格微呼吸',
      optVignette: '暗角氛围',
      cardAppearance: '外观与配色',
      themeClassic: '原片橙黑 #FF9200',
      themeCyan: '电光蓝黑',
      themePink: '赛博粉黑',
      themeEmerald: '翡翠绿黑',
      themeRed: '影院红黑',
      themeGold: '流金白黑',
      colBg: '背景',
      colLeft: '左字',
      colBadge: '徽章',
      colBadgeText: '右字',
      labelScale: '字号缩放',
      labelRadius: '徽章圆角',
      labelGap: '图文间距',
      stage1: '幕 1/5 · 状态灯闪烁',
      stage2: '幕 2/5 · 笔记本上传展开',
      stage3: '幕 3/5 · 变形播放按钮',
      stage4: '幕 4/5 · 鼠标指针点击',
      stage5: '幕 5/5 · Logo 旋转弹入',
      modeClassic: '经典弹入模式',
      modeSlide: '撞击汇聚模式',
      modeType: '打字弹出模式',
      modePreview: '预览模式',
      extraPreset: { label: '摸鱼 社区', left: '摸鱼', right: '社区', sub: 'take a break', status: 'CHILLING' },
      toastPng: '已导出当前帧 PNG',
      toastNoRecorder: '当前浏览器不支持视频录制，请使用新版 Chrome / Edge',
      toastVideoOk: '视频导出成功！',
      toastVideoFail: '导出失败，请重试',
      toastFsBlocked: '浏览器阻止了全屏请求',
      toastLoopOn: '已开启循环播放',
      toastLoopOff: '已关闭循环播放',
      toastSoundOn: '已开启鼓点与点击音效',
      toastSoundOff: '已静音',
      toastLang: '已切换为中文',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Hub Intro Studio — Logo Intro Animation Generator',
      brandSub: 'Logo Intro Animation Studio',
      langSwitch: '中文',
      fullscreen: 'Fullscreen',
      fullscreenTitle: 'Fullscreen playback (F)',
      exportPng: 'PNG',
      exportPngTitle: 'Download current frame as PNG',
      exportVideo: 'Export Video',
      exportVideoTitle: 'Export 60fps WebM video',
      recording: 'Recording...',
      preparingExport: 'Preparing export...',
      recordingProgress: (pct) => `Recording export ${pct}%`,
      fullscreenHint: '<kbd>Space</kbd> Play/Pause · <kbd>R</kbd> Replay · <kbd>ESC</kbd> Exit',
      shortcutsMeta: 'Shortcuts: <kbd>Space</kbd> / <kbd>R</kbd> / <kbd>F</kbd>',
      playPauseTitle: 'Play / Pause (Space)',
      replayTitle: 'Replay from start (R)',
      loopTitle: 'Toggle loop playback',
      soundTitle: 'Toggle drum & click SFX',
      cardText: 'Text',
      labelLeft: 'Left Text (White)',
      labelRight: 'Badge Text (Dark)',
      labelSub: 'Subtitle (Optional)',
      labelStatus: 'Intro Status',
      phLeft: 'Enter left text',
      phRight: 'Enter badge text',
      phSub: 'Leave blank to hide',
      cardAnim: 'Animation & Timing',
      labelDuration: 'Duration (seconds)',
      durSnappy: '2.0s Fast',
      durReplica: '3.0s Ref',
      durSmooth: '4.5s Mid',
      durSlow: '6.0s Slow',
      labelStyle: 'Animation Style',
      styleStory: 'Replica',
      styleClassic: 'Classic',
      styleSlide: 'Slide',
      styleType: 'Type',
      labelLayout: 'Layout',
      layoutH: 'Row',
      layoutV: 'Stack',
      labelRatio: 'Aspect Ratio',
      optSheen: 'Badge sheen',
      optFadeOut: 'Fade out',
      optBreathe: 'Subtle breathe',
      optVignette: 'Vignette',
      cardAppearance: 'Appearance & Colors',
      themeClassic: 'Classic Orange #FF9200',
      themeCyan: 'Electric Cyan',
      themePink: 'Cyber Pink',
      themeEmerald: 'Emerald Green',
      themeRed: 'Cinema Red',
      themeGold: 'Gold & Black',
      colBg: 'BG',
      colLeft: 'Text',
      colBadge: 'Badge',
      colBadgeText: 'Badge Text',
      labelScale: 'Font Scale',
      labelRadius: 'Corner Radius',
      labelGap: 'Spacing',
      stage1: 'Act 1/5 · Status blink',
      stage2: 'Act 2/5 · Laptop & upload',
      stage3: 'Act 3/5 · Morph to play',
      stage4: 'Act 4/5 · Cursor click',
      stage5: 'Act 5/5 · Logo reveal',
      modeClassic: 'Classic Pop mode',
      modeSlide: 'Slide & Snap mode',
      modeType: 'Type & Pop mode',
      modePreview: 'Preview mode',
      extraPreset: { label: 'Dev hub', left: 'Dev', right: 'hub', sub: 'ship faster', status: 'BUILDING' },
      toastPng: 'Exported current frame as PNG',
      toastNoRecorder: 'Video export is not supported here. Try latest Chrome / Edge.',
      toastVideoOk: 'Video exported successfully!',
      toastVideoFail: 'Export failed. Please try again.',
      toastFsBlocked: 'Fullscreen request was blocked by browser',
      toastLoopOn: 'Loop enabled',
      toastLoopOff: 'Loop disabled',
      toastSoundOn: 'SFX enabled',
      toastSoundOff: 'Muted',
      toastLang: 'Switched to English',
    },
  };

  function detectInitialLang() {
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      if (urlLang === 'en' || urlLang === 'zh') return urlLang;
      const saved = localStorage.getItem('hub_intro_lang');
      if (saved === 'en' || saved === 'zh') return saved;
    } catch (_) {}
    return /^zh/i.test(navigator.language || '') ? 'zh' : 'en';
  }

  let currentLang = detectInitialLang();
  const tr = (key) => (I18N[currentLang] || I18N.en)[key];

  const RATIO_SPECS = {
    '16:9': { width: 1920, height: 1080, label: '1920 × 1080 · 16:9' },
    '9:16': { width: 1080, height: 1920, label: '1080 × 1920 · 9:16' },
    '1:1': { width: 1080, height: 1080, label: '1080 × 1080 · 1:1' },
  };

  // 原片精确采样主橙色为 #FF9200，背景 #000000，主字 #FFFFFF
  const THEMES = {
    classic: { bg: '#000000', left: '#ffffff', badgeBg: '#ff9200', badgeText: '#000000' },
    cyan: { bg: '#000000', left: '#f0f9ff', badgeBg: '#22d3ee', badgeText: '#031218' },
    pink: { bg: '#06040a', left: '#fff1f5', badgeBg: '#ff3b8d', badgeText: '#14030c' },
    emerald: { bg: '#000000', left: '#ecfdf5', badgeBg: '#10b981', badgeText: '#02120c' },
    red: { bg: '#000000', left: '#ffffff', badgeBg: '#ff3b30', badgeText: '#000000' },
    gold: { bg: '#050506', left: '#ffffff', badgeBg: '#f5c518', badgeText: '#0a0a0a' },
  };

  const state = {
    leftText: 'Gemini',
    rightText: 'hub',
    subtitleText: 'antigravity',
    statusText: 'WORKING',
    duration: 3.0,
    style: 'story',
    layout: 'horizontal',
    ratio: '16:9',
    bgColor: '#000000',
    leftColor: '#ffffff',
    badgeBgColor: '#ff9200',
    badgeTextColor: '#000000',
    fontScale: 100,
    badgeRadiusPct: 8,
    gapScale: 1.0,
    sheen: false,
    fadeOut: false,
    breathe: false,
    vignette: false,
    loop: true,
    sound: false,
    isPlaying: true,
    elapsed: 0,
    isExporting: false,
  };

  // DOM 缓存
  const el = {
    canvas: document.getElementById('stageCanvas'),
    canvasFrame: document.getElementById('canvasFrame'),
    metaResolution: document.getElementById('metaResolution'),
    metaStage: document.getElementById('metaStage'),
    btnPlayPause: document.getElementById('btnPlayPause'),
    iconPlay: document.getElementById('iconPlay'),
    iconPause: document.getElementById('iconPause'),
    btnReplay: document.getElementById('btnReplay'),
    btnLoop: document.getElementById('btnLoop'),
    btnSound: document.getElementById('btnSound'),
    iconSoundOff: document.getElementById('iconSoundOff'),
    iconSoundOn: document.getElementById('iconSoundOn'),
    btnLang: document.getElementById('btnLang'),
    langLabel: document.getElementById('langLabel'),
    chipExtra: document.getElementById('chipExtra'),
    btnFullscreen: document.getElementById('btnFullscreen'),
    fullscreenHint: document.getElementById('fullscreenHint'),
    btnExportPng: document.getElementById('btnExportPng'),
    btnExportVideo: document.getElementById('btnExportVideo'),
    exportVideoLabel: document.getElementById('exportVideoLabel'),
    exportOverlay: document.getElementById('exportOverlay'),
    exportText: document.getElementById('exportText'),
    exportBarFill: document.getElementById('exportBarFill'),
    timelineSlider: document.getElementById('timelineSlider'),
    currentTime: document.getElementById('currentTime'),
    totalTime: document.getElementById('totalTime'),
    inputLeft: document.getElementById('inputLeft'),
    inputRight: document.getElementById('inputRight'),
    inputSubtitle: document.getElementById('inputSubtitle'),
    inputStatus: document.getElementById('inputStatus'),
    statusFieldWrap: document.getElementById('statusFieldWrap'),
    durationSlider: document.getElementById('durationSlider'),
    durationNumber: document.getElementById('durationNumber'),
    styleSegment: document.getElementById('styleSegment'),
    layoutSegment: document.getElementById('layoutSegment'),
    ratioSegment: document.getElementById('ratioSegment'),
    chkSheen: document.getElementById('chkSheen'),
    chkFadeOut: document.getElementById('chkFadeOut'),
    chkBreathe: document.getElementById('chkBreathe'),
    chkVignette: document.getElementById('chkVignette'),
    themeSwatches: document.getElementById('themeSwatches'),
    colorBg: document.getElementById('colorBg'),
    colorLeft: document.getElementById('colorLeft'),
    colorBadgeBg: document.getElementById('colorBadgeBg'),
    colorBadgeText: document.getElementById('colorBadgeText'),
    scaleSlider: document.getElementById('scaleSlider'),
    scaleValue: document.getElementById('scaleValue'),
    radiusSlider: document.getElementById('radiusSlider'),
    radiusValue: document.getElementById('radiusValue'),
    gapSlider: document.getElementById('gapSlider'),
    gapValue: document.getElementById('gapValue'),
    textPresets: document.getElementById('textPresets'),
    toast: document.getElementById('toast'),
  };

  const ctx = el.canvas.getContext('2d');

  // === 数学与缓动工具 ===
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const seg = (p, start, end) => clamp((p - start) / Math.max(0.0001, end - start), 0, 1);
  const lerp = (a, b, t) => a + (b - a) * t;

  const ease = {
    linear: (t) => t,
    outCubic: (t) => 1 - Math.pow(1 - t, 3),
    inCubic: (t) => t * t * t,
    outQuart: (t) => 1 - Math.pow(1 - t, 4),
    outExpo: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    inQuad: (t) => t * t,
    outBack: (t, s = 1.70158) => {
      const c3 = s + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
    },
    outBackSoft: (t) => ease.outBack(t, 1.25),
    outBackPunch: (t) => ease.outBack(t, 2.35),
  };

  function applyLang(lang, notify = false) {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    const dict = I18N[currentLang];
    document.documentElement.lang = dict.htmlLang;
    document.title = dict.pageTitle;
    el.langLabel.textContent = dict.langSwitch;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (dict[key] !== undefined) node.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach((node) => {
      const key = node.dataset.i18nHtml;
      if (dict[key] !== undefined) node.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-title]').forEach((node) => {
      const key = node.dataset.i18nTitle;
      if (dict[key] !== undefined) node.title = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      if (dict[key] !== undefined) node.placeholder = dict[key];
    });

    if (el.chipExtra && dict.extraPreset) {
      el.chipExtra.textContent = dict.extraPreset.label;
      el.chipExtra.dataset.left = dict.extraPreset.left;
      el.chipExtra.dataset.right = dict.extraPreset.right;
      el.chipExtra.dataset.sub = dict.extraPreset.sub;
      el.chipExtra.dataset.status = dict.extraPreset.status;
    }

    if (state.isExporting) {
      el.exportVideoLabel.textContent = dict.recording;
    }

    try {
      localStorage.setItem('hub_intro_lang', currentLang);
    } catch (_) {}

    renderFrame(clamp(state.elapsed / Math.max(0.01, state.duration), 0, 1));
    if (notify) showToast(dict.toastLang);
  }

  // === 提示气泡 ===
  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('is-visible'), 2200);
  }

  // === Web Audio 合成音效（按原片分镜鼓点时间轴对齐） ===
  class IntroAudio {
    constructor() {
      this.ctx = null;
      this.dest = null;
      this.noiseBuffer = null;
      this.activeNodes = [];
    }

    ensure() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        this.ctx = new AC();
        this.dest = this.ctx.createMediaStreamDestination();
        const sr = this.ctx.sampleRate;
        this.noiseBuffer = this.ctx.createBuffer(1, sr * 1.2, sr);
        const data = this.noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }

    stopAll() {
      while (this.activeNodes.length) {
        const n = this.activeNodes.pop();
        try {
          if (typeof n.stop === 'function') n.stop();
          n.disconnect();
        } catch (_) {}
      }
    }

    route(node) {
      node.connect(this.ctx.destination);
      if (this.dest) node.connect(this.dest);
    }

    kick(time, gainVal = 0.78) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.14);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(gainVal, time + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);
      osc.connect(gain);
      this.route(gain);
      osc.start(time);
      osc.stop(time + 0.27);
      this.activeNodes.push(osc, gain);
    }

    snare(time, gainVal = 0.42) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1200, time);
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(gainVal, time);
      nGain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
      noise.connect(filter);
      filter.connect(nGain);
      this.route(nGain);
      noise.start(time);
      noise.stop(time + 0.19);

      const osc = this.ctx.createOscillator();
      const oGain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, time);
      osc.frequency.exponentialRampToValueAtTime(92, time + 0.08);
      oGain.gain.setValueAtTime(gainVal * 0.65, time);
      oGain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
      osc.connect(oGain);
      this.route(oGain);
      osc.start(time);
      osc.stop(time + 0.12);
      this.activeNodes.push(noise, filter, nGain, osc, oGain);
    }

    hat(time, duration = 0.055, gainVal = 0.14) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(9200, time);
      filter.Q.setValueAtTime(1.4, time);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(gainVal, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
      noise.connect(filter);
      filter.connect(gain);
      this.route(gain);
      noise.start(time);
      noise.stop(time + duration + 0.02);
      this.activeNodes.push(noise, filter, gain);
    }

    click(time, gainVal = 0.5) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1600, time);
      osc.frequency.exponentialRampToValueAtTime(260, time + 0.032);
      gain.gain.setValueAtTime(gainVal, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.038);
      osc.connect(gain);
      this.route(gain);
      osc.start(time);
      osc.stop(time + 0.042);
      this.activeNodes.push(osc, gain);
    }

    crash(time, gainVal = 0.24) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(4600, time);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(gainVal, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.85);
      noise.connect(filter);
      filter.connect(gain);
      this.route(gain);
      noise.start(time);
      noise.stop(time + 0.9);
      this.activeNodes.push(noise, filter, gain);
    }

    playSequence(totalDuration, offsetSec = 0) {
      if (!state.sound || !this.ensure()) return;
      this.stopAll();
      const now = this.ctx.currentTime + 0.02;

      const hits = state.style === 'story'
        ? [
            // 对齐原片 5 幕分镜的节奏点
            [0.03, 'kick', 0.72],
            [0.09, 'hat', 0.13, 0.04],
            [0.16, 'snare', 0.36],       // 笔记本展开
            [0.24, 'kick', 0.76],        // 上传圆升起
            [0.37, 'kick', 0.62],        // 变成播放按钮
            [0.45, 'click', 0.45],       // 鼠标点击按下！
            [0.46, 'snare', 0.46],
            [0.55, 'kick', 0.78],        // 切入 Logo 揭示
            [0.64, 'kick', 0.88],        // hub 徽章炸裂弹入！
            [0.64, 'crash', 0.22],
            [0.72, 'hat', 0.16, 0.08],   // 副标题定格
          ]
        : [
            [0.04, 'kick', 0.72],
            [0.14, 'hat', 0.12, 0.045],
            [0.24, 'snare', 0.36],
            [0.34, 'kick', 0.68],
            [0.44, 'snare', 0.44],
            [0.56, 'kick', 0.82],
            [0.56, 'crash', 0.2],
          ];

      for (const hit of hits) {
        const t = hit[0] * totalDuration;
        if (t < offsetSec - 0.02) continue;
        const when = now + (t - offsetSec);
        const type = hit[1];
        if (type === 'kick') this.kick(when, hit[2]);
        else if (type === 'snare') this.snare(when, hit[2]);
        else if (type === 'hat') this.hat(when, hit[3], hit[2]);
        else if (type === 'click') this.click(when, hit[2]);
        else if (type === 'crash') this.crash(when, hit[2]);
      }
    }

    getStream() {
      return this.dest ? this.dest.stream : null;
    }
  }

  const audio = new IntroAudio();

  // === Canvas 分辨率 ===
  function syncCanvasResolution() {
    const spec = RATIO_SPECS[state.ratio] || RATIO_SPECS['16:9'];
    if (el.canvas.width !== spec.width || el.canvas.height !== spec.height) {
      el.canvas.width = spec.width;
      el.canvas.height = spec.height;
    }
    el.canvasFrame.dataset.ratio = state.ratio;
    el.metaResolution.textContent = spec.label;
  }

  // 圆角矩形路径
  function drawRoundRect(c, x, y, w, h, r) {
    const radius = Math.min(Math.max(0, r), w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + radius, y);
    c.lineTo(x + w - radius, y);
    c.quadraticCurveTo(x + w, y, x + w, y + radius);
    c.lineTo(x + w, y + h - radius);
    c.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    c.lineTo(x + radius, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - radius);
    c.lineTo(x, y + radius);
    c.quadraticCurveTo(x, y, x + radius, y);
    c.closePath();
  }

  // 绘制等宽拉散字距的副标题（对齐主 Logo 宽幅）
  function drawTrackedSubtitle(c, text, cx, cy, totalWidth, fontSize, fontFamily, pReveal, color) {
    const chars = Array.from(text);
    if (!chars.length) return;
    c.save();
    c.font = `400 ${fontSize}px ${fontFamily}`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';

    const targetW = totalWidth * 0.96;
    const widths = chars.map((ch) => c.measureText(ch).width);
    const sumW = widths.reduce((a, b) => a + b, 0);
    const count = chars.length;

    let centers = [];
    if (count === 1) {
      centers = [cx];
    } else if (sumW >= targetW) {
      let curX = cx - sumW / 2;
      for (let i = 0; i < count; i++) {
        centers.push(curX + widths[i] / 2);
        curX += widths[i];
      }
    } else {
      const space = (targetW - sumW) / (count - 1);
      let curX = cx - targetW / 2;
      for (let i = 0; i < count; i++) {
        centers.push(curX + widths[i] / 2);
        curX += widths[i] + space;
      }
    }

    for (let i = 0; i < count; i++) {
      const ch = chars[i];
      if (pReveal !== null) {
        // 逐字斜切弹入（严格还原原片 F054–F064 质感）
        const start = (i / Math.max(1, count)) * 0.68;
        const end = start + 0.32;
        const t = seg(pReveal, start, end);
        if (t <= 0) continue;
        const et = ease.outBackSoft(t);
        const alpha = ease.outCubic(seg(t, 0, 0.55));
        const skew = lerp(0.55, 0, ease.outCubic(t));
        const scaleX = lerp(0.5, 1, et);
        const scaleY = lerp(0.7, 1, et);
        const offsetY = lerp(fontSize * 0.25, 0, ease.outCubic(t));

        c.save();
        c.globalAlpha *= alpha;
        c.translate(centers[i], cy + offsetY);
        c.transform(1, 0, skew, 1, 0, 0);
        c.scale(scaleX, scaleY);
        c.fillStyle = color;
        c.fillText(ch, 0, 0);
        c.restore();
      } else {
        c.fillStyle = color;
        c.fillText(ch, centers[i], cy);
      }
    }

    c.restore();
  }

  // 计算主 Logo 几何尺寸（按参考视频 F080 黄金比例精确标定）
  function computeLogoGeometry(c, W, H, leftStr, rightStr, subStr) {
    const fontFamily = 'Arial, "Helvetica Neue", "SF Pro Display", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    const subFontFamily = '"Segoe UI", "Helvetica Neue", Arial, "PingFang SC", "Microsoft YaHei", sans-serif';

    // 参考原片 854x480 中主 Logo 总宽 ~390px (占画面宽 45.7%)，左字高度 ~52px，徽章高 ~106px
    const baseRef = state.ratio === '9:16'
      ? Math.min(W * 0.145, H * 0.088)
      : state.ratio === '1:1'
        ? W * 0.11
        : Math.min(W * 0.086, H * 0.155);
    let fontSize = baseRef * (state.fontScale / 100);

    const hasSub = subStr.trim().length > 0;
    const measure = (fs) => {
      // 左字略紧凑粗实，徽章内文字饱满厚重（匹配原片视觉）
      const leftFs = fs * 0.96;
      const rightFs = fs * 1.1;

      c.font = `700 ${leftFs}px ${fontFamily}`;
      const lm = c.measureText(leftStr || ' ');
      const leftW = leftStr.length > 0 ? lm.width : 0;

      c.font = `800 ${rightFs}px ${fontFamily}`;
      const rm = c.measureText(rightStr || ' ');
      const padX = rightFs * 0.22;
      const badgeH = rightFs * 1.24;
      const badgeW = rightStr.length > 0 ? Math.max(rm.width + padX * 2, badgeH * 0.8) : 0;

      const gap = leftStr.length > 0 && rightStr.length > 0 ? fs * 0.24 * state.gapScale : 0;
      const subFs = fs * 0.46;
      const subGap = hasSub ? fs * 0.5 : 0;
      const subH = hasSub ? subFs * 1.15 : 0;

      if (state.layout === 'vertical') {
        const mainW = Math.max(leftW, badgeW);
        const mainH = (leftStr.length > 0 ? leftFs * 1.0 : 0) + gap + (rightStr.length > 0 ? badgeH : 0);
        return {
          fs, leftFs, rightFs, leftW, badgeW, badgeH, gap,
          subFs, subGap, subH, hasSub,
          mainW, mainH,
          totalW: mainW,
          totalH: mainH + subGap + subH,
        };
      }

      const mainW = leftW + gap + badgeW;
      const mainH = badgeH;
      return {
        fs, leftFs, rightFs, leftW, badgeW, badgeH, gap,
        subFs, subGap, subH, hasSub,
        mainW, mainH,
        totalW: mainW,
        totalH: mainH + subGap + subH,
      };
    };

    let m = measure(fontSize);
    const maxW = W * 0.84;
    const maxH = H * 0.78;
    const fitRatio = Math.min(1, maxW / Math.max(1, m.totalW), maxH / Math.max(1, m.totalH));
    if (fitRatio < 1) {
      fontSize *= fitRatio;
      m = measure(fontSize);
    }

    const cx = W / 2;
    const cy = H / 2;
    const topY = cy - m.totalH / 2;
    const mainCY = topY + m.mainH / 2;

    if (state.layout === 'vertical') {
      const leftCX = cx;
      const leftCY = topY + m.leftFs * 0.48;
      const badgeX = cx - m.badgeW / 2;
      const badgeY = leftStr.length > 0 ? topY + m.leftFs * 1.0 + m.gap : topY;
      return {
        ...m, fontFamily, subFontFamily,
        mainStartX: cx - m.mainW / 2,
        leftStartX: cx - m.leftW / 2,
        leftCX, leftCY,
        badgeX, badgeY,
        badgeCX: badgeX + m.badgeW / 2,
        badgeCY: badgeY + m.badgeH / 2,
        radius: m.badgeH * (state.badgeRadiusPct / 100),
        subCX: cx,
        subCY: topY + m.mainH + m.subGap + m.subH * 0.5,
      };
    }

    const mainStartX = cx - m.mainW / 2;
    const leftCX = mainStartX + m.leftW / 2;
    const leftCY = mainCY;
    const badgeX = mainStartX + m.leftW + m.gap;
    const badgeY = mainCY - m.badgeH / 2;

    return {
      ...m, fontFamily, subFontFamily,
      mainStartX,
      leftStartX: mainStartX,
      leftCX, leftCY,
      badgeX, badgeY,
      badgeCX: badgeX + m.badgeW / 2,
      badgeCY: badgeY + m.badgeH / 2,
      radius: m.badgeH * (state.badgeRadiusPct / 100),
      subCX: cx,
      subCY: topY + m.mainH + m.subGap + m.subH * 0.5,
    };
  }

  // === 绘制经典鼠标箭头（黑底橙边，还原原片 F038–F049） ===
  function drawCursorArrow(c, x, y, size, color, bgColor, scale = 1) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    // 尖端位于 (0, 0)，指向左上方 45°
    const s = size;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(s * 0.88, s * 0.36);
    c.lineTo(s * 0.58, s * 0.52);
    c.lineTo(s * 1.0, s * 0.94);
    c.lineTo(s * 0.78, s * 1.14);
    c.lineTo(s * 0.38, s * 0.72);
    c.lineTo(s * 0.22, s * 1.02);
    c.closePath();

    c.fillStyle = bgColor;
    c.fill();
    c.lineJoin = 'round';
    c.lineWidth = Math.max(2, s * 0.085);
    c.strokeStyle = color;
    c.stroke();
    c.restore();
  }

  // === 绘制镂空向上箭头的实心圆（原片 F021–F033） ===
  function drawUploadCircle(c, cx, cy, r, accent, bgColor, arrowScale = 1) {
    c.save();
    c.beginPath();
    c.arc(cx, cy, r, 0, Math.PI * 2);
    c.fillStyle = accent;
    c.fill();

    // 内部黑色粗向上箭头（按原片 F028 饱满粗箭柄几何标定）
    c.translate(cx, cy + r * 0.1);
    c.scale(arrowScale, arrowScale);
    c.beginPath();
    c.moveTo(0, -r * 0.48);
    c.lineTo(r * 0.62, r * 0.16);
    c.lineTo(r * 0.28, r * 0.16);
    c.lineTo(r * 0.28, r * 0.98);
    c.lineTo(-r * 0.28, r * 0.98);
    c.lineTo(-r * 0.28, r * 0.16);
    c.lineTo(-r * 0.62, r * 0.16);
    c.closePath();
    c.fillStyle = bgColor;
    c.fill();
    c.restore();
  }

  // === 核心：原片 5 幕分镜渲染器 (style === 'story') ===
  function renderStoryFrame(p, W, H) {
    const unit = Math.min(W / 854, H / 480); // 以原片 854×480 为基准等比矢量放大到 1080p！
    const cx = W / 2;
    const cy = H / 2;
    const accent = state.badgeBgColor;
    const bg = state.bgColor;
    const fontFamily = 'Arial, "Helvetica Neue", "PingFang SC", "Microsoft YaHei", sans-serif';

    // 更新状态指示文字
    if (p < 0.155) el.metaStage.textContent = tr('stage1');
    else if (p < 0.365) el.metaStage.textContent = tr('stage2');
    else if (p < 0.415) el.metaStage.textContent = tr('stage3');
    else if (p < 0.555) el.metaStage.textContent = tr('stage4');
    else el.metaStage.textContent = tr('stage5');

    // —— 幕一：● WORKING 闪烁（p: 0.00 – 0.155）——
    if (p < 0.185) {
      const statusText = (state.statusText || 'WORKING').toUpperCase();
      const dotR = 26 * unit;
      const fs = 27 * unit;
      const gap = 17 * unit;

      ctx.save();
      ctx.font = `900 ${fs}px ${fontFamily}`;
      const tw = ctx.measureText(statusText).width;
      const totalW = dotR * 2 + gap + tw;
      const startX = cx - totalW / 2;
      const dropT = seg(p, 0.145, 0.175);
      const yPos = lerp(cy, cy + 10 * unit, ease.inCubic(dropT));
      const shrinkScale = lerp(1, 0.78, dropT);

      // 原片 F001-007 亮, F008-012 灭, F013+ 再亮
      const dotVisible = p < 0.082 || p >= 0.132;
      // 进入笔记本展开阶段时在屏幕框内清晰停留片刻再迅速收走
      const alpha = p < 0.168 ? 1 : 1 - seg(p, 0.168, 0.185);
      ctx.globalAlpha = alpha;
      ctx.translate(cx, yPos);
      ctx.scale(shrinkScale, shrinkScale);
      ctx.translate(-cx, -yPos);

      if (dotVisible) {
        ctx.beginPath();
        ctx.arc(startX + dotR, yPos, dotR, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.fill();
      }

      ctx.fillStyle = accent;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(statusText, startX + dotR * 2 + gap, yPos + 1 * unit);
      ctx.restore();
    }

    // —— 幕二：笔记本展开 & 圆形向上箭头升起（p: 0.155 – 0.365）——
    if (p >= 0.155 && p < 0.37) {
      const tOpen = ease.outBackSoft(seg(p, 0.155, 0.22));
      const tClose = seg(p, 0.34, 0.37);

      const baseFullW = 266 * unit;
      const baseH = 11.5 * unit;
      const baseY = cy + 44 * unit;

      const scrFullW = 204 * unit;
      const scrFullH = 122 * unit;
      const strokeW = 9.5 * unit;

      const openW = tClose > 0 ? lerp(scrFullW, 0, ease.inCubic(tClose)) : lerp(scrFullW * 0.96, scrFullW, clamp(tOpen));
      const openH = tClose > 0 ? lerp(scrFullH, 0, ease.inCubic(tClose)) : lerp(0, scrFullH, clamp(tOpen));
      const baseW = tClose > 0 ? lerp(baseFullW, 0, ease.inCubic(tClose)) : lerp(baseFullW * 0.72, baseFullW, ease.outExpo(seg(p, 0.155, 0.205)));

      const scrX = cx - openW / 2;
      const scrY = baseY - 12 * unit - openH;
      const scrR = 7 * unit;

      ctx.save();
      // 屏幕内部裁剪升起的上传圆球
      if (openH > 8 * unit && openW > 12 * unit) {
        ctx.save();
        drawRoundRect(ctx, scrX + strokeW * 0.4, scrY + strokeW * 0.4, openW - strokeW * 0.8, openH - strokeW * 0.8, scrR * 0.6);
        ctx.clip();

        // 圆球升起 & 结尾收回
        const tRise = seg(p, 0.215, 0.295);
        const tDrop = seg(p, 0.33, 0.37);
        if (tRise > 0) {
          const uploadR = 39 * unit;
          const restY = scrY + openH * 0.51;
          const startY = baseY + uploadR * 0.4;
          let uY = lerp(startY, restY, ease.outBackSoft(tRise));
          let uR = uploadR;
          if (tDrop > 0) {
            uY = lerp(restY, cy, ease.inCubic(tDrop));
            uR = lerp(uploadR, 34 * unit, tDrop);
          }
          drawUploadCircle(ctx, cx, uY, uR, accent, bg, 1);
        }
        ctx.restore();

        // 笔记本屏幕外框描边
        ctx.save();
        drawRoundRect(ctx, scrX, scrY, openW, openH, scrR);
        ctx.lineWidth = strokeW;
        ctx.strokeStyle = accent;
        ctx.stroke();
        ctx.restore();
      }

      // 笔记本底座长条
      if (baseW > 4 * unit) {
        ctx.fillStyle = accent;
        drawRoundRect(ctx, cx - baseW / 2, baseY, baseW, baseH, 3.5 * unit);
        ctx.fill();
      }
      ctx.restore();
    }

    // —— 幕三：实心圆旋转变形为播放圆环按钮（p: 0.365 – 0.415）——
    if (p >= 0.365 && p < 0.415) {
      const tMorph = seg(p, 0.365, 0.415);
      const eMorph = ease.outCubic(tMorph);
      const ringR = lerp(36 * unit, 52 * unit, eMorph);
      const ringStroke = lerp(ringR, 5.5 * unit, eMorph);

      ctx.save();
      // 掏空动画：从实心圆过渡为细圆环
      const innerR = Math.max(0, ringR - ringStroke);
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      if (innerR > 0.5) {
        ctx.arc(cx, cy, innerR, 0, Math.PI * 2, true);
      }
      ctx.fillStyle = accent;
      ctx.fill('evenodd');

      // 中间三角先旋转出现（先黑色掏空，过半程转为实心橙播放三角！）
      const triSize = lerp(24 * unit, 29 * unit, eMorph);
      const triAngle = lerp(-Math.PI * 0.72, 0, ease.outBackSoft(tMorph));
      ctx.translate(cx + triSize * 0.14 * eMorph, cy);
      ctx.rotate(triAngle);
      ctx.beginPath();
      ctx.moveTo(triSize * 0.92, 0);
      ctx.lineTo(-triSize * 0.58, -triSize * 0.78);
      ctx.lineTo(-triSize * 0.58, triSize * 0.78);
      ctx.closePath();
      ctx.fillStyle = tMorph < 0.5 ? bg : accent;
      ctx.fill();
      ctx.restore();
    }

    // —— 幕四：播放按钮 + 鼠标指针飞入并按下（p: 0.415 – 0.555）——
    if (p >= 0.415 && p < 0.555) {
      const tMove = ease.outExpo(seg(p, 0.418, 0.468));
      const tPress = seg(p, 0.478, 0.535);
      // 按下缩放回弹
      const pressAmt = tPress > 0 && tPress < 1 ? Math.sin(tPress * Math.PI) : 0;
      const btnScale = 1 - pressAmt * 0.11;
      const cursorScale = 1 - pressAmt * 0.14;

      const ringR = 52 * unit;
      const strokeW = 5.5 * unit;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(btnScale, btnScale);

      // 细圆环
      ctx.beginPath();
      ctx.arc(0, 0, ringR, 0, Math.PI * 2);
      ctx.lineWidth = strokeW;
      ctx.strokeStyle = accent;
      ctx.stroke();

      // 居中实心播放三角形
      const tri = 29 * unit;
      ctx.beginPath();
      ctx.moveTo(tri * 0.92 + 4 * unit, 0);
      ctx.lineTo(-tri * 0.58 + 4 * unit, -tri * 0.78);
      ctx.lineTo(-tri * 0.58 + 4 * unit, tri * 0.78);
      ctx.closePath();
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.restore();

      // 按下瞬间的轻盈波纹
      if (tPress > 0.05 && tPress < 0.95) {
        ctx.save();
        const rWave = ringR + tPress * 38 * unit;
        ctx.beginPath();
        ctx.arc(cx, cy, rWave, 0, Math.PI * 2);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = (1 - tPress) * 0.45;
        ctx.lineWidth = 3 * unit;
        ctx.stroke();
        ctx.restore();
      }

      // 鼠标指针从右下方飞入点击三角边缘
      if (p >= 0.418) {
        const startX = cx + 68 * unit;
        const startY = cy + 64 * unit;
        const endX = cx + 10 * unit;
        const endY = cy + 12 * unit;
        const curX = lerp(startX, endX, tMove);
        const curY = lerp(startY, endY, tMove);
        drawCursorArrow(ctx, curX, curY, 44 * unit, accent, bg, cursorScale);
      }
    }

    // —— 幕五：主 Logo 揭示 + 副标题逐字斜弹 + 橙色徽章旋转过冲定格（p: 0.555 – 1.00）——
    if (p >= 0.555) {
      const geom = computeLogoGeometry(ctx, W, H, state.leftText, state.rightText, state.subtitleText);

      // 定格微呼吸与可选结尾淡出
      let masterScale = 1;
      let masterAlpha = 1;
      if (state.breathe && p > 0.74 && p < 0.96) {
        const tb = seg(p, 0.74, 0.96);
        masterScale *= 1 + Math.sin(tb * Math.PI) * 0.022;
      }
      if (state.fadeOut) {
        const tOut = seg(p, 0.9, 1.0);
        if (tOut > 0) {
          masterAlpha = 1 - ease.inQuad(tOut);
          masterScale *= lerp(1, 0.97, ease.inQuad(tOut));
        }
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(masterScale, masterScale);
      ctx.translate(-cx, -cy);
      ctx.globalAlpha = masterAlpha;

      // 1. 左侧主白字：从左向右顺滑擦除揭示（原片 F051–F061）
      if (state.leftText.length > 0) {
        const tReveal = ease.outCubic(seg(p, 0.555, 0.675));
        if (tReveal > 0.001) {
          ctx.save();
          ctx.beginPath();
          const clipW = (geom.leftW + geom.fs * 0.25) * tReveal;
          ctx.rect(geom.leftStartX - geom.fs * 0.1, geom.leftCY - geom.badgeH * 0.8, clipW, geom.badgeH * 1.6);
          ctx.clip();

          ctx.font = `700 ${geom.leftFs}px ${geom.fontFamily}`;
          ctx.fillStyle = state.leftColor;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(state.leftText, geom.leftCX, geom.leftCY + geom.leftFs * 0.04);
          ctx.restore();
        }
      }

      // 2. 下方宽字距副标题：逐字斜切弹入（原片 F054–F065）
      if (geom.hasSub) {
        const pSub = seg(p, 0.585, 0.725);
        if (pSub > 0) {
          drawTrackedSubtitle(
            ctx,
            state.subtitleText,
            geom.subCX,
            geom.subCY,
            geom.mainW,
            geom.subFs,
            geom.subFontFamily,
            pSub,
            state.leftColor
          );
        }
      }

      // 3. 右侧橙色圆角徽章：从极小 + 逆时针 -20° 倾斜，过冲缩放旋转回正“啪”地定格！（原片 F059–F066）
      if (state.rightText.length > 0) {
        const tBadge = seg(p, 0.635, 0.735);
        if (tBadge > 0) {
          const eScale = ease.outBack(tBadge, 2.35);
          const scale = lerp(0.24, 1.0, eScale);
          // 倾斜：-26° -> +4° 轻微过冲 -> 0° 稳稳立正
          let angleDeg;
          if (tBadge < 0.62) {
            angleDeg = lerp(-26, -12, ease.outCubic(tBadge / 0.62));
          } else {
            angleDeg = lerp(-12, 0, ease.outBack((tBadge - 0.62) / 0.38, 1.9));
          }
          const alpha = clamp(seg(tBadge, 0, 0.14));

          // 高光扫过进度
          let sheenP = -1;
          if (state.sheen) {
            const tS = seg(p, 0.74, 0.92);
            if (tS > 0 && tS < 1) sheenP = ease.inOutCubic(tS);
          }

          ctx.save();
          ctx.globalAlpha = masterAlpha * alpha;
          ctx.translate(geom.badgeCX, geom.badgeCY);
          ctx.rotate((angleDeg * Math.PI) / 180);
          ctx.scale(scale, scale);

          const bx = -geom.badgeW / 2;
          const by = -geom.badgeH / 2;

          drawRoundRect(ctx, bx, by, geom.badgeW, geom.badgeH, geom.radius);
          ctx.fillStyle = accent;
          ctx.fill();

          // 裁剪至徽章内绘黑字 + 可选扫光
          ctx.save();
          drawRoundRect(ctx, bx, by, geom.badgeW, geom.badgeH, geom.radius);
          ctx.clip();

          ctx.font = `800 ${geom.rightFs}px ${geom.fontFamily}`;
          ctx.fillStyle = state.badgeTextColor;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(state.rightText, 0, geom.rightFs * 0.04);

          if (sheenP >= 0 && sheenP <= 1) {
            const bandW = geom.badgeW * 0.38;
            const sx = lerp(-geom.badgeW * 0.9, geom.badgeW * 0.9, sheenP);
            const grad = ctx.createLinearGradient(sx - bandW, -geom.badgeH / 2, sx + bandW, geom.badgeH / 2);
            grad.addColorStop(0, 'rgba(255,255,255,0)');
            grad.addColorStop(0.5, 'rgba(255,255,255,0.48)');
            grad.addColorStop(1, 'rgba(255,255,255,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(bx - geom.badgeW * 0.3, by - 10, geom.badgeW * 1.6, geom.badgeH + 20);
          }

          ctx.restore();
          ctx.restore();
        }
      }

      ctx.restore();
    }
  }

  // === 备用：纯文字 Logo 风格渲染器 (classic / slide / type) ===
  function renderSimpleFrame(p, W, H) {
    const geom = computeLogoGeometry(ctx, W, H, state.leftText, state.rightText, state.subtitleText);
    const stageNames = {
      classic: tr('modeClassic'),
      slide: tr('modeSlide'),
      type: tr('modeType'),
    };
    el.metaStage.textContent = stageNames[state.style] || tr('modePreview');

    const pose = {
      masterScale: 1,
      masterAlpha: 1,
      leftAlpha: 1,
      leftScaleX: 1,
      leftScaleY: 1,
      leftOffsetX: 0,
      leftChars: null,
      showCursor: false,
      badgeAlpha: 1,
      badgeScaleX: 1,
      badgeScaleY: 1,
      badgeOffsetX: 0,
      badgeOffsetY: 0,
      badgeTextAlpha: 1,
      badgeTextScale: 1,
      sheenProgress: -1,
      subProgress: 1,
    };

    if (state.style === 'classic') {
      const tL = seg(p, 0.04, 0.24);
      pose.leftAlpha = ease.outCubic(seg(p, 0.04, 0.16));
      pose.leftScaleX = lerp(0.84, 1, ease.outBackSoft(tL));
      pose.leftScaleY = lerp(0.84, 1, ease.outBackSoft(tL));
      pose.leftOffsetX = lerp(-geom.fs * 0.24, 0, ease.outExpo(tL));

      const tB = seg(p, 0.16, 0.38);
      pose.badgeAlpha = clamp(seg(p, 0.16, 0.22));
      pose.badgeScaleX = lerp(0.18, 1, ease.outBackPunch(tB));
      pose.badgeScaleY = lerp(0.7, 1, ease.outBack(tB, 1.8));
      if (state.layout === 'vertical') {
        pose.badgeOffsetY = lerp(-geom.fs * 0.12, 0, ease.outCubic(tB));
      } else {
        pose.badgeOffsetX = lerp(-geom.fs * 0.1, 0, ease.outCubic(tB));
      }

      const tBT = seg(p, 0.28, 0.44);
      pose.badgeTextAlpha = ease.outCubic(seg(p, 0.28, 0.36));
      pose.badgeTextScale = lerp(0.65, 1, ease.outBackSoft(tBT));
      pose.subProgress = seg(p, 0.3, 0.56);

      if (state.sheen) {
        const tS = seg(p, 0.48, 0.72);
        if (tS > 0 && tS < 1) pose.sheenProgress = ease.inOutCubic(tS);
      }
    } else if (state.style === 'slide') {
      const tL = seg(p, 0.04, 0.3);
      const tB = seg(p, 0.08, 0.34);
      pose.leftAlpha = ease.outCubic(seg(p, 0.04, 0.14));
      pose.badgeAlpha = ease.outCubic(seg(p, 0.08, 0.18));
      pose.leftOffsetX = lerp(-W * 0.36, 0, ease.outBackSoft(tL));
      pose.badgeOffsetX = lerp(W * 0.36, 0, ease.outBackSoft(tB));
      pose.subProgress = seg(p, 0.28, 0.54);

      if (state.sheen) {
        const tS = seg(p, 0.46, 0.72);
        if (tS > 0 && tS < 1) pose.sheenProgress = ease.inOutCubic(tS);
      }
    } else if (state.style === 'type') {
      const tType = seg(p, 0.04, 0.32);
      pose.leftChars = Math.round(tType * state.leftText.length);
      pose.showCursor = p >= 0.02 && p < 0.36 && Math.floor(p * 26) % 2 === 0;

      const tB = seg(p, 0.32, 0.52);
      pose.badgeAlpha = clamp(seg(p, 0.32, 0.36));
      pose.badgeScaleX = lerp(0.08, 1, ease.outBackPunch(tB));
      pose.badgeScaleY = lerp(0.45, 1, ease.outBack(tB, 2.0));

      const tBT = seg(p, 0.4, 0.56);
      pose.badgeTextAlpha = ease.outCubic(seg(p, 0.4, 0.48));
      pose.badgeTextScale = lerp(0.7, 1, ease.outBackSoft(tBT));
      pose.subProgress = seg(p, 0.44, 0.7);

      if (state.sheen) {
        const tS = seg(p, 0.56, 0.78);
        if (tS > 0 && tS < 1) pose.sheenProgress = ease.inOutCubic(tS);
      }
    }

    if (state.breathe && p > 0.48 && p < 0.92) {
      pose.masterScale *= 1 + Math.sin(seg(p, 0.48, 0.92) * Math.PI) * 0.022;
    }
    if (state.fadeOut) {
      const tOut = seg(p, 0.88, 1.0);
      if (tOut > 0) {
        pose.masterAlpha = 1 - ease.inQuad(tOut);
        pose.masterScale *= lerp(1, 0.97, ease.inQuad(tOut));
      }
    }

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(pose.masterScale, pose.masterScale);
    ctx.translate(-W / 2, -H / 2);
    ctx.globalAlpha = pose.masterAlpha;

    // 左字
    if (state.leftText.length > 0 && pose.leftAlpha > 0.001) {
      ctx.save();
      ctx.globalAlpha = pose.masterAlpha * pose.leftAlpha;
      ctx.translate(geom.leftCX + pose.leftOffsetX, geom.leftCY);
      ctx.scale(pose.leftScaleX, pose.leftScaleY);
      ctx.font = `700 ${geom.leftFs}px ${geom.fontFamily}`;
      ctx.fillStyle = state.leftColor;
      ctx.textBaseline = 'middle';

      const visualY = geom.leftFs * 0.04;
      if (pose.leftChars !== null) {
        const shown = state.leftText.slice(0, pose.leftChars);
        ctx.textAlign = 'left';
        ctx.fillText(shown, -geom.leftW / 2, visualY);
        if (pose.showCursor) {
          const cw = ctx.measureText(shown).width;
          ctx.fillStyle = state.badgeBgColor;
          ctx.fillRect(-geom.leftW / 2 + cw + geom.leftFs * 0.06, -geom.leftFs * 0.42, geom.leftFs * 0.075, geom.leftFs * 0.84);
        }
      } else {
        ctx.textAlign = 'center';
        ctx.fillText(state.leftText, 0, visualY);
      }
      ctx.restore();
    }

    // 徽章
    if (state.rightText.length > 0 && pose.badgeAlpha > 0.001) {
      ctx.save();
      ctx.globalAlpha = pose.masterAlpha * pose.badgeAlpha;
      ctx.translate(geom.badgeCX + pose.badgeOffsetX, geom.badgeCY + pose.badgeOffsetY);
      ctx.scale(pose.badgeScaleX, pose.badgeScaleY);

      const bx = -geom.badgeW / 2;
      const by = -geom.badgeH / 2;
      drawRoundRect(ctx, bx, by, geom.badgeW, geom.badgeH, geom.radius);
      ctx.fillStyle = state.badgeBgColor;
      ctx.fill();

      ctx.save();
      drawRoundRect(ctx, bx, by, geom.badgeW, geom.badgeH, geom.radius);
      ctx.clip();

      if (pose.badgeTextAlpha > 0.001) {
        ctx.save();
        ctx.globalAlpha = pose.masterAlpha * pose.badgeAlpha * pose.badgeTextAlpha;
        ctx.scale(pose.badgeTextScale, pose.badgeTextScale);
        ctx.font = `800 ${geom.rightFs}px ${geom.fontFamily}`;
        ctx.fillStyle = state.badgeTextColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(state.rightText, 0, geom.rightFs * 0.04);
        ctx.restore();
      }

      if (pose.sheenProgress >= 0 && pose.sheenProgress <= 1) {
        const bandW = geom.badgeW * 0.38;
        const sx = lerp(-geom.badgeW * 0.9, geom.badgeW * 0.9, pose.sheenProgress);
        const grad = ctx.createLinearGradient(sx - bandW, -geom.badgeH / 2, sx + bandW, geom.badgeH / 2);
        grad.addColorStop(0, 'rgba(255,255,255,0)');
        grad.addColorStop(0.5, 'rgba(255,255,255,0.48)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(bx - geom.badgeW * 0.3, by - 10, geom.badgeW * 1.6, geom.badgeH + 20);
      }

      ctx.restore();
      ctx.restore();
    }

    // 副标题
    if (geom.hasSub && pose.subProgress > 0) {
      drawTrackedSubtitle(
        ctx,
        state.subtitleText,
        geom.subCX,
        geom.subCY,
        geom.mainW,
        geom.subFs,
        geom.subFontFamily,
        pose.subProgress,
        state.leftColor
      );
    }

    ctx.restore();
  }

  // 主渲染入口
  function renderFrame(progress) {
    const W = el.canvas.width;
    const H = el.canvas.height;
    const p = clamp(progress, 0, 1);

    ctx.save();
    ctx.fillStyle = state.bgColor;
    ctx.fillRect(0, 0, W, H);

    if (state.vignette) {
      const grad = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.18, W / 2, H / 2, Math.max(W, H) * 0.72);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.04)');
      grad.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);
    }

    if (state.style === 'story') {
      renderStoryFrame(p, W, H);
    } else {
      renderSimpleFrame(p, W, H);
    }

    ctx.restore();
  }

  // === 播放控制与主循环 ===
  let lastTimestamp = null;

  function updateTransportUI() {
    const progress = clamp(state.elapsed / Math.max(0.01, state.duration), 0, 1);
    el.timelineSlider.value = Math.round(progress * 1000);
    el.currentTime.textContent = `${state.elapsed.toFixed(2)}s`;
    el.totalTime.textContent = `${state.duration.toFixed(2)}s`;
    el.iconPlay.style.display = state.isPlaying ? 'none' : 'block';
    el.iconPause.style.display = state.isPlaying ? 'block' : 'none';
  }

  function tick(ts) {
    if (lastTimestamp === null) lastTimestamp = ts;
    const dt = Math.min((ts - lastTimestamp) / 1000, 0.08);
    lastTimestamp = ts;

    if (!state.isExporting) {
      if (state.isPlaying) {
        state.elapsed += dt;
        if (state.elapsed >= state.duration) {
          if (state.loop) {
            state.elapsed = 0;
            if (state.sound) audio.playSequence(state.duration, 0);
          } else {
            state.elapsed = state.duration;
            state.isPlaying = false;
            audio.stopAll();
          }
        }
      }
      renderFrame(state.elapsed / Math.max(0.01, state.duration));
      updateTransportUI();
    }

    requestAnimationFrame(tick);
  }

  function replay() {
    state.elapsed = 0;
    state.isPlaying = true;
    lastTimestamp = performance.now();
    if (state.sound) audio.playSequence(state.duration, 0);
    updateTransportUI();
  }

  function togglePlay() {
    if (state.isExporting) return;
    if (!state.isPlaying && state.elapsed >= state.duration - 0.02) {
      replay();
      return;
    }
    state.isPlaying = !state.isPlaying;
    lastTimestamp = performance.now();
    if (state.isPlaying) {
      if (state.sound) audio.playSequence(state.duration, state.elapsed);
    } else {
      audio.stopAll();
    }
    updateTransportUI();
  }

  // === 导出 PNG ===
  function exportPNG() {
    renderFrame(clamp(state.elapsed / Math.max(0.01, state.duration), 0, 1));
    const link = document.createElement('a');
    const safeName = `${state.leftText}-${state.rightText}`.replace(/[^\w\u4e00-\u9fa5-]+/g, '_') || 'logo';
    link.download = `${safeName}.png`;
    link.href = el.canvas.toDataURL('image/png');
    link.click();
    showToast(tr('toastPng'));
  }

  // === 导出 60fps WebM 视频 ===
  async function exportVideo() {
    if (state.isExporting) return;
    if (typeof MediaRecorder === 'undefined' || !el.canvas.captureStream) {
      showToast(tr('toastNoRecorder'));
      return;
    }

    const mimeCandidates = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';

    state.isExporting = true;
    const prevPlaying = state.isPlaying;
    const prevElapsed = state.elapsed;
    state.isPlaying = false;
    audio.stopAll();

    el.btnExportVideo.disabled = true;
    el.exportVideoLabel.textContent = tr('recording');
    el.exportOverlay.hidden = false;
    el.exportBarFill.style.width = '0%';
    el.exportText.textContent = tr('preparingExport');

    try {
      const fps = 60;
      const canvasStream = el.canvas.captureStream(fps);
      const tracks = [...canvasStream.getVideoTracks()];

      if (state.sound && audio.ensure()) {
        const audioStream = audio.getStream();
        if (audioStream) audioStream.getAudioTracks().forEach((t) => tracks.push(t));
      }

      const recorder = new MediaRecorder(
        new MediaStream(tracks),
        mimeType ? { mimeType, videoBitsPerSecond: 8_000_000 } : { videoBitsPerSecond: 8_000_000 }
      );

      const chunks = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      const done = new Promise((resolve) => { recorder.onstop = resolve; });

      renderFrame(0);
      recorder.start();
      if (state.sound) audio.playSequence(state.duration, 0);

      const startTime = performance.now();
      const totalMs = state.duration * 1000;

      await new Promise((resolve) => {
        function step(now) {
          const p = clamp((now - startTime) / totalMs, 0, 1);
          renderFrame(p);
          const pct = Math.round(p * 100);
          el.exportBarFill.style.width = `${pct}%`;
          el.exportText.textContent = tr('recordingProgress')(pct);
          if (p < 1) requestAnimationFrame(step);
          else resolve();
        }
        requestAnimationFrame(step);
      });

      await new Promise((r) => setTimeout(r, 120));
      recorder.stop();
      await done;

      const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeName = `${state.leftText}-${state.rightText}`.replace(/[^\w\u4e00-\u9fa5-]+/g, '_') || 'hub-intro';
      a.download = `${safeName}-${state.duration}s.webm`;
      a.href = url;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      showToast(tr('toastVideoOk'));
    } catch (err) {
      console.error(err);
      showToast(tr('toastVideoFail'));
    } finally {
      audio.stopAll();
      state.isExporting = false;
      state.isPlaying = prevPlaying;
      state.elapsed = prevElapsed;
      lastTimestamp = performance.now();
      el.btnExportVideo.disabled = false;
      el.exportVideoLabel.textContent = tr('exportVideo');
      el.exportOverlay.hidden = true;
    }
  }

  // === 全屏纯净模式 ===
  let hintTimer = null;
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const target = el.canvasFrame;
      if (target.requestFullscreen) {
        target.requestFullscreen().then(() => {
          el.fullscreenHint.classList.add('is-visible');
          clearTimeout(hintTimer);
          hintTimer = setTimeout(() => el.fullscreenHint.classList.remove('is-visible'), 2600);
          replay();
        }).catch(() => showToast(tr('toastFsBlocked')));
      }
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  // === 事件绑定 ===
  el.btnPlayPause.addEventListener('click', togglePlay);
  el.btnReplay.addEventListener('click', replay);
  el.canvas.addEventListener('click', togglePlay);
  el.canvas.addEventListener('dblclick', toggleFullscreen);

  el.timelineSlider.addEventListener('input', () => {
    const p = Number(el.timelineSlider.value) / 1000;
    state.elapsed = p * state.duration;
    state.isPlaying = false;
    audio.stopAll();
    renderFrame(p);
    updateTransportUI();
  });

  el.btnLang.addEventListener('click', () => {
    applyLang(currentLang === 'zh' ? 'en' : 'zh', true);
  });

  el.btnLoop.addEventListener('click', () => {
    state.loop = !state.loop;
    el.btnLoop.classList.toggle('is-active', state.loop);
    showToast(tr(state.loop ? 'toastLoopOn' : 'toastLoopOff'));
  });

  el.btnSound.addEventListener('click', () => {
    state.sound = !state.sound;
    el.btnSound.classList.toggle('is-active', state.sound);
    el.iconSoundOff.style.display = state.sound ? 'none' : 'block';
    el.iconSoundOn.style.display = state.sound ? 'block' : 'none';
    if (state.sound) {
      audio.ensure();
      showToast(tr('toastSoundOn'));
      replay();
    } else {
      audio.stopAll();
      showToast(tr('toastSoundOff'));
    }
  });

  el.btnFullscreen.addEventListener('click', toggleFullscreen);
  el.btnExportPng.addEventListener('click', exportPNG);
  el.btnExportVideo.addEventListener('click', exportVideo);

  // 文字实时更新
  const onTextChange = () => {
    state.leftText = el.inputLeft.value;
    state.rightText = el.inputRight.value;
    state.subtitleText = el.inputSubtitle.value;
    state.statusText = el.inputStatus.value;
    renderFrame(clamp(state.elapsed / state.duration, 0, 1));
  };
  [el.inputLeft, el.inputRight, el.inputSubtitle, el.inputStatus].forEach((inp) => {
    inp.addEventListener('input', onTextChange);
  });

  el.textPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip');
    if (!btn) return;
    state.leftText = btn.dataset.left;
    state.rightText = btn.dataset.right;
    state.subtitleText = btn.dataset.sub || '';
    state.statusText = btn.dataset.status || 'WORKING';
    el.inputLeft.value = state.leftText;
    el.inputRight.value = state.rightText;
    el.inputSubtitle.value = state.subtitleText;
    el.inputStatus.value = state.statusText;
    replay();
  });

  // 时长调节
  function setDuration(val, shouldReplay = false) {
    const rounded = Math.round(clamp(Number(val) || 3.0, 0.8, 15) * 10) / 10;
    state.duration = rounded;
    el.durationSlider.value = rounded;
    el.durationNumber.value = rounded;
    el.totalTime.textContent = `${rounded.toFixed(2)}s`;

    document.querySelectorAll('.mini-btn[data-duration]').forEach((b) => {
      b.classList.toggle('is-active', Math.abs(Number(b.dataset.duration) - rounded) < 0.05);
    });

    if (shouldReplay) replay();
    else if (state.elapsed > rounded) state.elapsed = rounded;
  }

  el.durationSlider.addEventListener('input', () => setDuration(el.durationSlider.value, false));
  el.durationSlider.addEventListener('change', () => replay());
  el.durationNumber.addEventListener('change', () => setDuration(el.durationNumber.value, true));
  document.querySelectorAll('.mini-btn[data-duration]').forEach((btn) => {
    btn.addEventListener('click', () => setDuration(btn.dataset.duration, true));
  });

  // 分段按钮
  function bindSegment(container, attr, onSelect) {
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      container.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      onSelect(btn.dataset[attr]);
    });
  }

  bindSegment(el.styleSegment, 'style', (val) => {
    state.style = val;
    el.statusFieldWrap.classList.toggle('is-disabled', val !== 'story');
    replay();
  });

  bindSegment(el.layoutSegment, 'layout', (val) => {
    state.layout = val;
    replay();
  });

  bindSegment(el.ratioSegment, 'ratio', (val) => {
    state.ratio = val;
    syncCanvasResolution();
    renderFrame(clamp(state.elapsed / state.duration, 0, 1));
  });

  // 开关
  el.chkSheen.addEventListener('change', () => { state.sheen = el.chkSheen.checked; });
  el.chkFadeOut.addEventListener('change', () => { state.fadeOut = el.chkFadeOut.checked; });
  el.chkBreathe.addEventListener('change', () => { state.breathe = el.chkBreathe.checked; });
  el.chkVignette.addEventListener('change', () => { state.vignette = el.chkVignette.checked; });

  // 配色
  function syncColorInputs() {
    el.colorBg.value = state.bgColor;
    el.colorLeft.value = state.leftColor;
    el.colorBadgeBg.value = state.badgeBgColor;
    el.colorBadgeText.value = state.badgeTextColor;
  }

  el.themeSwatches.addEventListener('click', (e) => {
    const btn = e.target.closest('.swatch');
    if (!btn) return;
    const t = THEMES[btn.dataset.theme];
    if (!t) return;
    el.themeSwatches.querySelectorAll('.swatch').forEach((s) => s.classList.remove('is-active'));
    btn.classList.add('is-active');
    state.bgColor = t.bg;
    state.leftColor = t.left;
    state.badgeBgColor = t.badgeBg;
    state.badgeTextColor = t.badgeText;
    syncColorInputs();
  });

  const bindColor = (input, key) => {
    input.addEventListener('input', () => {
      state[key] = input.value;
      el.themeSwatches.querySelectorAll('.swatch').forEach((s) => s.classList.remove('is-active'));
    });
  };
  bindColor(el.colorBg, 'bgColor');
  bindColor(el.colorLeft, 'leftColor');
  bindColor(el.colorBadgeBg, 'badgeBgColor');
  bindColor(el.colorBadgeText, 'badgeTextColor');

  // 外观滑块
  el.scaleSlider.addEventListener('input', () => {
    state.fontScale = Number(el.scaleSlider.value);
    el.scaleValue.textContent = `${state.fontScale}%`;
  });
  el.radiusSlider.addEventListener('input', () => {
    state.badgeRadiusPct = Number(el.radiusSlider.value);
    el.radiusValue.textContent = `${state.badgeRadiusPct}%`;
  });
  el.gapSlider.addEventListener('input', () => {
    state.gapScale = Number(el.gapSlider.value);
    el.gapValue.textContent = `${state.gapScale.toFixed(2).replace(/\.00$/, '.0')}×`;
  });

  // 键盘快捷键
  window.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    } else if (e.key === 'r' || e.key === 'R') {
      replay();
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  // 启动
  syncCanvasResolution();
  syncColorInputs();
  applyLang(currentLang, false);
  updateTransportUI();
  renderFrame(0);
  requestAnimationFrame(tick);
})();

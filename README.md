# Hub Intro Studio

<p align="center">
  <strong><a href="README.md">中文</a></strong> · <strong><a href="README_EN.md">English</a></strong>
</p>

<p align="center">
  <a href="https://bigsevenfox-hue.github.io/hub-logo-intro/"><img src="https://img.shields.io/badge/Live%20Demo-%E7%AB%8B%E5%8D%B3%E5%9C%A8%E7%BA%BF%E4%BD%93%E9%AA%8C-ff9200?style=flat-square&logo=github" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/Zero%20Dependency-HTML%20%2F%20CSS%20%2F%20JS-222222?style=flat-square" alt="Zero Dependency" />
  <img src="https://img.shields.io/badge/Export-PNG%20%7C%2060fps%20WebM-222222?style=flat-square" alt="Export" />
  <img src="https://img.shields.io/badge/Audio-Web%20Audio%20API-222222?style=flat-square" alt="Web Audio" />
  <img src="https://img.shields.io/badge/License-MIT-success?style=flat-square" alt="MIT License" />
</p>

纯前端、零依赖的经典黑橙徽章风格（经典 Hub 梗图/片头风格）**Logo 片头动画生成器与网页模板**。  
打开浏览器即可实时修改文字、动画时长、配色、画幅与鼓点音效，并支持一键导出 **PNG** 或 **60fps WebM 高清视频**。

> [!TIP]
> **无需下载或部署，点击即可直接在线使用：**  
> **[https://bigsevenfox-hue.github.io/hub-logo-intro/](https://bigsevenfox-hue.github.io/hub-logo-intro/)** （英文界面：[?lang=en](https://bigsevenfox-hue.github.io/hub-logo-intro/?lang=en)）
>
> English users: please check **[README_EN.md](README_EN.md)** for full English documentation.

![预览界面](assets/preview.png)

## 关键帧分镜（原片复刻模式）

![关键帧预览](assets/keyframes.png)

1. **状态灯闪烁（0% – 15.5%）**：圆点与状态词（如 `WORKING`）按节奏亮 / 灭 / 再亮并缩入屏幕框。
2. **笔记本展开 & 上传升起（15.5% – 36.5%）**：底座长条展开、屏幕轮廓拉起，内部升起实心圆与镂空向上箭头 ↑。
3. **变形播放按钮（36.5% – 41.5%）**：实心圆居中掏空，三角旋转过渡为播放键 ▶。
4. **鼠标指针飞入点击（41.5% – 55.5%）**：黑底橙边粗箭头指针从右下角飞入并触发按下回弹与轻波纹（同步合成点击音效）。
5. **Logo 揭示定格（55.5% – 100%）**：左侧主文字向右擦除揭示、副标题等宽拉散逐字斜切弹入、右侧圆角徽章从倾斜小尺寸带弹性过冲旋转回正定格。

## 功能特性

- **文字全自定义**：支持修改左侧主文字、右侧徽章文字、下方副标题（留空自动隐藏）与开场状态词，兼容中英文混排与尺寸自适应。
- **中英文界面**：顶栏内置 `中文 / EN` 一键切换（自动记忆并识别浏览器语言），支持 `?lang=en` 或 `?lang=zh` 直达指定语言。
- **时长按比例缩放**：支持 `0.8s ~ 15s`（滑块 / 精准数值输入 / 快捷档位），5 幕关键帧与合成音效自动等比伸缩。
- **4 套动画风格**：
  - `原片复刻`：完整 5 幕分镜动画
  - `经典弹入`：简洁文字 + 徽章弹性弹出
  - `撞击汇聚`：左右滑入碰撞回弹
  - `打字弹出`：逐字打字 + 闪烁光标 + 徽章弹出
- **画幅与排版**：支持 `16:9`（1920×1080）、`9:16`（1080×1920）、`1:1`（1080×1080）及横排 / 竖排切换。
- **外观定制**：内置 6 套配色主题及 4 项自定义取色器（背景 / 左字 / 徽章 / 右字），可微调字号缩放、徽章圆角、图文间距，以及高光扫过 / 结尾淡出 / 定格微呼吸 / 暗角氛围。
- **原生合成音效**：基于 Web Audio API 实时合成鼓点、踩镲、镲片与鼠标点击声，无需外部音频文件。
- **多种输出方式**：支持时间轴拖拽定位、全屏纯净录屏模式、导出当前帧 **PNG**、以及录制导出 **60fps WebM 视频**（开启音效时自动混入音轨）。

## 快速开始

### 本地直接使用

无需安装 Node.js 或任何构建工具：

1. 克隆或下载本仓库：
   ```bash
   git clone https://github.com/bigsevenfox-hue/hub-logo-intro.git
   ```
2. 直接用现代浏览器（推荐 Chrome / Edge）双击打开 `index.html` 即可。

### 在线部署（GitHub Pages）

本仓库为纯静态站点，上传至 GitHub 后：

1. 打开仓库 **Settings → Pages**
2. **Source** 选择 `Deploy from a branch`，分支选 `main`、目录选 `/ (root)`
3. 保存后即可通过 `https://bigsevenfox-hue.github.io/hub-logo-intro/` 在线访问。

## 快捷键

| 按键 | 功能 |
| --- | --- |
| `Space` | 播放 / 暂停 |
| `R` | 从头重播 |
| `F` | 进入 / 退出全屏纯净模式 |
| `ESC` | 退出全屏 |
| 双击画布 | 切换全屏纯净模式 |

## 目录结构

```text
hub-logo-intro/
├── index.html      # 页面结构、SEO 元信息与控制面板
├── style.css       # 暗黑工作台样式与响应式布局
├── app.js          # Canvas 渲染引擎、音效合成与 PNG/WebM 导出
├── assets/
│   ├── preview.png     # 主界面预览图
│   └── keyframes.png   # 关键帧分镜图
├── LICENSE         # MIT 许可证
├── README.md       # 中文说明
└── README_EN.md    # English Documentation
```

## 浏览器兼容性与说明

- 推荐使用新版 **Chrome** 或 **Edge**。
- 视频导出使用 `canvas.captureStream()` 与 `MediaRecorder`，不同浏览器对 `vp9/vp8` 编解码支持略有差异，脚本会自动选择可用格式导出 `.webm`。
- 如需转为 `.mp4`，可使用 `ffmpeg` 转换：
  ```bash
  ffmpeg -i input.webm -c:v libx264 -pix_fmt yuv420p -c:a aac output.mp4
  ```
- 音效默认静音以符合浏览器自动播放策略，点击播放条右侧的喇叭图标即可开启并同步重播。

## License

[MIT](LICENSE)

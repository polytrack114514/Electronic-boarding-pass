# Electronic-boarding-pass · 电子登机牌

一个纯前端的趣味网页项目：输入你的名字，1:1 复刻 NASA 官方模板，生成专属的登机牌并可下载为 PNG。目前包含四个页面：

- **JOURNEY TO TITAN**：Dragonfly（蜻蜓号）飞往土卫六的登机牌
- **SEND YOUR NAME WITH ARTEMIS II**：Artemis II 载人绕月任务的登机牌
- **SEND YOUR NAME WITH ARTEMIS I**：Artemis I 绕月任务的登机牌
- **SEND YOUR NAME WITH X-59**：X-59 安静超音速验证机的登机牌

> 本项目为同人致敬作品，与 NASA / JPL 无关联。表单只在浏览器本地生成登机牌，不会向任何服务器发送姓名或邮箱。

## 在线访问

- 项目主页：`https://polytrack114514.github.io/Electronic-boarding-pass/`
- 登机牌页（Dragonfly）：`https://polytrack114514.github.io/Electronic-boarding-pass/send-your-name-with-dragonfly/`
- 登机牌页（Artemis II）：`https://polytrack114514.github.io/Electronic-boarding-pass/send-your-name-with-Artemis-II/`
- 登机牌页（Artemis I）：`https://polytrack114514.github.io/Electronic-boarding-pass/send-your-name-with-Artemis-I/`
- 登机牌页（X-59）：`https://polytrack114514.github.io/Electronic-boarding-pass/send-your-name-with-x59/`

## 项目结构

```
.
├── index.html                          # 项目主页（深色卡片式导航）
├── favicon.svg / favicon.ico / apple-touch-icon.png   # 站点专属图标（深色底 + 橙色登机牌票券）
├── send-your-name-with-dragonfly/
│   └── index.html                      # Dragonfly 登机牌生成页
├── send-your-name-with-Artemis-II/
│   └── index.html                      # Artemis II 登机牌生成页
├── send-your-name-with-Artemis-I/
│   └── index.html                      # Artemis I 登机牌生成页
├── send-your-name-with-x59/
│   └── index.html                      # X-59 登机牌生成页
├── assets/
│   ├── pass-template.jpg               # Dragonfly 官方空白登机牌模板（原图，2.0MB）
│   ├── artemis-II-pass-template.png    # Artemis II 官方空白登机牌模板（NASA 官方 PDF 渲染，2592×1071，原图 2.3MB）
│   ├── artemis-I-pass-template.png     # Artemis I 官方空白登机牌模板（NASA 官方 PDF 渲染，2592×1071，原图 2.3MB）
│   ├── x59-pass-template.png           # X-59 官方空白登机牌模板（NASA 官方 PDF 渲染，2593×1002，原图 781KB）
│   ├── artemis-hero.jpg                # Artemis II 页 Hero 背景（Artemis I 夜间发射），兼作主页 Artemis II 卡片缩略图
│   ├── artemis-I-hero.jpg              # Artemis I 页 Hero 背景（Artemis I 夜间发射近景），兼作主页 Artemis I 卡片缩略图
│   ├── x59-hero.jpg                    # X-59 页 Hero 背景（X-59 在爱德华兹空军基地上空飞行），兼作主页 X-59 卡片缩略图
│   ├── hero-source.webp                # Dragonfly 页 Hero 区背景
│   ├── titan-scene.jpg                 # 土卫六场景图
│   ├── section2.jpg / section3.jpg / section4.jpg   # 内容分区配图
│   ├── nasa-logo.svg                   # 顶部 NASA 标识
│   ├── Inter-SemiBold.woff2            # 画布用字体（本地打包，不依赖 Google Fonts）
│   └── ...
└── README.md
```

## 功能特性

- **姓名表单**：名字 / 姓氏 / 邮箱必填校验，邮箱格式实时检查，提交按钮随校验状态高亮
- **登机牌生成**：Canvas 在官方模板上按官方样例实测版式绘制姓名
  - Dragonfly：Inter 600、50px、行高 1.1em、左起 x=408、首行基线 y=180，字号自动从 50px 递减，换行与行高自适应
  - Artemis II：名字 + 姓氏写在同一行（保持输入原样大小写），Inter 600 加轻微描边、44px、左起 x=444、基线 y=185，超宽时自动缩小字号
  - Artemis I：同上，按官方 PDF 模板版式左起 x=468、基线 y=192
  - X-59：按官方 PDF 的 AcroForm 字段矩形填写 7 个字段（名字 / 姓氏 / 出发地 / 起飞时间 / 飞行时长 / 计划航班 / 常旅客编号），Arial 字体，常旅客编号由姓名哈希固定生成
- **X-59 字段自定义**：表单内「自定义登机牌字段（可选）」折叠区可改出发地 / 起飞时间 / 飞行时长 / 计划航班 / 常旅客编号，留空则使用默认值（常旅客编号留空按姓名生成），超宽文字自动缩小字号以适配字段框
- **高清导出**：按 2x 导出 PNG，文件名含姓名（Dragonfly 2400×1000 / Artemis I、II 2592×1071 / X-59 2592×1001）
- **登机牌水印**：生成时自动叠加红色「非官方」圆形印章（NOT OFFICIAL / FAN MADE / 非官方 / 同人致敬，略微倾斜）与底部深色信息条（同人致敬 · 非 NASA 官方 · polytrack114514.github.io/Electronic-boarding-pass/），随 PNG 一起导出；印章位置已避开模板文字与生成内容
- **投稿计数动画**：横幅数字带缓动动画滚动到目标值
- **打印出场动画**：登机牌生成时，画布用 `clip-path` 从左到右揭示（1s），模拟打印出票；支持 `prefers-reduced-motion` 自动关闭
- **首次生成加速**：登机牌模板保持原始 PNG / JPG 原图（无损清晰度），用 `preload` + `fetchpriority="high"` 提前下载；Google Fonts 改为异步加载不再阻塞脚本执行；画布字体最多等待 250ms（超时先用回退字体绘制，字体就绪后自动重绘）
- **登机牌翻面**：点击登机牌或「翻面看小知识」按钮 3D 翻转，背面展示该任务的 3 条小知识，可翻回正面；支持键盘 Enter / 空格
- **倒计时组件**：Dragonfly 页横幅下方与主页顶部显示距离 NASA 官方登记截止（2027-01-15 美东时间，目标 `2027-01-16T04:59:59Z`）的天 / 时 / 分 / 秒倒计时，截止后自动切换为「已截止」
- **主页新增**：作者 B 站视频嵌入（`https://www.bilibili.com/video/BV1pjmTzaERm`）、「关于项目 / 更新日志」区块、顶部锚点导航
- **URL 预填**：`?name=名字` 自动填充表单并直接生成登机牌
- **中 / 英文切换**：主页与四个任务页右上角均有 `EN / 中文` 按钮，支持 `?lang=en` / `?lang=zh` 参数与 `localStorage` 记忆；除页面全部文案、标题、placeholder 外，登机牌水印（印章中心文字与底部信息条）也会随语言重绘
- **移动端适配**：900px 以下 Hero 区与图文分区纵向堆叠；600px 以下进一步收紧顶栏 / 横幅 / 表单 / Hero 标题（Artemis II 单行显示），输入框 16px 防 iOS 聚焦放大，登机牌可左右滑动查看细节并显示滑动提示，正文左对齐，按钮通栏显示；翻面时背面与登机牌同宽（720px）可随卡片一起滑动

## 本地运行

无需构建工具，直接用浏览器打开即可：

```bash
# 方式一：直接打开
open index.html

# 方式二：起一个本地静态服务器（推荐，避免部分浏览器的本地文件限制）
python3 -m http.server 8000
# 访问 http://localhost:8000/
```

## 部署

仓库已按 GitHub Pages 配置：推送到默认分支后，进入仓库 **Settings → Pages**，Source 选择 `Deploy from a branch`、分支选 `main` / `(root)` 即可发布。

## 技术说明

- 无框架、无构建步骤，HTML + CSS + 原生 JavaScript 单文件实现
- 页面 UI 字体通过 Google Fonts 加载（Inter / JetBrains Mono）；登机牌画布姓名使用本地打包的 `assets/Inter-SemiBold.woff2`，不依赖外网字体服务
- 提交时最多等字体 250ms，超时先用回退字体绘制，字体到位后自动重绘
- 模板图片未加载完成时会先绘制纯色兜底，避免空白画布
- 下载使用 `canvas.toDataURL('image/png')` 生成临时 `<a>` 触发，不依赖任何后端

## 许可与署名

NASA、Dragonfly、Artemis 标识及任务影像归美国国家航空航天局（NASA）所有，NASA 影像属公有领域。本页面不收集或上传任何个人信息。

# Waybox 详情页叙事与素材计划

对应 `waybox.html`。当前为精简版。页面中橙色 Placeholder 标签对应尚未提供的原图或视频。图示仅表示布局，不是用户测试结论。

## 01 / Waybox

首屏左侧为项目名、产品定位、简介和两列项目信息。右侧并排展示摄像头实时取景、Miles 首页和 Vlog 预览。窄屏先展示文字，再展示图片。

- Waybox 是品牌和手机 App。Miles 是车载硬件及内置 AI 助手。用户在车内与 Miles 交互。
- 我主导整个 App 的流程、UI、交互原型、Skills 配置和 Figma UI Kit。车内助手的对话设计由其他人负责。
- Dunes Creative / UI/UX Design Lead / Jul–Dec 2026。首轮完整设计与 UI Kit 已交付，开发与迭代进行中。甲方负责用户研究和可用性测试。

## 02 / Designing around the drive

Connect services（Skills）→ Talk to Miles on the road（车内对话手绘插画，Waybox/drive-miles.jpg）→ Revisit a drive（Memories）。中间是使用场景示意，车内对话不属于我的设计范围。首屏以 Home 为主，两侧为较小的取景与预览。

## 03 / Bringing AI vlogs to Home

甲方研究发现用户对 AI Vlog 有兴趣。定时生成因工程成本在上线前取消，甲方提出一键生成，我决定入口位置与交互。保留 Memories 和 Device Album 手动路径。没有证据表明用户找不到入口，不宣称转化增长。

- Before / After 对照手动选片与首页一键生成。右侧两组截图入屏后自动演示一次，可回放。左侧展开 Compare three Home layouts 看方案取舍。
- 三个方案切换。默认展示最新版 A1（Latest Memory 下的独立 Today’s vlog 卡片），左右结构 A2 和旧独立按钮 A3 暂用简图。取舍来自设计判断，待核对原稿。Highlights 查看方式仍可能变化。
- Designing the generation experience 用四步截图动画展示 Home、热点传输、生成中与完成。第三步同时显示 C2 和 C3b。B1 是未来可选的完整录屏。
- 展开 Notifications, low footage and retries 可看 B2、B3 和已有的失败重试弹层 C3c。
- One tap, still editable 并列 B4 AI Vlog 开场预览和自动滚动的编辑界面。AI 匹配音乐和风格，两条路径都可继续编辑。

**个人参与记录，仅供面试准备**　我在早期用 GPT 视频模型探索剪辑节奏。在以道路为主的相似镜头中，改变节奏对观感的改善有限。后续团队研究优秀 Vlog 和电影开场，重点探索开头的视觉吸引力。后续 Prompt 和开场研究由其他成员负责。没有保留不同版本的对比视频，首版不做实验对比，也不将这段探索说成已验证的设计依据。

## 04 / One UI kit for light and dark

一个 Dark mode 开关同时切换 Home、Memories、默认及加载态按钮、Toast 和日期设置弹层。只影响预览区。

## 05 / What I learned

定时生成取消后，需要持续与 PM 和工程师对齐需求及可行性。小团队难以逐一打磨状态，下次计划在每轮交付预留时间走查异常与空状态。明确区分经验和未来计划。结尾用 Next project 卡片链接至 eCornell。

## 后续可选

入口方案已在正文支持切换，不再额外增加 Explore design iterations。Explore motion studies 暂缓，等有可对照的缩略图动效、运动路径和光线原型再做。

## 12 月 21 日和 23 日的设计稿复核

- [12 月 23 日](https://www.figma.com/design/TptSEr2AdtFL7dsLcVuxAo/waybox-app?node-id=9875-26270) 已使用 9875:36459 应用内生成提示（vlog-available.png）和 9875:27283 首页待查看卡片（vlog-review-pending.png）。后者配合第四步完成弹层展示。B2 仍缺系统通知。
- 9875:34181 在 2 条素材时禁用，和已确认的低素材允许继续不符，不能用于 B3。9875:27228 是预览界面，不能作为 B4 成片。9875:26589 混合车内人物与沿途风景，可用于后续动效对比。
- [12 月 21 日](https://www.figma.com/design/TptSEr2AdtFL7dsLcVuxAo/waybox-app?node-id=9544-5808) 保留 9581:2929 九宫格和 9590:2941 十一格左上主图作为后续动效研究备选。9660:10471 含定时生成旧文案。两页均未找到匹配 A2 和 A3 的原稿。

## 页面占位清单

- [ ] A2 / Side by side。提供左右分栏的 Home 卡片截图或 Figma 节点，需能看到生成操作和查看素材入口。
- [ ] A3 / Button。提供独立生成按钮方案，保留按钮周边区域以说明位置。
- [ ] B2 / 素材充足时的手机通知。详见第二批。
- [x] B3 / 素材偏少时的质量提示。12 月 27 日更新为实际 Figma 弹层。
- [x] B4 / 五条 AI Vlog 开场示例，已展示；完整成片可后续补充。

## 分批交付清单

编号对应网页中的占位框。可以直接发 Figma 节点、原始截图、录屏或本地文件路径，不需要自行拼图、加手机壳或剪成完整广告片。建议图片用 PNG 或 WebP，完整手机界面可按 2× 导出，视频用 MP4 或 MOV。尺寸是建议，原稿也可用。请使用可公开的示例素材，隐去真实地址、联系人、日历事件和车牌。

### 第一批 / 新 Home 与等待体验

来源为 [Waybox UI Final](https://www.figma.com/design/uL1ALml8F7R0PCttfgFRBU/?node-id=7259-7192)。以下图片保存在 Waybox/。本地排版修正没有改动 Figma 原稿。

- [x] 手动选片 / 10305:17066 → vlog-clip-picker.png。
- [x] **A1 / C3a** / 12708:30190、12708:30231 → vlog-home-start.png。移除旧定时文案，保留 Generate now 与 12 highlights。首页底部仍是旧版 Marketplace 导航，后续可换最终 Home。
- [ ] **C1** / 12708:31738 → vlog-connect.png。已将连接弹层叠在 A1 上。还缺传输中的进度截图或录屏。
- [ ] **C2** / 12708:31463 → vlog-creating.png。已放静帧，待换成最终 HTML 原型或 8–15 秒无声循环录屏，保留缩略图与时间提示，去掉调参面板。
- [x] **C3b** / 12708:31488 → vlog-home-progress.png，首页显示预计剩余时间。
- [x] **C3c** / 12708:33041、12708:33068–33070 → vlog-failed.png。保留生成页背景和原操作，重新排开重叠的标题与正文。
- [x] **C3d** / 12708:29769 → vlog-ready.png，完成后直接 Watch vlog。

### 第二批 / 生成条件

- [ ] **B2** / 第 03 节手机通知。素材够了，邀请用户开始生成。提供锁屏或通知横幅，保留 App 名称、标题和正文。不要用“成片已生成”的通知替代。
- [x] **B3** / 第 03 节素材偏少。12966:101811 已替换占位，展示 Generate anyway 与 Cancel。零素材时禁用生成，不需要额外交图。

### 第三批 / 完整演示与真实成片

- [x] **B4** / 第 03 节 One tap, still editable。已收到五条 Vlog 开场（D01、C01、E74、E62、E11），使用单播放器切换，明确标注为开场示例，而非完整成片。完整成片可后续按需补充。

- [ ] **B1** / 第 03 节主视频。建议 25–35 秒，横版 16:9，原始竖屏录屏也可以。可分段交付，尽量用同一趟行程。
  - [ ] 车内或路上拍到的原片，约 2–4 秒。
  - [ ] B2 通知、打开 Home、点击生成，可复用 A1 和 B2。
  - [ ] 连接设备、传输结束、进入生成，复用 C1 和 C2，剪辑时标明等待时间缩短。
  - [ ] 从 C3d 点击观看，直接进入预览。可截取 B4 中能认出原始镜头的一段。
  - [ ] 展示生成完成后自动保存到 Memories，或分享操作（如有）。

### 已有素材与可选替换

首屏、概览、编辑和主题对照均从同一文件的 UI Final 重新导出。原有组件组和新增独立组件来自文件内的 [UI Kit](https://www.figma.com/design/uL1ALml8F7R0PCttfgFRBU/?node-id=9002-1128)。图片保存在 Waybox/ui-final/，编辑长图可点击打开。Vlog 流程的素材和局部排版修正见第一批。

| 文件 | Figma 节点 |
| --- | --- |
| install-live-view.png | 12549:29257 |
| home-light.png | 10348:13519 |
| vlog-new-version.png | 10305:16686 |
| skills.png | 7259:7420 |
| private-zone-onboarding.png | 7259:7358 |
| memory-home.png | 10305:14135 |
| vlog-editor.png | 10305:16365 |
| vlog-regeneration-failed.png | 10305:16663 |
| home-dark.png | 11325:21833 |
| kit-buttons.png | 9003:1164 |
| kit-toast.png | 9564:1686 |
| kit-bottom-sheet.png | 9074:1452 |
| memory-dark.png | 10989:40140 |
| button-light.png / button-dark.png | 9003:1140 / 10072:2188 |
| button-loading-light.png / button-loading-dark.png | 10224:11909 / 10224:11914 |
| toast-light.png / toast-dark.png | 9569:1742 / 10138:2662 |
| sheet-light.png / sheet-dark.png | 9074:1423 / 10138:2619 |

- [ ] 可选更新。Miles 实物或车内安装横图。当前 Memories 和部分 Home 仍带 Marketplace 导航，等最终稿更新后再替换。
- 后续 Explore design iterations 与 Explore motion studies 暂不收素材。

### 已确认的产品细节

- Skills 权限配置和 Google Maps 连接失败后切换 Apple Maps 的设计仍有效。
- Home 目前采用上下布局。生成失败与完成均使用 Bottom Sheet。
- 没有 Highlights 时禁止生成，素材偏少但非零时提醒后仍可继续。
- 热点仅用于传输。生成完毕可直接观看，按钮英文以 C3d 最终设计稿为准。
- B4 已展示五条 Vlog 开场示例；B1 暂用静帧自动切换。


## 12 月 27 日 / 当前素材版本

来源：[最新版 Waybox](https://www.figma.com/design/uL1ALml8F7R0PCttfgFRBU/waybox-app--UI-kit-building-?node-id=12966-72325)。页面使用 `Waybox/ui-1227/` 下的导出文件；之前的记录保留为历史。Home 的生成入口改为 Latest Memory 下的 Today’s vlog 卡片（不再展示旧的 Highlights 按钮）；完成弹层写明 Saved to Memories，Home 展示带 New 标识的 Vlog。保留手动选片及编辑路径。热点连接图使用原始连接弹层与最新 Home 背景在网页中叠放，原稿完整帧存在内容重叠，不直接展示。

| 页面素材 | 最新 Figma 节点 |
| --- | --- |
| install-live-view.png | 12966:115627 |
| home-cover.png | 12966:99344 |
| home-light.png / home-dark.png | 12966:98254 / 12966:105348 |
| vlog-preview.png | 12966:118796 |
| skill-maps.png（Connect services） | 12966:79947 |
| memory-home.png / memory-dark.png | 12966:84564 / 12966:86161 |
| vlog-clip-picker.png | 12966:84823 |
| vlog-home-start.png / vlog-start-card.png | 12966:117870 / 12966:99389 |
| vlog-connect-sheet.png | 12966:100477 |
| vlog-creating.png | 12966:100202 |
| vlog-home-progress.png | 12966:100227 |
| vlog-ready.png / vlog-saved-card.png | 12966:118619 / 12966:118848 |
| vlog-available.png | 12966:99638 |
| vlog-quality-warning.png | 12966:101811 |
| vlog-failed-sheet.png | 12966:101787 |
| vlog-editor.png | 12966:85324 |

UI kit 独立组件仍来自同文件 UI Kit 节点，已重新导出上述 Light/Dark 按钮、加载态、Toast 与日期设置页面。旧版素材不删除，以便回溯。额外导出的 skills.png、skills-installed.png 与 vlog-connect.png 暂仅保存在素材目录，不增加正文长度。

### 当前仍待补充

- [ ] A2、A3：历史入口方案原稿（最新设计页主要是封面变化，不是原始布局方案）。
- [ ] B2：手机系统通知；现有应用内 Toast 已更新。
- [x] B4：已加入五条 AI Vlog 开场；完整成片可作为后续可选素材。
- [ ] B1（可选）：完整操作录屏；C1 传输中进度以及 C2 最终生成动画仍没有独立视频。

### 12 月 28 日 / Before / After 动效和清晰度

- 页面展示素材重新按 1.5× 从 Figma 导出，存放于 `Waybox/ui-1227-1.5x/`。原始版本保留；设计文件未改动。完整手机页面为 660×1320。
- Before 演示依次展示 Memories、Vlog 预览、编辑、选片 Bottom Sheet、六条素材已选、回到编辑后滚动到 Regenerate，以及生成中。选中页来自 12966:85427。After 从 Home 的 Today’s vlog 卡片直接进入同一生成状态；已连接设备时无需额外热点连接步骤。
- 两边仅使用正常页面滑入、Bottom Sheet 升降、选片状态变化与页面内滚动，不使用缩放、圈注或额外叠加说明。入屏播放一次，可 Replay；尊重减少动态效果偏好。此处是基于现有 Figma 截图的操作流程演示，不是实际 App 录屏。

### 12 月 28 日 / AI Vlog 开场素材

- 五条用户提供的原始 MP4（D01、C01 (1)、E74、E62、E11 (1)），均为 768×432、16:9，共约 7 MB，保存在 `Waybox/vlog-openings/`。D01、E74、E62、E11 为 5 秒，C01 为 20 秒。
- B4 占位已替换为单个视频播放器；在用户进入可视区域后默认静音播放，可手动切换，离开可视范围暂停，只加载当前视频。与原编辑界面对照，不额外增加分区。未将开场示例描述为完整成片。

### 12 月 28 日 / 手动生成录屏

- Before 已换成真实 Figma prototype 录屏 `Waybox/flows/manual-vlog.mp4`（27.3 秒、876×1768、60 fps、H.264、无声、约 3.1 MB）。原始 46.93 秒 MOV 保留在桌面；剪去开头等待、部分生成等待及结尾停留，保留 Device Album、选片、音乐与风格、生成、Keep this version 与 Day Report。
- 路径文字按实录改为 Device Album → Pick clips → Generate。入屏自动播放，离屏暂停；Play / Pause 和 Replay 控制比较，After 暂保留截图演示，待下一条实录替换。
- [x] Before 手动生成录屏
- [x] After 首页一键生成录屏
- [ ] 下次导出时统一 Device Album 与 Day Report 的示例日期（目前相册为 8 月 19/21 日，Vlog 为 Aug 2）。

### 12 月 28 日 / 一键生成录屏

- After 已换成真实 Figma prototype 录屏 `Waybox/flows/quick-vlog.mp4`（11.1 秒、876×1768、60 fps、H.264、无声、约 0.96 MB）。原始约 26 秒 MOV 保留在桌面。
- 保留 Home 的 Today’s vlog、Generate now、生成动画、Keep this version 与 Aug 2 Day Report；去掉开头 Figma 提示框和多余等待。
- Before 与 After 同时开始播放，After 先结束后停留在 Day Report，直到 Before 完成才一同重播；离屏暂停，支持 Play / Pause、Replay，尊重减少动态效果偏好。不叠加标注、缩放或手机框。
- 文案改为 Home 上独立的 Today’s vlog 卡片，不再描述其位于 Latest Memory 下方。原始素材与 Figma 设计文件均未改动。

### 12 月 28 日 / Before 录屏替换

- 使用 2:11:30 PM 的新版录屏（原始文件已重命名为桌面 `before.mov`）直接替换 `Waybox/flows/manual-vlog.mp4` 和对应封面。保留全部视频画面，仅移除音轨并压缩为网页用 H.264 MP4（29.4 秒、876×1768、60 fps、约 3 MB）。
- After 和双视频同步播放逻辑保持不变。

### 12 月 28 日 / 连贯性优先的录屏修剪（当前版本）

- 从桌面原始 `before.mov`（29.4 秒视频轨）和 `after.mov`（25.1 秒视频轨）重新剪辑，不沿用此前的中段硬切。保留所有操作及正常 slide / dissolve 转场；检查关键转场，未发现需要单独删除的明确异常闪屏。
- Before：选片区间轻微提速 1.10×，生成等待区间 1.12×，其他动作和转场保持原速。导出 `manual-vlog.mp4`，27.9 秒，约 2.9 MB。
- After：仅修剪开头录屏提示和无操作停留、末尾无操作停留，生成等待区间 1.12×，其他动作与转场原速。导出 `quick-vlog.mp4`，19.6 秒，约 1.4 MB。
- 两条 MP4 均为 876×1768、60 fps、H.264、无音轨，封面同步更新。Before / After 同步开始、After 完成后保持结果页的播放逻辑不变。原始 MOV 保留。

### 12 月 28 日 / 统一手机机身

- 从 Waybox Figma 的 iphone section（10134:23566）选择宽度 440 的 iPhone 18 Pro Max（10134:23570，黑色）原始透明机身图，存放于 `Waybox/mockups/iphone-18-pro-max.png`（1470×3000）。
- 14 个完整 App 界面预览使用同一机身：首屏三张、驾驶旅程两张、Before/After 两段录屏、生成体验四张、编辑器以及 Light/Dark 两张。保留 440×880 App 画面比例，用 440×956 机身的剩余高度作为顶底安全区，避免灵动岛遮挡 UI。
- 局部组件、Bottom Sheet 特写、线图、横屏 Vlog 示例保持原样。手机框使用页面叠层，不改动原始图片和视频文件；滚动与录屏播放逻辑不变。已检查移动端布局、视频和暗色切换。

### 12 月 28 日 / 视频内控制与全屏机身（当前版本）

- Before/After 的共同 Play / Pause / Replay 改为每部手机内悬停或聚焦显示的控制条，触屏设备可直接使用；拖动任一进度条暂停并同步定位两段视频（After 超过时长时停留结果页）。原有同步自动播放与离屏暂停保留。
- 视频裁去录屏的上缘 4 px 与下缘 8 px 黑线，保留 876×1756 有效画面；上下用对应画面边缘颜色延伸，以 876×1904、60 fps 的无声 MP4 填满机身屏幕，时长仍为 27.9 秒与 19.6 秒。录屏源文件和剪辑节奏不变。
- 完整图片的安全区按实际底色匹配；长截图的安全区随内容一起滚动，不再固定覆盖顶部。动态视频没有固定白色条，不改动手机框的比例和播放流程。

### 12 月 28 日 / Style 迭代说明与灵动岛背景

- 在 One tap, still editable 下仅补充一句：Vlog styles are still being explored. The editor shows an earlier set of style options. 不把尚未定稿的风格选项作为最终交付结果。
- 顶部安全区改成原画面顶部的模糊取样，不再采用拉伸像素。静态页面保留极轻微的 #f1f1f1 渐变，暗色模式使用原始暗色取样；安全区跟着长页面滚动。两段视频使用逐帧原始图像取样模糊，保持原画面比例、播放时长和操作节奏。
- UI kit 的 Light/Dark Home 展示允许滚动长页面；两张新附件暂时未能读取本地原图，保留旧素材，等待本地文件后替换。

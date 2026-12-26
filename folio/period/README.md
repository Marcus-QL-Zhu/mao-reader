# 篇首互动的编写与核查

[回木刻版](../README.md)　·　[读图索引](../读图索引.md)　·　[全书逐篇导览](../../review/history/index.html)

## 从原文找到动作

先确定发言的日子、受话人和当时能看到的材料，再定要让读者做什么。把纸面上的差别放到可以查对的位置。几种常见的例子如下。

| 篇目 | 当时的限制 | 读者能改变什么 | 依据 |
| --- | --- | --- | --- |
| 一卷第十篇 | 粮要出村，盐布要进村，两头各要经手人 | 试换两笔货的经手人 | [第一卷](volume1.ts) 的 `route` |
| 二卷第十二篇 | 同一个省名未必能说明两城的驻军受谁指挥 | 在同一幅图换月份、换标记含义 | [第二卷](volume2.ts) 的 `survey` |
| 三卷第七篇 | 站在城门下和隔街读标语，认字的难处不同 | 换远近、辨笔画、改写 | [第三卷](volume3.ts) 的 `wall` |
| 四卷第六十三篇 | 四月声明不能预知七月的事 | 先对四月双方的说法，另开七月编注 | [第四卷](volume4.ts) 的 `riverLog` |

金额、收成或经手人数若为算例，在记录里设 `model: true`，并在文案里交代假设。原文中的评论要保留说话人。把编注追记、后人整理与当时的材料分开。换语种时一并核对主体、数量、日期和语气。题材引言也要同首个操作相合。

## 文稿与出处

- 四个 `volume*.ts` 按原书编号索引。篇号从一开始，例如 `v2-37`。程序内段号从零开始，屏幕上显示的 § 比它大一。
- [format.ts](format.ts) 定义 `Setup` 和各类操作的字段。每条 `Line` 依次写中文、英文、日文，用两个竖线隔开。交互区的 `title` 与 `prompt` 分别是题签和操作前能读到的处境。
- [studies.ts](../studies.ts) 将这 127 篇同原有的 10 篇合编。默认从 [annotations.ts](../annotations.ts) 取得篇前对读的两处依据。`more` 追加本篇引文，`only` 改用指定的本篇引文。`compare` 指定对读的别篇，`externals` 补入更多跨篇引文。附一小段能在底本原位找到的中文，防止换段后链接悄悄错位。
- `references` 只放联网查证的史料网址和三语题签。书内的引文、图和互动均可离线使用。跨篇链接保留出发按钮的位置。浏览器后退或点书页下方的“回互动”可回去。
- 三语逐篇导览由 [make-history.mjs](../make-history.mjs) 读取实际篇目生成。旧的 [plans.json](../../review/history/plans.json) 保留拟稿和题签沿革，读者见到的是书里的内容。九个题材及推荐起点由 [themes.ts](../themes.ts) 维护。
- 图上的地名与标记需按当时的来源定位。地图范围和缺资料的地方在图内注明。[theatres.json](theatres.json) 只存陆地与湖泊轮廓。重做时可用 [war_theatres.py](../../scripts/war_theatres.py) 和项目缓存的 Natural Earth 数据。

## 操作与存档

[Workshop.tsx](Workshop.tsx) 按 `board.kind` 选组件。[Dials.tsx](Dials.tsx) 的 `useDial` 用篇号和字段序号取值，切换语言不改这个键。新增字段须同时更新 `ranges` 的上界。已有字段的次序和各取值含义关系到旧存档。分页核对的记录在换页前保存当前页的选择，翻回去还能找到。

修改后先在项目根目录执行 `npm.cmd run build:woodcut`，再执行 `npm.cmd run check:woodcut -- --index --render`。这会检查正文定位、状态组合、译文、图内标签、文稿覆盖和构建结果，并更新三语导览。只试某一卷某种语言可运行 `python -X utf8 checks/period_verify.py v2 ja`。完整检查与画面归档见[运行与复核](../README.md#运行与复核)。

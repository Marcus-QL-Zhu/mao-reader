# 落笔之前 · 第二版制作与测试

当前木刻版的入口、三语互动、离线构建与验证见[木刻版说明](folio/README.md)和[逐篇编写说明](folio/period/README.md)。下文保留早期版本的制作记录。

[阅读指南](README.md)　·　[三语资料索引](SOURCES.md)　·　[本轮验收记录](review/修正与验收.md)

## 交付目录

| 用途 | 路径及说明 |
| --- | --- |
| 离线阅读 | `落笔之前.html` 内嵌字体、图、文、地图数据、脚本和署名，直接用浏览器打开 |
| 静态网站 | `before-the-ink-web.zip` 的根目录有 index.html，65 个文件。解压后通过 HTTP 或 HTTPS 访问。可以放在子目录，保持相对路径 |
| 运行资源 | `public/texts` 含目录和十二份分卷文本，`public/art` 含 21 对 WebP，`public/fonts` 含两套字体子集及许可 |
| 核心代码 | `src` 内是 React、TypeScript、SVG 与 Three.js，使用 Vite 构建 |
| 编辑资料 | `artwork` 保存插画原稿和生成记录，`review` 保存代理意见及复测证据，`preview/current` 是当前版实机截图 |
| 旧版 | `archive/v1` 保留先前离线文件、静态包和源码快照。早期审查对应旧版 |

### 地址

在部署根地址后拼接下列字符串。问号指定语言，井号指定画面。数据中的段、幕、专题页从 0 开始，文库卷号和篇号从 1 开始。阅读界面的 ¶ 计数从 1 开始，含标题、题解和编注。修改底本次序会使已有书签和引文失效。

| 地址 | 进入位置 |
| --- | --- |
| `?lang=zh#thread/lease/table` | 灯下谈租 |
| `?lang=zh#village` | 选择赶集家庭 |
| `?lang=zh#atlas/jun26/tang` | 北伐前的唐生智部 |
| `?lang=ja#atlas/may38/junction` | 徐州，五月 |
| `?lang=en#dispatch/1949` | 白皮书相关材料 |
| `?lang=ja#crossing/2` | 译文对读台 |
| `?lang=zh#read/v1-02/40` | 第一卷第二篇，第 41 块 |
| `?lang=zh#thread/verdict` | 个人报样与原文 |

## 构建

实测环境为 Windows、Node.js 24.15.0、Python 3.11.9 和 Edge。在根目录运行 PowerShell。第一次安装依赖用 `npm.cmd ci`，已有本项目依赖时可直接打包。版本由 `package-lock.json` 固定。

```powershell
npm.cmd run check
npm.cmd run package
```

- `check` 运行 Python 数据审计、TypeScript 类型检查、规则测试及资料索引一致性检查。构建不运行翻译模型，使用已有 public 资源。
- `package` 包含检查、Vite 构建、离线内嵌与静态包逐文件比对。网页在用户选择进村且设备支持 WebGL 2 后加载三维模块。离线版另在内存中合并该模块，无需文件系统跨模块请求。
- `scripts/package.py` 只接收静态文件。它核对插画和缩略图配对、字体、文本、压缩包文件清单及内容，通过后才替换目标 ZIP。不会把笔记、测试数据、缓存、原始 ZIP 或生成工具放进网站。
- 开发用 `npm.cmd run dev`，预览用 `npm.cmd run preview`。均只绑定本机回环地址。按 Ctrl+C 退出。
- `scripts/audit.py` 会在原始 ZIP 存在时比对所附中文底本。检查涵盖逐段文字、顺序、来源地址、段数、注号、主要引文和资源签名。语义和史实需要编辑另行核实。

## 浏览器验收

在已安装 Microsoft Edge 的环境中运行。Playwright 使用独立测试上下文，测试不接触个人浏览器配置。离线检查禁止页面联网。网站检查从待交付 ZIP 解压到临时目录，临时服务只允许访问回环地址下的指定子路径，结束后退出。

```powershell
python -m pip install playwright
python -X utf8 checks/release.py
python -X utf8 checks/preview.py
python -X utf8 checks/gallery.py
```

单测某项可运行 `python -X utf8 checks/release.py atlas_reader`。九组脚本与覆盖范围见[验收单](review/修正与验收.md)。每组成功后生成独立 JSON，内含两个交付文件的 SHA-256、耗时、退出状态和日志。预览脚本使用对应版本的截图。局部排查示例为 `python -X utf8 checks/look.py ja 1440x900 read/v2-05/24 --paired`。重跑后请重新交叉检查截图与链接。

## 修改内容

| 目标 | 代码位置 |
| --- | --- |
| 18 站行程与 10 个抉择 | `Journey.tsx`、`testimony.ts`、`Thread.tsx` |
| 租帖、修塘、布币、土地法 | `bargain.ts`、`LeaseTable.tsx`、`hearing.ts`、`HearingDesk.tsx`、`CaseWork.tsx` |
| 家庭收支、行程复算与场景 | `life.ts`、`villageText.ts`、`Village.tsx`、`VillageReview.tsx` |
| 三维走访与角色 | `walk.ts`、`hamlet.ts`、`actors.ts`。三维和平面共用家庭账和决策规则 |
| 时局地图 | `epochs.ts` 控制时点、角色、配色、轮廓、出处及时间对应。底图在 `physical.json`，`Chart.tsx` 绘图，`Atlas.tsx` 负责筛选和对照 |
| 六篇重点阅读 | `lessons.ts`、`Scene.tsx`、`StoryDesk.tsx`、`household.ts` 和 `records.ts` |
| 跨海专题与外交材料 | `Crossing.tsx`、`TranslationDesk.tsx`、`Dispatch.tsx` |
| 逐篇问题、词解与注释 | `questions.ts`、`context.ts`、`references.ts` |
| 段旁现场与返回 | `marks.ts`、`Margin.tsx`、`wayback.ts`、`Extract.tsx` 和 `Reader.tsx` |
| 手记、报样与存储 | `Journal.tsx`、`Evidence.tsx`、`Editorial.tsx`、`editorial.css`、`book.ts` |
| 导航、参考资料和三语文案入口 | `edition.ts`。每组按中文、英文、日文排列，用竖线分隔 |

编辑资料时先改 `src/edition.ts`，有新条目时也要在 `scripts/sources.mjs` 归类。更新时间、地点、篇目或外链后运行 `node scripts/sources.mjs` 生成三语索引。英日篇名在 `scripts/titles.txt`，整段校订在 `scripts/passages.txt`，分片修订在 `scripts/revisions.txt`，整段稿优先。数量级规则在 `scripts/numerals.py`。直接改导出 JSON 会在重建时被覆盖。

## 可选的数据重建

以下过程仅供维护底本、翻译和素材时使用。`.cache/` 含本地模型、分片译稿、字体及地理参考等工作文件。它和 `node_modules/` 都没有打入交付文件。完整重建译稿前请保留 `.cache/draft.jsonl`，重新推理的文字可能不同。

已具备本次工作缓存和所附底本时，可用以下命令重建。重新组装译文依赖 requests 和 OpenCC 字表。更新字体子集需要 fonttools、brotli 及 `.cache/SC.ttf` 和 `.cache/JP.ttf`。

```powershell
python -m pip install requests fonttools brotli pillow
python -m pip install --target .cache/pydeps opencc-python-reimplemented
python -X utf8 scripts/corpus.py
python -X utf8 scripts/edition.py --final
python -X utf8 scripts/fonts.py
node scripts/sources.mjs
npm.cmd run package
```

从头获取输入时，`scripts/get_model.py` 下载并校验固定版本的 Qwen3-4B-Instruct-2507 Q5_K_M。翻译脚本需要 PATH 中有支持对应设备的 llama-server。用 `python -X utf8 scripts/translation.py --state` 检查进度。实际翻译用 `--device` 和 `--slots` 选择本机可用的设备及并行度，默认的 Vulkan1 只适用于具有该设备的环境。脚本使用本机回环地址，总计 12,614 个英日分片。首次生成后检查 `.cache/flags.json` 和 `.cache/ref-review.json`，逐项核实可疑内容。若重新推理，旧稿的校订记录也需重新核对。

字体缺失时，`python -X utf8 scripts/fonts.py --download` 下载并校验字体。另运行不带参数的字体脚本生成子集。自然地理参考可用 Shapely 2 和 `python -X utf8 scripts/geography.py` 重建。输入为 `.cache/geography/` 下的 `land.geojson`、`lakes.geojson` 和 `rivers_lake_centerlines.geojson`，来自 Natural Earth 1∶5000 万数据。使用已有 `src/physical.json` 构建时无需这些文件。图像原稿和生成记录见 [artwork/Prompts.md](artwork/Prompts.md)。

静态站点无用户账户或同步服务，进度、笔记和场景状态以 `before-the-ink.v1` 为键保存在浏览器中。HTTP 站点与本地文件的存储相互独立。JSON 备份包含批注、现场记录和阅读位置，导入上限为 16 MiB。

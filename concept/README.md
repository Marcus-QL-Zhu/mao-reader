# 换肩

独立的艺术与技术试镜。直接打开根目录的《换肩·美术与技术提案.html》。不需要启动服务器。右上角“看制作拆解”会进入同一页的制作手记、三张场面调度示意和技术取舍。

- 横向拖动帘布。拖到右边放开后继续放映。点下方的镜头名可以停在固定画面。
- “看网格”用于检查布面。拖到哪里就停在哪里。点“看套色”恢复木刻材质。
- 声音默认关闭。右下角的扬声器控制合成声场。原文阶段可切中文底本、本镜的英文试译和日文试译。
- 画面静止时不会持续重算帘布。没有 WebGL 2 的环境用静帧演示。测试只覆盖 Edge 离线模式和若干视口尺寸。

## 文件

- `treatment.html` 和 `print.css` 保存排版、分镜、示意图与制作说明。
- `curtain.ts` 控制布面位置、法线与着色。采用手势驱动的数学曲面，未制作布料物理碰撞。
- `film.ts` 处理交互、切镜和文本定位。`score.ts` 合成音效。
- `plates/Prompts.md` 记录内置 imagegen 的两次生成提示词。原画为创作，不作档案证据。
- `build.mjs` 读取本地《湖南农民运动考察报告》第 76 个文本块，并将中文底本、两种试译、素材、脚本、依赖许可和字体打入离线网页。

## 本地复现

在项目根目录使用已有依赖运行以下命令。检查脚本使用 Python Playwright 和独立的 Edge 配置。

```powershell
node_modules\.bin\tsc.cmd -p concept\tsconfig.json
node concept/build.mjs
python -X utf8 checks/print_proof.py verify
python -X utf8 checks/print_proof.py
```

这些命令不构建或替换全书阅读器及《一张租帖》样章。

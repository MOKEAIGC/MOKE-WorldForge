# MOKE-WorldForge

**简体中文**　·　[English](README.en.md)

**MOKE ORIGINAL SKILL / 3.0　·　概念设计与视觉开发**

[下载中文版](https://github.com/MOKEAIGC/MOKE-WorldForge/releases/download/v3.0/MOKE-ORIGINAL-SKILL-3.0-ZH.zip)　·　[English edition](https://github.com/MOKEAIGC/MOKE-WorldForge/releases/download/v3.0/MOKE-ORIGINAL-SKILL-3.0-EN.zip)　·　[65 套风格图录](https://mokeaigc.github.io/MOKE-WorldForge/styles/)　·　[世界观展示](https://mokeaigc.github.io/MOKE-WorldForge/)　·　[四张设定图与提示词](https://mokeaigc.github.io/MOKE-WorldForge/studies.html)　·　[核心规则](moke-original-skill-3-0/SKILL.md)　·　[发布记录](https://github.com/MOKEAIGC/MOKE-WorldForge/releases)

**《渡口来信》**　[下载离线图录（ZIP，约 110 MB）](https://github.com/MOKEAIGC/MOKE-WorldForge/releases/download/v3.0/MOKE-WorldForge-65-Styles.zip)，包含 65 张 PNG 原图、中文创作说明和英文生成提示词。

> 仙人用缩地术省下百里路，忘川就宽出百里水。住在江上的人，怎么回家？

[![山河有白 · 一人一江。点击进入交互世界观](docs/images/animation/01.jpeg)](https://mokeaigc.github.io/MOKE-WorldForge/)

MOKE-WorldForge 收录了一套面向动画、电影、游戏和插画前期创作的 Skill。输入一句灵感、一份草案、一段戏或几张参考图，可以从世界规则推到人物怎样生活，再落到一栋建筑、一件衣服、一个动作或一束光。

以《山河有白》为例，渡口离岸越来越远，渡船逐渐连成村镇。测绘师得年年重画河岸，随身带一只绳轮。设计师于是有了三个具体问题。船上哪里能开学堂？卷好的地图怎样背才不妨碍放绳？画面里哪一处能让人看出水下曾有路？

这几类问题可以分别做，也能沿用同一份设定继续深入。下方示例使用 Midjourney 生成，保留原图色彩。点击图片可查看大图。

**快速导航**　[安装与第一次使用](#start) · [八类设计任务](#design) · [风格库与参考图](#styles) · [提示词与 MJ 参数](#prompts) · [MOKEAIGC MCP](#mcp) · [交互网页](#web) · [文件与版本](#files)

<a id="start"></a>

## 安装与第一次使用

两版共用 A–H 设计方法和 01–65 风格编号。语言版本决定默认说明语言和内置网页的界面语言。提示词可以指定中文、英文或中英对照。已有图文和示例网站保留原有语言。

1. 下载 [中文安装包](https://github.com/MOKEAIGC/MOKE-WorldForge/releases/download/v3.0/MOKE-ORIGINAL-SKILL-3.0-ZH.zip) 或 [英文安装包](https://github.com/MOKEAIGC/MOKE-WorldForge/releases/download/v3.0/MOKE-ORIGINAL-SKILL-3.0-EN.zip)，将解压得到的完整 Skill 文件夹放进支持 `SKILL.md` 的助手所用的技能目录。若助手支持导入技能包，也可以直接导入。
2. 在助手中选择该 Skill。支持 `$` 调用的客户端可用下方示例。仓库名是 `MOKE-WorldForge`，中文版调用名为 `$moke-original-skill-3-0`，英文版为 `$moke-original-skill-3-0-en`。两版可同时安装。
3. 说明已经确定的事实、想研究的变化和要收到的成果。任务明确时可以直接开工，无需先选模式或画风。

```text
$moke-original-skill-3-0
忘川每年都在变宽，船民已经三代没有靠岸。
设计一家开在渡船上的学堂。下雨时甲板要继续通行。
给我一张空间布局说明和一条中英画面提示词，先不出图。
```

**第一次迭代**可以接着说「保留通道和舱门方向，只改课桌。让孩子们在收桌后能把教室变成货舱。」这样就能把讨论集中在桌腿如何折起、桌面收在哪里、甲板上会留下什么磨痕。

| 你手上的材料 | 如何交给 Skill | 可以先拿到什么 |
| --- | --- | --- |
| 一句灵感 | 指出最想看见的后果 | 一处空间、一种行为、一个值得继续发展的矛盾 |
| 世界观草案 | 标明定论、传闻、禁忌与例外 | 规则、资源流向、群体关系和视觉证据 |
| 场景或物种描述 | 指出数量、左右、尺度、动作与不可改动项 | 关键画面、结构说明或一组可比较的方案 |
| 一张或多张图 | 分别指定形状、构图、配色、材质或画风用途 | 可见特征拆解、指定维度的迁移与变化方案 |
| 已选中的方案 | 说清沿用哪一版、只改哪一处 | 局部修订、关联视图检查，按需整理成下一轮交接稿 |

<a id="design"></a>

## 八类设计任务

| 入口 | 核心问题 | 典型成果 |
| --- | --- | --- |
| [A 世界观](#a-world) | 一条规则怎样改变生活？ | 设定书、关系图、视觉规范、系列概览 |
| [B 生物](#b-creature) | 它靠什么生存与行动？ | 物种设定、多视图、器官与行为研究 |
| [C 构图](#c-frame) | 同一瞬间，观众先看见什么？ | 景别、机位、空间层次、关键帧提示词 |
| [D 服装](#d-costume) | 穿戴者怎样工作？ | 服装套件、鞋履、配饰、工艺细节页 |
| [E 建筑与环境](#e-space) | 人和货物如何穿过空间？ | 聚落轮廓、建筑、室内、入口和动线 |
| [F 道具与机械](#f-prop) | 如何操作、承重和维护？ | 道具、装备、载具、部件与状态图 |
| [G 美术方向](#g-art) | 同一内容适合怎样的画法？ | 媒介比较、造型与线面规范、系列画法 |
| [H 材质与光影](#h-light) | 表面、颜色和照明怎样引导视线？ | 材质样片、色卡、布光和气氛方案 |

<a id="a-world"></a>

### A　世界观与系列概览

[![百年一渡 · 渡船相连，形成水上聚落](docs/images/animation/06.jpeg)](docs/images/animation/06.jpeg)

从一个人一天的行动开始，追踪所需资源从哪里来、经过谁的手、在哪里受阻。再比较不同群体的应对方式。居民相信的传说可以表现为仪式、工具或习俗，是否确有其事仍由设定决定。

- **初步构想**可只做一个地点、一条习俗或一处冲突。
- **完整文字设定书**涵盖世界概述、设定正文、群体与制度关系、差异表和可编辑的 Mermaid 关系图。
- **完整 A 模式**再增加视觉规范、代表性设计图提示词和九张概览提示词。九张图分别展现世界的不同侧面，适合观察一条规则在各处留下的痕迹。

> 试用　写一份忘川两岸的设定书。对照渡船上的孩子、山脚的粮商和云顶的修士各自怎样理解距离。只交付文字和关系图。

[阅读 A 的交付结构](moke-original-skill-3-0/references/worldbuilding.md) · [浏览天地法则与舆图](https://mokeaigc.github.io/MOKE-WorldForge/#law)

<a id="b-creature"></a>

### B　生物、怪物与坐骑

[![寻岸鹭 · 收翅侧视、曲颈探水与展翅](docs/images/studies/egret.jpeg)](docs/images/studies/egret.jpeg)

从栖息地、食物、感知和运动方式推导体型。给定物种时先保留肢体数、关节方向、器官位置和相对尺度。收拢与展开可以分栏表现，正侧、俯视与局部剖面按结构选用。若要设计鞍具或驮架，再与 F 结合检查禁压区和活动空间。

> 试用　寻岸鹭能靠脚下水流找到浅埋的石阶。保留长腿与黑色冠羽。画一张设定表，主图给收翅侧面，小图画探水与起飞，再解释它为什么会停在旧渡口。

[物种设计规则](moke-original-skill-3-0/references/creatures.md) · [栖息地画面](docs/images/animation/02.jpeg)

<a id="c-frame"></a>

### C　关键画面与构图

[![竹海听剑 · 两人尚未拔剑，先看见两人之间的空隙](docs/images/animation/07.jpeg)](docs/images/animation/07.jpeg)

先固定人物、时刻、动作和道具位置，再用景别、角度、遮挡、前后景和留白改变观看顺序。只问「几种拍法」时先给三种，完整 C 模式默认九种，也可以指定任意数量。同一个人换到反打镜头后，画面左右可能改变，身体持剑侧不应改变。

> 试用　两名剑客隔着竹林，双方都未拔剑。给三种取景。远景用空地量出距离，过肩镜头让前景竹竿挡住半身，特写让袖口露出握柄的手。每张标出视线落点。

[构图与关键帧规则](moke-original-skill-3-0/references/composition.md)

<a id="d-costume"></a>

### D　服装、鞋履与穿戴配件

[![听雨楼测绘师 · 披肩、长衣、斜背图筒与绑腿](docs/images/studies/cartographer.jpeg)](docs/images/studies/cartographer.jpeg)

先确定身份、气候和工作动作，再设计轮廓、内外层次、开合方式、衣料与磨损。可以只做一双鞋，也能做同阵营的等级差异、多视图、人台展示和工艺样片。图中的不同角度适合讨论披肩和图筒的关系，定稿时还要逐格核对背带走向。

> 试用　为常年沿江测距的听雨楼弟子做一张四宫格。前三格正、侧、背，末格放大图筒背带穿过雨披的连接点。保留双手放绳所需的空间。

[服装设计规则](moke-original-skill-3-0/references/worldbuilding-costume-assets.md) · [视图、面料、工艺与阵营选项](moke-original-skill-3-0/references/costume-options.md)

<a id="e-space"></a>

### E　建筑、地形与环境

[![半山城吊粮站 · 崖外吊篮、悬挑平台与卷筒](docs/images/studies/station.jpeg)](docs/images/studies/station.jpeg)

大到城市天际线，小到一扇门的开启范围。远看体量怎样顺着山势生长，近看承重点、开口、排水与维修位置。室内可以沿一个人或一件货物走完全程，找出转身、等候、交接时可能冲突的地方。

> 试用　半山城的粮食只能从山脚吊上来。用同一个观察角度比较悬挑平台与内凹式卸货井。标出吊篮落点、粮袋暂存处和行人通道，说明哪一版更适合雨季。

[建筑与空间设计规则](moke-original-skill-3-0/references/environments.md) · [半山城全景](docs/images/animation/03.jpeg)

<a id="f-prop"></a>

### F　道具、功能装备、机械与载具

[![量江绳轮 · 朱红量绳、摇把、木架和铜坠细节](docs/images/studies/reel.jpeg)](docs/images/studies/reel.jpeg)

沿一次使用过程追踪手、传动件、载荷与支点。检查工作和收纳状态、活动部件扫过的区域、锁止与复位、容易磨损的位置。载具还可推敲上下车、驾驶视野、转向、制动和停放。

> 试用　测绘师一只手扶船，另一只手放出量绳。保留木架、铜坠和红绳，补出单手制动结构。用放绳、锁止、收绳三个状态解释棘爪怎样工作。

[器物结构与操作规则](moke-original-skill-3-0/references/objects.md)

<a id="g-art"></a>

### G　美术方向与系列画法

| 《山河断处》· 二维动画 | 同一场景 · 水彩写意 |
| --- | --- |
| [![二维动画的断桥](docs/images/animation/04.jpeg)](docs/images/animation/04.jpeg) | [![水彩写意的断桥](docs/images/watercolor/04.jpeg)](docs/images/watercolor/04.jpeg) |

比较画法时先固定故事事实、主体与预期构图，再比较轮廓概括、色面、笔触、纵深和留白。上面两张独立生成的图保留了断桥这个共同主题，实际取景有所不同。要严格比较线条与色面，可以继续指定同一张构图底稿。

> 试用　断桥伸向江面，另一岸藏在雾里。给两条美术方向，一条强调桥面转折与剪影，一条用纸白表现江面。按缩略图可读性和远近层次比较，选一条写成后续九景的画法规范。

[美术方向比较方法](moke-original-skill-3-0/references/art-direction.md) · [切换两版九景](https://mokeaigc.github.io/MOKE-WorldForge/#gallery)

<a id="h-light"></a>

### H　材质、色卡与光影

从[量江绳轮](docs/images/studies/reel.jpeg)取一个局部，分别研究木架、黄铜和编绳。先在中性光下记录固有色、纹理尺度和反光特点，再确定画面里最亮的部位与阴影方向。需要色卡时可列出 sRGB HEX、应用部位、主辅关系和小面积强调色。

| 想比较 | 固定条件 | 观察什么 |
| --- | --- | --- |
| 漆木与浸油木 | 相同木架、颜色、光位 | 高光边缘、木纹、磨损处露出的底色 |
| 朱红绳与靛蓝绳 | 相同绳材、照明与背景 | 缩小后能否找到绳头，绳与木架能否分开 |
| 阴天与船舱灯火 | 相同造型、固有色、曝光和白平衡 | 铜坠的亮边、绳股间的暗部、投影落点 |

> 试用　只换光。给绳轮做雨天舷侧和夜间舱内两套布光说明，写清主光方向、软硬、反射光与最亮点。另列一份两套场景共用的固有色色卡。

[材质与光影开发方法](moke-original-skill-3-0/references/lookdev.md)

<a id="styles"></a>

## 风格库、参考图与迭代

**[按图选风格](STYLES.md)**　·　**[在线检索、双图对照与提示词](https://mokeaigc.github.io/MOKE-WorldForge/styles/)**

《渡口来信》由 Midjourney 生成。沿着信使、渡口与一抹朱红的线索，比较 65 张画面里的媒介、构图和光线。每个编号从四张候选中选出一张，保留 1456 × 816 原图。点选下方任一画面可查看提示词。

| 04 · 武侠写实 | 24 · 厚涂三维 | 35 · 水墨动画 |
| --- | --- | --- |
| [![04 武侠写实](docs/styles/thumb/04.webp)](https://mokeaigc.github.io/MOKE-WorldForge/styles/#04) | [![24 手绘厚涂融合3D（双城之战参考）](docs/styles/thumb/24.webp)](https://mokeaigc.github.io/MOKE-WorldForge/styles/#24) | [![35 上美水墨动画](docs/styles/thumb/35.webp)](https://mokeaigc.github.io/MOKE-WorldForge/styles/#35) |
| **39 ·《诡秘之主》参考** | **49 ·《吉巴罗》参考** | **53 · 汽车广告** |
| [![39 国漫 2D ·《诡秘之主》参考](docs/styles/thumb/39.webp)](https://mokeaigc.github.io/MOKE-WorldForge/styles/#39) | [![49 实验动画 ·《吉巴罗》参考](docs/styles/thumb/49.webp)](https://mokeaigc.github.io/MOKE-WorldForge/styles/#49) | [![53 高端汽车广告视觉](docs/styles/thumb/53.webp)](https://mokeaigc.github.io/MOKE-WorldForge/styles/#53) |

39 和 49 是这次选定的参考方向，后续仍可换用其他作品或分集。图录里的场景与角色均为原创设想。

[65 项视觉索引](moke-original-skill-3-0/references/style-index.md)含 63 个可直接选用的预设和两个作品参考入口。涵盖写实与题材视觉、三维与定格、二维动画与插画、时尚与商业视觉。可以按名称或编号选择，也可以自定义。

| 你可以这样说 | 处理方式 |
| --- | --- |
| 「用 35 上美水墨动画」 | 读取所选风格卡，应用墨色层次、笔触和空间表达 |
| 「比较 29 三渲二和 35 上美水墨动画」 | 两套方案分别展开。明确要求混合时，再分配轮廓、材质和光影各自的来源 |
| 「给我推荐」 | 按用途给出最多三个候选，解释画面上看得见的差别 |
| 「39」或「49」 | 对应作品参考入口，需要明确作品、版本、分集或可见参考图 |
| 「0，跳过」或「恢复默认」 | 跳过会保留已有画面要求。恢复默认会清除当前风格卡，同时保留仍被要求的内容 |
| 「图一借构图，图二借配色」 | 分别提取指定特征，避免把参考角色、时代或背景一起搬进新设定 |

多轮创作可指定「沿用第二案，保留第一案的配色」。后续只继承选中的部分。未给定视觉要求时，叙事静帧默认电影写实，结构图优先保证可读性。详见[视觉语言与媒介适配](moke-original-skill-3-0/references/visual-language.md)。

<a id="prompts"></a>

## 提示词与 Midjourney 参数

**交付范围**由本轮请求决定。可以只要设计说明、只要中英文提示词，也可以明确要求使用已连接的生图工具出图。Skill 本身不附带图像模型或平台账号。

- A–C 的正式图像提示词默认按 Midjourney、16:9 和中英双语编写。其他模块可按图版选择比例。指定目标平台时使用相应格式。
- D 的独立服装资产提示词默认给英文正向与负面两段。完整服装未指定展示方式时用正面单视图人台，也可以像测绘师示例一样指定真人穿着或手绘多视图。
- 一张四宫格、四个独立文件与两种语言是不同的交付要求。正交图可直接说明投影方式，叙事画面则可指定相机高度、视角和焦距。
- 要用 MJ 时，可按同项目成片或可见档案推荐个性化组合。支持单独询问参数、沿用已核实组合、换档案和固定变量对照。只有图片时无法可靠反推出个人代码。

| 参数 | 选择依据 |
| --- | --- |
| `--p` / `--profile` | 个性化档案或情绪板。没有可靠代码时可先不加，另检查网页端是否已有档案选中 |
| `--s` / `--stylize` | 风格化强度。缺少历史设置时，可从结构研究 25、生活场景 50、主视觉 100 试起 |
| `--sref` | 独立的风格参考。更换参考时可固定提示词、模型、比例与强度，便于观察差异 |

<details>
<summary>展开查看本次「半山城吊粮站」的实际英文提交词</summary>

```text
Cliffside grain lift station in an ancient Chinese mountain village. Architectural cutaway illustration of a single timber gatehouse with dark curved tiles cantilevered over a sheer cliff. A large wooden winding drum under the exposed roof beams, a braided rope descends from the projecting beam to a suspended wicker cargo basket full of rice sacks. Tiny dock workers for scale, a cloud sea beneath. Axonometric view, elegant fine ink and muted mineral pigments on warm ivory, animated feature production design --ar 16:9 --s 80 --no lettering, labels, watermark
```

另外三张的英文提交词、中文译文和参数都可以在[设定图录](https://mokeaigc.github.io/MOKE-WorldForge/studies.html#gallery)中逐图查看，也可阅读[原始示例清单](docs/studies.json)。

</details>

[提示词交付规范](moke-original-skill-3-0/references/prompts.md) · [个性化推荐方法](moke-original-skill-3-0/references/midjourney.md)

<a id="mcp"></a>

## MOKEAIGC 在线资料与 MCP

本地创作、风格卡与网页生成可离线使用。在线资料使用 [MOKEAIGC](https://www.mokeaigc.ai/) 官方服务，接入地址为 `https://www.mokeaigc.ai/mcp`。可用功能取决于客户端已连接的工具和当前读取权限。

| 功能 | 示例请求 |
| --- | --- |
| 官网公开样例 | 在官网试看区找一张逆光构图，拆解主体与背景的明暗关系 |
| 提示词检索、读取 | 搜索「水墨 建筑」，先给出匹配标题和用途，再读取我指定的模板 |
| 模板变量填充 | 只把模板中声明的主体替换成「半山城吊粮站」，保留其余文字、参数与换行 |
| 站内 Skill 搜索与版本比较 | 查找服装设定类 Skill，列出已发布版本，比较它们需要的输入和交付格式 |
| 在线资料辅助设计 | 从选定模板借用构图方法，保留我给定的地形、建筑结构和时代 |
| 连接验证 | 分别核对提示词与 Skill 的读取是否可用，区分无结果、未授权和未连接 |

连接不可用时仍可继续本地任务。只要求离线时不调用在线服务。分发包只声明 MOKEAIGC MCP，未附带个人凭据或 MJ 档案代码。

[官方接入指南](https://www.mokeaigc.ai/mcp.html) · [在线调用与权限说明](moke-original-skill-3-0/references/moke-mcp.md)

<a id="web"></a>

## 用已有素材生成交互网页

| [《山河有白》世界观](https://mokeaigc.github.io/MOKE-WorldForge/) | [《山河拾遗》设计手记](https://mokeaigc.github.io/MOKE-WorldForge/studies.html) |
| --- | --- |
| [![二维动画九景](docs/images/animation.jpg)](https://mokeaigc.github.io/MOKE-WorldForge/#gallery) | [![半山城吊粮站](docs/images/studies/station.jpeg)](https://mokeaigc.github.io/MOKE-WorldForge/studies.html#gallery) |
| 天地法则、五处舆图、修行与门派、故事序章。九景两种画风，共 18 张原图。 | 从同一世界延展出建筑、物种、服装、道具四张设定图。每张提供中英提示词和公开参数。 |

可以从纯文字、单图或多套画风开始。按素材显示章节、地点、图录与切换控件。黑红配色只作用于界面和排版。打开大图可翻页、保存原图和复制当前版本的提示词。没有原始生成记录时，可以要求另写并注明「重构建议」。

**交给助手制作**

```text
用本项目的原图和提示词做离线 HTML。首页用黑红界面，图片保持原色。
按地点组织图录，切换画风时同步切换提示词与原图下载地址。
不公开私人档案码。交付一个可以双击打开的文件。
```

**在本地运行示例**

获取整个仓库后，在仓库根目录执行下列命令。需要 Python 3.9 或更高版本，仅使用标准库。

```sh
python3 moke-original-skill-3-0/scripts/build_page.py docs/studies.json studies-offline.html
```

打开生成的 `studies-offline.html` 即可离线浏览四张设定图。替换 [studies.json](docs/studies.json) 中的标题、场景、图片路径和提示词，即可制作自己的图录。图片路径相对于清单所在目录。多套画风时，每个场景的 `versions` 都要与 `styles` 逐一对应。在线示例独立加载图片，离线文件会嵌入原图。

[网页字段与示例](moke-original-skill-3-0/references/web.md) · [HTML 模板](moke-original-skill-3-0/assets/showcase.html) · [Python 生成器](moke-original-skill-3-0/scripts/build_page.py)

<a id="files"></a>

## 文件与版本

| 文件 | 用途 |
| --- | --- |
| [3.0 中文版](MOKE-ORIGINAL-SKILL-3.0-ZH.zip) · [English edition](MOKE-ORIGINAL-SKILL-3.0-EN.zip) | 含设计规则、65 项风格参考与对应语言的离线网页模板 |
| [英文使用说明](README.en.md) · [英文核心指令](moke-original-skill-3-0-en/SKILL.md) · [英文风格索引](moke-original-skill-3-0-en/references/style-index.md) | 查看英文示例、调用方法和编号 |
| [原始 3.0 安装包](MOKE-ORIGINAL-SKILL-3.0.zip) | 保留原下载地址，旧版用户仍可用原调用名 |
| [核心指令](moke-original-skill-3-0/SKILL.md) · [客户端声明](moke-original-skill-3-0/agents/openai.yaml) | 查看任务选择、交付规则和可选连接 |
| [参考资料](moke-original-skill-3-0/references) · [风格卡](moke-original-skill-3-0/references/styles) | 查阅各类设计方法和视觉选项 |
| [示例网站](docs) · [图片目录](docs/images) | 查看网页、22 张世界观与设定原图及九景预览 |
| [风格图录](STYLES.md) · [65 张原图](docs/styles/full) | 查看每个编号对应的示例、生成词和风格卡 |
| [65 套风格离线包](https://github.com/MOKEAIGC/MOKE-WorldForge/releases/download/v3.0/MOKE-WorldForge-65-Styles.zip) | 完整解压后打开 `index.html` 浏览和对照，或打开 `提示词.md` 查阅全部生成词与参数 |
| [V25.1 安装包](MOKEAIGC-V25-skill.zip) · [V25 案例](V25.md) · [V9 文档](MOKEAIGC-work%20V09%20.md) | 保留旧版本与历史示例 |

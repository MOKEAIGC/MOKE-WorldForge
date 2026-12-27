# MOKE ORIGINAL SKILL / 3.0

从一句灵感、一段设定或一张参考图出发，设计一个世界，推敲其中的建筑、物种和日常，再把选定的画面与提示词整理成可交互的网页。

**[下载 3.0 技能包](https://github.com/MOKEAIGC/MOKEAIGC-work-V25/raw/refs/heads/main/MOKE-ORIGINAL-SKILL-3.0.zip)**　·　**[在线体验《山河有白》](https://mokeaigc.github.io/MOKEAIGC-work-V25/)**　·　[查看 Skill 源文件](moke-original-skill-3-0/SKILL.md)　·　[MOKEAIGC](https://www.mokeaigc.ai/)

[![山河有白 · 一人一江，点击进入交互展示](docs/images/animation/01.jpeg)](https://mokeaigc.github.io/MOKEAIGC-work-V25/)

## 山河有白

> 谁用缩地术省了百里路，忘川就宽出百里水。

修士借走的距离，成了渡船要多走的水路。桥修到半途，对岸的松树却一年比一年小。有人生在船上，长大后接过父亲的竹篙。

**[翻阅九景图录](https://mokeaigc.github.io/MOKEAIGC-work-V25/#gallery)**　·　[天地法则](https://mokeaigc.github.io/MOKEAIGC-work-V25/#law)　·　[山河舆图](https://mokeaigc.github.io/MOKEAIGC-work-V25/#map)　·　[修行江湖](https://mokeaigc.github.io/MOKEAIGC-work-V25/#path)　·　[故事序章](https://mokeaigc.github.io/MOKEAIGC-work-V25/#story)

| 二维动画 | 水彩写意 |
| :--- | :--- |
| [![二维动画九景](docs/images/animation.jpg)](docs/images/animation) | [![水彩写意九景](docs/images/watercolor.jpg)](docs/images/watercolor) |

同样的九个场景，两套 Midjourney 画面。点开网页中的任意一景，可切换画风、下载原图、查看并复制中英文提示词。公开版已省略个人 P 码，保留其余生成参数。黑红配色只用于界面，18 张作品均保留原图色彩。

## 用 3.0 创作

解压 [技能包](MOKE-ORIGINAL-SKILL-3.0.zip)，把整个 `moke-original-skill-3-0` 文件夹放入所用助手的技能目录，保留其中的 `SKILL.md`、`agents/`、`references/`、`assets/` 和 `scripts/`。选择该 Skill 后，可以直接描述想做的设计。

```text
$moke-original-skill-3-0
修士每借走一里路，河就宽一里。设计一个世代摆渡的村子。
先写清渡口、粮仓和船屋怎样随着河面变宽而改变。
再用三个场景表现这些变化，给出二维动画和水彩写意两版中英提示词。
```

已有图片和提示词时，可继续制作交互图录。

```text
将选定的场景和两套原图做成一个离线 HTML。
用 MOKE 黑红界面，保留图片原色。按场景切换画风，
把每张图对应的中英提示词和公开参数放在大图旁，支持复制和下载原图。
```

| 设计任务 | 3.0 可以交付 |
| --- | --- |
| 世界观与环境 | 从世界规则推导聚落布局、建筑材料、交通和生活行为 |
| 生物、服装与器物 | 推敲结构、剪裁、受力与使用方式，编写多视图提示词 |
| 构图与美术方向 | 比较同一场景的机位、画风、材质、色彩与光线，参考 [65 项视觉选项](moke-original-skill-3-0/references/style-index.md) |
| Midjourney | 按画面目标[推荐个性化档案、P 值与风格化强度](moke-original-skill-3-0/references/midjourney.md) |
| 网页与图录 | 按[网页交付规范](moke-original-skill-3-0/references/web.md)生成单文件 HTML，支持纯文字、单图和多画风展示 |

网页生成器使用 Python 3.9 及以上版本的标准库。在线示例将图片单独存放在 [docs/images](docs/images)，方便按需加载。需要检索提示词或模板时，可选用 [MOKEAIGC](https://www.mokeaigc.ai/) MCP。安装包不包含登录凭据。

## 历史版本

[V25.1 技能包](MOKEAIGC-V25-skill.zip)　·　[V25 使用说明、迁徙城市与生物图鉴](V25.md)　·　[V9 文档](MOKEAIGC-work%20V09%20.md)

const PARAMS = "--ar 16:9 --s 85 --v 9 --no text, watermark, logo";
const STYLES = [
  {
    "id": "01",
    "name": "电影写实（剧情片质感）",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "晨渡",
    "zh": "剧情片写实。清晨空荡的渡船里，穿红雨衣的女信使握着信。侧窗的软光落在脸颊与潮湿布料上，保留自然肤色、中间调和细颗粒。",
    "en": "Intimate photographic drama on 35mm film. A weary woman courier in a scarlet rain jacket holds a letter on an almost empty river ferry. Side window light on real skin and damp cotton. Tactile seats and soft grey dawn. Candid medium shot",
    "card": "moke-original-skill-3-0/references/styles/01-cinematic-realism.md"
  },
  {
    "id": "02",
    "name": "都市异能写实（暗黑悬疑）",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "桥下倒影",
    "zh": "都市异能悬疑。高架桥下的信使撑着红伞，水洼里的倒影独自远去。混凝土、积水和青绿日光灯构成真实而反常的夜景。",
    "en": "Dark urban supernatural thriller photograph. A messenger with a scarlet umbrella waits under a concrete ferry overpass. Only her reflection in the asphalt is walking away. Cool fluorescent pools of light and deep green shadows. Restrained realism",
    "card": "moke-original-skill-3-0/references/styles/02-urban-supernatural.md"
  },
  {
    "id": "03",
    "name": "中国历史正剧写实",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "关津交牒",
    "zh": "中国历史正剧。宋代驿使在木构关津下把朱漆信匣递给船夫。晨光柔和，粗麻、灰瓦、木船和衣领的结构清晰可辨。",
    "en": "Chinese historical drama live action still. A Song dynasty postal rider in plain hemp presents a red lacquer dispatch case to a ferryman beneath a timber customs gate. Grey tiled roofs and river barges. Authentic period layers in muted morning light",
    "card": "moke-original-skill-3-0/references/styles/03-dynasty-historical.md"
  },
  {
    "id": "04",
    "name": "武侠写实",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "芦花落脚",
    "zh": "武侠实拍。靛青衣衫的女剑客从摇晃的船上踏向湿竹栈桥。红腰带与银白芦苇迎风，长焦收紧背景，突出重心转移。",
    "en": "Grounded live action wuxia cinema. A lone swordswoman in indigo with a red sash steps from a rocking skiff onto a wet bamboo landing. Real fabric in motion and balanced footwork. Strong diagonal against silver reeds in wind. Crisp long lens",
    "card": "moke-original-skill-3-0/references/styles/04-wuxia.md"
  },
  {
    "id": "05",
    "name": "赛博武侠写实",
    "category": "电影写实",
    "medium": "真人摄影与可信合成观感",
    "subject": "飞檐过港",
    "zh": "赛博武侠。黑袍信使带着机械前臂跃过电动舢板。旧瓦檐与悬垂管线夹出狭长河道，逆光勾出衣角和红穗。",
    "en": "Cyber wuxia live action cinema. An itinerant sword courier in flowing black robes with an articulated brass prosthetic forearm leaps between electric sampans. One scarlet tassel catches hard morning backlight. Functional cables and old tiled eaves over a futuristic canal",
    "card": "moke-original-skill-3-0/references/styles/05-cyber-wuxia.md"
  },
  {
    "id": "06",
    "name": "民国谍战（彩色年代正剧）",
    "category": "电影写实",
    "medium": "彩色真人摄影观感",
    "subject": "舷窗密信",
    "zh": "彩色民国谍战。1936 年上海，戴钟形帽的信使在柚木船舱里藏起红信封。舷窗外冷蓝港口映衬舱内琥珀色灯光。",
    "en": "Shanghai 1936 color espionage film still. A poised courier in a dark green wool coat and cloche hat slipping a scarlet envelope under a newspaper aboard a teak river ferry. Rain streaked porthole. Warm amber cabin against Prussian blue harbor. Fine chromatic grain",
    "card": "moke-original-skill-3-0/references/styles/06-republic-spy.md"
  },
  {
    "id": "07",
    "name": "硬科幻（纪实写实）",
    "category": "电影写实",
    "medium": "真人纪实摄影观感",
    "subject": "异星中转站",
    "zh": "硬科幻纪实。白色压力服宇航员在甲烷湖的浮动平台转运红色样本舱。远处行星带环，强光照见保温层、搭扣与平台接缝。",
    "en": "Hard science fiction expedition photograph. An astronaut courier in a white pressure suit braces on a floating transfer platform with a red sample pod above a methane lake. Exposed insulation and compression latches. Pale ringed planet. Wide documentary camera and stark sunlight",
    "card": "moke-original-skill-3-0/references/styles/07-style-hard-scifi-realistic.md"
  },
  {
    "id": "08",
    "name": "赛博朋克写实",
    "category": "电影写实",
    "medium": "真人摄影与可信合成观感",
    "subject": "霓虹航站",
    "zh": "赛博朋克实拍。自行车信使带着红色货箱经过立体渡口。洋红灯光穿过青色蒸汽，照亮潮湿混凝土与凌乱缆线。",
    "en": "Cyberpunk night photography. A bike courier carrying a hard red delivery box beside a modular hydrofoil at a towering vertical ferry station. Tangled conduits and real wet concrete under magenta advertising glow and cyan steam. Gritty tactile street photo",
    "card": "moke-original-skill-3-0/references/styles/08-cyberpunk.md"
  },
  {
    "id": "09",
    "name": "废土末世写实",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "干涸的航道",
    "zh": "废土末世。背红帆布包的邮差走过干涸的盐滩，锈蚀船壳架在桩上。苍白日光、扬尘与缝补痕迹交代漫长的风化。",
    "en": "Post collapse cinematic realism. Salt flats where a river once ran. A resourceful mail carrier with a red canvas pack walks past rusted ferry hulls on stilts. Hand sewn repairs and sun bleached fabric. Bleak cream light and dust. Panoramic live action still",
    "card": "moke-original-skill-3-0/references/styles/09-wasteland.md"
  },
  {
    "id": "10",
    "name": "中世纪史诗写实",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "入城之前",
    "zh": "中世纪史诗。骑马信使立于木渡船，红旗在巨大的河口石门前翻动。粗绳形成前景，银灰天光照出羊毛与锁甲的重量。",
    "en": "Medieval epic live action film. A mounted messenger beneath a scarlet pennon on a timber ferry approaching an enormous stone gate rising out of a tidal estuary. Wool and chainmail under cloudy silver sun. Wide shot with heavy ropes framing the river",
    "card": "moke-original-skill-3-0/references/styles/10-medieval-epic.md"
  },
  {
    "id": "11",
    "name": "神话史诗（写实电影）",
    "category": "电影写实",
    "medium": "真人摄影与克制超自然合成观感",
    "subject": "河神之手",
    "zh": "神话史诗。穿祭服的使者在青铜时代的驳船上举起红印。巨大的石手从急流中显现，琥珀色光穿过水雾，人物尺度极小。",
    "en": "Mythic live action epic. A river oracle in woven ceremonial robes raises a red seal on the bow of a bronze age barge before an enormous weathered stone hand emerging from the rapids. Credible scale and wet bronze patina. Monumental amber shafts through mist",
    "card": "moke-original-skill-3-0/references/styles/11-norse-myth.md"
  },
  {
    "id": "12",
    "name": "东方仙侠写实",
    "category": "电影写实",
    "medium": "真人摄影与柔和幻想合成观感",
    "subject": "一苇行舟",
    "zh": "东方仙侠实拍。白衣信使乘一叶轻舟穿行碧湖与悬峰。红丝带、薄纱和宽袖随风，柔光保留水面真实的倒影。",
    "en": "Chinese immortal fantasy live action photography. A messenger in pearl silk with a narrow red ribbon crosses a jade lake on a reed skiff between floating limestone summits. Graceful sleeves and translucent gauze against a pale luminous sky. Delicate sunlight and real water",
    "card": "moke-original-skill-3-0/references/styles/12-eastern-xianxia.md"
  },
  {
    "id": "13",
    "name": "意式西部写实",
    "category": "电影写实",
    "medium": "真人摄影与粗粝胶片观感",
    "subject": "正午绳索",
    "zh": "意式西部片。磨旧毡帽下的邮差隔河眯眼远望。粗糙渡绳横过近景，锈红披风、荒漠台地和帽檐重影带出正午硬光。",
    "en": "Spaghetti western film photograph. Weathered courier in a rust red poncho squints across the river from beneath a battered hat. Frayed ferry rope in extreme foreground. Bleached desert mesas. Severe noon light and deep black shade. Coarse Techniscope grain",
    "card": "moke-original-skill-3-0/references/styles/13-spaghetti-western.md"
  },
  {
    "id": "14",
    "name": "中式警匪·黑色电影",
    "category": "电影写实",
    "medium": "真人摄影与黑色电影明暗观感",
    "subject": "夜班栈桥",
    "zh": "中式犯罪黑色电影。便衣探员把红色文件夹抱在胸前，站在港口渡船的钢坡道下。低调钠灯切开暗部，窄光扫过面部。",
    "en": "Chinese crime noir live action. Plainclothes detective clutching a red document folder under the steel ramp of a Hong Kong harbor ferry. Slats of sodium light across his eyes. Wet black geometry and piercing practical lamps. Compressed nighttime street photography",
    "card": "moke-original-skill-3-0/references/styles/14-chinese-noir-crime.md"
  },
  {
    "id": "15",
    "name": "政治／谍战惊悚（西方）",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "玻璃后的耳目",
    "zh": "政治谍战惊悚。外交信使手提红色公文袋走过两层玻璃，远处有人注视。冷色日光下，对称建筑与楼层切分人物距离。",
    "en": "Western political spy thriller still. A suited diplomatic courier with a red dispatch pouch framed through two layers of glass in a government ferry terminal. A distant observer on the upper concourse. Strict symmetrical brutalist architecture. Desaturated cold daylight and subtle film grain",
    "card": "moke-original-skill-3-0/references/styles/15-political-thriller.md"
  },
  {
    "id": "16",
    "name": "中式恐怖写实",
    "category": "电影写实",
    "medium": "真人摄影观感",
    "subject": "渡祠夜灯",
    "zh": "中式民俗恐怖。午夜渡口旁的潮湿祠堂只亮着一盏红灯笼，门前摆着空草鞋。倾斜视角与青绿月色让熟悉的院落显得异常。",
    "en": "Chinese folk horror live action. Abandoned village ferry landing at midnight. A lone red paper lantern burns inside a damp ancestral hall beyond the jetty. A courier stands in the doorway facing a row of empty wet straw shoes. Canted framing and sickly green moonlight",
    "card": "moke-original-skill-3-0/references/styles/16-chinese-horror.md"
  },
  {
    "id": "17",
    "name": "超自然灵异恐怖写实",
    "category": "电影写实",
    "medium": "真人摄影与克制异常合成观感",
    "subject": "舱顶人影",
    "zh": "超自然心理恐怖。红衣信使走进渡轮上看不到尽头的空走廊，天花板出现孤立人影。成排荧光灯、单点透视与大面积空白。",
    "en": "Supernatural psychological horror still photograph. A night courier in a red windbreaker walks down an impossibly long empty white corridor inside a ferry. One dark human shadow on the ceiling. Harsh spaced fluorescents and vast ominous negative space. Chilling architectural realism",
    "card": "moke-original-skill-3-0/references/styles/17-supernatural-horror.md"
  },
  {
    "id": "18",
    "name": "经典二战写实",
    "category": "电影写实",
    "medium": "真人战地纪实摄影观感",
    "subject": "雨中交接",
    "zh": "二战时期彩色纪实。骑车的平民信使在冷雨中把红邮包递给船夫。褪色羊毛外套、帆布帐篷和远处卡车保持年代一致。",
    "en": "Second world war river evacuation documentary photograph. A civilian bicycle messenger in a faded wool jacket passes a small red mailbag to a pontoon ferryman. Canvas tents and distant trucks in cold morning rain. Candid grainy wartime color film and authentic 1940s silhouettes",
    "card": "moke-original-skill-3-0/references/styles/18-ww2-realism.md"
  },
  {
    "id": "19",
    "name": "现代军事与反恐写实",
    "category": "电影写实",
    "medium": "可见光摄影、夜视或热成像；每张选定一种",
    "subject": "抢渡",
    "zh": "现代军事纪实。救援人员戴头盔、穿橄榄绿装备，提着红色防水电台箱走下登陆艇。低机位手持视角，水珠与带泥织带清楚可见。",
    "en": "Modern military documentary photograph in natural daylight. A helmeted rescue specialist wearing olive field gear carries a red waterproof radio case down a landing craft ramp during a river flood evacuation. Water droplets and muddy webbing. Low handheld reportage angle",
    "card": "moke-original-skill-3-0/references/styles/19-modern-military.md"
  },
  {
    "id": "20",
    "name": "传统国风3D",
    "category": "三维与定格",
    "medium": "具有立体体积的风格化三维动画",
    "subject": "龙舟传书",
    "zh": "国风三维动画。青瓷色汉服信使在雕龙渡船上手持朱漆信筒。云纹浮雕、漆木栏杆和柔和玉色雾气衬出圆润体积。",
    "en": "Stylized Chinese guofeng 3D animation feature still. An elegant courier in celadon layered hanfu holds a bright vermilion lacquer letter tube on a carved dragon head ferry. Sculpted cloud motifs and lacquer railings. Rounded volumes in luminous jade mist. Soft dimensional lighting",
    "card": "moke-original-skill-3-0/references/styles/20-traditional-guofeng-3d.md"
  },
  {
    "id": "21",
    "name": "硬核废土3D",
    "category": "三维与定格",
    "medium": "高精度风格化三维；面部赛璐璐为显式可选分支",
    "subject": "铁甲摆渡",
    "zh": "硬核废土三维。戴大护目镜的信使驾驶履带底盘改装的渡船。夸张比例、铰链与补焊钢板，赭色轮廓光穿过沙尘。",
    "en": "Hard surface wasteland 3D animation still. A tough stylized courier with chunky goggles and a red satchel pilots a battered ferry made from a tank chassis. Oversized hinges and patched sheet metal. Wind driven grit and strong ochre rim light. Graphic rugged proportions with detailed CG surfaces",
    "card": "moke-original-skill-3-0/references/styles/21-hardcore-wasteland-3d.md"
  },
  {
    "id": "22",
    "name": "美式家庭动画3D（皮克斯参考）",
    "category": "三维与定格",
    "medium": "风格化3D动画",
    "subject": "水獭邮局",
    "zh": "美式家庭三维动画。戴红帽的水獭邮差从木质小汽船探身追信。圆润剪影、活泼眼神、蓬松毛发与温暖反射光。",
    "en": "American family feature 3D animation. A round whiskered otter postmaster in a red cap leans out from a tiny wooden steamboat to catch a runaway letter. Expressive eyes and an appealing pear shaped silhouette. Soft groomed fur. Warm bounce light and playful sparkling river",
    "card": "moke-original-skill-3-0/references/styles/22-pixar.md"
  },
  {
    "id": "23",
    "name": "童话公主3D（迪士尼参考）",
    "category": "三维与定格",
    "medium": "风格化3D动画",
    "subject": "天鹅礼船",
    "zh": "童话公主三维动画。宝石红礼裙的王室信使带着金卷轴从白天鹅船上登岸。修长造型、细致卷发和柔亮的淡紫色光晕。",
    "en": "Fairytale princess feature animation in polished stylized 3D. An original adult royal messenger in a ruby ball gown alights from a white swan shaped ferry carrying a tiny gilded scroll. Elegant elongated silhouette and expressive stylized face. Delicate curls and soft luminous violet magic",
    "card": "moke-original-skill-3-0/references/styles/23-disney-princess-3d.md"
  },
  {
    "id": "24",
    "name": "手绘厚涂融合3D（双城之战参考）",
    "category": "三维与定格",
    "medium": "具有3D体积的绘画化动画静帧",
    "subject": "升降渡台",
    "zh": "绘画化三维。红围巾信使置身锈蚀的升降渡船。面部有棱角，水粉笔触沿立体切面铺开，冷青阴影与橙色窗光相接。",
    "en": "Painterly 3D animated film. A defiant dock messenger in a ripped red scarf clutches a sealed cylinder on a rusting elevator ferry. Angular sculpted cheekbones. Visible gouache brushstrokes painted across faceted volumes. Graphic deep teal shadows against molten orange windows. Asymmetric composition",
    "card": "moke-original-skill-3-0/references/styles/24-arcane.md"
  },
  {
    "id": "25",
    "name": "主流写实游戏CG",
    "category": "三维与定格",
    "medium": "写实3D游戏CG",
    "subject": "林间旧埠",
    "zh": "写实冒险游戏 CG。从背红色行囊的信使身后望向水淹林地与旧码头。磨旧皮革、苔木、树冠间的体积光逐层拉开纵深。",
    "en": "High fidelity realistic AAA adventure game cinematic CG. Third person view over the shoulder of a courier with a crimson backpack approaching a flooded forest ferry landing. Physically based worn leather and mossy timbers. Detailed volumetric rays through foliage and rich atmospheric depth",
    "card": "moke-original-skill-3-0/references/styles/25-aaa-game-realism.md"
  },
  {
    "id": "26",
    "name": "次世代军事写实CG（UE可选参考）",
    "category": "三维与定格",
    "medium": "写实3D CG",
    "subject": "蓝调登陆",
    "zh": "次世代军事写实 CG。背红色浮力包的信使在蓝调时分从充气艇踏入浅滩。低角度近水取景，湿织物、橡胶与飞溅水滴层次分明。",
    "en": "Next generation realistic military game CG cutscene. A field courier with a red flotation pack steps from a rigid inflatable boat into shallow surf at blue hour. Highly resolved tactical fabric and wet molded polymer. Dynamic low camera and cinematic volumetric mist. Physically rendered water spray",
    "card": "moke-original-skill-3-0/references/styles/26-unreal-engine-military.md"
  },
  {
    "id": "27",
    "name": "暗黑奇幻写实CG（Arnold可选参考）",
    "category": "三维与定格",
    "medium": "写实3D CG",
    "subject": "沉没的钟楼",
    "zh": "暗黑奇幻三维渲染。兜帽骑士带着红蜡封印，在半淹的哥特修道院等船。银色冷光与一盏烛火雕出刻花钢甲和破旧天鹅绒。",
    "en": "Dark fantasy realist 3D cinematic render. A hooded knight courier with a blood red wax seal waits for a bell ferry at a sunken gothic abbey. Deep engraved steel and frayed black velvet. Cold silver reflections and a single amber candle. Sculptural chiaroscuro",
    "card": "moke-original-skill-3-0/references/styles/27-arnold-dark-fantasy.md"
  },
  {
    "id": "28",
    "name": "中式暗黑神魔写实CG",
    "category": "三维与定格",
    "medium": "写实3D CG",
    "subject": "冥河铜牛",
    "zh": "中式暗黑神魔 CG。面具信使携朱符站在冥河渡口，锁链牵住巨大的青铜牛像。低机位仰视，绿火照见腐蚀祭器浮雕与焦漆。",
    "en": "Chinese dark myth realistic CG. A masked messenger with a vermilion talisman stands before a colossal bronze ox guardian chained to the pier of an underworld ferry. Corroded ritual reliefs and charred lacquer in green firelight. Heavy monumental shapes. Monumental low angle",
    "card": "moke-original-skill-3-0/references/styles/28-mobile-oriental-dark.md"
  },
  {
    "id": "29",
    "name": "三渲二·二维化着色3D",
    "category": "三维与定格",
    "medium": "保留三维体积的二维化着色",
    "subject": "飞越闸机",
    "zh": "三渲二。红色短夹克信使在未来水上电车旁翻过闸机。立体透视、利落描边和两阶硬阴影，青绿水面映衬白色建筑。",
    "en": "Cel shaded 3D animation frame. A futuristic ferry courier in a cropped crimson jacket vaults a turnstile beside a streamlined river tram. Crisp polygonal forms with clean ink contour and stepped two tone shadows. Graphic turquoise water and bright white architecture. Dramatic foreshortening",
    "card": "moke-original-skill-3-0/references/styles/29-cel-shaded-next-gen.md"
  },
  {
    "id": "30",
    "name": "国风卡通3D（光线作品参考）",
    "category": "三维与定格",
    "medium": "风格化3D动画",
    "subject": "荷叶快递",
    "zh": "国风卡通三维。圆脸小河灵穿红色绣花马甲，划着大荷叶经过水市。夸张手势、亮泽彩塑和热闹高饱和色块。",
    "en": "Playful Chinese cartoon 3D feature animation. A squat round faced river spirit courier in a red embroidered vest paddles a giant lotus leaf carrying a parcel past a bustling canal market. Broad comic facial shapes and exaggerated hands. Glossy painted clay volumes and saturated festive colors",
    "card": "moke-original-skill-3-0/references/styles/30-guofeng-cartoon-3d.md"
  },
  {
    "id": "31",
    "name": "古风美型乙女3D",
    "category": "三维与定格",
    "medium": "风格化美型3D",
    "subject": "灯舟赠书",
    "zh": "古风乙女三维。长发玉簪的青年公子在灯舟递出红绸信件。细腻立体五官、透亮皮肤、象牙色织锦与柔和桃色轮廓光。",
    "en": "Romantic Chinese historical otome game 3D portrait. A handsome adult nobleman with long ink black hair and a carved jade hairpin offers a red silk wrapped letter from a lantern ferry. Beautiful refined modeled face and soft translucent skin. Intricate ivory brocade and luminous peach rim light. Intimate eye contact",
    "card": "moke-original-skill-3-0/references/styles/31-otome-3d.md"
  },
  {
    "id": "32",
    "name": "毛绒玩偶3D",
    "category": "三维与定格",
    "medium": "毛绒材质3D",
    "subject": "毡布海浪",
    "zh": "毛绒玩偶三维。白兔邮差身穿红毡衣，乘坐布偶渡船穿过缝制的蓝色海浪。纽扣眼、纤维和接缝在柔光下清晰可见。",
    "en": "Plush toy 3D diorama photographed at tabletop height. A hand sewn white rabbit courier in a scarlet felt coat stands on a stuffed ferry floating on layers of stitched blue felt waves. Visible seams and individual fluffy fibers. Button eyes and tiny fabric envelope. Soft box lighting",
    "card": "moke-original-skill-3-0/references/styles/32-plush.md"
  },
  {
    "id": "33",
    "name": "体素方块3D",
    "category": "三维与定格",
    "medium": "方块体素3D",
    "subject": "方块秋港",
    "zh": "等距体素场景。红色邮船停在阶梯河岸旁，秋树、信使、船体与水波都用小立方体搭建。轮廓阶梯清楚，接触阴影柔和。",
    "en": "Isometric voxel art diorama entirely assembled from small solid cubes. A blocky red postal ferry with a tiny square courier moors at a stepped turquoise riverbank under cubic autumn trees. Clean pixel stepped silhouettes. Sculpted cubic waves. Soft ambient occlusion and crisp cast shadows",
    "card": "moke-original-skill-3-0/references/styles/33-voxel-pixel-3d.md"
  },
  {
    "id": "34",
    "name": "粘土定格动画",
    "category": "三维与定格",
    "medium": "粘土实物定格观感",
    "subject": "小船捎信",
    "zh": "黏土定格质感。瘦高邮差穿红雨衣站在歪斜小船上递信。黏土水浪有手工起伏，微缩木码头、暖色实景灯与浅景深。",
    "en": "Claymation stop motion miniature film still. A lanky clay postman in a red raincoat balances a letter on a crooked little ferry. Thumbprints on handmade plasticine faces and lumpy hand pressed blue waves. Painted wood pier. Practical warm studio bulbs and macro depth of field",
    "card": "moke-original-skill-3-0/references/styles/34-claymation.md"
  },
  {
    "id": "35",
    "name": "上美水墨动画",
    "category": "二维与插画",
    "medium": "写意水墨2D",
    "subject": "一纸烟波",
    "zh": "写意水墨动画。披蓑船夫撑黑舟经过芦苇，舟上一只朱红信箱。宣纸吸墨，枯笔与淡墨晕染交替，大幅留白作江面。",
    "en": "Traditional Chinese ink wash animation still on absorbent xuan paper. A tiny ferryman in a straw cape poles a black skiff with one vermilion letter box past a pale reed bank. Calligraphic dry brush and bleeding diluted ink. Vast unpainted paper is the river. Sparse poetic asymmetry",
    "card": "moke-original-skill-3-0/references/styles/35-shanghai-ink-animation.md"
  },
  {
    "id": "36",
    "name": "唯美古风仙侠2D动画",
    "category": "二维与插画",
    "medium": "清晰线稿与赛璐璐平涂动画",
    "subject": "云桥飞绫",
    "zh": "唯美古风仙侠二维动画。淡紫汉服的白发信使自拱桥飞向云舟，朱绫在空中画出曲线。纤细彩线、赛璐璐阴影与明亮山谷。",
    "en": "Lyrical 2D xianxia animation frame. A white haired female immortal courier in pale lavender hanfu floats from an arched stone bridge to a boat of clouds. A scarlet ribbon traces a graceful S curve. Precise fine colored outlines and flat cel shadows over a delicately painted luminous valley",
    "card": "moke-original-skill-3-0/references/styles/36-xianxia-guoman-2d.md"
  },
  {
    "id": "37",
    "name": "古风乙女厚涂插画",
    "category": "二维与插画",
    "medium": "精致厚涂2D插画",
    "subject": "月下折扇",
    "zh": "古风乙女厚涂。月下书生在船上展开系红结的折扇，蓝绸与玉兰花瓣相映。层叠手绘笔触、珠光高光与细致眼神。",
    "en": "Romantic historical Chinese otome illustration. A handsome adult scholar on a moonlit ferry opens a folding fan tied with a red silk knot. Elaborate hand painted 2D brushwork and radiant eyes. Layered pearl highlights over blue silk and magnolia petals. Intimate painterly portrait",
    "card": "moke-original-skill-3-0/references/styles/37-otome-2d.md"
  },
  {
    "id": "38",
    "name": "硬核泼墨动作2D",
    "category": "二维与插画",
    "medium": "刚劲线条与泼墨结合的2D",
    "subject": "破浪一跃",
    "zh": "泼墨动作二维画。系红腰带的剑客从船头跃出水墙。锐利墨线和断裂飞白斜贯纸面，黑色泼墨与纸白构成强烈动势。",
    "en": "Explosive black ink action drawing. A sword courier in a single red sash springs from the tip of a pitching ferry through a wall of spray. Ferocious tapered ink contours and sweeping broken brush marks. Huge splashes of black on bare paper. Extreme diagonal foreshortening. Flat graphic impact",
    "card": "moke-original-skill-3-0/references/styles/38-hardcore-ink-2d.md"
  },
  {
    "id": "39",
    "name": "国漫 2D ·《诡秘之主》参考",
    "category": "二维与插画",
    "medium": "作品参考入口 · 原创雾港场景",
    "subject": "雾港怀表",
    "zh": "参考《诡秘之主》动画的原创场景。红伞下的侦探信使在雾港蒸汽渡轮上看黄铜怀表。棱角分明的细线、赛璐璐阴影、普鲁士蓝铁艺港口与琥珀窗灯。",
    "en": "Victorian occult mystery in premium Chinese 2D donghua. A solitary detective courier beneath a scarlet umbrella studies a brass pocket watch on a fogbound steam ferry. Fine angular ink lines and precise cel shadows. Deep Prussian blue gaslit industrial harbor with intricate wrought iron tracery and amber window light. Gothic suspense",
    "card": "moke-original-skill-3-0/references/styles/39-neo-chinese-ink-2d.md"
  },
  {
    "id": "40",
    "name": "暖调复古赛璐璐2D",
    "category": "二维与插画",
    "medium": "手绘线稿与赛璐璐平涂2D",
    "subject": "岛邮夏日",
    "zh": "暖调复古赛璐璐。红帽邮差推着单车上岛船。奶黄色云朵、碧浅海与野花，柔和棕色手绘线叠在水粉背景上。",
    "en": "Warm nostalgic hand painted cel animation. A cheerful postal worker in a red cap rolls a bicycle onto a sunlit island ferry. Butter yellow clouds and turquoise shallows. Soft brown hand drawn contours and simple flat cel shade. Gouache background with painted wildflowers and gentle analog grain",
    "card": "moke-original-skill-3-0/references/styles/40-cel-anime-eva.md"
  },
  {
    "id": "41",
    "name": "复古日漫·手绘赛璐璐",
    "category": "二维与插画",
    "medium": "手绘线稿与赛璐璐平涂2D",
    "subject": "暮港飞行夹克",
    "zh": "复古日漫手绘赛璐璐。红色飞行夹克信使站在快船甲板上，港口吊机映着紫色晚霞。黑色线条粗细变化，分阶阴影和轻微胶片颗粒。",
    "en": "Retro late 1980s Japanese anime cel frame. A windblown adult courier in a vermilion flight jacket on the open deck of a high speed ferry. Harbor cranes glint in a violet sunset. Confident variable black contour and two step painted shadows. Hand painted mechanical detail and faint cel registration grain",
    "card": "moke-original-skill-3-0/references/styles/41-retro-anime.md"
  },
  {
    "id": "42",
    "name": "鬼灭之刃参考·二维动画",
    "category": "二维与插画",
    "medium": "清晰线面与层次背景结合的2D动画观感",
    "subject": "白浪回锋",
    "zh": "大正时代奇幻动作二维。原创红羽织女信使跃过木船边的白浪。墨笔轮廓、锋利阴影与细绘杉林峡谷，泡沫形成节奏鲜明的弧线。",
    "en": "Taisho era supernatural action anime frame. An original adult female courier in a plain red haori vaults from a flatboat above a graphic rushing wave of white foam. Bold brush ink contours and sharply cut cel shading against an intricately painted cedar ravine. Exuberant rhythmic arcs and dramatic rim light",
    "card": "moke-original-skill-3-0/references/styles/42-demon-slayer.md"
  },
  {
    "id": "43",
    "name": "咒术回战参考·都市奇幻2D",
    "category": "二维与插画",
    "medium": "线面鲜明的2D动画观感",
    "subject": "急停符印",
    "zh": "都市奇幻动作二维。穿红色连帽外套的信使俯身把纸符按在码头地面，黑色笔痕裂开反光。破碎细线、锐角阴影、低机位广角与冷色顶光。",
    "en": "Contemporary urban occult battle anime still. An original athletic courier in a red hooded jacket slams a paper charm onto a ferry terminal floor. Black calligraphic tendrils fracture the tile reflections. Thin aggressive broken lines and angular cel planes. Dynamic wide lens low perspective under cold strip lights",
    "card": "moke-original-skill-3-0/references/styles/43-jujutsu-kaisen.md"
  },
  {
    "id": "44",
    "name": "死神参考·型格2D",
    "category": "二维与插画",
    "medium": "强调轮廓与块面的2D动画观感",
    "subject": "甲板剪影",
    "zh": "型格二维。黑长衣红围巾的高挑信使站在纯白甲板边缘。极简黑色块面、修长比例与倾斜地平线，大面积亮白天空。",
    "en": "High contrast fashion forward 2D action anime key visual. A solitary tall courier in a sweeping black coat and red scarf on the edge of a brilliant white ferry deck. Razor sharp confident black ink shapes and long elegant proportions. Severe graphic shadow. Vast bleached sky with a single tilted horizon",
    "card": "moke-original-skill-3-0/references/styles/44-bleach.md"
  },
  {
    "id": "45",
    "name": "通透光色日系动画（精细背景）",
    "category": "二维与插画",
    "medium": "二维绘制，精细背景与简洁主体造型",
    "subject": "骤雨初晴",
    "zh": "通透光色日系二维。远处的单车信使带着红邮包经过渡轮坡道。积水折光、蓝天积云和细密缆线对照简洁的角色轮廓。",
    "en": "Luminous Japanese 2D animation background art. A distant courier on a bicycle with a red mailbag crosses a ferry ramp after a summer shower. Towering blue cumulus and bright sun refracted in puddles. Intricately painted cables and water highlights. Simple clean cel drawn figure and radiant atmospheric perspective",
    "card": "moke-original-skill-3-0/references/styles/45-makoto-shinkai.md"
  },
  {
    "id": "46",
    "name": "韩漫唯美偶像风",
    "category": "二维与插画",
    "medium": "二维线稿与平滑数字上色",
    "subject": "首尔夜信",
    "zh": "唯美韩漫。米白风衣青年在江上渡轮握着红色信封。清秀线稿、细腻渐变、明亮眼神与粉色城市散景。",
    "en": "Korean romance webtoon editorial portrait. A polished young adult male messenger with swept dark hair and a slim cream trench coat holding a red letter on a Seoul river ferry. Fine clean lines and glossy eyes. Smooth blush gradients and sparkling pale pink city lights. Elegant elongated proportions",
    "card": "moke-original-skill-3-0/references/styles/46-korean-webtoon-idol.md"
  },
  {
    "id": "47",
    "name": "韩漫写实硬派风",
    "category": "二维与插画",
    "medium": "二维硬派网漫绘制",
    "subject": "码头旧箱",
    "zh": "硬派写实韩漫。中年信使提着旧红皮箱从夜船走向巷口。低视点、沉重黑线、切面阴影与斜向冷雨。",
    "en": "Hardboiled realistic Korean webtoon panel. A middle aged dock courier with a creased face and battered red briefcase steps off a night ferry into an alley. Heavy angular black lines and carved shadows. Restrained desaturated digital painting. Strong low viewpoint and cold rain streaks",
    "card": "moke-original-skill-3-0/references/styles/47-korean-webtoon-realism.md"
  },
  {
    "id": "48",
    "name": "经典墨线网点超级英雄漫画2D",
    "category": "二维与插画",
    "medium": "二维墨线漫画与可控印刷网点",
    "subject": "越过船顶",
    "zh": "经典超级英雄漫画。原创银衣蒙面信使提红邮包越过渡船。粗黑墨线、大块阴影、青黄红套色与清晰印刷网点。",
    "en": "Vintage American superhero comic splash illustration. Original masked silver clad messenger swinging a scarlet mailbag as she bounds over a ferry roof. Strong black brush ink and chunky shadow blocks. Bright limited cyan yellow and red offset inks. Visible Ben Day dots and bold foreshortening",
    "card": "moke-original-skill-3-0/references/styles/48-american-superhero-comic.md"
  },
  {
    "id": "49",
    "name": "实验动画 ·《吉巴罗》参考",
    "category": "实验动画",
    "medium": "《爱，死亡和机器人》分集参考入口 · 原创金鸟场景",
    "subject": "金羽乱流",
    "zh": "参考《吉巴罗》的原创场景。钴蓝湿披风的信使抱着朱红包裹，金属鸟群从林间渡舟飞起。倾斜近景，金箔碎光、水面高光和深绿苔藓交错。",
    "en": "Experimental hyperreal painterly CG short film still. An original river courier in a wet cobalt cloak clutches a vermilion parcel as a flock of hundreds of hammered golden metal birds erupts from a forest ferry. Off balance close handheld framing. Fragmented glints of gold foil and dazzling specular water against dark saturated emerald moss. Tactile baroque detail and disorienting motion",
    "card": "moke-original-skill-3-0/references/styles/49-love-death-robots-comic.md"
  },
  {
    "id": "50",
    "name": "现代数字编辑插画",
    "category": "二维与插画",
    "medium": "二维数字插画，平面图形组织为主",
    "subject": "纸上渡船",
    "zh": "现代编辑插画。红色信封折成渡船，蓝色小人乘它越过一条深蓝波浪。剪纸几何、三色丝印、象牙白底与轻微纸纹。",
    "en": "Contemporary conceptual editorial illustration. A red paper envelope unfolds into a ferry carrying a tiny blue courier across a single wavy ink navy line. Cut paper geometry with crisp flat silhouettes. Three color screen print on ivory ground. Witty negative space and subtle toothy grain",
    "card": "moke-original-skill-3-0/references/styles/50-modern-illustration.md"
  },
  {
    "id": "51",
    "name": "时尚编辑摄影（Vogue参考）",
    "category": "商业摄影",
    "medium": "受控摄影表达，影棚或实景均可",
    "subject": "海风剪裁",
    "zh": "时尚编辑摄影。白色甲板上，模特身穿雕塑感朱红大衣，戴白手套。低机位配钴蓝晴空，硬光刻画衣料与姿态。",
    "en": "High fashion editorial photograph on the deck of a white ferry. Adult model in a monumental sculpted vermilion coat and ivory gloves holding a slim leather document case. Low camera against a clean cobalt sky. Strong angular pose and precise hard sunlight. Rich couture textile detail and sophisticated composition",
    "card": "moke-original-skill-3-0/references/styles/51-vogue-fashion.md"
  },
  {
    "id": "52",
    "name": "柔光低饱和极简生活方式摄影",
    "category": "商业摄影",
    "medium": "简洁自然光摄影表达",
    "subject": "靠窗折信",
    "zh": "低饱和生活方式摄影。亚麻衣袖的旅客在渡船窗边的浅木桌上折一封红信，旁有陶杯。阴天柔光、奶灰色与留白。",
    "en": "Quiet minimalist lifestyle photograph. A linen clad traveler folding a tiny red paper letter beside a ceramic cup at an airy pale oak table by a ferry window. Soft overcast natural light and restrained cream grey palette. Relaxed off center composition and tactile natural surfaces",
    "card": "moke-original-skill-3-0/references/styles/52-instagram-minimal.md"
  },
  {
    "id": "53",
    "name": "高端汽车广告视觉",
    "category": "商业摄影",
    "medium": "当次选择摄影或CG，默认摄影表达",
    "subject": "蓝调泊位",
    "zh": "高端汽车广告摄影。深朱红色电动双门旅行跑车停在空旷渡口。蓝调时分，前侧低机位，连贯高光沿车身曲线延伸。",
    "en": "Luxury automotive campaign photography. A pristine deep vermilion electric grand touring coupe on a deserted concrete ferry landing at blue hour. Low front three quarter angle. Clean uninterrupted reflections tracing the haunches. Cool sea mist and restrained architectural lines. Premium polished automotive lighting",
    "card": "moke-original-skill-3-0/references/styles/53-luxury-car-ad.md"
  },
  {
    "id": "54",
    "name": "魔法世界电影写实（哈利波特参考）",
    "category": "电影写实",
    "medium": "真人电影感写实表达",
    "subject": "邮政魔法厅",
    "zh": "魔法世界实拍。长袍邮务员在拱顶石厅放出一群红纸船。悬浮烛光照亮铜面与灰尘，石阶伸向暗水。",
    "en": "Live action magical academy fantasy. A robed adult postal clerk releasing a shoal of tiny folded red paper boats inside a vaulted stone ferry hall. Floating candlelight catches dust and burnished copper. Lived in old stone steps descend into black water. Tangible enchanting practical magic",
    "card": "moke-original-skill-3-0/references/styles/54-magic-wizarding-world.md"
  },
  {
    "id": "55",
    "name": "都市超自然电影写实",
    "category": "电影写实",
    "medium": "现实环境中的真人电影感表达",
    "subject": "城中浮鲸",
    "zh": "都市超自然实拍。红衣信使在通勤渡船上抬头，半透明巨鲸游过楼群。自然日光、玻璃反射和日常人群保留真实尺度。",
    "en": "Urban supernatural live action realism. A lone red coated courier on a busy everyday commuter ferry looks up at a colossal translucent whale floating between apartment buildings. Other passengers continue reading. Neutral hazy noon light with convincing reflections on sunlit glass and plausible atmospheric scale",
    "card": "moke-original-skill-3-0/references/styles/55-fantasy-supernatural.md"
  },
  {
    "id": "56",
    "name": "哥特吸血鬼电影写实",
    "category": "电影写实",
    "medium": "真人电影感哥特视觉",
    "subject": "夜航封蜡",
    "zh": "哥特吸血鬼年代片。面色苍白的贵族信使穿黑天鹅绒高领，在午夜船厅封缄红信。烛光与宝蓝月光分割银蕾丝和深木雕。",
    "en": "Gothic vampire costume drama photograph. A pale ageless aristocratic courier with subtle fangs in a high black velvet collar seals a crimson envelope inside an ornate midnight riverboat salon. Silver lace and dark carved wood. Single candelabrum against sapphire moonlight. Theatrical chiaroscuro",
    "card": "moke-original-skill-3-0/references/styles/56-vampire-gothic.md"
  },
  {
    "id": "57",
    "name": "写实奇幻生物视觉（狼人／兽人／龙）",
    "category": "电影写实",
    "medium": "可信实体与环境照明的写实表达",
    "subject": "龙驿",
    "zh": "写实奇幻生物。背红色邮具的两栖河龙在木码头俯身靠近船夫。湿爪承重，绳索下垂，自然光擦过斑驳鳞片。",
    "en": "Live action fantasy creature wildlife photography. A large amphibious river dragon with mottled slate scales and a red leather mail harness bends its horned head beside a ferryman at a wooden pier. Weight on wet claws and sagging ropes. Natural soft light across scales and believable animal anatomy",
    "card": "moke-original-skill-3-0/references/styles/57-werewolf-orc-dragon.md"
  },
  {
    "id": "58",
    "name": "现代丧尸末世电影写实",
    "category": "电影写实",
    "medium": "具有现场感的真人电影表达",
    "subject": "末班渡轮",
    "zh": "现代丧尸末世电影。背红色登山包的信使赶向最后一班渡轮。废弃车辆之间聚来踉跄人群，褪色日光与手持取景。",
    "en": "Contemporary zombie apocalypse survival film still. A courier wearing a red hiking pack climbs aboard the last departing ferry. A horde of shambling pale figures fills a deserted car terminal far behind. Desaturated midday sun and handheld documentary urgency. Overgrown abandoned cars and windswept litter",
    "card": "moke-original-skill-3-0/references/styles/58-zombie-apocalypse.md"
  },
  {
    "id": "59",
    "name": "西方宫廷年代电影写实",
    "category": "电影写实",
    "medium": "依既定时代组织的真人年代电影表达",
    "subject": "金舫密函",
    "zh": "十八世纪欧洲宫廷实拍。王室信使在金色驳船上递出朱封信件。烛光和反射日光照出奶白锦缎、刺绣袖口和层叠人物。",
    "en": "Eighteenth century European court period drama photograph. A powdered royal dispatch rider offers a scarlet sealed letter to a noblewoman on a gilded river barge. Candle glow on intricate cream silk brocade and embroidered cuffs. Formal layered composition and delicate reflected daylight",
    "card": "moke-original-skill-3-0/references/styles/59-western-royal-court.md"
  },
  {
    "id": "60",
    "name": "真人童话电影（梦幻／暗黑）",
    "category": "电影写实",
    "medium": "真人电影感，梦幻与暗黑为可选调性",
    "subject": "睡莲夜渡",
    "zh": "真人童话摄影。披红斗篷的信使登上胡桃壳船，驶入巨大的白睡莲之间。水珠、微小灯笼和蓝色暮霭放大尺度反差。",
    "en": "Dreamlike live action fairytale. A young adult messenger wearing a rich scarlet wool cloak boards a walnut shell ferry among giant white water lilies. A tiny lantern casts golden light across dewdrops. Authentic skin and textured fabric with magical scale. Misty blue woodland at twilight",
    "card": "moke-original-skill-3-0/references/styles/60-fairytale.md"
  },
  {
    "id": "61",
    "name": "黑帮犯罪电影写实",
    "category": "电影写实",
    "medium": "真人犯罪电影表达",
    "subject": "船宴",
    "zh": "黑帮犯罪电影。西装信使在船上餐厅递出红色皮袋，两人立于门口。温暖钨丝灯、橄榄绿暗部与烟雾拉开人物距离。",
    "en": "Live action organized crime drama. A sharp suited courier slides a red leather pouch across a private supper table in a riverboat restaurant. Two silent men in the doorway. Low warm tungsten practicals and smoke against deep olive shadows. Rich photographic grain and tense layered staging",
    "card": "moke-original-skill-3-0/references/styles/61-mafia-gangster.md"
  },
  {
    "id": "62",
    "name": "超能题材电影写实",
    "category": "电影写实",
    "medium": "现实基底与设定一致的异常效果",
    "subject": "悬停的浪",
    "zh": "超能实拍。红衣信使在通勤渡船上伸掌定住巨浪。逆光水滴与浪弧悬在甲板上方，广角强调身体和水的相对尺度。",
    "en": "Superhuman live action action film still. A commuter ferry messenger in a windblown red jacket freezes a breaking wave in midair with one outstretched palm. Suspended bright droplets and curling water form an arch over the deck. Credible grounded anatomy and wide angle backlit photography",
    "card": "moke-original-skill-3-0/references/styles/62-superpower-hero.md"
  },
  {
    "id": "63",
    "name": "中世纪奇幻电影写实",
    "category": "电影写实",
    "medium": "实体可信的真人奇幻电影表达",
    "subject": "苔石守渡人",
    "zh": "中世纪奇幻实拍。兜帽信使在雨中把红皮卷筒递给长着青苔的石质守渡人。木码头、茅草和锁甲让奇幻生物落在日常空间里。",
    "en": "Medieval low fantasy live action cinema. A hooded courier passes a red leather scroll case to a moss covered stone toll keeper at a busy wooden ferry in a rainy village. Handmade chainmail and thatch. Soft peat brown light. Tangible practical creature effects at human scale",
    "card": "moke-original-skill-3-0/references/styles/63-medieval-fantasy.md"
  },
  {
    "id": "64",
    "name": "西幻史诗电影写实",
    "category": "电影写实",
    "medium": "大尺度叙事中的真人电影感表达",
    "subject": "峡湾白城",
    "zh": "西幻史诗实拍。红旗下的小小船队穿过峡谷，远处白城跨越两座雪峰。层叠空气透视与斜照光束拉开宏大尺度。",
    "en": "Vast western high fantasy epic live action film still. A tiny mounted herald flies a scarlet pennant on a ferry leading an armada through a gorge toward a luminous white citadel spanning two snowy peaks. Layered aerial depth. Monumental shafts of late sunlight and physically convincing detail",
    "card": "moke-original-skill-3-0/references/styles/64-western-epic-fantasy.md"
  },
  {
    "id": "65",
    "name": "纪实感犯罪悬疑电影",
    "category": "电影写实",
    "medium": "克制可信的真人电影表达",
    "subject": "留在座位上的包",
    "zh": "纪实感犯罪悬疑。便衣调查员记录空荡候船室里遗落的红色邮包。日光灯、雨窗、磨旧座椅与冷静的远距离构图。",
    "en": "Observational true crime drama photograph. A weary plainclothes investigator documents a single abandoned red courier bag on a scuffed plastic seat in a nearly deserted modern ferry waiting room. Available fluorescent light and rain outside. Unposed wide documentary composition with restrained neutral colors",
    "card": "moke-original-skill-3-0/references/styles/65-true-crime-thriller.md"
  }
];

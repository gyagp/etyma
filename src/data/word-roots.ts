import type { EtymologyFamily } from '../lib/word-roots';
import { latinRootsExpansion } from './roots-latin';
import { greekAndGermanicRootsExpansion } from './roots-extra';

const baseWordRoots: EtymologyFamily[] = [
  {
    slug: 'filum-thread',
    title: '一根细线串起的世界',
    root: 'filum',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '线、丝（thread）',
    coreImage: '把散落纸页串成一叠的细线、人物侧脸的勾勒线条、灯泡里发光的细丝',
    story:
      '古罗马人口中的 filum 只是一根最普通的细线。中世纪书记官用一根线把散乱的文书穿孔挂起来，就有了 file（档案、文件）；士兵沿着一条线排成纵队前行，也是 file；用一根线条勾勒出人的侧影，变成了 profile；灯泡玻璃罩里通电发亮的细金属丝，就是 filament；而把一层细如发丝的柔肉切下来，正是 fillet（鱼片/里脊）。',
    note: '提示：表示“锉刀”的 file 来自古英语 fēol（原始日耳曼语“刮擦”），与拉丁语 filum（线）只是拼写巧合，并非同源。',
    curated: true,
    words: [
      {
        word: 'file',
        partOfSpeech: 'n. / v.',
        meaning: '文件；档案；纵队；归档',
        literal: '用一根线串在一起的文书',
        branch: '串连与排列',
        connection:
          '早期办公室没有文件夹，书记官用细线（filum）穿过纸张并排挂起，由此引申出“档案、电脑文件”以及像串珠一样“排成一列”。',
        example: 'She placed the signed report in the project file.',
        exampleZh: '她把签好字的报告放进了项目档案里。',
        scenePrompt:
          'A warm sunlit antique wooden desk where neat cream paper documents are threaded together on a bright terracotta cord hanging from a brass hook, showing how a single thread holds papers into a file, tactile editorial illustration, rich forest green and cream palette.',
        imageUrl: '/images/roots/filum-thread/file.webp',
      },
      {
        word: 'profile',
        partOfSpeech: 'n.',
        meaning: '侧面像；轮廓；个人简介',
        literal: 'pro-（向前）+ filum（线条）→ 沿边勾出的线条',
        branch: '轮廓线条',
        connection:
          '经由意大利语 profilo（沿边缘画线），最初指用一根清晰线条勾勒出的脸部侧面轮廓，后来引申为勾勒人物特点的“个人简介”。',
        example: 'The coin shows a sharp profile of the ancient queen.',
        exampleZh: '这枚硬币上刻着古代女王清晰的侧面轮廓。',
        scenePrompt:
          'An artist drawing a graceful side-view human face silhouette using one continuous glowing coral thread pinned along warm ivory paper on a forest-green studio board, illustrating how a single line forms a profile.',
        imageUrl: '/images/roots/filum-thread/profile.webp',
      },
      {
        word: 'filament',
        partOfSpeech: 'n.',
        meaning: '灯丝；细丝；花丝',
        literal: 'filum（细丝）+ -ment → 极细的丝状物',
        branch: '细丝结构',
        connection:
          '保留了“细线”最直观的画面：既指白炽灯里那根通电发光的纤细钨丝，也指植物花蕊里托起花药的细长花丝。',
        example: 'You can see the glowing filament inside the clear glass bulb.',
        exampleZh: '透过透明玻璃灯泡，你可以看见里面发亮的灯丝。',
        scenePrompt:
          'Close-up editorial illustration of a vintage clear glass light bulb resting on dark teal linen, with a delicate coiled tungsten filament glowing warm golden-orange like a luminous thread inside.',
        imageUrl: '/images/roots/filum-thread/filament.webp',
      },
      {
        word: 'fillet',
        partOfSpeech: 'n.',
        meaning: '无骨鱼片；里脊肉；发带',
        literal: '法语 filet（小细带、细条）',
        branch: '细带与长条',
        connection:
          '最早指绑在额头的“细发带”，后来厨师用来称呼沿脊骨切下的修长嫩肉条或无骨鱼片——外形就像一条干净利落的丝带。',
        example: 'He baked a fresh salmon fillet with lemon and herbs.',
        exampleZh: '他用柠檬和香草烤了一块新鲜的三文鱼排。',
        scenePrompt:
          'A clean culinary studio scene on a pale mint ceramic plate showing a neatly ribbon-shaped salmon fillet beside a curled rosemary sprig and a decorative linen ribbon echoing its slender band shape.',
        imageUrl: '/images/roots/filum-thread/fillet.webp',
      },
      {
        word: 'filigree',
        partOfSpeech: 'n.',
        meaning: '金银花丝工艺；精致的镂空细工',
        literal: 'filum（金属丝）+ granum（小颗粒）',
        branch: '细丝工艺',
        connection:
          '金匠把金银拉成发丝般细的金属线（filum），再点缀微小金珠，编织成蕾丝般的华丽首饰，直接体现了“丝线”的极致工艺。',
        example: 'The museum displayed a silver brooch made with delicate filigree.',
        exampleZh: '博物馆展出了一枚采用精致花丝工艺制作的银胸针。',
        scenePrompt:
          'Macro studio illustration of an artisan silver-and-gold filigree brooch on deep forest velvet, showcasing intricate woven metallic threads twisted into airy botanical swirls, warm studio rim lighting.',
        imageUrl: '/images/roots/filum-thread/filigree.webp',
      },
      {
        word: 'defile',
        partOfSpeech: 'n. / v.',
        meaning: '狭谷隘口；成纵队行进',
        literal: 'de- + file（细线、纵队）→ 排成单行通过',
        branch: '串连与排列',
        connection:
          '当山谷窄到只能容士兵排成一根细线般单列前行时，这种狭窄通道在军事与地理上就叫 defile（狭隘山道）。注：表示“玷污”的 defile 来自另一词源。',
        example: 'The hikers marched single-file through the narrow rocky defile.',
        exampleZh: '徒步者排成单列穿过了那条狭窄的岩石隘口。',
        scenePrompt:
          'An editorial landscape illustration of a dramatic narrow sunlit mountain canyon pass where tiny hikers in terracotta and cream jackets walk in one neat single-file thread winding between tall mossy cliffs.',
        imageUrl: '/images/roots/filum-thread/defile.webp',
      },
    ],
  },
  {
    slug: 'oddr-point',
    title: '多出来的那个尖角',
    root: 'oddr / *uzdaz',
    originLanguage: '古诺尔斯语 Old Norse',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '尖端、三角形的第三角（point / tip）',
    coreImage: '两个配成对后“多出来”的那一个孤零零的尖角，由此生出奇数、古怪与概率差',
    story:
      '在古诺尔斯语里，oddr 指武器或三角形凸出的“尖端”。把三个角两两配对，总有一个角落单凸出来——这就是 odd（奇数：除以二总多出 1）。多出来、落了单，自然让人觉得“不成对、有点奇怪”（odd）；而赌局或比赛里双方实力多出来的那一点点优势差距，演变成了 odds（赔率、胜算）；连日常生活里零零碎碎配不成套的小物件，也叫 oddments。',
    note: '历史趣闻：oddr 与古英语 ord（矛尖）同源于原始日耳曼语 *uzdaz（尖点），北欧维京人把“多出的第三点”带入英语后，塑造了 odd 家族。',
    curated: true,
    words: [
      {
        word: 'odd',
        partOfSpeech: 'adj.',
        meaning: '奇数的；奇怪的；不成对的',
        literal: '两两配对后多出来的那个“尖角”',
        branch: '落单与奇数',
        connection:
          '就像三只袜子两只配对后多出一只，或 5 个木块配成两对后凸出孤零零的 1 个：从“凸出的单数”自然滑向“不成对、显得古怪”。',
        example: 'Seven is an odd number, and I found an odd sock under the bed.',
        exampleZh: '七是奇数，我还在床底下找到了一只落单的袜子。',
        scenePrompt:
          'A playful tactile studio still life on cream linen: two neat matching pairs of folded olive-green socks on the left, and one single brightly striped terracotta sock standing out by itself beside three wooden triangles pointing upward.',
        imageUrl: '/images/roots/oddr-point/odd.webp',
      },
      {
        word: 'odds',
        partOfSpeech: 'n.',
        meaning: '几率；胜算；赔率；不和（at odds）',
        literal: '双方力量不相等时“多出的那点差距”',
        branch: '不平等与差值',
        connection:
          '既然 odd 表示“不配对、不相等”，复数 odds 最初就指双方强弱的“差距与让步”，进而演变为衡量一方占优多少的“胜算与概率”。',
        example: 'Against all odds, the small school team reached the finals.',
        exampleZh: '尽管胜算渺茫，这支小学校队还是闯进了决赛。',
        scenePrompt:
          'An editorial illustration of a brass balance scale tilted slightly on a pale lime tabletop, one side holding two small stones and the other holding three glowing amber pebbles showing the decisive extra edge.',
        imageUrl: '/images/roots/oddr-point/odds.webp',
      },
      {
        word: 'oddity',
        partOfSpeech: 'n.',
        meaning: '奇特的人或物；怪现象',
        literal: 'odd（孤立、与众不同）+ -ity（性质）',
        branch: '奇特之物',
        connection:
          '当某件东西像“多出的尖角”一样无法归入常规成对分类时，它就成了橱窗里引人驻足的 oddity（稀奇玩意儿）。',
        example: 'A square watermelon was the biggest oddity at the harvest fair.',
        exampleZh: '一个方形西瓜成了丰收市集上最稀奇的玩意儿。',
        scenePrompt:
          'A charming sunlit market shelf filled with rows of round green watermelons, while one perfectly cube-shaped watermelon sits proudly in the center spotlight, tactile 3D editorial illustration.',
        imageUrl: '/images/roots/oddr-point/oddity.webp',
      },
      {
        word: 'oddment',
        partOfSpeech: 'n.',
        meaning: '零头；散件；剩余碎布',
        literal: 'odd（不成套的零散物）+ -ment',
        branch: '零散余料',
        connection:
          '裁缝剪完整匹布、木匠切完大木料后，总剩下几块配不成对的边角料——这些零星多出来的散件就是 oddments。',
        example: 'She stitched colorful fabric oddments into a cozy patchwork quilt.',
        exampleZh: '她把五颜六色的零碎布头缝成了一床温暖的拼布被。',
        scenePrompt:
          'A cozy craft table viewed from above showing neat rolls of whole fabric on one side and charming leftover triangular fabric oddments in teal, lime, and coral being stitched together into a bright patchwork square.',
        imageUrl: '/images/roots/oddr-point/oddment.webp',
      },
      {
        word: 'oddly',
        partOfSpeech: 'adv.',
        meaning: '奇怪地；反常地；出人意料地',
        literal: '以“不成对、超出常规”的方式',
        branch: '落单与奇数',
        connection:
          '当一件事偏离大家习以为常的整齐节奏、像凸出的尖点一样显得突兀时，我们就用 oddly 来形容这种出乎意料的感觉。',
        example: 'The busy train station felt oddly quiet on Sunday morning.',
        exampleZh: '平日繁忙的火车站在周日清晨显得出奇地安静。',
        scenePrompt:
          'A sunlit modern train platform completely empty except for one calm orange cat sitting on a sleek mint bench under soaring quiet arches, conveying an oddly peaceful stillness.',
        imageUrl: '/images/roots/oddr-point/oddly.webp',
      },
    ],
  },
  {
    slug: 'specere-look',
    title: '一双望向世界的眼睛',
    root: 'specere / spect-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '看、观察（to look / to see）',
    coreImage: '用眼睛打量、回头重看、向内细查、望向远方前景',
    story:
      '拉丁语动词 specere 意为“看”，在英语里长出了一棵枝叶极其繁茂的大树：戴在眼前的镜片是 spectacles；坐在看台上看比赛的人是 spectator；走进去仔细察看（in- + spect）就是 inspect；愿意再次回头郑重看待的人，赢得了你的 respect（尊重）；透过棱镜看到的色彩光带，是 spectrum（光谱）；而站在高处向前望去的风景与未来，正是 prospect（前景）。',
    curated: true,
    words: [
      {
        word: 'inspect',
        partOfSpeech: 'v.',
        meaning: '检查；视察；细看',
        literal: 'in-（向里）+ specere（看）→ 凑近往里看',
        branch: '细致察看',
        connection:
          '不是远远瞥一眼，而是带着放大镜凑近内部（in-）仔细观察（spect），因此成为“检查、检验”。',
        example: 'Engineers inspect the bridge cables every spring.',
        exampleZh: '工程师每年春天都会仔细检查桥梁缆索。',
        scenePrompt:
          'A tactile editorial close-up of a brass magnifying glass hovering over an intricate open mechanical pocket watch on a forest-green workbench, revealing tiny golden gears in sharp focus.',
        imageUrl: '/images/roots/specere-look/inspect.webp',
      },
      {
        word: 'respect',
        partOfSpeech: 'n. / v.',
        meaning: '尊重；敬重；方面',
        literal: 're-（再次、回头）+ specere（看）→ 值得再看一眼',
        branch: '情感态度',
        connection:
          '古罗马人把“忍不住回头再看、认真正视对方”视为敬意，于是 re-spect 从“回头看”演变成了“尊重”。',
        example: 'Good teammates show respect by listening carefully to each other.',
        exampleZh: '优秀的队友通过认真倾听来表达彼此的尊重。',
        scenePrompt:
          'Two stylized wooden figures on a sunlit stone terrace turning warmly toward each other with attentive posture and a small glowing lantern between them, evoking mutual admiration and looking back with care.',
        imageUrl: '/images/roots/specere-look/respect.webp',
      },
      {
        word: 'spectator',
        partOfSpeech: 'n.',
        meaning: '观众；旁观者',
        literal: 'spect-（观看）+ -ator（做动作的人）',
        branch: '观看场景',
        connection:
          '从古罗马圆形剧场到今天的绿茵场，坐在看台上专心“看”而不亲自上场的人，就是 spectator。',
        example: 'Thousands of spectators cheered as the runner crossed the line.',
        exampleZh: '当跑者冲过终点线时，成千上万的观众欢呼起来。',
        scenePrompt:
          'A bright editorial view of tiered stadium seats filled with cheerful stylized spectators holding mint and coral pennants, looking down toward a sunlit running track below.',
        imageUrl: '/images/roots/specere-look/spectator.webp',
      },
      {
        word: 'spectrum',
        partOfSpeech: 'n.',
        meaning: '光谱；频谱；广泛范围',
        literal: 'specere（看）→ 映入眼帘的影像与光带',
        branch: '可见之象',
        connection:
          '牛顿用三棱镜把白光拆成肉眼可见的七彩光带时，借用拉丁语“显现之象”命名为 spectrum，后来也指事物连续分布的全部范围。',
        example: 'A glass prism splits sunlight into a bright color spectrum.',
        exampleZh: '玻璃三棱镜将阳光分解成一道明亮的彩色光谱。',
        scenePrompt:
          'A crisp triangular crystal glass prism resting on a pale cream studio surface, catching a beam of sunlight and projecting a vivid warm rainbow spectrum ribbon across the table.',
        imageUrl: '/images/roots/specere-look/spectrum.webp',
      },
      {
        word: 'prospect',
        partOfSpeech: 'n.',
        meaning: '前景；展望；远景',
        literal: 'pro-（向前）+ specere（看）→ 向前望见的风景',
        branch: '时间与方向',
        connection:
          '站在山顶向前方（pro-）眺望（spect），眼前开阔的山谷就是实景的 prospect，引申到时间维度便是未来的“前景与希望”。',
        example: 'The prospect of studying abroad excited the whole class.',
        exampleZh: '出国游学的前景让全班同学都兴奋不已。',
        scenePrompt:
          'An inspiring editorial overlook from a sunlit hilltop terrace looking forward over winding green valleys toward a bright golden horizon and distant coastal hills, symbolizing forward vision.',
        imageUrl: '/images/roots/specere-look/prospect.webp',
      },
      {
        word: 'perspective',
        partOfSpeech: 'n.',
        meaning: '透视画法；视角；观点',
        literal: 'per-（穿透）+ specere（看）→ 透过画面看清纵深',
        branch: '观看方式',
        connection:
          '文艺复兴画家研究如何透过（per-）画布看见立体纵深，创造了“透视法”；换一个站位看世界，就是换一种“视角与观点”。',
        example: 'Traveling to new cities can give you a fresh perspective.',
        exampleZh: '去新的城市旅行能带给你全新的视角。',
        scenePrompt:
          'An architectural editorial scene of a tree-lined avenue with clean perspective guidelines converging smoothly toward a distant warm sunlit archway, with a small sketchbook frame in the foreground.',
        imageUrl: '/images/roots/specere-look/perspective.webp',
      },
    ],
  },
  {
    slug: 'portare-carry',
    title: '搬运与渡口间的流动',
    root: 'portare / portus',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '搬运、携带、通道（to carry / harbor）',
    coreImage: '随身提起的轻便物品、跨过海港运进运出的货物、带回来的消息',
    story:
      '拉丁语 portare 表示“搬运、携带”，与 portus（港口、通道）血脉相连。能随手拎着走的，叫 portable（便携的）；穿过（trans-）山海把人与货搬运过去，是 transport（运输）；从外面搬进港口是 import（进口），搬出港口是 export（出口）；把前线见闻带回来（re- + port）讲给大家听，就是 report（报道）；从下方托举（sub- + port）住重量，则成了 support（支持）。',
    curated: true,
    words: [
      {
        word: 'portable',
        partOfSpeech: 'adj.',
        meaning: '便携式的；轻便的',
        literal: 'port-（携带）+ -able（能够……的）',
        branch: '随身携带',
        connection:
          '直接保留了“可提着走”的原意：小到折叠小风扇、便携音箱，只要一个人能轻松拎起携带，就是 portable。',
        example: 'We packed a portable speaker for the beach picnic.',
        exampleZh: '我们为海滩野餐带了一台便携音箱。',
        scenePrompt:
          'A sleek mint-and-tangerine compact portable radio speaker with a leather carry strap resting beside a backpack on a sunlit wooden picnic bench, emphasizing lightness and easy carrying.',
        imageUrl: '/images/roots/portare-carry/portable.webp',
      },
      {
        word: 'transport',
        partOfSpeech: 'n. / v.',
        meaning: '运输；交通工具；运送',
        literal: 'trans-（跨越）+ portare（搬运）→ 跨过距离运送',
        branch: '跨城搬运',
        connection:
          '把人或货物从河岸、城市的一端搬运到另一端（trans-），无论是货轮、列车还是骑行通勤，核心都在“跨越距离的搬运”。',
        example: 'Electric buses make public transport cleaner and quieter.',
        exampleZh: '电动公交车让公共交通更清洁、更安静。',
        scenePrompt:
          'A lively stylized editorial diorama showing a sleek orange train gliding across a mint bridge above a calm river carrying a small cargo boat, visually illustrating carrying goods and people across.',
        imageUrl: '/images/roots/portare-carry/transport.webp',
      },
      {
        word: 'import',
        partOfSpeech: 'n. / v.',
        meaning: '进口；输入；导入',
        literal: 'in-（进入）+ portare（运送）→ 运进港口',
        branch: '贸易进出',
        connection:
          '商船把远方的香料、水果运进（in-）本国港口，这就是 import；今天往软件里“导入”数据，也是把外部资料搬进来。',
        example: 'Northern countries often import fresh tropical fruit in winter.',
        exampleZh: '北方国家冬天经常进口新鲜的热带水果。',
        scenePrompt:
          'A warm harbor editorial illustration of colorful wooden crates of citrus fruit being gently lifted by a crane from a cargo ship inward onto a sunlit green pier.',
        imageUrl: '/images/roots/portare-carry/import.webp',
      },
      {
        word: 'report',
        partOfSpeech: 'n. / v.',
        meaning: '报告；报道；汇报',
        literal: 're-（带回）+ portare（携带）→ 把消息带回来',
        branch: '传递信息',
        connection:
          '被派往远方的探险者或记者，把亲眼所见的信息一路“搬回”（re-port）给大家，便成了今天的“报道、实验报告”。',
        example: 'The student wrote a clear science report on local bird migration.',
        exampleZh: '这名学生写了一份关于本地候鸟迁徙的清晰科学报告。',
        scenePrompt:
          'A young field notebook filled with bird sketches, a brass compass, and a warm cup of tea laid out on a study desk as if freshly carried back from a nature expedition to share findings.',
        imageUrl: '/images/roots/portare-carry/report.webp',
      },
      {
        word: 'support',
        partOfSpeech: 'n. / v.',
        meaning: '支撑；支持；鼓励',
        literal: 'sub-（在下方）+ portare（承载）→ 从下面托住',
        branch: '托举承重',
        connection:
          '石桥的拱柱从下方（sub-）稳稳托住桥面，朋友在低谷时为你分担重量——从物理承重到情感鼓励，全都是“从下方扛起”。',
        example: 'Strong arches support the weight of the ancient stone bridge.',
        exampleZh: '坚固的石拱支撑着这座古老石桥的重量。',
        scenePrompt:
          'An architectural editorial illustration of graceful warm limestone arches rising from calm teal water, steadily holding up a sunlit garden footbridge above.',
        imageUrl: '/images/roots/portare-carry/support.webp',
      },
    ],
  },
  {
    slug: 'graph-write',
    title: '刻画与书写的印记',
    root: 'graphein (-graph)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '刻画、书写、描绘（to write / to draw）',
    coreImage: '用笔芯、光影、大地线条和舞步在世界中留下的“书写痕迹”',
    story:
      '古希腊语 graphein 最初指在泥板或石块上“刻划、书写”。由此，写下自己一生故事的是 biography（传记）；用光线在感光面上作画的是 photograph（照片：光 + 画）；描绘地球山河版图的是 geography（地理：大地 + 描绘）；铅笔里能留下字迹的黑色矿石是 graphite（石墨）；而亲手写下的名字，就是 autograph（亲笔签名）。',
    curated: true,
    words: [
      {
        word: 'photograph',
        partOfSpeech: 'n.',
        meaning: '照片；相片',
        literal: 'photo-（光）+ graph（绘画、书写）→ 用光画出的画',
        branch: '光影记录',
        connection:
          '照相机按下快门的瞬间，其实是让阳光穿过镜头，在底片或传感器上“作画”（graph），所以照片字面上就是“光之画”。',
        example: 'This vintage photograph captures the harbor at sunrise.',
        exampleZh: '这张老照片定格了日出时的海港。',
        scenePrompt:
          'A classic cream-and-forest vintage camera resting beside a sunlit window, where a golden beam of light enters the lens and projects a delicate coastal sunrise picture onto an instant photo card.',
        imageUrl: '/images/roots/graph-write/photograph.webp',
      },
      {
        word: 'geography',
        partOfSpeech: 'n.',
        meaning: '地理；地形地貌',
        literal: 'geo-（大地）+ graphy（描绘）→ 描绘大地的学问',
        branch: '描绘世界',
        connection:
          '古代地理学家背着测量工具走遍山川海岸，把大地的起伏与河流一笔一画记录成地图，就是“书写大地”。',
        example: 'Geography helps us understand why rivers shape whole cities.',
        exampleZh: '地理学帮助我们理解河流为何能塑造整座城市。',
        scenePrompt:
          'A tactile 3D relief map unrolled on an explorer desk, showing sculpted emerald mountains, winding turquoise rivers, and miniature brass dividers sketching contours across the land.',
        imageUrl: '/images/roots/graph-write/geography.webp',
      },
      {
        word: 'biography',
        partOfSpeech: 'n.',
        meaning: '传记；生平记录',
        literal: 'bio-（生命）+ graphy（书写）→ 书写一个人的生命',
        branch: '文字叙事',
        connection:
          '把一个人一生走过的路、做出的选择与思考用文字完整写下来，就成了“生命之书”——biography。',
        example: 'I just finished reading an inspiring biography of Marie Curie.',
        exampleZh: '我刚读完一本鼓舞人心的居里夫人传记。',
        scenePrompt:
          'An open linen-bound hardcover book on a warm wooden desk with a fountain pen, pressed botanical leaf, and a small timeline ribbon emerging softly from the pages.',
        imageUrl: '/images/roots/graph-write/biography.webp',
      },
      {
        word: 'graphite',
        partOfSpeech: 'n.',
        meaning: '石墨；铅笔芯原料',
        literal: 'graph-（书写）+ -ite（矿物）→ 用来写字的石头',
        branch: '书写工具',
        connection:
          '18 世纪矿物学家发现这种柔软乌黑的碳矿物最擅长在纸上留下流畅线条，于是直接用“书写之石”为它命名，这就是铅笔芯的核心。',
        example: 'Artists use soft graphite pencils to shade smooth shadows.',
        exampleZh: '画家常用柔软的石墨铅笔来铺出细腻的阴影。',
        scenePrompt:
          'Close-up studio illustration of dark metallic-sheen raw graphite crystals beside a freshly sharpened cedar pencil drawing a smooth sweeping charcoal curve on thick cream sketch paper.',
        imageUrl: '/images/roots/graph-write/graphite.webp',
      },
      {
        word: 'autograph',
        partOfSpeech: 'n. / v.',
        meaning: '亲笔签名；给……签名',
        literal: 'auto-（自己）+ graph（书写）→ 本人亲手写下',
        branch: '文字叙事',
        connection:
          '不是印刷体也不是代签，而是本人（auto-）亲自提笔写下（graph）的独一无二的笔迹。',
        example: 'The young violinist gladly signed an autograph on the program.',
        exampleZh: '这位年轻的小提琴手愉快地在节目单上签下了自己的名字。',
        scenePrompt:
          'A celebratory backstage desk with a sleek forest-green fountain pen resting beside a cream concert booklet adorned with an expressive sweeping golden ink flourish instead of legible letters.',
        imageUrl: '/images/roots/graph-write/autograph.webp',
      },
    ],
  },
  {
    slug: 'chronos-time',
    title: '沿着时间之河前行',
    root: 'khronos (chron-)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '时间（time）',
    coreImage: '像齿轮一样咬合同步的时钟、按年代串起的编年史、历久绵长的持续状态',
    story:
      '古希腊语 khronos 就是“时间”。按时间先后把历史大事一一记下来，叫做 chronicle（编年史）；把多块表或多个动作调到同一时刻（syn- 共同 + chron 时间），就是 synchronize（同步）；长期持续、拖延很久的状况，叫 chronic（慢性的、长期的）；而一个不属于那个时代的物件突然穿越出现（ana- 错置 + chron），便是 anachronism（时代错乱）。',
    curated: true,
    words: [
      {
        word: 'chronicle',
        partOfSpeech: 'n. / v.',
        meaning: '编年史；年代记；按时间记录',
        literal: 'chron-（时间）+ -icle → 按时间顺序排列的记事',
        branch: '记录时间',
        connection:
          '像把一年的春夏秋冬一页页装订成册，chronicle 忠实沿着时间轴记录一座城市、一支球队或一段旅程的变迁。',
        example: 'Her travel journal became a vivid chronicle of the coast.',
        exampleZh: '她的旅行日记成了那片海岸生动的编年记录。',
        scenePrompt:
          'A sunlit museum library table featuring an accordion-folded illustrated timeline scroll beside a brass hourglass, flowing gracefully from ancient sails to modern rooftops.',
        imageUrl: '/images/roots/chronos-time/chronicle.webp',
      },
      {
        word: 'synchronize',
        partOfSpeech: 'v.',
        meaning: '使同步；同时发生',
        literal: 'syn-（一起）+ chron-（时间）+ -ize → 对齐到同一时间',
        branch: '校准时间',
        connection:
          '无论是乐队合奏前统一节拍，还是两台设备对齐日历，核心都是让彼此的“时间”严丝合缝地步调一致。',
        example: 'The dancers practiced for weeks to synchronize every leap.',
        exampleZh: '舞者们练习了好几周，好让每一次跳跃都完全同步。',
        scenePrompt:
          'Two gleaming brass pocket clocks and interlocking lime-and-teal gears aligned in perfect symmetry on a clean cream studio mat, their hands pointing to the exact same angle.',
        imageUrl: '/images/roots/chronos-time/synchronize.webp',
      },
      {
        word: 'chronic',
        partOfSpeech: 'adj.',
        meaning: '慢性的；长期持续的',
        literal: 'chron-（时间）+ -ic → 持续很长时间的',
        branch: '时间跨度',
        connection:
          '在医学与日常表达里，chronic 并不等于“剧烈”，它的本义是“拖得很久、经年累月”，比如长期缺觉或慢性咳嗽。',
        example: 'Better sleep habits helped ease his chronic fatigue.',
        exampleZh: '更规律的睡眠习惯缓解了他的长期疲劳。',
        scenePrompt:
          'A calm editorial still life of an evergreen bonsai tree beside a softly worn stone sundial with long afternoon shadows, conveying slow, enduring passage of time.',
        imageUrl: '/images/roots/chronos-time/chronic.webp',
      },
      {
        word: 'chronology',
        partOfSpeech: 'n.',
        meaning: '年代学；时间顺序表',
        literal: 'chron-（时间）+ -logy（研究、条理）',
        branch: '记录时间',
        connection:
          '把散落的事件理清“谁先谁后”，排成一条清清楚楚的因果时间线，就是 chronology。',
        example: 'The exhibit arranges the inventions in clear chronology.',
        exampleZh: '这场展览按清晰的时间顺序陈列了各项发明。',
        scenePrompt:
          'Stepping-stone display pedestals curving across a bright gallery room, progressing from a clay oil lamp to a brass lantern to a sleek modern LED desk lamp in orderly sequence.',
        imageUrl: '/images/roots/chronos-time/chronology.webp',
      },
      {
        word: 'anachronism',
        partOfSpeech: 'n.',
        meaning: '时代错乱；格格不入的旧物',
        literal: 'ana-（逆、错位）+ chron-（时间）→ 放错时代的东西',
        branch: '时间错位',
        connection:
          '如果古装电影里一位中世纪骑士手腕上戴着智能手表，这种“走错时间片场”的画面就是典型的 anachronism。',
        example: 'A smartphone in a medieval painting would be a funny anachronism.',
        exampleZh: '中世纪油画里若出现一部智能手机，那就是个好笑的时代错乱。',
        scenePrompt:
          'A playful editorial still life of a medieval knight gleaming iron helmet resting on velvet right beside a bright orange modern digital wristwatch, humorously contrasting two eras.',
        imageUrl: '/images/roots/chronos-time/anachronism.webp',
      },
    ],
  },
  {
    slug: 'sal-salt',
    title: '一撮白盐换来的烟火与薪水',
    root: 'sal',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '盐（salt）',
    coreImage: '古罗马士兵领到的买盐津贴、撒上细盐的鲜绿沙拉与咸香调味酱',
    story:
      '在冰箱诞生前的古罗马时代，盐既能保鲜食物又是稀缺物资。发给士兵买盐的津贴叫 salarium，演变成了今天的 salary（薪水）；撒上盐和橄榄油的鲜脆蔬菜，就是 salad（沙拉）；把食材加盐熬成提味酱汁，先后衍生出 sauce（酱汁）与热情的 salsa（莎莎酱）；而用盐水腌制风干的香肠，正是 salami；在科学领域，直接保留原形的 saline 指含盐的生理盐水。',
    note: '趣味延伸：英语里形容一个人“值得他拿的薪水”（worth one’s salt），字面意思就是“配得上他领的那份盐”！',
    curated: true,
    words: [
      {
        word: 'salary',
        partOfSpeech: 'n.',
        meaning: '薪水；固定工资',
        literal: 'sal（盐）+ -arium（津贴）→ 用来买盐的钱',
        branch: '报酬与价值',
        connection:
          '古罗马军团与官员曾领取专门购买食盐的补贴 salarium，后来演变成按月发放的正式“薪水”。',
        example: 'She saved part of her first salary to buy a travel guitar.',
        exampleZh: '她把第一份薪水的一部分存起来买了一把旅行吉他。',
        scenePrompt:
          'A sunlit antique wooden desk holding a small mint ceramic bowl of sparkling white sea salt crystals right beside a neatly tied linen pouch spilling warm gleaming brass coins.',
        imageUrl: '/images/roots/sal-salt/salary.webp',
      },
      {
        word: 'salad',
        partOfSpeech: 'n.',
        meaning: '沙拉；凉拌鲜蔬',
        literal: '拉丁语 herba salata → 撒了盐的嫩叶蔬菜',
        branch: '咸香餐桌',
        connection:
          '古罗马人把刚采摘的鲜嫩生菜简单撒上一撮盐拌着吃，这种“盐拌青菜”就是 salad 最初的样子。',
        example: 'We tossed a crisp green salad with lemon juice and olive oil.',
        exampleZh: '我们用柠檬汁和橄榄油拌了一碗爽脆的绿叶沙拉。',
        scenePrompt:
          'A wide pale-mint ceramic bowl brimming with crisp emerald lettuce leaves, cherry tomatoes, and cucumber slices as fine white sea salt crystals gently sprinkle down in warm morning sunlight.',
        imageUrl: '/images/roots/sal-salt/salad.webp',
      },
      {
        word: 'sauce',
        partOfSpeech: 'n.',
        meaning: '酱汁；调味汁',
        literal: '拉丁语 salsa（加盐调味的）经古法语变为 sauce',
        branch: '咸香餐桌',
        connection:
          '从“用盐调过味的汁水”发展成各式各样给菜肴画龙点睛的浓香酱汁——法语发音演变把 al 柔化成了 au。',
        example: 'Grandma simmered a rich tomato sauce with fresh basil.',
        exampleZh: '奶奶用新鲜罗勒小火慢炖了一锅浓郁的番茄酱汁。',
        scenePrompt:
          'A cozy kitchen still life of a glossy terracotta gravy boat pouring rich velvety tomato sauce over handmade pasta, with a tiny wooden spoon of flaky sea salt beside fresh basil leaves.',
        imageUrl: '/images/roots/sal-salt/sauce.webp',
      },
      {
        word: 'salsa',
        partOfSpeech: 'n.',
        meaning: '莎莎辣酱；萨尔萨舞',
        literal: '西班牙语沿用拉丁语 salsa（咸香调料汁）',
        branch: '咸香餐桌',
        connection:
          '与 sauce 其实是同一拉丁语原词的“亲姐妹”：在西班牙语里保留了清晰拼写，还引申出像辣酱一样热辣带感的拉丁舞！',
        example: 'Fresh mango salsa adds bright flavor to grilled fish.',
        exampleZh: '新鲜芒果莎莎酱为烤鱼增添了清爽明亮的风味。',
        scenePrompt:
          'A rustic stone mortar filled with colorful diced ripe tomatoes, bright lime wedges, emerald cilantro, and a tiny terracotta dish of coarse sea salt on a sunny lime linen cloth.',
        imageUrl: '/images/roots/sal-salt/salsa.webp',
      },
      {
        word: 'saline',
        partOfSpeech: 'adj. / n.',
        meaning: '含盐的；生理盐水',
        literal: 'sal（盐）+ -ine（……性质的）',
        branch: '自然与医学',
        connection:
          '最忠实保留了拉丁语“盐”的拼写，用来形容天然咸水湖，以及医院里与人体渗透压一致的温和生理盐水。',
        example: 'Doctors use sterile saline solution to gently rinse eyes.',
        exampleZh: '医生使用无菌生理盐水轻柔冲洗眼睛。',
        scenePrompt:
          'A clean bright scientific still life featuring a clear glass dropper bottle of sparkling clear water beside geometric white sea salt crystals on a pale cream laboratory tray.',
        imageUrl: '/images/roots/sal-salt/saline.webp',
      },
    ],
  },
  {
    slug: 'ducere-lead',
    title: '顺着沟渠与指挥棒向前引路',
    root: 'ducere / duct-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '引导、带领（to lead）',
    coreImage: '把水流引向远方的石拱渠、牵引乐团的指挥棒、把潜能慢慢带出来的教育',
    story:
      '拉丁语 ducere 意思是“牵引、领路”。老师把孩子藏在心里的好奇与才华“往外引出来”（e- 向外 + ducere），这就是 educate（教育）；站在舞台中央把所有乐器声部“领到一起”（con- 共同 + duct），就是 conduct（指挥、传导）；把想法往前带给观众，成为 produce（生产、制作）；把新朋友“领进门”（intro- 向内 + duce），叫 introduce；而古罗马凌空架起引水进城的高架石渠，正是 aqueduct（引水渠）。',
    curated: true,
    words: [
      {
        word: 'educate',
        partOfSpeech: 'v.',
        meaning: '教育；培养；启发',
        literal: 'e-（向外）+ ducere（引导）→ 把内在潜能引导出来',
        branch: '启发与成长',
        connection:
          '教育本来不是“往脑子里硬塞”，它的拉丁词根恰恰相反——像引出泉水一样，把学习者内在的思考力“带出来”。',
        example: 'Great museums educate visitors through hands-on experiments.',
        exampleZh: '优秀的博物馆通过动手实验启发和教育参观者。',
        scenePrompt:
          'An inspiring editorial scene of an open cream sketchbook from which a glowing trail of tiny origami birds and sprouting mint leaves rises gently upward toward warm sunlight.',
        imageUrl: '/images/roots/ducere-lead/educate.webp',
      },
      {
        word: 'conduct',
        partOfSpeech: 'v. / n.',
        meaning: '指挥；传导；举止行为',
        literal: 'con-（一起）+ duct（引导）→ 带领大家协同前行',
        branch: '统筹与传导',
        connection:
          '乐团指挥把数十件乐器引向同一个节拍，铜线把电流一路引向灯泡，人引导自己日常的言行举止——全是“顺畅引流”。',
        example: 'Copper wires conduct electricity efficiently across the circuit.',
        exampleZh: '铜线在电路中高效地传导电流。',
        scenePrompt:
          'A sleek wooden conductor baton poised above a warm music stand in a deep forest-green concert hall, trailing delicate luminous golden-lime sound waves uniting floating musical shapes.',
        imageUrl: '/images/roots/ducere-lead/conduct.webp',
      },
      {
        word: 'introduce',
        partOfSpeech: 'v.',
        meaning: '介绍；引入；推行',
        literal: 'intro-（向里面）+ ducere（带入）→ 领进门认识大家',
        branch: '引入与呈现',
        connection:
          '把一位新同学或一项新技术从门外“牵着走进来”（intro-duce）介绍给全场，便有了今天的“介绍、引进”。',
        example: 'Let me introduce you to our new robotics club mentor.',
        exampleZh: '让我把你介绍给我们机器人社团的新导师。',
        scenePrompt:
          'A welcoming sunlit sunlit doorway painted deep forest green opening onto a cozy creative studio, with a warm golden path leading gracefully from outside into the room.',
        imageUrl: '/images/roots/ducere-lead/introduce.webp',
      },
      {
        word: 'produce',
        partOfSpeech: 'v. / n.',
        meaning: '生产；创作；农产品',
        literal: 'pro-（向前）+ ducere（引出）→ 带到台前呈现出来',
        branch: '引入与呈现',
        connection:
          '农田把果实带到阳光下，工厂把原料变成成品，导演把剧本拍成电影——都是把成果“向前带出来”。',
        example: 'Local rooftop farms produce fresh herbs all summer long.',
        exampleZh: '本地屋顶农场整个夏天都在出产新鲜香草。',
        scenePrompt:
          'A bright editorial harvest basket woven from warm rattan overflowing with fresh leafy greens, ripe oranges, and mint herbs on a sunlit wooden market counter.',
        imageUrl: '/images/roots/ducere-lead/produce.webp',
      },
      {
        word: 'reduce',
        partOfSpeech: 'v.',
        meaning: '减少；降低；缩小',
        literal: 're-（向回）+ ducere（拉回）→ 往回拉到更小规模',
        branch: '调节幅度',
        connection:
          '把过高的音量、浪费的包装或多余的步骤“往回引导”（re-duce），回到更轻盈、更节制的状态，就是减少。',
        example: 'Reusable bottles help reduce plastic waste at school.',
        exampleZh: '可重复使用的水瓶有助于减少校园里的塑料垃圾。',
        scenePrompt:
          'A minimalist tactile still life showing a row of nested ceramic bowls stepping gracefully down from large to tiny in forest green, lime, and warm terracotta on a cream table.',
        imageUrl: '/images/roots/ducere-lead/reduce.webp',
      },
      {
        word: 'aqueduct',
        partOfSpeech: 'n.',
        meaning: '高架引水渠；导水管',
        literal: 'aqua（水）+ duct（引导）→ 引导水流前行的通道',
        branch: '引水工程',
        connection:
          '最直观的物理画面：古罗马工程师用连绵百公里的石拱高桥，依靠精准坡度把山泉一路“领”进城市喷泉与浴场。',
        example: 'Ancient Roman aqueducts carried mountain spring water for miles.',
        exampleZh: '古罗马高架引水渠把山泉水输送到了数英里之外。',
        scenePrompt:
          'A sunlit architectural editorial illustration of a graceful multi-tiered sandstone Roman aqueduct bridging a lush green valley, with clear turquoise water gleaming along its top channel.',
        imageUrl: '/images/roots/ducere-lead/aqueduct.webp',
      },
    ],
  },
  {
    slug: 'manus-hand',
    title: '一双巧手造出的千般器物',
    root: 'manus (man- / manu-)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '手（hand）',
    coreImage: '握在掌心的小册子、亲手抄写的书稿、一双手操控机器与精巧工艺',
    story:
      '拉丁语 manus 就是我们最熟悉的工具——“手”。随手放进衣袋翻看的小指南叫 manual（手册、手工的）；印刷术普及前全靠一笔一画“手写”出来的原稿叫 manuscript（手稿）；早期工坊靠双手制作（manu + facere 做）货物，造就了 manufacture（制造）；像驯马师双手稳握缰绳一样调配团队，演变成 manage（管理）；而巧手把玩、精细操控零件，正是 manipulate（操作、摆弄）。',
    curated: true,
    words: [
      {
        word: 'manual',
        partOfSpeech: 'adj. / n.',
        meaning: '手工的；手动的；使用手册',
        literal: 'manus（手）+ -al → 刚好握在手里的、亲手做的',
        branch: '掌心与手工',
        connection:
          '既是形容词“用双手完成的”（手动挡、手工木作），也是名词“一手就能捧着查阅的小册子”（说明书）。',
        example: 'Check the camera manual before changing the manual focus ring.',
        exampleZh: '转动手动对焦环之前先翻看相机说明书。',
        scenePrompt:
          'A neat pocket-sized cream-and-forest hardcover guidebook lying open next to a small wooden hand plane and curled wood shavings on a sunlit craft table.',
        imageUrl: '/images/roots/manus-hand/manual.webp',
      },
      {
        word: 'manuscript',
        partOfSpeech: 'n.',
        meaning: '手稿；原稿；手抄本',
        literal: 'manu-（手）+ script（写）→ 亲手写下的文稿',
        branch: '亲手书写',
        connection:
          '在打字机和电脑出现前，作家和抄书僧一字一句用手写就的厚厚纸卷就是 manuscript，如今也指待出版的书稿原件。',
        example: 'The library preserves a centuries-old illuminated manuscript.',
        exampleZh: '这座图书馆珍藏着一份有数百年历史的彩绘手抄本。',
        scenePrompt:
          'An aged warm parchment scroll and stitched handwritten notebook pages illuminated with subtle gold and emerald botanical margins beside a wooden dip pen and inkwell.',
        imageUrl: '/images/roots/manus-hand/manuscript.webp',
      },
      {
        word: 'manufacture',
        partOfSpeech: 'v. / n.',
        meaning: '制造；生产；制造业',
        literal: 'manu-（手）+ facere（制作）→ 原本指纯手工制作',
        branch: '双手造物',
        connection:
          '工业革命前工厂里的鞋子、瓷器全靠工匠双手制作，后来机器接过了繁重工序，词根里却一直留着“双手创造”的记忆。',
        example: 'This workshop manufactures lightweight bamboo bicycles.',
        exampleZh: '这家工坊专门制造轻量化竹制自行车。',
        scenePrompt:
          'A clean contemporary artisan bicycle workshop where a sleek bamboo-and-mint bike frame sits on a wooden assembly stand surrounded by neatly arranged brass tools and gears.',
        imageUrl: '/images/roots/manus-hand/manufacture.webp',
      },
      {
        word: 'manage',
        partOfSpeech: 'v.',
        meaning: '管理；设法做到；掌控',
        literal: '经意大利语 maneggiare（用双手驯马、驾驭）',
        branch: '掌控与调配',
        connection:
          '最初形容骑手用一双稳健的手轻拉缰绳引导骏马（manus），后来引申为妥善安排时间、团队或化解难题。',
        example: 'A simple checklist helps me manage homework and soccer practice.',
        exampleZh: '一张简洁的清单帮我妥善安排作业和足球训练。',
        scenePrompt:
          'An organized sunlit study desk seen from above with color-coded wooden planner blocks, a warm terracotta timer, and balanced pebble stones neatly arranged in calm order.',
        imageUrl: '/images/roots/manus-hand/manage.webp',
      },
      {
        word: 'manipulate',
        partOfSpeech: 'v.',
        meaning: '熟练操作；摆弄；巧妙控制',
        literal: 'manus（手）+ plere（满）→ 满手灵活操控',
        branch: '掌控与调配',
        connection:
          '既可以指外科医生或陶艺师用灵巧双手细致塑形，也可以引申为在背后暗中拨弄局势或数据。',
        example: 'The robotic arm can manipulate fragile glass tubes with precision.',
        exampleZh: '这只机械臂能够精准地操作脆弱的玻璃管。',
        scenePrompt:
          'A stylized clay-and-brass articulated robotic hand gently positioning a tiny glowing crystal cube onto a miniature architectural model on a teal studio mat.',
        imageUrl: '/images/roots/manus-hand/manipulate.webp',
      },
    ],
  },
  {
    slug: 'scribere-write',
    title: '一笔一划刻下的契约与蓝图',
    root: 'scribere / script-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '刻划、书写（to write / to scratch）',
    coreImage: '医生在纸笺顶端写下的药方、写在信件末尾的附言、一字一句摹写的剧本',
    story:
      '拉丁语 scribere 原指用尖笔在蜡板或石碑上“刻写”。把一幅画面从头到尾“写下来”（de- 向下 + scribe），就是 describe（描述）；医生在药单最上方“预先写好”（pre- 在前 + scribe）剂量，就成了 prescribe（开处方）；在合同底部“写下名字”（sub- 在下方 + scribe），演变为 subscribe（订阅、赞同）；演员排练照着念的本子叫 script（剧本）；而信尾写完后又补的一句“写在后面”（post + script），正是我们常用的 P.S.（postscript）。',
    curated: true,
    words: [
      {
        word: 'describe',
        partOfSpeech: 'v.',
        meaning: '描述；描绘；形容',
        literal: 'de-（向下、完整地）+ scribere（写）→ 原原本本写下来',
        branch: '语言描绘',
        connection:
          '把眼睛看到的风景或脑海里的声音一笔一画“落到纸上”，让没去过的人也能看见画面，这就是 describe。',
        example: 'Can you describe the melody you heard in the courtyard?',
        exampleZh: '你能描述一下你在庭院里听到的那段旋律吗？',
        scenePrompt:
          'An open cream sketchbook on a sunlit windowsill where a fountain pen draws vivid miniature clouds and ocean waves rising off the paper like tangible stories.',
        imageUrl: '/images/roots/scribere-write/describe.webp',
      },
      {
        word: 'prescribe',
        partOfSpeech: 'v.',
        meaning: '开处方；规定；开药',
        literal: 'pre-（预先、写在前面）+ scribere（写）→ 提前写明用药方案',
        branch: '指令与规范',
        connection:
          '古时候医生会把配药说明写在药单最顶端，药剂师照单抓药——“写在前面让人遵照执行”，由此有了开处方和规定。',
        example: 'The doctor prescribed plenty of rest and warm herbal tea.',
        exampleZh: '医生叮嘱多休息并喝温热的草本茶。',
        scenePrompt:
          'A calm apothecary desk featuring a neat cream notepad pinned with a brass clip beside dried chamomile flowers, a small amber glass bottle, and a forest-green pen.',
        imageUrl: '/images/roots/scribere-write/prescribe.webp',
      },
      {
        word: 'subscribe',
        partOfSpeech: 'v.',
        meaning: '订阅；签署；赞同',
        literal: 'sub-（在下方）+ scribere（写）→ 在文书底部签名',
        branch: '契约与加入',
        connection:
          '以前想定期收到一份杂志或加入社团，要在名单最下方（sub-）签上名字（scribe）；今天点一下“订阅”按钮，延续的正是这份落笔承诺。',
        example: 'Our science club subscribes to an astronomy magazine.',
        exampleZh: '我们的科学社订阅了一本天文学杂志。',
        scenePrompt:
          'A sunlit mailbox painted warm terracotta receiving a neatly rolled bundle of colorful science magazines tied with twine, beside a fountain pen resting on a lime card.',
        imageUrl: '/images/roots/scribere-write/subscribe.webp',
      },
      {
        word: 'script',
        partOfSpeech: 'n.',
        meaning: '剧本；手写体；脚本',
        literal: '拉丁语 scriptum → 已经写好的文字底本',
        branch: '文本蓝图',
        connection:
          '无论是舞台剧演员手里的台词本，还是程序员写给电脑一步步执行的自动化脚本，都是“预先写定的行动文本”。',
        example: 'The drama students highlighted their lines in the rehearsal script.',
        exampleZh: '戏剧社的同学们在排练剧本里标出了自己的台词。',
        scenePrompt:
          'A cozy theater stage edge with a bound cream rehearsal booklet, a yellow highlighter, a small wooden clapperboard, and warm golden spotlights glowing in the background.',
        imageUrl: '/images/roots/scribere-write/script.webp',
      },
      {
        word: 'inscribe',
        partOfSpeech: 'v.',
        meaning: '铭刻；题写；雕印',
        literal: 'in-（刻进里面）+ scribere（刻写）→ 深深镌刻在石或金属上',
        branch: '永恒印记',
        connection:
          '保留了 scribere 最古老的“刻划”画面：把纪念日期刻进石碑、或在送给朋友的书扉页上郑重题词。',
        example: 'The trophy base was inscribed with the champions’ names.',
        exampleZh: '奖杯底座上镌刻着冠军们的名字。',
        scenePrompt:
          'A tactile close-up of a smooth pale limestone plaque and a small brass engraving chisel carving a delicate olive branch emblem under warm raking studio light.',
        imageUrl: '/images/roots/scribere-write/inscribe.webp',
      },
    ],
  },
  {
    slug: 'astron-star',
    title: '仰望星空写下的宇宙词汇',
    root: 'astron / stella',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '星星（star）',
    coreImage: '在星海航行的宇航员、像星星一样绽放的翠菊、古人归咎于星象不顺的灾难',
    story:
      '古希腊语 astron 意为“星星”（与拉丁语 stella 同源于原始印欧语 *h₂stḗr）。在群星之间扬帆远航的“星际水手”（astron + nautes 水手），就是 astronaut（宇航员）；研究星体运行规律（nomos 规律）的是 astronomy（天文学）；形状宛如六芒星的小符号 * 叫 asterisk（星号）；花瓣呈放射状如星芒的菊科花朵叫 aster（紫菀）；甚至连 disaster（灾难）也藏着星星——古人遇到大祸时叹息这是“星象偏离了吉位”（dis- 逆 + astron 星）！',
    curated: true,
    words: [
      {
        word: 'astronaut',
        partOfSpeech: 'n.',
        meaning: '宇航员；航天员',
        literal: 'astron（星辰）+ nautes（水手）→ 在星海航行的水手',
        branch: '星际探索',
        connection:
          '古希腊人把乘船出海叫航海，现代人类把深空视作无垠星海，于是飞向太空的探索者便被诗意地称作“星辰水手”。',
        example: 'The astronaut floated beside the window watching Earth rotate.',
        exampleZh: '宇航员漂浮在舷窗旁，凝望地球缓缓自转。',
        scenePrompt:
          'A charming stylized cream-and-tangerine spacesuit helmet floating peacefully amid a deep teal starry sky with tiny golden four-point stars and a distant pale mint crescent planet.',
        imageUrl: '/images/roots/astron-star/astronaut.webp',
      },
      {
        word: 'astronomy',
        partOfSpeech: 'n.',
        meaning: '天文学',
        literal: 'astron（星星）+ nomos（法则、排列）→ 探究星辰运行规律',
        branch: '星际探索',
        connection:
          '从肉眼仰望星座到架起望远镜测量星系轨道，天文学的字面含义就是“为满天星斗梳理秩序与法则”。',
        example: 'Our rooftop astronomy night revealed Saturn’s rings clearly.',
        exampleZh: '我们在屋顶举办的天文之夜清楚地看到了土星光环。',
        scenePrompt:
          'A sleek brass and forest-green telescope perched on a stone observatory balcony under a rich twilight sky dotted with golden constellations and a glowing ringed planet.',
        imageUrl: '/images/roots/astron-star/astronomy.webp',
      },
      {
        word: 'disaster',
        partOfSpeech: 'n.',
        meaning: '灾难；大祸；彻底失败',
        literal: 'dis-（背离、厄运）+ astron（星辰）→ 倒霉的星象',
        branch: '星象与命运',
        connection:
          '文艺复兴时期的意大利人相信天上星辰照看人间吉凶，一旦发生风暴或惨剧，便称为 disastro（星辰失位），由此进入英语成了 disaster。',
        example: 'Early warning sensors helped the coastal town avoid a disaster.',
        exampleZh: '提前预警传感器帮助这座海滨小镇避开了一场灾难。',
        scenePrompt:
          'A dramatic yet gentle editorial diorama of a tilting brass celestial armillary sphere with one cracked coral star ring beside swirling storm clouds over miniature coastal houses.',
        imageUrl: '/images/roots/astron-star/disaster.webp',
      },
      {
        word: 'asterisk',
        partOfSpeech: 'n.',
        meaning: '星号（*）；注释标记',
        literal: 'astron（星）+ -iskos（小巧）→ 纸页上的小星星',
        branch: '星形意象',
        connection:
          '古希腊学者校对荷马史诗手稿时，遇到精彩或需要注释的句子就在旁边画一颗小星星，这个小标记流传至今就是键盘上的 *。',
        example: 'An asterisk beside the price points to a helpful note below.',
        exampleZh: '价格旁边的小星号指向下方一条实用说明。',
        scenePrompt:
          'A tactile studio macro scene of a gleaming sculpted brass six-pointed star ornament resting like a bookmark on an open cream book beside dark forest linen.',
        imageUrl: '/images/roots/astron-star/asterisk.webp',
      },
      {
        word: 'aster',
        partOfSpeech: 'n.',
        meaning: '紫菀；翠菊',
        literal: '直接取自希腊语 aster（星星）',
        branch: '星形意象',
        connection:
          '秋日花园里盛开的紫菀花，细长花瓣绕着金色花心向四周齐齐绽放，远远望去就像落满草地的点点繁星。',
        example: 'Purple asters bloomed brightly along the autumn garden path.',
        exampleZh: '紫色翠菊在秋日花园小径旁灿烂盛开。',
        scenePrompt:
          'A botanical editorial close-up of radiant lavender-and-gold aster flowers with star-like radiating petals blooming in a cream ceramic vase against deep forest green foliage.',
        imageUrl: '/images/roots/astron-star/aster.webp',
      },
    ],
  },
  {
    slug: 'kyklos-circle',
    title: '一圈一圈向前滚动的圆环',
    root: 'kyklos (cycl-)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '圆环、车轮（circle / wheel）',
    coreImage: '两只滚滚向前的车轮、生生不息的循环回收、环绕中心的旋转气旋',
    story:
      '古希腊语 kyklos 就是“圆圈、车轮”。装上两只（bi-）轮子的交通工具就是 bicycle（自行车）；让用过的纸张、金属再次回到制造圆环里（re- 再次 + cycle），叫 recycle（回收利用）；盘旋着围成一个巨大圆环的风暴，是 cyclone（气旋、飓风）；而把整圈完整的人类知识（en- 在内 + kyklos 完整圆环 + paideia 教育）收进书里，竟然造出了 encyclopedia（百科全书）！',
    curated: true,
    words: [
      {
        word: 'cycle',
        partOfSpeech: 'n. / v.',
        meaning: '循环；周期；骑自行车',
        literal: 'kyklos → 回到起点的圆环与滚动的轮子',
        branch: '自然与循环',
        connection:
          '四季更替、水蒸发降雨再汇入河流，都在画一个首尾相接的大圆；踩着两只圆轮迎风前行，也直接叫做 cycle。',
        example: 'We learned how the water cycle connects oceans, clouds, and rivers.',
        exampleZh: '我们学习了水循环如何把海洋、云朵与河流连在一起。',
        scenePrompt:
          'A playful 3D circular diorama on a cream background showing turquoise ocean waves rising into puffy clouds, falling as gentle raindrops onto emerald hills, and flowing back in a smooth ring.',
        imageUrl: '/images/roots/kyklos-circle/cycle.webp',
      },
      {
        word: 'bicycle',
        partOfSpeech: 'n.',
        meaning: '自行车；脚踏车',
        literal: 'bi-（两个）+ kyklos（轮子）→ 两轮车',
        branch: '车轮出行',
        connection:
          '19 世纪人们给双轮脚踏车起名时，干脆把拉丁前缀 bi-（二）和希腊词根 cycle（轮）拼在一起，简单又形象。',
        example: 'Riding a bicycle along the river path is my favorite weekend routine.',
        exampleZh: '周末沿着河畔小路骑自行车是我最喜欢的活动。',
        scenePrompt:
          'A stylish mint-and-tangerine city bicycle parked against a sunlit cream stone wall, its two crisp circular spoked wheels casting clean geometric shadows on the pavement.',
        imageUrl: '/images/roots/kyklos-circle/bicycle.webp',
      },
      {
        word: 'recycle',
        partOfSpeech: 'v.',
        meaning: '回收利用；再循环',
        literal: 're-（再次）+ cycle（进入圆环）→ 让旧物重回循环',
        branch: '自然与循环',
        connection:
          '不让玻璃瓶和纸箱走向终点垃圾场，而是拐个弯重新送进生产大圆环里获得新生，这就是 recycle。',
        example: 'Students sorted glass, paper, and cans to recycle after the festival.',
        exampleZh: '活动结束后，同学们把玻璃、纸张和易拉罐分类回收。',
        scenePrompt:
          'A cheerful eco-studio still life showing crushed paper sheets transforming along a curved lime-green circular conveyor track into fresh folded cream notebooks.',
        imageUrl: '/images/roots/kyklos-circle/recycle.webp',
      },
      {
        word: 'cyclone',
        partOfSpeech: 'n.',
        meaning: '气旋；旋风；热带风暴',
        literal: 'kyklos（盘旋的圆圈）→ 像蛇一样盘成漩涡的风',
        branch: '旋转之力',
        connection:
          '19 世纪航海气象学家观察到热带风暴的风向围着低压中心盘成巨大圆圈，便借用希腊语“圆环”为它命名为 cyclone。',
        example: 'Satellite images tracked the swirling spiral of the ocean cyclone.',
        exampleZh: '卫星图像追踪着海上气旋不断盘旋的螺旋结构。',
        scenePrompt:
          'A stylized top-down editorial illustration of swirling ivory cloud spirals rotating gracefully over deep teal ocean waves with subtle warm sunlit rim highlights.',
        imageUrl: '/images/roots/kyklos-circle/cyclone.webp',
      },
      {
        word: 'encyclopedia',
        partOfSpeech: 'n.',
        meaning: '百科全书',
        literal: 'en-（在其中）+ kyklos（完整圆环）+ paideia（学问教育）',
        branch: '完整知识圈',
        connection:
          '古希腊人把全面通识教育比喻成一个“没有缺口的知识圆环”，把天文、地理、生物、艺术全都包揽在内的巨著就是 encyclopedia。',
        example: 'She opened the illustrated encyclopedia to look up coral reefs.',
        exampleZh: '她翻开彩图百科全书查阅关于珊瑚礁的知识。',
        scenePrompt:
          'A circle of handsome clothbound encyclopedia volumes in forest green, lime, and terracotta arranged like a complete ring around a small brass compass and open illustrated page.',
        imageUrl: '/images/roots/kyklos-circle/encyclopedia.webp',
      },
    ],
  },
  {
    slug: 'rupt-break',
    title: '咔嚓一声打破平静的瞬间',
    root: 'rumpere / rupt-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '打破、断裂、喷发（to break / to burst）',
    coreImage: '火山冲破山顶喷发、声音插进对话中间打断节奏、突然转折的画面',
    story:
      '拉丁语 rumpere（过去分词 ruptus）充满动感，意为“折断、冲破”。岩浆冲破（e- 向外 + rupt）火山口奔涌而出，是 erupt（喷发）；在两人聊天“中间”（inter-）突然插话“打断”，就是 interrupt（打断）；事情来得太突然、仿佛生生“折断”了过渡（ab- 脱离 + rupt），叫 abrupt（唐突的、突然的）；而古代意大利钱庄倒闭时人们会把他的柜台长凳（banca）砸断（rupt），这便是 bankrupt（破产）的惊人来历！',
    curated: true,
    words: [
      {
        word: 'erupt',
        partOfSpeech: 'v.',
        meaning: '火山喷发；突然爆发',
        literal: 'e-（向外）+ rupt（冲破）→ 冲破外壳向外涌出',
        branch: '冲破喷涌',
        connection:
          '地底积蓄已久的岩浆冲破岩石壳层喷向天空叫 erupt；球场在绝杀进球那一刻“爆发出”雷鸣掌声，也用同一个词！',
        example: 'The audience erupted into cheers when the curtain rose.',
        exampleZh: '大幕拉开时，全场观众爆发出热烈欢呼。',
        scenePrompt:
          'A striking tactile 3D miniature volcano made of matte forest-green clay bursting with stylized glowing tangerine ribbons and floating golden sparks against a soft cream sky.',
        imageUrl: '/images/roots/rupt-break/erupt.webp',
      },
      {
        word: 'interrupt',
        partOfSpeech: 'v.',
        meaning: '打断；插嘴；使中断',
        literal: 'inter-（在……之间）+ rupt（折断）→ 从中间截断',
        branch: '节奏中断',
        connection:
          '对话或音乐原本像一条顺滑的丝带，如果有人从中间（inter-）咔嚓截断（rupt），节奏就停住了。',
        example: 'Please wait a moment so we do not interrupt her solo.',
        exampleZh: '请稍等片刻，不要打断她的独奏。',
        scenePrompt:
          'A smooth flowing lime-green paper ribbon laid across a wooden tabletop cleanly split in the middle by a bright orange falling wooden block, illustrating an interruption.',
        imageUrl: '/images/roots/rupt-break/interrupt.webp',
      },
      {
        word: 'abrupt',
        partOfSpeech: 'adj.',
        meaning: '突然的；陡峭的；唐突的',
        literal: 'ab-（脱离）+ rupt（断裂）→ 像断崖一样骤然截断',
        branch: '骤然转折',
        connection:
          '最初形容山路像被劈断一样的陡峭悬崖，后来用来形容列车急刹、天气骤变或戛然而止的结尾。',
        example: 'The hiking path ended at an abrupt cliff overlooking the sea.',
        exampleZh: '徒步小径在一处俯瞰大海的陡峭断崖前戛然而止。',
        scenePrompt:
          'A clean editorial coastal landscape showing a lush flat green meadow path terminating sharply at a dramatic sheer limestone cliff dropping straight down to calm teal sea.',
        imageUrl: '/images/roots/rupt-break/abrupt.webp',
      },
      {
        word: 'bankrupt',
        partOfSpeech: 'adj. / n.',
        meaning: '破产的；倒闭的；枯竭的',
        literal: '意大利语 banca rotta → 被砸断的钱庄长凳',
        branch: '契约破裂',
        connection:
          '中世纪文艺复兴时期的意大利金融街上，兑换货币的商人坐在木长凳（banca）旁营业；一旦无力偿债，就会打断他的木凳昭告“破产”！',
        example: 'Without careful budgeting, the tiny café nearly went bankrupt.',
        exampleZh: '由于缺乏周密预算，这家小咖啡馆差点破产。',
        scenePrompt:
          'A witty editorial still life of an antique wooden merchant bench split cleanly in half in the middle on a quiet stone courtyard floor beside an overturned empty coin jar.',
        imageUrl: '/images/roots/rupt-break/bankrupt.webp',
      },
      {
        word: 'disrupt',
        partOfSpeech: 'v.',
        meaning: '扰乱；打乱；颠覆',
        literal: 'dis-（四散分开）+ rupt（破裂）→ 震散原本秩序',
        branch: '节奏中断',
        connection:
          '一场突如其来的大雪会打乱航班时刻表，而一项开创性发明也会“打破旧格局”，让整个行业焕然一新。',
        example: 'Heavy fog temporarily disrupted ferry schedules across the bay.',
        exampleZh: '大雾暂时打乱了海湾的渡轮时刻表。',
        scenePrompt:
          'A neat geometric row of pale-mint wooden domino tiles curving gracefully across a desk, with one energetic terracotta marble rolling sideways to scatter the middle tiles.',
        imageUrl: '/images/roots/rupt-break/disrupt.webp',
      },
    ],
  },
  {
    slug: 'kard-heart',
    title: '从胸口跳动的那颗心出发',
    root: 'cor / cord- (PIE *ḱḗr)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '心、核心（heart）',
    coreImage: '把回忆铭记在心里、两颗心同频共振、从心底涌出的勇气与热忱',
    story:
      '拉丁语 cor（词干 cord-）意为“心脏”，与英语原生词 heart 源自同一古老印欧词根 *ḱḗr。把往事“重新放回心里”（re- + cord）牢牢记住，就成了 record（记录、唱片）；人与人“心往一处想”（ac- 趋向 + cord），是 accord（一致、协议）；意见“分心背离”（dis- 分开 + cord），叫 discord（不和）；热情发自内心、温暖待客，是 cordial（诚挚的）；而最打动人的，是把全部力量聚于心口——courage（勇气）！',
    curated: true,
    words: [
      {
        word: 'courage',
        partOfSpeech: 'n.',
        meaning: '勇气；胆量；无畏精神',
        literal: 'cor（心）+ -age → 内心积蓄的力量与底气',
        branch: '内心力量',
        connection:
          '古人认为勇气并不在肌肉里，而藏在坚定跳动的心脏中——所以“鼓起勇气”本质上就是“拿出你的心”。',
        example: 'It took real courage to speak up on stage for the first time.',
        exampleZh: '第一次走上舞台大声发言需要真正的勇气。',
        scenePrompt:
          'A small glowing warm amber paper lantern shaped subtly like a faceted heart shining steadily at the front of a tiny wooden boat sailing into misty twilight teal waters.',
        imageUrl: '/images/roots/kard-heart/courage.webp',
      },
      {
        word: 'record',
        partOfSpeech: 'v. / n.',
        meaning: '记录；录音；唱片；纪录',
        literal: 're-（再次）+ cord（心）→ 再次唤回心底铭记',
        branch: '铭记于心',
        connection:
          '在没有录音笔和硬盘的年代，记住一件事叫做“背在心里”（learn by heart / re-cord），后来演变成用文字、黑胶唱片或数字文件长久保存。',
        example: 'We used a portable mic to record morning birdsong in the park.',
        exampleZh: '我们用便携麦克风录下了公园清晨的鸟鸣。',
        scenePrompt:
          'A stylish vintage forest-green turntable spinning a glossy vinyl record with a warm terracotta center label, tiny golden musical sparks floating softly upward in afternoon light.',
        imageUrl: '/images/roots/kard-heart/record.webp',
      },
      {
        word: 'accord',
        partOfSpeech: 'n. / v.',
        meaning: '一致；协议；和谐；符合',
        literal: 'ad-（朝向）+ cord（心）→ 心与心彼此靠近达成一致',
        branch: '同心与共鸣',
        connection:
          '两颗心朝着同一个方向跳动（ad-cord），既指乐音和谐、观点一致，也指各国坐下来签署和平协议；“手风琴” accordion 也是让簧片齐奏和声的乐器。',
        example: 'The two neighborhoods signed an accord to protect the shared wetland.',
        exampleZh: '两个社区签署了一份共同保护湿地的协议。',
        scenePrompt:
          'Two finely crafted wooden acoustic tuning forks vibrating in harmony on a sunlit lime mat, sending matching concentric golden-green ripple rings merging smoothly in the center.',
        imageUrl: '/images/roots/kard-heart/accord.webp',
      },
      {
        word: 'cordial',
        partOfSpeech: 'adj.',
        meaning: '热情友好的；诚挚的',
        literal: 'cord-（心）+ -ial → 发自内心的温暖待人',
        branch: '同心与共鸣',
        connection:
          '不是敷衍的客套，而是把真心捧出来迎接老友与新客——在古代甚至还指能暖心提神的草本甜饮。',
        example: 'Our host gave every traveler a cordial welcome with hot tea.',
        exampleZh: '主人端上热茶，向每位旅人致以诚挚热情的欢迎。',
        scenePrompt:
          'A cozy sunlit wooden tea table with two steaming cream ceramic mugs of amber herbal tea, a sprig of fresh mint, and warm folded linen napkins inviting friendly conversation.',
        imageUrl: '/images/roots/kard-heart/cordial.webp',
      },
      {
        word: 'core',
        partOfSpeech: 'n.',
        meaning: '果核；核心；要点',
        literal: '经古法语 cuer（心脏）演化而来 → 藏在最中央的“心”',
        branch: '核心本质',
        connection:
          '切开一颗苹果，最中心护着种子的果核就是 core；引申到地球最深处的地核、以及一篇文章最关键的核心观点。',
        example: 'Curiosity sits at the very core of scientific discovery.',
        exampleZh: '好奇心正处于科学发现的最核心。',
        scenePrompt:
          'A crisp halved fresh green-and-coral apple resting on a pale cream ceramic plate, revealing its symmetrical star-shaped core and gleaming dark seeds at the very center.',
        imageUrl: '/images/roots/kard-heart/core.webp',
      },
    ],
  },
  {
    slug: 'ward-watch',
    title: '站在哨塔上守望与守护',
    root: '*wardōną (ward / guard)',
    originLanguage: '古英语与原始日耳曼语 Old English / Proto-Germanic',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '守望、看护、朝向（to watch / to guard）',
    coreImage: '城楼上警惕巡逻的守卫、妥善照看衣物的衣橱、为你带来嘉奖的回馈',
    story:
      '原始日耳曼语 *wardōną 表示“留神看守、守望”。英语本土分支保留了 w-，法语借走后把 w 读成了 gu- 又传回英语——于是诞生了一对神奇的“双生姐妹词”：ward（病房、看护区）与 guard（守卫）！放衣服仔细看管（ward + robe 长袍）的柜子是 wardrobe（衣橱）；因为表现出色而被回头另眼“看重”（re- + ward）颁发的，是 reward（奖励）；而看向某个方向（-ward），则造出了 forward、toward、upward！',
    note: '语言奇观：古日耳曼语的 w 传到法语常变成 gu，类似的双生同源词还有 war / guerre、warrant / guarantee！',
    curated: true,
    words: [
      {
        word: 'ward',
        partOfSpeech: 'n. / v.',
        meaning: '病房；行政区；受监护人；挡开（ward off）',
        literal: '古英语 weard → 专门划分出来悉心看护的区域',
        branch: '看护与守望',
        connection:
          '医院里护士日夜照看病人的房间叫 ward，城市里划片巡防治理的选区也叫 ward，核心都在“有人专职守护”。',
        example: 'Volunteers brought fresh flowers to the sunny children’s ward.',
        exampleZh: '志愿者们为阳光明媚的儿童病房送来了鲜花。',
        scenePrompt:
          'A peaceful sunlit architectural miniature of a cozy cream hospital room corner with a warm terracotta vase of daisies on a windowsill and soft protective mint curtains.',
        imageUrl: '/images/roots/ward-watch/ward.webp',
      },
      {
        word: 'guard',
        partOfSpeech: 'n. / v.',
        meaning: '守卫；卫兵；护具；保护',
        literal: '日耳曼语 *wardōną 经古法语 garder 变声回流英语',
        branch: '看护与守望',
        connection:
          '与 ward 原本是同一个词！法语舌头习惯在 w 前加一个 g 音，造就了博物馆警卫、球场后卫与护膝里的 guard。',
        example: 'A friendly museum guard helped us find the fossil gallery.',
        exampleZh: '一位友善的博物馆保安帮我们找到了化石展厅。',
        scenePrompt:
          'A stylized wooden lighthouse watchtower standing firmly on emerald coastal rocks, its warm lantern beam sweeping protectively over a calm harbor at dusk.',
        imageUrl: '/images/roots/ward-watch/guard.webp',
      },
      {
        word: 'wardrobe',
        partOfSpeech: 'n.',
        meaning: '衣柜；衣橱；全部行头',
        literal: 'ward（保管）+ robe（长袍衣服）→ 妥善看管衣裳的柜子',
        branch: '贴身保管',
        connection:
          '中世纪城堡里专设一间“保管礼服长袍的小屋”（warderobe），后来缩小成卧室里收纳四季衣物的衣柜。',
        example: 'She reorganized her wardrobe to donate winter coats she outgrew.',
        exampleZh: '她重新整理了衣柜，准备捐出穿不下的冬衣。',
        scenePrompt:
          'A charming half-open forest-green wooden wardrobe cabinet neatly displaying folded cream sweaters and terracotta coats hanging on warm wooden hangers in soft daylight.',
        imageUrl: '/images/roots/ward-watch/wardrobe.webp',
      },
      {
        word: 'reward',
        partOfSpeech: 'n. / v.',
        meaning: '奖励；回报；酬谢',
        literal: 're-（回头）+ ward（注视、考量）→ 回头关注并给予嘉奖',
        branch: '关注与回馈',
        connection:
          '努力付出被别人“回头看见、记在眼里”（re-ward），随之送上的掌声、勋章或报酬，就是一份名副其实的 reward。',
        example: 'A breathtaking sunrise was our reward for waking up at five.',
        exampleZh: '令人惊叹的日出是对我们五点早起的最好奖励。',
        scenePrompt:
          'A gleaming brass medallion ribbon and a steaming cup of cocoa waiting on a sunlit mountain overlook bench facing a golden sunrise above misty green ridges.',
        imageUrl: '/images/roots/ward-watch/reward.webp',
      },
      {
        word: 'aware',
        partOfSpeech: 'adj.',
        meaning: '意识到的；留神的；警觉的',
        literal: 'a-（加强）+ *waraz（留心观看）→ 保持警醒与察觉',
        branch: '警觉与洞察',
        connection:
          '同样来自原始日耳曼语“留神看守”的家族（也与 beware 警惕、wary 谨慎同源）：睁大眼睛留意周围变化，就是 aware。',
        example: 'Cyclists should stay aware of pedestrians at busy corners.',
        exampleZh: '骑行者在繁忙拐角处应当始终留意行人。',
        scenePrompt:
          'A crisp perched clay owl with bright alert golden eyes sitting on a mossy forest-green branch overlooking a glowing twilight meadow, symbolizing calm keen awareness.',
        imageUrl: '/images/roots/ward-watch/aware.webp',
      },
    ],
  },
  {
    slug: 'ster-spread',
    title: '铺展成大道、大地与地毯',
    root: 'sternere / *strāta (PIE *sterh₃-)',
    originLanguage: '古英语与原始印欧语 Old English / Latin',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '铺开、延展（to spread / to stretch out）',
    coreImage: '古罗马层层铺石筑成的宽阔街道、田野晒干铺地的麦秆、大地层层叠叠的岩层',
    story:
      '原始印欧语 *sterh₃- 描绘了“把东西平平铺展开来”的动作。古罗马人把碎石层层铺平修筑大道（via strata），被早期日耳曼民族借入英语，成了日常最常见的 street（街道）；田间收割后“铺散”在地上的麦茎是 straw（稻草、吸管）；地质学里像千层蛋糕一样平铺堆叠的岩石叫 stratum（地层）；连夜晚把漫天星辰“铺撒”在天幕上的动作，也有一个诗意动词叫 strew（撒满、散落）；而统筹全局、把兵力与方案“铺排”开来，甚至连通了 strategy（战略）的姊妹支系！',
    curated: true,
    words: [
      {
        word: 'street',
        partOfSpeech: 'n.',
        meaning: '街道；马路',
        literal: '拉丁语 (via) strāta → 铺平石板的道路',
        branch: '铺筑之路',
        connection:
          '区别于泥泞土路，古罗马士兵在行军沿途铺出平整石板大道，英国先民直接把“铺平之物”（strata）叫成了 street。',
        example: 'Lanterns lit up the cobblestone street after the evening rain.',
        exampleZh: '夜雨过后，灯笼照亮了鹅卵石铺成的街道。',
        scenePrompt:
          'A charming sunlit cobblestone street neatly paved with flat warm limestone slabs curving past mint shutters, potted olive trees, and terracotta café chairs.',
        imageUrl: '/images/roots/ster-spread/street.webp',
      },
      {
        word: 'straw',
        partOfSpeech: 'n.',
        meaning: '稻草；麦秆；吸管',
        literal: '古英语 strēaw → 割下后“铺展”在牲口棚与农场的干草',
        branch: '田野铺展',
        connection:
          '农民把金黄麦秆晒干后“平铺”在谷仓地上当垫草，这便是 straw；后来人们用细长空心麦秆喝饮料，于是它又成了“吸管”！',
        example: 'The farmer spread dry golden straw inside the cozy barn.',
        exampleZh: '农夫在温暖的谷仓里铺上干燥的金黄麦秆。',
        scenePrompt:
          'A warm editorial still life showing a bundle of gleaming golden wheat straw spread neatly beside a woven sun hat and a glass of iced lemonade with a natural wheat drinking straw.',
        imageUrl: '/images/roots/ster-spread/straw.webp',
      },
      {
        word: 'stratum',
        partOfSpeech: 'n.',
        meaning: '地层；岩层；社会阶层',
        literal: '拉丁语 strātum → 水平铺展开来的一层',
        branch: '层层堆叠',
        connection:
          '泥沙与火山灰历经百万年一层层水平铺展沉积，切开峡谷峭壁就能看见色彩分明的地质年轮——stratum（复数 strata）。',
        example: 'Fossils in the lowest rock stratum revealed an ancient seabed.',
        exampleZh: '最底层岩层里的化石揭示了一片远古海底。',
        scenePrompt:
          'A sculptural 3D geological cross-section cube on a cream plinth revealing crisp horizontal sedimentary rock strata in terracotta, warm ochre, sage green, and deep forest slate.',
        imageUrl: '/images/roots/ster-spread/stratum.webp',
      },
      {
        word: 'strew',
        partOfSpeech: 'v.',
        meaning: '撒满；散落；铺撒',
        literal: '古英语 strewian → 随手把花瓣或细物铺撒开来',
        branch: '田野铺展',
        connection:
          '直接保留了原始印欧词根最鲜活的动作感：秋风把落叶铺满石阶，或节庆时把花瓣撒满小路。',
        example: 'Autumn breezes strewed bright maple leaves across the stone steps.',
        exampleZh: '秋风把鲜红的枫叶撒满了石阶。',
        scenePrompt:
          'An overhead sunlit view of pale stone garden stepping stones playfully strewn with vibrant orange, lime, and golden autumn leaves scattered naturally across moss.',
        imageUrl: '/images/roots/ster-spread/strew.webp',
      },
      {
        word: 'structure',
        partOfSpeech: 'n. / v.',
        meaning: '结构；建筑物；组织架构',
        literal: '拉丁语 struere（层层码放铺建）→ 搭砌而成的整体结构',
        branch: '层层堆叠',
        connection:
          '同源于 *ster- 的建筑延伸词根 struere（把石块一层层铺放堆起）：从桥梁钢架到清晰的文章脉络，都是有条理地层层搭起。',
        example: 'Honeycomb hexagons create an amazingly strong natural structure.',
        exampleZh: '蜂巢的六边形构成了一种惊人坚固的自然结构。',
        scenePrompt:
          'A sunlit architectural model of an interlocking wooden-and-mint geometric geodesic bridge structure standing cleanly on a drafting table, highlighting crisp load-bearing order.',
        imageUrl: '/images/roots/ster-spread/structure.webp',
      },
    ],
  },
  {
    slug: 'bind-tie',
    title: '一根绳结系牢的羁绊与边界',
    root: '*bindaną (bind / bond / bundle)',
    originLanguage: '古英语与古诺尔斯语 Old English / Old Norse',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '捆绑、联结、束成一捆（to tie / to bind）',
    coreImage: '用绳子扎实系紧的一捆干柴、牢不可破的友谊纽带、一圈圈缠绕保护的绷带',
    story:
      '原始日耳曼语 *bindaną 表示“系紧、捆绑”。最直接的动词是 bind（装订书页、捆绑）；它经古诺尔斯语进入英语变成了 bond（情感纽带、债券契约——把人与人牢牢系在一起）；把许多细枝、信件捆成一束叫 bundle（捆、包裹）；把受伤手腕一圈圈包扎固定好的布条，是 bandage（绷带）；而缠在额头或把一群乐手聚为一体的“带子”，正是 band（发带、乐队）！',
    curated: true,
    words: [
      {
        word: 'bind',
        partOfSpeech: 'v.',
        meaning: '捆绑；装订；约束',
        literal: '古英语 bindan → 用绳线扎紧固定',
        branch: '系紧与装订',
        connection:
          '装订师用亚麻线把散页缝合成一本经久耐翻的精装书，协议把双方承诺系在一起，都是 bind 的直观画面。',
        example: 'Craftspeople still bind rare art books by hand with linen thread.',
        exampleZh: '手工艺人至今仍用亚麻线手工装订珍稀艺术画册。',
        scenePrompt:
          'A sunlit bookbinding studio table where crisp cream book signatures are being neatly stitched and bound with terracotta linen thread inside a small wooden sewing frame.',
        imageUrl: '/images/roots/bind-tie/bind.webp',
      },
      {
        word: 'bond',
        partOfSpeech: 'n. / v.',
        meaning: '纽带；深厚情谊；化学键；债券',
        literal: '古诺尔斯语 band → 把彼此牢牢连结在一起的绳索',
        branch: '连结与情谊',
        connection:
          '从实在的绳索升华为无形的深厚牵挂：朋友间的信任纽带、原子之间手拉手的化学键，都是拆不散的 bond。',
        example: 'Shared adventures built a lasting bond among the teammates.',
        exampleZh: '共同的冒险在队友之间建立了长久的深厚情谊。',
        scenePrompt:
          'Two sculptural smooth wooden rings—one deep forest green and one warm terracotta—interlocked cleanly together on a sunlit pale-lime surface, symbolizing an unbreakable bond.',
        imageUrl: '/images/roots/bind-tie/bond.webp',
      },
      {
        word: 'bundle',
        partOfSpeech: 'n. / v.',
        meaning: '一捆；一束；包裹；打包',
        literal: 'bind + -le（小集合）→ 用绳扎成一束的东西',
        branch: '系紧与装订',
        connection:
          '把散落的薰衣草、旧信件或柴火抱在一起绕两圈麻绳打个结，这一小抱整整齐齐的物件就叫 bundle。',
        example: 'Grandpa tied a neat bundle of dried lavender from the garden.',
        exampleZh: '爷爷把花园里晒干的薰衣草整齐地扎成了一束。',
        scenePrompt:
          'A charming sunlit kitchen counter featuring a fragrant bundle of dried lavender and rosemary tied snugly with a rustic twine bow beside kraft-wrapped parcels.',
        imageUrl: '/images/roots/bind-tie/bundle.webp',
      },
      {
        word: 'bandage',
        partOfSpeech: 'n. / v.',
        meaning: '绷带；用绷带包扎',
        literal: 'band（布带）+ -age → 缠绕固定伤口的带子',
        branch: '缠绕保护',
        connection:
          '运动擦伤或扭伤脚踝时，一圈圈柔软而有弹性的纱布带把伤口温柔“绑护”起来，正是 bandage。',
        example: 'The coach wrapped an elastic bandage gently around his sprained wrist.',
        exampleZh: '教练在他扭伤的手腕上轻柔地缠好弹性绷带。',
        scenePrompt:
          'A clean reassuring first-aid studio still life showing a neatly rolled cream woven cotton bandage with a small mint-green clip resting beside a wooden first-aid box.',
        imageUrl: '/images/roots/bind-tie/bandage.webp',
      },
      {
        word: 'band',
        partOfSpeech: 'n.',
        meaning: '带子；橡皮筋；乐队；频段',
        literal: '围绕捆扎的扁平细带 → 凝聚为一体的团体',
        branch: '连结与情谊',
        connection:
          '最初指系紧头发或礼盒的丝带与橡皮筋，后来因为“系在一起的一群人”演变成校园乐队（school band）和无线电波段！',
        example: 'The school jazz band practiced every Friday afternoon.',
        exampleZh: '学校爵士乐队每周五下午都会一起排练。',
        scenePrompt:
          'A vibrant small rehearsal nook with a brass trumpet, wooden acoustic guitar, and mint snare drum arranged closely inside a painted circular floor rug, showing musicians united as a band.',
        imageUrl: '/images/roots/bind-tie/band.webp',
      },
    ],
  },
  {
    slug: 'phone-sound',
    title: '穿越空气与乐厅的声波家族',
    root: 'phōnē (phon-)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '声音、语音（sound / voice）',
    coreImage: '传向远方的通话声、上百件乐器共鸣的交响乐、放大嗓音的喇叭筒',
    story:
      '古希腊语 phōnē 指“声音、人声”。把声音传送到“远方”（tele- 遥远 + phone）的神奇装置就是 telephone（电话）；把微弱声音“放大”（micro- 微小 + phone）收录进来的拾音器是 microphone（麦克风）；众多乐器在音乐厅里“一起发声”（sym- 共同 + phony），奏响了 symphony（交响乐）；把声音与字母拼写对应起来的规律叫 phonics（自然拼读）；而街头把声音扩成“巨响”（mega- 巨大 + phone）的喊话器，正是 megaphone（扩音喇叭）。',
    curated: true,
    words: [
      {
        word: 'telephone',
        partOfSpeech: 'n.',
        meaning: '电话；电话机',
        literal: 'tele-（远方）+ phōnē（声音）→ 来自远方的声音',
        branch: '传声科技',
        connection:
          '1876 年贝尔展示这项发明时，最令人震撼的就是声音能沿着电线跨越城市传递到远方，简写后成了如今人手一部的 phone。',
        example: 'Before smartphones, every home shared a single landline telephone.',
        exampleZh: '在智能手机出现前，每个家庭共用一部座机电话。',
        scenePrompt:
          'A nostalgic sculptural cream-and-forest vintage rotary telephone with a coiled coral cord resting on a warm oak side table, delicate golden ripple rings radiating softly from its handset.',
        imageUrl: '/images/roots/phone-sound/telephone.webp',
      },
      {
        word: 'microphone',
        partOfSpeech: 'n.',
        meaning: '麦克风；话筒',
        literal: 'micro-（微小）+ phōnē（声音）→ 捕捉细微声音的工具',
        branch: '传声科技',
        connection:
          '原本指像显微镜放大微小物一样、专门放大微弱声波的装置，如今成了播客、合唱与录音棚里的必备伙伴。',
        example: 'Speak slightly closer to the microphone so your voice sounds clear.',
        exampleZh: '离麦克风稍微近一点说话，这样你的声音会更清晰。',
        scenePrompt:
          'A tactile close-up of a sleek retro studio condenser microphone in warm terracotta and brushed brass standing on a forest-green desk surrounded by gentle acoustic wave rings.',
        imageUrl: '/images/roots/phone-sound/microphone.webp',
      },
      {
        word: 'symphony',
        partOfSpeech: 'n.',
        meaning: '交响乐；和谐共鸣',
        literal: 'sym-（共同）+ phōnē（声音）→ 众声和谐齐鸣',
        branch: '音乐共鸣',
        connection:
          '弦乐、木管、铜管与定音鼓各自音色不同，却在同一份总谱下交织成宏伟和声——字面就是“一起发声”。',
        example: 'The youth orchestra performed Beethoven’s lively Ninth Symphony.',
        exampleZh: '青年交响乐团演奏了贝多芬充满活力的第九交响曲。',
        scenePrompt:
          'A warm miniature concert hall stage showcasing a wooden cello, brass French horn, and flute arranged in a graceful arc with flowing lime-and-gold visual sound ribbons blending overhead.',
        imageUrl: '/images/roots/phone-sound/symphony.webp',
      },
      {
        word: 'phonics',
        partOfSpeech: 'n.',
        meaning: '自然拼读法；语音教学法',
        literal: 'phōnē（语音）+ -ics（方法与学科）→ 声音与字母的规律',
        branch: '语言之声',
        connection:
          '学英语时看到生词就能大致读出来，靠的就是掌握字母组合对应哪些发音——把眼睛看到的符号和耳朵听到的声音连成桥。',
        example: 'Phonics helps young readers sound out unfamiliar English words.',
        exampleZh: '自然拼读帮助小读者拼读出不熟悉的英文单词。',
        scenePrompt:
          'A playful sunlit desk scene featuring tactile wooden sound-wave tiles beside an open cream picture book and tiny ceramic headphones glowing gently in warm afternoon light.',
        imageUrl: '/images/roots/phone-sound/phonics.webp',
      },
      {
        word: 'megaphone',
        partOfSpeech: 'n.',
        meaning: '扩音喇叭；传声筒',
        literal: 'mega-（巨大）+ phōnē（声音）→ 把声音扩大的大喇叭',
        branch: '传声科技',
        connection:
          '运动会操场上教练举起圆锥形大喇叭，让原本传不到百米外的口令瞬间响彻全场——字面就是“大声音”。',
        example: 'The rowing coach called out rhythm cues through a megaphone.',
        exampleZh: '赛艇教练透过扩音喇叭喊出划桨节奏口令。',
        scenePrompt:
          'A crisp stylized terracotta-and-cream handheld megaphone resting on a sunlit green stadium track bench, with playful concentric mint sound rings expanding cleanly from its cone.',
        imageUrl: '/images/roots/phone-sound/megaphone.webp',
      },
    ],
  },
  {
    slug: 'lumin-light',
    title: '点亮暗夜的一束温暖微光',
    root: 'lumen / lux (luc- / lum-)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '光、明亮（light）',
    coreImage: '夜色里照亮书页的灯火、萤火虫自带的微光、像阳光般透亮易懂的表达',
    story:
      '拉丁语 lumen（光）与 lux（光亮）来自同一印欧词根 *lewk-（照亮、明亮），也是英语 light 的远房表亲。把光“照进去”（in- + lumen）让暗处亮起来，就是 illuminate（照亮、阐明）；像萤火虫或夜光表盘一样自己散发光芒，叫 luminous（发光的、明亮的）；清澈透亮、逻辑一眼看懂的文章，称作 lucid（清晰明了的）；而把光带进画卷里“点亮”故事文字，更衍生出我们每天都见到的 illustrate（配插图、举例说明）！',
    curated: true,
    words: [
      {
        word: 'illuminate',
        partOfSpeech: 'v.',
        meaning: '照亮；照明；阐明道理',
        literal: 'in-（进入）+ lumen（光）→ 让光洒满其中',
        branch: '点亮空间',
        connection:
          '既可以是节日灯笼把整条夜街照得通明，也可以是一位好老师用一句比喻“照亮”一道原本晦涩的难题。',
        example: 'Warm paper lanterns illuminated the garden path at dusk.',
        exampleZh: '温暖的纸灯笼在黄昏时分照亮了花园小径。',
        scenePrompt:
          'A magical dusk garden pathway lined with glowing warm cream-and-amber paper lanterns casting soft golden pools of light across deep forest-green ferns and stepping stones.',
        imageUrl: '/images/roots/lumin-light/illuminate.webp',
      },
      {
        word: 'luminous',
        partOfSpeech: 'adj.',
        meaning: '发光的；夜光的；光彩照人的',
        literal: 'lumen（光）+ -ous（充满……的）→ 满溢微光的',
        branch: '自带光芒',
        connection:
          '夏夜草丛里一闪一闪的萤火虫、深海里会自己发光的透明水母，那种温柔透亮的光泽正是 luminous。',
        example: 'Luminous jellyfish drifted slowly across the dark aquarium tank.',
        exampleZh: '发光水母在昏暗的水族馆水箱中缓缓漂游。',
        scenePrompt:
          'A serene editorial night scene of delicate translucent sea jellyfish glowing soft lime and warm amber as they float gracefully in deep dark-teal water.',
        imageUrl: '/images/roots/lumin-light/luminous.webp',
      },
      {
        word: 'lucid',
        partOfSpeech: 'adj.',
        meaning: '清晰的；明了的；头脑清醒的',
        literal: 'lux / luc-（明亮）+ -id → 像阳光透射般清澈通透',
        branch: '清晰透亮',
        connection:
          '当一段讲解或梦境清晰得像清晨阳光照透一池山泉、没有半点迷雾时，英语里就用 lucid 来赞美这份通透。',
        example: 'Her lucid explanation made the tricky math puzzle feel easy.',
        exampleZh: '她清晰明了的讲解让这道棘手的数学谜题变得轻松易懂。',
        scenePrompt:
          'A crystal-clear glass pitcher of pure sunlit water standing beside a neatly polished quartz crystal on a bright white linen table, casting crisp clean light refractions.',
        imageUrl: '/images/roots/lumin-light/lucid.webp',
      },
      {
        word: 'illustrate',
        partOfSpeech: 'v.',
        meaning: '给……配插图；举例说明',
        literal: 'in- + lustrare（使明亮，源自 *lewk-）→ 用画面点亮文字',
        branch: '画面点亮',
        connection:
          '为什么给书画配图和举例子都叫 illustrate？因为在拉丁语里，一幅好插图的作用就是“把抽象文字照亮”，让你一眼看懂！',
        example: 'Playful drawings illustrate how each word grew from its root.',
        exampleZh: '生动的插画形象地展示了每个词如何从词根生长出来。',
        scenePrompt:
          'An illustrator studio desk bathed in warm sunlight with watercolor pans in forest green, lime, and coral beside a fine brush painting a glowing botanical vignette onto thick cream paper.',
        imageUrl: '/images/roots/lumin-light/illustrate.webp',
      },
      {
        word: 'translucent',
        partOfSpeech: 'adj.',
        meaning: '半透明的；透光的',
        literal: 'trans-（穿过）+ luc-（光）→ 允许柔和光线穿透的',
        branch: '清晰透亮',
        connection:
          '不像透明玻璃那样完全看穿，而是像磨砂玉石、薄瓷杯或迎着阳光的新叶，让温暖日光温柔“透过来”。',
        example: 'Morning sunlight glowed softly through the translucent porcelain cup.',
        exampleZh: '清晨阳光柔和地透过了那只半透明的薄瓷杯。',
        scenePrompt:
          'A poetic sunlit still life of a delicate thin jade-mint porcelain teacup and a freshly unfurled green leaf held against golden morning window light, softly glowing translucent.',
        imageUrl: '/images/roots/lumin-light/translucent.webp',
      },
    ],
  },
];

export const curatedWordRoots: EtymologyFamily[] = [
  ...baseWordRoots,
  ...latinRootsExpansion,
  ...greekAndGermanicRootsExpansion,
];

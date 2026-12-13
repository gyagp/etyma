import type { EtymologyFamily } from '../lib/word-roots';

export const latinRootsExpansion: EtymologyFamily[] = [
  {
    slug: 'caput-head',
    title: '从一颗头颅长出的首领与篇章',
    root: 'caput / capit-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '头、首领、顶端（head）',
    coreImage: '站在船头的船长、翻开一页顶端的章节标题、一顶洁白高耸的厨师帽、圆滚滚如小头颅的卷心菜',
    story:
      '拉丁语 caput 指“头”，这个看似朴素的词在英语里织出了一张惊人的关系网：一个国家的“首脑之城”是 capital（首都、资本）；船队里领头的那颗“头”是 captain（船长、队长）；书页顶端标出新段落的“小头”叫 chapter（章节）；经由古法语变形，它又生出了 chief（首领）与厨房里的“大头” chef（主厨）；把事情一路做到“顶点”（à chef）就是 achieve（达成）；甚至菜篮里圆滚滚像小脑袋一样的蔬菜，也叫 cabbage（卷心菜）！',
    note: '趣味同源：chief 与 chef 在不同年代从法语进入英语，原本是同一个词（法语 chef = 头），所以“酋长/主管”和“大厨”是亲兄弟。',
    curated: true,
    words: [
      {
        word: 'capital',
        partOfSpeech: 'n. / adj.',
        meaning: '首都；资本；大写字母；首要的',
        literal: 'caput（头）+ -al → 处于最顶端、最重要的',
        branch: '首要与中心',
        connection:
          '一国的“头城”是首都，句首挺立的大号字母叫大写字母（capital letter），而商人最核心的“本金”也是财富的源头。',
        example: 'Lisbon is the sunny coastal capital of Portugal.',
        exampleZh: '里斯本是葡萄牙阳光明媚的海滨首都。',
        scenePrompt:
          'A stylized editorial hilltop cityscape featuring a stately domed cream-and-forest civic hall perched at the very crown of curving terraced streets overlooking a sunlit harbor.',
        imageUrl: '/images/roots/caput-head/capital.webp',
      },
      {
        word: 'captain',
        partOfSpeech: 'n.',
        meaning: '船长；机长；队长',
        literal: 'caput（头）+ -ain → 带领全队的领头人',
        branch: '领头之人',
        connection:
          '无论是在甲板上掌舵的船长，还是球场上鼓舞士气的队长，都是全队最靠前、定方向的“领头者”。',
        example: 'The captain guided the sailboat smoothly into the calm bay.',
        exampleZh: '船长平稳地驾驶帆船驶入宁静的海湾。',
        scenePrompt:
          'A gleaming brass ship steering wheel and a crisp cream-and-forest captain peaked cap resting beside a nautical compass on a sunlit teak ship deck.',
        imageUrl: '/images/roots/caput-head/captain.webp',
      },
      {
        word: 'chapter',
        partOfSpeech: 'n.',
        meaning: '章节；人生篇章；分会',
        literal: '拉丁语 capitulum（小标题、小头）→ 书里自成一段的章',
        branch: '开端与段落',
        connection:
          '古代抄本在每段开头写一个醒目的“小头标题”（capitulum），久而久之整段内容就叫做 chapter，也用来比喻人生新阶段。',
        example: 'Moving to a new city opened an exciting chapter in her life.',
        exampleZh: '搬到一座新城市开启了她人生中激动人心的新篇章。',
        scenePrompt:
          'An open clothbound cream storybook on a forest-green desk with a terracotta ribbon bookmark resting at the top ornate header of a brand-new section, tiny botanical motifs blooming at the page crown.',
        imageUrl: '/images/roots/caput-head/chapter.webp',
      },
      {
        word: 'chief',
        partOfSpeech: 'n. / adj.',
        meaning: '首领；主管；主要的',
        literal: 'caput 经古法语变为 chef → 最居首位的头目',
        branch: '领头之人',
        connection:
          '诺曼征服后，法语的“头”进入英语拼成了 chief，既指部落首领、总工程师，也用来形容最关键的“主要原因”。',
        example: 'Curiosity was the chief reason she joined the astronomy club.',
        exampleZh: '好奇心是她加入天文社的最主要原因。',
        scenePrompt:
          'A sculpted minimalist chess king piece in deep forest green with a warm golden crown standing calmly at the head of a clean row of cream pawns on a sunlit board.',
        imageUrl: '/images/roots/caput-head/chief.webp',
      },
      {
        word: 'chef',
        partOfSpeech: 'n.',
        meaning: '主厨；厨师长',
        literal: '法语 chef de cuisine → 厨房里的“一把手”',
        branch: '领头之人',
        connection:
          '19 世纪英语再次从法语借入 chef（头），这次专门保留给统筹火候与菜单的“厨房之首”，戴着高高白帽的就是主厨。',
        example: 'The pastry chef dusted warm apple tarts with cinnamon.',
        exampleZh: '甜点主厨在温热的苹果塔上撒了一层肉桂粉。',
        scenePrompt:
          'A crisp pleated cream chef toque hat resting beside a copper saucepan, wooden whisk, and fresh green herbs on a sunlit pale-lime kitchen counter.',
        imageUrl: '/images/roots/caput-head/chef.webp',
      },
      {
        word: 'achieve',
        partOfSpeech: 'v.',
        meaning: '实现；达成；取得成就',
        literal: '古法语 a chef（到达顶端、做到头）→ 圆满达成目标',
        branch: '登顶达成',
        connection:
          '原本指一路攀登走到事情的“尽头与顶点”（to a head），于是从“走到头”升华为经过努力最终“达成目标”。',
        example: 'Steady daily practice helped him achieve his marathon goal.',
        exampleZh: '日复一日的稳定训练帮他达成了马拉松目标。',
        scenePrompt:
          'A glowing terracotta pennant flag planted proudly at the summit peak of a stylized layered sage-green clay mountain illuminated by warm golden morning rays.',
        imageUrl: '/images/roots/caput-head/achieve.webp',
      },
      {
        word: 'cabbage',
        partOfSpeech: 'n.',
        meaning: '卷心菜；甘蓝',
        literal: '古法语 caboche（圆脑袋）→ 长得像小圆头的菜',
        branch: '圆头意象',
        connection:
          '一片片脆嫩叶片紧紧包成一颗沉甸甸的圆球，中世纪法国人笑称它为“小脑袋”（caboche），传到英语里就成了 cabbage！',
        example: 'We sliced crisp green cabbage for the summer picnic slaw.',
        exampleZh: '我们切了爽脆的绿卷心菜来做夏日野餐沙拉。',
        scenePrompt:
          'A plump, sculptural fresh green cabbage head with tightly layered crinkled leaves resting on a cream ceramic market platter beside a wooden garden basket in bright daylight.',
        imageUrl: '/images/roots/caput-head/cabbage.webp',
      },
    ],
  },
  {
    slug: 'trahere-draw',
    title: '一根看不见的绳索向你牵引',
    root: 'trahere / tract-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '拉、拖、牵引（to draw / to pull）',
    coreImage: '在田间拉动犁具的拖拉机、把目光拉过来的磁铁、车头牵引的一长列火车',
    story:
      '拉丁语 trahere（词干 tract-）描绘的是“用力拉扯、牵引”。农田里拉着农具轰隆前行的机器是 tractor（拖拉机）；把人的目光和心神“往这边拉”（at- 朝向 + tract），就是 attract（吸引）；把双方条件“拉到一起”达成约定（con- 共同 + tract），成为 contract（合同，也指热胀冷缩的“收缩”）；把精华从原料里“拉出来”（ex- 向外 + tract），叫 extract（提取）；用画笔把人物神态“拉出画面”，竟造出了 portrait（肖像）；连车头后面牵着一长串车厢的列车，也是 train（火车、训练）！',
    curated: true,
    words: [
      {
        word: 'tractor',
        partOfSpeech: 'n.',
        meaning: '拖拉机；牵引车',
        literal: 'tract-（牵引）+ -or（机器）→ 专门用来拉东西的车',
        branch: '机械牵引',
        connection:
          '最直接保留了“拉、拖”的本义：大轮胎抓牢泥土，稳稳把犁耙或满载稻谷的拖车向前拉动。',
        example: 'A bright red tractor pulled hay wagons across the autumn field.',
        exampleZh: '一辆鲜红的拖拉机拉着干草车穿过秋日田野。',
        scenePrompt:
          'A charming tactile miniature terracotta-and-forest farm tractor with chunky ridged wheels pulling a neat wooden cart of golden wheat across sunlit terraced rows.',
        imageUrl: '/images/roots/trahere-draw/tractor.webp',
      },
      {
        word: 'attract',
        partOfSpeech: 'v.',
        meaning: '吸引；引起注意',
        literal: 'ad-（朝向）+ tract（拉）→ 像磁铁一样拉向自己',
        branch: '引力与聚焦',
        connection:
          '磁铁把铁钉拉过去，盛开的花蜜把蜜蜂拉过来，精彩的故事把听众的注意力牢牢拉住——全是无形的牵引力。',
        example: 'Fragrant lavender bushes attract dozens of bumblebees every morning.',
        exampleZh: '芬芳的薰衣草丛每天清晨都会吸引成群的大黄蜂。',
        scenePrompt:
          'A sleek matte terracotta horseshoe magnet resting on a pale cream studio mat, gently drawing gleaming brass paperclips and tiny lime geometric beads toward its curved poles.',
        imageUrl: '/images/roots/trahere-draw/attract.webp',
      },
      {
        word: 'contract',
        partOfSpeech: 'n. / v.',
        meaning: '合同；契约；收缩',
        literal: 'con-（一起）+ tract（拉）→ 把两端拉拢到一起',
        branch: '收拢与约定',
        connection:
          '物体遇冷向中心拉紧叫“收缩”（contract）；两方把各自诉求拉到同一张纸上签字画押，就成了“合同”（contract）！',
        example: 'The two studios signed a fair contract to co-design the park.',
        exampleZh: '两家工作室签署了一份公平合同，共同设计这座公园。',
        scenePrompt:
          'Two cream linen ribbons being drawn snugly together at the center of a warm wooden desk by a gleaming brass wax seal stamp, symbolizing bringing two sides into one agreement.',
        imageUrl: '/images/roots/trahere-draw/contract.webp',
      },
      {
        word: 'extract',
        partOfSpeech: 'v. / n.',
        meaning: '提取；拔出；精华摘录',
        literal: 'ex-（向外）+ tract（拉）→ 从里面抽拉出来',
        branch: '抽取精华',
        connection:
          '从香草豆荚里萃取出清香的香草精，或从长篇名著里摘出最精彩的一段，都是把宝贵核心“往外拉出来”。',
        example: 'Bakers use pure vanilla extract to scent warm shortbread cookies.',
        exampleZh: '烘焙师用纯香草精为温热的黄油酥饼增添香气。',
        scenePrompt:
          'A clean botanical laboratory still life where a clear glass pipette draws one glowing golden drop of essence out of lush green mint leaves into a tiny amber apothecary vial.',
        imageUrl: '/images/roots/trahere-draw/extract.webp',
      },
      {
        word: 'portrait',
        partOfSpeech: 'n.',
        meaning: '肖像画；人物照；生动写照',
        literal: 'pro-（向前）+ trahere（描绘拉出）→ 把人物神采勾勒出来',
        branch: '线条描绘',
        connection:
          '英语里 draw 既有“拉”也有“画”的意思，拉丁语 trahere 一样——画师拉动铅笔与画笔线条，把人的眉眼神韵“引”到画布上。',
        example: 'The gallery hung a warm oil portrait of the city’s first librarian.',
        exampleZh: '美术馆挂出了一幅该市首位图书管理员的温暖油画肖像。',
        scenePrompt:
          'A wooden studio easel bathed in window light holding a framed stylized clay-toned side portrait silhouette beside a palette of forest green, cream, and warm ochre paints.',
        imageUrl: '/images/roots/trahere-draw/portrait.webp',
      },
      {
        word: 'train',
        partOfSpeech: 'n. / v.',
        meaning: '火车；一列；训练；培养',
        literal: '经古法语 trahiner（拖曳成串）→ 牵引前行的一长列',
        branch: '成列与引导',
        connection:
          '火车是车头牵着一节节车厢排成一串，而“训练”（train）原本也像园丁轻柔牵引藤蔓顺着木架生长一样，把技能一步步引上正轨！',
        example: 'We boarded the morning train and watched misty hills glide by.',
        exampleZh: '我们登上早班火车，看着薄雾笼罩的山丘缓缓掠过。',
        scenePrompt:
          'A sleek forest-green and tangerine passenger train winding gracefully in one linked curving line across a sunlit stone viaduct overlooking lush lime meadows.',
        imageUrl: '/images/roots/trahere-draw/train.webp',
      },
    ],
  },
  {
    slug: 'ferre-bear',
    title: '跨越山海的承载与孕育',
    root: 'ferre / *bher- (fer- / -phor)',
    originLanguage: '拉丁语与原始印欧语 Latin / PIE',
    category: '拉丁源头',
    coreMeaning: '携带、承受、孕育（to bear / to carry）',
    coreImage: '稳稳托起并传递交接的礼物、结满丰硕果实的黑土、跨越语境传递意义的比喻',
    story:
      '原始印欧语 *bher-（携带、孕育）是英语最高产的远古词根之一，它同时流进拉丁语 ferre、古希腊语 pherein 与古英语 beran。从拉丁支系走出的有：跨越换乘的 transfer（转移）、把心头所爱“举到前面”的 prefer（更喜欢）、捧到对方面前的 offer（提供）、从下方咬牙承受重担的 suffer（承受、遭受），以及能“产出果实”的 fertile（肥沃的）；希腊支系把意思从一物“搬运”到另一物，成了 metaphor（隐喻）；日耳曼本土支系更生出了最温暖的 birth（诞生）！',
    note: '印欧三胞胎：英语 bear / birth（日耳曼）、拉丁 ferre（transfer / fertile）与希腊 pherein（metaphor）全部源自同一个古老词根 *bher-。',
    curated: true,
    words: [
      {
        word: 'transfer',
        partOfSpeech: 'v. / n.',
        meaning: '转移；换乘；转账；调动',
        literal: 'trans-（跨越到另一边）+ ferre（携带）→ 搬运到另一处',
        branch: '传递与流转',
        connection:
          '在地铁站从绿线换乘到橙线，或把照片从相机传到电脑里，都是把人或数据跨越边界“携带过去”。',
        example: 'Passengers can transfer to the harbor ferry at the next stop.',
        exampleZh: '乘客可以在下一站换乘海港渡轮。',
        scenePrompt:
          'A clean stylized transit diorama showing a tiny warm terracotta shuttle bus meeting a mint coastal ferry across a sleek curved timber transfer walkway.',
        imageUrl: '/images/roots/ferre-bear/transfer.webp',
      },
      {
        word: 'prefer',
        partOfSpeech: 'v.',
        meaning: '更喜欢；宁愿；优先选择',
        literal: 'pre-（在前面）+ ferre（捧起）→ 把它放在更靠前的位置',
        branch: '捧出与选择',
        connection:
          '桌上摆着抹茶和热可可，你顺手把热可可“往前捧一格”（pre-fer），这个微小的动作就是“更偏爱”。',
        example: 'On rainy afternoons, I prefer reading by the window to watching TV.',
        exampleZh: '在下雨的午后，我更喜欢在窗边看书而不是看电视。',
        scenePrompt:
          'A cozy sunlit wooden table where two ceramic mugs sit on cream coasters, and the warm terracotta mug with a cinnamon stick is placed slightly forward in a soft spotlight.',
        imageUrl: '/images/roots/ferre-bear/prefer.webp',
      },
      {
        word: 'offer',
        partOfSpeech: 'v. / n.',
        meaning: '提供；主动给予；提议',
        literal: 'ob-（向着对方）+ ferre（捧来）→ 双手捧到你面前',
        branch: '捧出与选择',
        connection:
          '递上一杯热茶、提出一个好主意，或者大学寄来录取通知——字面画面都是把一份善意或机会稳稳“送到你眼前”。',
        example: 'Our neighbor offered fresh figs from her backyard tree.',
        exampleZh: '邻居热情地送来她家后院树上刚摘的新鲜无花果。',
        scenePrompt:
          'A small woven rattan tray holding ripe figs and a tiny ceramic teapot being gently extended across a sunlit pale-mint garden table in a welcoming gesture.',
        imageUrl: '/images/roots/ferre-bear/offer.webp',
      },
      {
        word: 'fertile',
        partOfSpeech: 'adj.',
        meaning: '肥沃的；多产的；富有想象力的',
        literal: 'ferre（孕育产出）+ -ile → 善于承载和长出丰硕成果的',
        branch: '孕育与新生',
        connection:
          '河谷冲积出的黑土地能结出饱满稻穗，被称为 fertile soil；而灵感源源不断的头脑，也叫 fertile imagination。',
        example: 'River silt made the valley extraordinarily fertile for orchards.',
        exampleZh: '河道淤泥让这片山谷格外肥沃，非常适合种果园。',
        scenePrompt:
          'A rich tactile garden cross-section showing deep dark fertile soil bursting with vibrant sprouting lime seedlings, tiny orange blossoms, and dewy green leaves under warm sunlight.',
        imageUrl: '/images/roots/ferre-bear/fertile.webp',
      },
      {
        word: 'suffer',
        partOfSpeech: 'v.',
        meaning: '承受；遭受；忍受',
        literal: 'sub-（在下方）+ ferre（扛起、承受）→ 在重压之下苦苦支撑',
        branch: '承重与忍耐',
        connection:
          '最初并不是单纯的“痛苦”，而是像在重物下方（sub-）扛住重量（ferre）一样“忍耐、承受”，后来才聚焦在承受病痛与损失。',
        example: 'Young saplings can suffer from sudden frost in early spring.',
        exampleZh: '幼嫩的树苗可能会在早春遭受突如其来的霜冻。',
        scenePrompt:
          'A slender green ceramic sapling bending resiliently under a heavy blanket of pale frosted stones on a cool slate terrace, illustrating bearing heavy weight from below.',
        imageUrl: '/images/roots/ferre-bear/suffer.webp',
      },
      {
        word: 'metaphor',
        partOfSpeech: 'n.',
        meaning: '隐喻；暗喻',
        literal: '希腊语 meta-（跨越转换）+ pherein（搬运）→ 把意义搬到新事物上',
        branch: '传递与流转',
        connection:
          '当你说“时间是一条长河”，你其实把“河流”的画面跨越边界搬运到了“时间”身上——这就是字面意义上的“意义搬运工”！',
        example: 'Calling the library a lighthouse is a vivid metaphor for learning.',
        exampleZh: '把图书馆比作灯塔是一个关于学习的生动隐喻。',
        scenePrompt:
          'An imaginative editorial sculpture where an open cream hardcover book seamlessly transforms upward into a glowing coastal lighthouse beaming warm golden light over calm teal waves.',
        imageUrl: '/images/roots/ferre-bear/metaphor.webp',
      },
      {
        word: 'birth',
        partOfSpeech: 'n.',
        meaning: '出生；诞生；起源',
        literal: '原始日耳曼语 *gaburþiz（源自 *bher- 孕育承载）→ 怀胎产出新生命',
        branch: '孕育与新生',
        connection:
          '英语原生词 bear（承载、生育）的名词形式就是 birth：既指小生命的降临，也指一座城市或一项伟大发明的“诞生”。',
        example: 'The printing press marked the birth of affordable books for all.',
        exampleZh: '印刷机的发明标志着人人都能买得起书籍的时代诞生。',
        scenePrompt:
          'A poetic sunlit ceramic nest on a mossy branch cradling a gently cracked cream eggshell from which a glowing warm golden sprout and tiny morning light bloom outward.',
        imageUrl: '/images/roots/ferre-bear/birth.webp',
      },
    ],
  },
  {
    slug: 'videre-see',
    title: '从亲眼所见到未雨绸缪的远见',
    root: 'videre / vis-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '看见、视野（to see）',
    coreImage: '银幕上流动的影像、清清楚楚摆在眼前的证据、提前望见需要而备好的补给',
    story:
      '拉丁语动词 videre（过去分词 visus）意思就是“看见”。它的第一人称现在时 video 直译就是“我看见”，成了今天人人每天都在刷的 video（视频）；清晰落入眼中的画面与想象蓝图是 vision（视力、愿景）；肉眼能看见的叫 visible（可见的）；亲自跑去“看看”老朋友就是 visit（拜访）；明明白白“显现出来”让人一眼看穿的事实，成为 evidence（证据）；而提前“往前看到”（pro- + videre）未来需要什么并早早备妥，正是 provide（提供）！',
    curated: true,
    words: [
      {
        word: 'video',
        partOfSpeech: 'n.',
        meaning: '视频；录像；影像',
        literal: '拉丁语 video → “我看见”',
        branch: '流动影像',
        connection:
          '20 世纪广播工程师用拉丁语 audio（我听见）命名声音，用 video（我看见）命名画面——按下播放键，就是开启“我看见”。',
        example: 'We filmed a short video documenting how sourdough bread rises.',
        exampleZh: '我们拍了一段短视频记录酸面包发酵膨胀的过程。',
        scenePrompt:
          'A tactile retro-modern mint handheld cinema camera projecting a warm beam of golden light onto a clean cream studio wall filled with playful floating geometric frames.',
        imageUrl: '/images/roots/videre-see/video.webp',
      },
      {
        word: 'vision',
        partOfSpeech: 'n.',
        meaning: '视力；视野；远见；愿景',
        literal: 'vis-（看）+ -ion → 眼睛所见与心中所绘的蓝图',
        branch: '视野与远见',
        connection:
          '既指眼科医生检查的清晰视力，也指建筑师或创业者在动工之前，脑海里早已“看见”的未来图景。',
        example: 'The architect shared a bold vision for a car-free riverside plaza.',
        exampleZh: '建筑师分享了打造无车滨河广场的大胆愿景。',
        scenePrompt:
          'A pair of brass architectural binoculars resting on a sunlit drafting table beside a miniature green-and-cream future park model glowing softly under morning light.',
        imageUrl: '/images/roots/videre-see/vision.webp',
      },
      {
        word: 'visit',
        partOfSpeech: 'v. / n.',
        meaning: '拜访；参观；游览',
        literal: '拉丁语 visitare（反复去看望）→ 登门去见一见',
        branch: '亲眼看望',
        connection:
          '去外婆家串门或去博物馆逛展，最朴素的动机就是亲自到现场“看一眼”（videre）想念的人和风景。',
        example: 'Every autumn we visit the botanical garden to see the ginkgo trees.',
        exampleZh: '每年秋天我们都会去植物园看银杏树。',
        scenePrompt:
          'A welcoming sunlit wooden garden gate standing ajar beside a potted olive tree, with two bright terracotta slippers and a small gift basket waiting on warm stone steps.',
        imageUrl: '/images/roots/videre-see/visit.webp',
      },
      {
        word: 'visible',
        partOfSpeech: 'adj.',
        meaning: '看得见的；明显的；可见的',
        literal: 'vis-（看）+ -ible（能够……的）→ 肉眼可察觉的',
        branch: '清晰呈现',
        connection:
          '雨后云开，远处雪山的轮廓清清楚楚浮现在视野里，这种“无需猜测、一眼可辨”的状态就是 visible。',
        example: 'After the rain cleared, distant snow peaks became clearly visible.',
        exampleZh: '雨过天晴后，远处的雪峰变得清晰可见。',
        scenePrompt:
          'Parted soft ivory mist curtains revealing crisp layered forest-green mountain ridges and a gleaming golden summit clearly visible under a bright pale sky.',
        imageUrl: '/images/roots/videre-see/visible.webp',
      },
      {
        word: 'evidence',
        partOfSpeech: 'n.',
        meaning: '证据；证明；迹象',
        literal: 'e-（完全向外）+ videre（看）→ 清清楚楚摆在眼前的事实',
        branch: '清晰呈现',
        connection:
          '侦探找到的脚印、考古学家挖出的陶片，把真相毫无遮掩地“亮到眼前”（e-videre），让人一眼看清来龙去脉。',
        example: 'Fossilized footprints offered clear evidence of ancient shorebirds.',
        exampleZh: '化石脚印为远古涉禽的存在提供了清晰证据。',
        scenePrompt:
          'A crisp museum examination tray holding a pale sandstone slab with distinct fossilized bird footprints lit cleanly by a warm angled brass desk lamp.',
        imageUrl: '/images/roots/videre-see/evidence.webp',
      },
      {
        word: 'provide',
        partOfSpeech: 'v.',
        meaning: '提供；供给；提前备好',
        literal: 'pro-（提前向前）+ videre（看）→ 预见到需要而早早备齐',
        branch: '视野与远见',
        connection:
          '为什么“提供”里藏着“看”？因为古罗马人觉得，只有先“向前预见”（pro-videre）旅人会口渴或挨冷，才会提前备好饮水与毛毯！',
        example: 'Tall plane trees provide cool shade along the summer avenue.',
        exampleZh: '高大的梧桐树为夏日林荫道提供了凉爽的树荫。',
        scenePrompt:
          'A lush canopy of deep forest-green park trees casting a generous cool dappled shadow over a sunny cream wooden bench with a neatly placed pitcher of fresh water.',
        imageUrl: '/images/roots/videre-see/provide.webp',
      },
    ],
  },
  {
    slug: 'ponere-place',
    title: '落子布局的安放艺术',
    root: 'ponere / posit- (pos- / pon-)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '放置、安放（to place / to put）',
    coreImage: '棋盘上精准落下的棋子、把音符放成乐曲的谱架、存进储蓄罐的硬币',
    story:
      '拉丁语 ponere（过去分词 positus）意思是“放、摆”。每件物品“所放的地方”就是 position（位置、立场）；把不同音符或句子“放到一起”（com- + pose）拼出整体，叫 compose（作曲、撰写）；把藏在暗处的东西“放到外面”（ex- + pose）见光，是 expose（暴露、曝光）；把一个方案“摆到大家面前”（pro- + pose）征求意见，是 propose（提议、求婚）；把钱财或泥沙稳稳“放下来”（de- + posit），叫 deposit（存款、沉积）；而把日程“往后放一放”（post- + pone），就是 postpone（推迟）！',
    curated: true,
    words: [
      {
        word: 'position',
        partOfSpeech: 'n.',
        meaning: '位置；姿势；职位；立场',
        literal: 'posit-（放置）+ -ion → 事物被安放的所在',
        branch: '定位与姿态',
        connection:
          '地图上的一枚图钉标出地理“位置”，球队里的前锋后卫是职责“位置”，讨论时站在哪一方则是观点“立场”。',
        example: 'Adjust the lamp’s position so light falls evenly on your desk.',
        exampleZh: '调整一下台灯的位置，让光线均匀洒在书桌上。',
        scenePrompt:
          'A tactile wooden board-game map laid on cream linen where a single bright terracotta wooden pawn stands cleanly on a highlighted lime landmark square.',
        imageUrl: '/images/roots/ponere-place/position.webp',
      },
      {
        word: 'compose',
        partOfSpeech: 'v.',
        meaning: '作曲；撰写；组成；使镇定',
        literal: 'com-（共同）+ pos-（放置）→ 把零散元素有序放到一起',
        branch: '组合创作',
        connection:
          '音乐家把零散音符安放在五线谱上变成旋律，作家把词句安放成诗篇，连平复激动心情（compose oneself）也是把思绪“放整齐”。',
        example: 'She loves to compose gentle piano pieces on quiet Sunday evenings.',
        exampleZh: '她喜欢在安静的周日傍晚创作温柔的钢琴曲。',
        scenePrompt:
          'A minimalist wooden music stand on a sunlit desk holding thick cream score sheets while colorful clay geometric notes arrange themselves into a graceful flowing wave.',
        imageUrl: '/images/roots/ponere-place/compose.webp',
      },
      {
        word: 'expose',
        partOfSpeech: 'v.',
        meaning: '暴露；揭露；使接触；曝光',
        literal: 'ex-（向外）+ pos-（放）→ 摆到外面毫无遮掩',
        branch: '展现与提出',
        connection:
          '退潮后原本藏在水下的礁石“露到外面”，胶片相机打开快门让底片“见光”曝光，都保留了“往外摆出来”的清晰动作。',
        example: 'Low tide exposed colorful sea stars clinging to the smooth rocks.',
        exampleZh: '退潮露出了紧贴在光滑岩石上的彩色海星。',
        scenePrompt:
          'A crisp sunlit tidal pool scene where receding translucent teal water reveals smooth cream limestone rocks adorned with bright terracotta starfish and tiny shells.',
        imageUrl: '/images/roots/ponere-place/expose.webp',
      },
      {
        word: 'propose',
        partOfSpeech: 'v.',
        meaning: '提议；建议；求婚',
        literal: 'pro-（向前）+ pos-（放置）→ 摆到桌前供大家考量',
        branch: '展现与提出',
        connection:
          '开会时把一个新点子“端到桌面上”让团队讨论是 propose，捧出戒指把共度一生的心意摆在爱人面前，也是 propose。',
        example: 'Students proposed planting native wildflowers beside the library.',
        exampleZh: '同学们提议在图书馆旁种上本土野花。',
        scenePrompt:
          'A sunlit round wooden conference table where a charming miniature garden blueprint model is gently presented forward on a pale-lime tray for everyone to admire.',
        imageUrl: '/images/roots/ponere-place/propose.webp',
      },
      {
        word: 'deposit',
        partOfSpeech: 'v. / n.',
        meaning: '存放；存款；押金；沉积物',
        literal: 'de-（向下）+ posit（放置）→ 稳稳放下留存',
        branch: '安放与留存',
        connection:
          '把零花钱存进银行账户、河流把细沙慢慢沉淀在入海口三角洲，动作都是把东西踏实地“放下来”。',
        example: 'Spring floods deposit rich mineral sand along the riverbanks.',
        exampleZh: '春季洪水会在河岸沿线沉积下富含矿物质的细沙。',
        scenePrompt:
          'A sculptural pale-mint ceramic piggy bank beside a neat stack of gleaming brass coins being gently placed down onto a smooth wooden tray in warm morning light.',
        imageUrl: '/images/roots/ponere-place/deposit.webp',
      },
      {
        word: 'postpone',
        partOfSpeech: 'v.',
        meaning: '推迟；延期',
        literal: 'post-（在后面）+ ponere（放置）→ 把日期往后挪放',
        branch: '安放与留存',
        connection:
          '原本排在周六的野餐因为雷阵雨改到下周，就像把日历上那张小贴纸轻轻揭下来“放到后面”（post-pone）。',
        example: 'We decided to postpone the outdoor concert until the wind calmed.',
        exampleZh: '我们决定把户外音乐会推迟到风平浪静之后。',
        scenePrompt:
          'A clean tactile wooden desk calendar where a bright terracotta date block is lifted gracefully forward to a later slot beside a tiny folded umbrella.',
        imageUrl: '/images/roots/ponere-place/postpone.webp',
      },
    ],
  },
  {
    slug: 'panis-bread',
    title: '掰开同一块面包的同行伙伴',
    root: 'panis / pascere (PIE *peh₂-)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '面包、喂养、守护（bread / to feed）',
    coreImage: '围坐木桌分享温热面包的朋友、贮藏干粮的食品室、青翠开阔的牧草地',
    story:
      '拉丁语 panis 指每天维系生命的“面包”，与动词 pascere（放牧、喂养）共同源自原始印欧语 *peh₂-（守护与滋养）。旅途中和你“同吃一块面包”（com- 共同 + panis 面包）的人，就是最暖心的 companion（同伴）；一群共享食粮与目标的人聚在一起，成了 company（陪伴、公司）；一路同行作伴叫 accompany（陪伴）；厨房里专门放面包与干粮的小屋，叫 pantry（食品储藏室）；而同一家族的 pascere，则长出了牧羊人喂养羊群的 pasture（牧场）与关怀众人的 pastor（牧师）！',
    note: '暖心词源：英语里“好朋友” companion 的字面意思不是“一起玩的人”，而是“与你共分一块面包的人”。',
    curated: true,
    words: [
      {
        word: 'companion',
        partOfSpeech: 'n.',
        meaning: '同伴；伙伴；指南手册',
        literal: 'com-（共同）+ panis（面包）→ 一起分享面包的人',
        branch: '共食之伴',
        connection:
          '古罗马士兵和远行商队最铁的交情，就是在篝火旁把圆面包掰成两半同吃——能与你分食的人，就是最可靠的伙伴。',
        example: 'Her sketchbook was a faithful companion on every train journey.',
        exampleZh: '她的速写本是每次火车旅行中最忠实的伙伴。',
        scenePrompt:
          'A cozy sunlit wooden picnic table holding one crusty rustic sourdough loaf broken warmly in two halves beside two ceramic mugs and two small linen napkins.',
        imageUrl: '/images/roots/panis-bread/companion.webp',
      },
      {
        word: 'company',
        partOfSpeech: 'n.',
        meaning: '陪伴；客人；公司；剧团',
        literal: 'com-（一起）+ panis（面包）→ 同桌共食的一群人',
        branch: '共食之伴',
        connection:
          '最初指围坐一桌分食面包的伙伴与“陪伴”（keep someone company），中世纪商人结伴出海分担风险，于是又演化为现代的“公司”！',
        example: 'Good company turns even a simple noodle dinner into a celebration.',
        exampleZh: '有好友相伴，哪怕一顿简单的面条晚餐也像过节一样开心。',
        scenePrompt:
          'A warm overhead editorial view of a round forest-green dining table with four wooden chairs, freshly sliced bread, olive oil bowls, and glowing lantern light welcoming friends.',
        imageUrl: '/images/roots/panis-bread/company.webp',
      },
      {
        word: 'accompany',
        partOfSpeech: 'v.',
        meaning: '陪伴；陪同；为……伴奏',
        literal: 'ad-（加入）+ company（同伴）→ 作为同伴一路相随',
        branch: '共食之伴',
        connection:
          '陪朋友走完夜路、用钢琴温柔托起小提琴旋律做“伴奏”，或者海风一路伴随骑行，都是默默并肩的同行。',
        example: 'A gentle guitar melody accompanied her folk song on stage.',
        exampleZh: '温柔的吉他旋律在舞台上为她的民谣伴奏。',
        scenePrompt:
          'Two paired wooden musical instruments—a warm acoustic guitar and a slender wooden flute—resting side by side on a sunlit cream bench beside a trail map.',
        imageUrl: '/images/roots/panis-bread/accompany.webp',
      },
      {
        word: 'pantry',
        partOfSpeech: 'n.',
        meaning: '食品储藏室；茶水间',
        literal: 'panis（面包）+ -try（场所）→ 原本专门存放面包的房间',
        branch: '食物贮藏',
        connection:
          '中世纪庄园厨房里，存放烤好的面包和面粉的小隔间叫做 paneterie，后来演变为家里收纳米面、果酱与香料的食品储藏室。',
        example: 'We stocked the kitchen pantry with oats, honey, and roasted nuts.',
        exampleZh: '我们在厨房食品储藏室里备齐了燕麦、蜂蜜和烤坚果。',
        scenePrompt:
          'A tidy sunlit wooden pantry shelving unit filled with crusty bread loaves in linen bags, clear glass jars of golden honey, oats, and terracotta spice tins.',
        imageUrl: '/images/roots/panis-bread/pantry.webp',
      },
      {
        word: 'pasture',
        partOfSpeech: 'n.',
        meaning: '牧场；青草地',
        literal: 'pascere（喂养、放牧）+ -ture → 供牛羊吃草的草地',
        branch: '放牧滋养',
        connection:
          '与 panis 同源于印欧词根“滋养守护”：绵延起伏、水草丰美的绿坡，就是大自然为羊群准备的露天餐桌。',
        example: 'Woolly sheep grazed peacefully across the sunlit hillside pasture.',
        exampleZh: '毛茸茸的绵羊在阳光明媚的山坡牧场上悠闲地吃草。',
        scenePrompt:
          'A serene sunlit hillside pasture of velvety lime and emerald clay grass dotted with tiny cream ceramic sheep and a low timber fence under a warm pale sky.',
        imageUrl: '/images/roots/panis-bread/pasture.webp',
      },
      {
        word: 'pastor',
        partOfSpeech: 'n.',
        meaning: '牧师；精神导师',
        literal: '拉丁语 pastor → 悉心看护羊群的牧羊人',
        branch: '放牧滋养',
        connection:
          '在拉丁语里 pastor 本来就是手执木杖、领着羊群寻找水草的“牧羊人”，后来引申为关怀社区、守护心灵的牧师（田园风 pastoral 也出自这里）。',
        example: 'The community pastor helped organize a winter coat drive for families.',
        exampleZh: '社区牧师协助组织了一场为家庭募集冬衣的公益活动。',
        scenePrompt:
          'A peaceful editorial scene featuring a curved carved wooden shepherd staff leaning beside a warm glowing brass lantern on a quiet stone garden bench at dusk.',
        imageUrl: '/images/roots/panis-bread/pastor.webp',
      },
    ],
  },
  {
    slug: 'pes-foot',
    title: '双脚丈量出的远征与先驱',
    root: 'pes / ped- (PIE *pṓds)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '脚、步履（foot）',
    coreImage: '踩下向前的单车踏板、徒步穿行斑马线的行人、挣脱束缚启程的远征队',
    story:
      '拉丁语 pes（词干 ped-）是“脚”，与英语原生词 foot 和希腊语 pous（章鱼 octopus = 八只脚）出自同一古老印欧词根 *pṓds。用脚踩动让车轮飞转的是 pedal（踏板）；用双脚走在街上的人叫 pedestrian（行人）；把脚从羁绊里“解放出来”（ex- 脱离 + ped 脚）轻装出发，居然就是 expedition（探险、远征）！古时走在军队最前面为大部队修路开道的“步兵”（peon），演变成了开拓新领域的 pioneer（先驱）；而像稳稳站立的“脚座”一样托起雕像的基座，正是 pedestal（底座）！',
    curated: true,
    words: [
      {
        word: 'pedal',
        partOfSpeech: 'n. / v.',
        meaning: '踏板；脚蹬；踩踏板骑行',
        literal: 'ped-（脚）+ -al → 专门留给脚踩下去的部件',
        branch: '足下驱动',
        connection:
          '无论是自行车两侧交替踩下的脚蹬，还是钢琴下方改变音色的延音踏板，只要是靠“脚”发力的机关都叫 pedal。',
        example: 'She pushed the bicycle pedal smoothly as the hill leveled out.',
        exampleZh: '山坡变缓后，她轻快地踩动自行车踏板向前骑去。',
        scenePrompt:
          'A crisp close-up editorial illustration of a sculpted brushed-metal and terracotta bicycle pedal attached to a forest-green crankset poised over a sunlit gravel path.',
        imageUrl: '/images/roots/pes-foot/pedal.webp',
      },
      {
        word: 'pedestrian',
        partOfSpeech: 'n. / adj.',
        meaning: '行人；步行的；平淡无奇的',
        literal: 'pedester（徒步的）+ -ian → 靠双脚出行的人',
        branch: '徒步行走',
        connection:
          '在车水马龙的街区里专门留给双脚漫步的区域叫步行街（pedestrian zone）；后来因为“一步步平平地走”不如飞翔惊艳，形容词也引申出“平淡普通”。',
        example: 'The old town turned its narrow market lane into a pedestrian street.',
        exampleZh: '老城区把狭窄的集市小巷改造成了步行街。',
        scenePrompt:
          'A charming sunlit European pedestrian lane paved with crisp cream flagstones, lined with potted citrus trees, wooden benches, and tidy footprints along a safe crosswalk.',
        imageUrl: '/images/roots/pes-foot/pedestrian.webp',
      },
      {
        word: 'expedition',
        partOfSpeech: 'n.',
        meaning: '远征；探险队；考察之行',
        literal: 'ex-（挣脱）+ ped-（脚）→ 解开双脚束缚轻装启程',
        branch: '迈步远行',
        connection:
          '反义词 impede 是“绊住双脚（阻碍）”，而 expedite / expedition 正好相反——解开脚绊、整理行囊，奔赴极地或雨林展开科学探险！',
        example: 'The marine expedition mapped coral reefs around three remote islands.',
        exampleZh: '这支海洋考察队测绘了三座偏远岛屿周围的珊瑚礁。',
        scenePrompt:
          'A tactile explorer kit arranged on a warm timber map table: a weathered canvas backpack, brass compass, rolled sea chart, and sturdy leather hiking boots ready for departure.',
        imageUrl: '/images/roots/pes-foot/expedition.webp',
      },
      {
        word: 'pioneer',
        partOfSpeech: 'n. / v.',
        meaning: '先驱；开拓者；开创',
        literal: '古法语 peonier（徒步前行的工兵）→ 走在最前头开路的人',
        branch: '迈步远行',
        connection:
          '原本指走在队伍最前面、用铁锹砍荆棘修桥铺路的徒步工兵（源自 ped- 脚），后来成为科学、艺术与航天领域“第一个迈步开路的人”。',
        example: 'Ada Lovelace is celebrated as a pioneer of computer programming.',
        exampleZh: '艾达·洛夫莱斯被誉为计算机编程的先驱。',
        scenePrompt:
          'A bright editorial trail scene where sturdy footsteps and a glowing warm lantern blaze the very first clear path through untouched misty emerald hills toward golden dawn.',
        imageUrl: '/images/roots/pes-foot/pioneer.webp',
      },
      {
        word: 'pedestal',
        partOfSpeech: 'n.',
        meaning: '底座；基座；雕像台座',
        literal: '意大利语 piè（脚）+ di（的）+ stallo（站台）→ 稳稳托住的脚座',
        branch: '稳固立足',
        connection:
          '博物馆里托起花瓶或大理石雕像的方柱就是 pedestal；英语习语 put someone on a pedestal 则是“把某人捧上高台”。',
        example: 'The ancient bronze owl stood on a carved limestone pedestal.',
        exampleZh: '那尊古老的青铜猫头鹰立在雕刻精美的石灰岩底座上。',
        scenePrompt:
          'A sleek fluted cream limestone museum pedestal bathed in soft gallery daylight, proudly supporting a small matte forest-green ceramic sculpture.',
        imageUrl: '/images/roots/pes-foot/pedestal.webp',
      },
    ],
  },
  {
    slug: 'stare-stand',
    title: '双脚站稳后撑起的秩序与城邦',
    root: 'stare / stat- (PIE *steh₂-)',
    originLanguage: '拉丁语与原始印欧语 Latin / PIE',
    category: '拉丁源头',
    coreMeaning: '站立、稳固、确立（to stand / to set firm）',
    coreImage: '稳稳伫立广场的雕像、列车停靠的站台、风吹不倒的稳固木桥',
    story:
      '原始印欧语 *steh₂-（站立）既是英语本土动词 stand（站立）的源头，也是拉丁语 stare（词干 stat-）的根基。事物此刻“站定呈现的模样”叫 state（状态、国家）；行人或列车中途“停下来站脚”的地方是 station（车站、工作站）；雕琢后永远“矗立”在广场的艺术品叫 statue（雕像）；站得稳稳当当不摇晃是 stable（稳定的、马厩）；而你在队伍与社会中所处的“站位”，正是 status（地位、现状）！',
    curated: true,
    words: [
      {
        word: 'stand',
        partOfSpeech: 'v. / n.',
        meaning: '站立；位于；忍受；摊位',
        literal: '古英语 standan（源自 *steh₂-）→ 直立站稳',
        branch: '直立立足',
        connection:
          '最贴近身体的基础动词：双脚踏地站起来，建筑稳稳伫立在山坡，或者在原则问题上“站稳立场”（take a stand）。',
        example: 'An old oak tree stands right beside the village stone bridge.',
        exampleZh: '一棵古老的橡树矗立在村庄石桥旁。',
        scenePrompt:
          'A proud single forest-green oak tree standing tall and grounded atop a sunlit cream-and-lime hillock beside a small curved limestone footbridge.',
        imageUrl: '/images/roots/stare-stand/stand.webp',
      },
      {
        word: 'state',
        partOfSpeech: 'n. / v.',
        meaning: '状态；国家；州；明确陈述',
        literal: '拉丁语 status（站立的姿态与处境）→ 稳定确立的形态',
        branch: '格局与形态',
        connection:
          '水有固态、液态、气态三种“存在状态”（state），一群人建立起稳固秩序与疆界便成了“国家”（state），把观点立稳说清楚则是“陈述”。',
        example: 'Water shifts from a solid state to a liquid state above zero degrees.',
        exampleZh: '水在零度以上会从固态转变为液态。',
        scenePrompt:
          'Three crisp studio glass vessels lined neatly on a pale wooden tray showing an ice cube, sparkling clear water, and soft rising mist illustrating three distinct physical states.',
        imageUrl: '/images/roots/stare-stand/state.webp',
      },
      {
        word: 'station',
        partOfSpeech: 'n.',
        meaning: '车站；站台；电台；工作站',
        literal: 'stat-（站定停驻）+ -ion → 驻足停靠的固定地点',
        branch: '停靠据点',
        connection:
          '古罗马指哨兵值守或驿马停脚的站点，今天则是列车准点停靠的火车站、极地科研站和太空中绕地球飞行的空间站。',
        example: 'Sunlight poured through the glass arches of the central train station.',
        exampleZh: '阳光倾泻穿过中央火车站的玻璃拱顶。',
        scenePrompt:
          'A charming sunlit architectural miniature of a cream-and-forest train station platform with graceful arched glass canopies and a classic hanging brass clock.',
        imageUrl: '/images/roots/stare-stand/station.webp',
      },
      {
        word: 'statue',
        partOfSpeech: 'n.',
        meaning: '雕像；塑像',
        literal: '拉丁语 statua → 被立起来供人仰望的立像',
        branch: '直立立足',
        connection:
          '雕塑家把青铜或大理石凿出人物与飞鸟的形态，再郑重“立”（stat-）在广场与花园中，定格永恒的瞬间。',
        example: 'Pigeons often rest near the bronze statue in the quiet square.',
        exampleZh: '鸽子常常停歇在安静广场上的那座青铜雕像旁。',
        scenePrompt:
          'A serene sunlit courtyard garden featuring a stylized matte sage-green bronze statue of a poised crane standing gracefully on a clean stone plinth.',
        imageUrl: '/images/roots/stare-stand/statue.webp',
      },
      {
        word: 'stable',
        partOfSpeech: 'adj. / n.',
        meaning: '稳定的；牢固的；马厩',
        literal: '拉丁语 stabilis → 站得极稳、不易倾倒的',
        branch: '稳固平衡',
        connection:
          '三条腿的木凳稳稳站立不晃动，气候温和波动小叫 stable climate；而让马匹安稳“站着休息”的木棚（stabulum），也恰好同源！',
        example: 'Wide stone foundations keep the coastal lighthouse stable in gales.',
        exampleZh: '宽厚的石质地基让海岸灯塔在大风中依然稳如磐石。',
        scenePrompt:
          'A clean sculptural balance of three smooth interlocking wooden blocks and a broad triangular stone base standing rock-steady on a pale-lime tabletop.',
        imageUrl: '/images/roots/stare-stand/stable.webp',
      },
      {
        word: 'status',
        partOfSpeech: 'n.',
        meaning: '现状；进度状态；身份地位',
        literal: '直接取自拉丁语 status → 此刻所处的位置与情形',
        branch: '格局与形态',
        connection:
          '查一下包裹的物流进度（delivery status），或了解濒危物种的保护现状，本质上都是在问它此刻“站在哪个位置”。',
        example: 'We checked the flight status board before heading to the gate.',
        exampleZh: '我们在前往登机口前查看了航班状态显示牌。',
        scenePrompt:
          'A sleek tactile mechanical split-flap status board on a cream studio wall displaying glowing lime, amber, and forest-green color indicator tiles without any letters.',
        imageUrl: '/images/roots/stare-stand/status.webp',
      },
    ],
  },
  {
    slug: 'mitt-send',
    title: '一封封跨越山海派出的使命与信使',
    root: 'mittere / miss-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '派送、发出、放行（to send / to let go）',
    coreImage: '飞越大海的信鸽与纸飞机、从信号塔发出的电波、轻轻推开允许通行的门扉',
    story:
      '拉丁语 mittere（过去分词 missus）的意思是“派出、送走、放行”。被郑重“派出去”完成的重要任务叫 mission（使命、太空任务）；派信使送出去的一段话，经古法语成了 message（信息、消息）；把信号“穿过距离发出去”（trans- + mit），就是 transmit（传输、发射）；把作业或方案“从下方递上去”（sub- + mit），是 submit（提交、服从）；打开关卡“放行通过”（per- 穿过 + mit），叫 permit（许可）；而挥手让人“各自散去”（dis- 分开 + miss），正是 dismiss（解散、驳回）！',
    curated: true,
    words: [
      {
        word: 'mission',
        partOfSpeech: 'n.',
        meaning: '使命；重要任务；太空飞行任务',
        literal: 'miss-（派出）+ -ion → 受命派往远方的任务',
        branch: '受命启程',
        connection:
          '从古代被派往异国递交国书的使团，到飞往火星采样的探测器，只要肩负清晰目标被“派出去”，就是一场 mission。',
        example: 'The lunar rover completed its mapping mission ahead of schedule.',
        exampleZh: '月球车提前完成了它的测绘任务。',
        scenePrompt:
          'A charming retro-futuristic cream-and-tangerine lunar exploration rover rolling across pale craters toward a tiny glowing lime beacon under a deep forest-teal starry sky.',
        imageUrl: '/images/roots/mitt-send/mission.webp',
      },
      {
        word: 'message',
        partOfSpeech: 'n.',
        meaning: '消息；信息；寓意',
        literal: '拉丁语 missaticum → 托信使送出去的话',
        branch: '讯息传递',
        connection:
          '从前是快马加鞭送来的火漆信，如今是手机屏幕叮咚弹出的一条短讯——载体变了，“送出的心意”从未改变。',
        example: 'She left a cheerful sticky-note message beside the breakfast kettle.',
        exampleZh: '她在早餐水壶旁留了一张欢快的便利贴留言。',
        scenePrompt:
          'A crisp folded cream paper airplane carrying a tiny terracotta wax seal gliding gracefully across a sunlit mint studio backdrop with a soft dashed motion arc.',
        imageUrl: '/images/roots/mitt-send/message.webp',
      },
      {
        word: 'transmit',
        partOfSpeech: 'v.',
        meaning: '传输；发射信号；传播',
        literal: 'trans-（跨越）+ mittere（送出）→ 把信号送到彼岸',
        branch: '讯息传递',
        connection:
          '广播塔把音乐变成电波穿过夜空送到千家万户，海底光缆把数据跨洋传输到另一大陆，都是“跨越空间的派送”。',
        example: 'Deep-space antennas transmit crisp photos back from distant probes.',
        exampleZh: '深空天线从遥远探测器传回清晰的照片。',
        scenePrompt:
          'A sculptural pale-cream parabolic radio dish perched on a forest-green ridge sending smooth concentric golden-lime signal arcs cleanly across a clear twilight sky.',
        imageUrl: '/images/roots/mitt-send/transmit.webp',
      },
      {
        word: 'submit',
        partOfSpeech: 'v.',
        meaning: '提交；呈递；顺从',
        literal: 'sub-（在下方）+ mittere（送去）→ 谦逊地呈交给评审方',
        branch: '递交与放行',
        connection:
          '最初形容把手稿或请求放到评审官案前（sub- 置于其下），所以今天把作文交上去或点下网页“提交”按钮都叫 submit。',
        example: 'Please submit your science fair poster design by Friday noon.',
        exampleZh: '请在周五中午之前提交你的科技节海报设计。',
        scenePrompt:
          'A tidy portfolio folder tied with a lime ribbon sliding cleanly into a warm wooden wooden submission tray beside a brass desk bell in bright daylight.',
        imageUrl: '/images/roots/mitt-send/submit.webp',
      },
      {
        word: 'permit',
        partOfSpeech: 'v. / n.',
        meaning: '允许；准许；许可证',
        literal: 'per-（畅通穿过）+ mittere（放行）→ 放开通道允许通过',
        branch: '递交与放行',
        connection:
          '把闸门抬起来让人顺畅“放行穿过”（per-mit），就是批准与许可；拿在手里的通行凭证，也就是名词“许可证”。',
        example: 'Weather permitting, we will launch our paper kites on the meadow.',
        exampleZh: '如果天气允许，我们就去草地上放纸风筝。',
        scenePrompt:
          'A friendly sunlit botanical park wooden barrier gate lifted open to welcome visitors, beside a crisp stamped forest-green entry pass badge with a lime ribbon.',
        imageUrl: '/images/roots/mitt-send/permit.webp',
      },
      {
        word: 'dismiss',
        partOfSpeech: 'v.',
        meaning: '解散；让……离开；不予考虑',
        literal: 'dis-（四散分开）+ miss-（送走）→ 让大家各自离去',
        branch: '挥手散去',
        connection:
          '下课铃响后老师宣布“下课解散”（dismiss the class），或者听完谣言摆摆手把它“打发走”不予理会，都是“送离视野”。',
        example: 'The teacher dismissed the class early to watch the solar eclipse.',
        exampleZh: '老师提前下课解散，让大家去观看日食。',
        scenePrompt:
          'A bright schoolroom wooden door swinging open onto a sunny green courtyard as colorful origami paper swallows flutter outward in cheerful different directions.',
        imageUrl: '/images/roots/mitt-send/dismiss.webp',
      },
    ],
  },
  {
    slug: 'hospes-guest',
    title: '从推门而入的陌生客到待客之道',
    root: 'hospes / hostis (PIE *gʰóstis)',
    originLanguage: '拉丁语与原始印欧语 Latin / PIE',
    category: '拉丁源头',
    coreMeaning: '陌生人、客人、东道主（stranger / guest / host）',
    coreImage: '夜色里点亮暖灯迎接旅人的客栈、彼此致意的主人与客人、充满防备的对峙',
    story:
      '原始印欧语 *gʰóstis 是语言史上最富戏剧性的词根——它最初指“素昧平生的外乡人”。在古代，远道而来的陌生人既可能是贵客，也可能是对手！沿着日耳曼语支走来，它成了温暖的 guest（客人）；走进拉丁语，一方面衍生出招待旅人的 hospes，长出 host（主人）、hotel（酒店）、hostel（青年旅舍）以及原本收留照顾远行病客的 hospital（医院）；另一方面，对陌生人的戒备却从拉丁语 hostis（外敌）演化出了截然相反的 hostile（敌对的）！',
    note: '奇妙的反义同源：guest（客人）、host（主人）和 hostile（敌意的）居然出自同一个印欧词根 *gʰóstis，全看你如何对待敲门的陌生人。',
    curated: true,
    words: [
      {
        word: 'guest',
        partOfSpeech: 'n.',
        meaning: '客人；宾客；特邀嘉宾',
        literal: '古诺尔斯语 gestr（源自 *gʰóstis）→ 登门造访的远客',
        branch: '宾主相迎',
        connection:
          '从原始印欧语的“陌生旅人”经北欧与日耳曼语演变而来：推门进屋、受到热茶款待的外来者，就是尊贵的 guest。',
        example: 'We set an extra ceramic bowl on the table for our surprise guest.',
        exampleZh: '我们在餐桌上为意外到访的客人多摆了一只瓷碗。',
        scenePrompt:
          'A warm sunlit entryway bench with a neatly woven guest welcome basket holding fresh slippers, a sprig of eucalyptus, and a steaming cream teacup.',
        imageUrl: '/images/roots/hospes-guest/guest.webp',
      },
      {
        word: 'host',
        partOfSpeech: 'n. / v.',
        meaning: '主人；东道主；主持人；主办',
        literal: '拉丁语 hospes（款待陌生客的主人）经古法语变为 host',
        branch: '宾主相迎',
        connection:
          '古代讲究“宾主互惠”，今天你招待远客，明天你出门作客，所以拉丁语 hospes 兼指主客双方，后来 host 专指热情张罗的东道主与主持人。',
        example: 'Our city will host the international youth robotics festival this spring.',
        exampleZh: '我们城市今年春天将主办国际青少年机器人节。',
        scenePrompt:
          'A cozy candlelit courtyard doorway framed in deep forest green where a glowing brass lantern hangs warmly above an open timber door inviting travelers inside.',
        imageUrl: '/images/roots/hospes-guest/host.webp',
      },
      {
        word: 'hotel',
        partOfSpeech: 'n.',
        meaning: '酒店；旅馆',
        literal: '法语 hôtel（源自拉丁语 hospitale 接待客人的屋舍）',
        branch: '旅途栖居',
        connection:
          '原本指为远行客人提供暖床与热汤的宽敞官邸或客栈（hospitale），法语发音把中间的 s 磨平，变成了优雅的 hotel。',
        example: 'The small coastal hotel had balconies facing the morning tide.',
        exampleZh: '这家小巧的海滨酒店每间房都有面朝晨潮的阳台。',
        scenePrompt:
          'A charming sunlit boutique seaside hotel facade in cream stucco with mint louvered shutters, tiny terracotta balcony awnings, and a neat brass reception bell in front.',
        imageUrl: '/images/roots/hospes-guest/hotel.webp',
      },
      {
        word: 'hospital',
        partOfSpeech: 'n.',
        meaning: '医院',
        literal: '拉丁语 hospitale → 最初收留照料旅人与病患的慈善客舍',
        branch: '旅途栖居',
        connection:
          '与 hotel 和 hostel 原来是同一个词！中世纪修道院设立的 hospitale 既接待朝圣旅人，也悉心照护生病体弱的过客，后来专司治病救人。',
        example: 'The new children’s hospital features a bright rooftop healing garden.',
        exampleZh: '新建的儿童医院设有一座明亮的屋顶疗愈花园。',
        scenePrompt:
          'A calm comforting architectural model of a sunlit cream-and-mint modern clinic courtyard filled with lush healing olive trees and a gentle warm glass atrium.',
        imageUrl: '/images/roots/hospes-guest/hospital.webp',
      },
      {
        word: 'hostel',
        partOfSpeech: 'n.',
        meaning: '青年旅舍；平价旅社',
        literal: '古法语 hostel（源自 hospitale）→ 保留古老拼写的旅人驿站',
        branch: '旅途栖居',
        connection:
          '比 hotel 更早借入英语，因此保留了字母 s！如今专指背包客围坐公共客厅聊旅行故事、结交各国朋友的青年旅舍。',
        example: 'Travelers from five countries swapped trail tips at the mountain hostel.',
        exampleZh: '来自五个国家的旅人在山间青旅交流徒步贴士。',
        scenePrompt:
          'A cheerful cozy alpine timber lodge common room with colorful backpacks leaning beside wooden bunk ladders, a glowing fireplace, and maps spread across a shared table.',
        imageUrl: '/images/roots/hospes-guest/hostel.webp',
      },
      {
        word: 'hostile',
        partOfSpeech: 'adj.',
        meaning: '敌对的；不友好的；严酷的',
        literal: '拉丁语 hostis（外来的敌对者）+ -ile → 充满戒备与敌意的',
        branch: '戒备与敌意',
        connection:
          '如果把远来的陌生人视作“来抢地盘的对手”，*gʰóstis 就走向了另一面：不仅指剑拔弩张的敌意，也指严酷恶劣的荒漠环境（hostile environment）。',
        example: 'Cacti have clever ways to store water in a hostile desert climate.',
        exampleZh: '仙人掌拥有在严酷沙漠气候中蓄水的巧妙本领。',
        scenePrompt:
          'A dramatic sculptural editorial landscape of sharp dark-slate crags and prickly golden desert thorns standing against a gusty windswept terracotta dusk sky.',
        imageUrl: '/images/roots/hospes-guest/hostile.webp',
      },
    ],
  },
  {
    slug: 'currere-run',
    title: '奔涌向前的河流、航道与货币',
    root: 'currere / curs-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '奔跑、流动（to run / to flow）',
    coreImage: '奔腾向前的溪水与电流、在市集间不断流转的货币、笔直通达的长廊',
    story:
      '拉丁语 currere（词干 curs-）是充满速度感的“奔跑、流淌”。奔流不息的水流、气流与“正在流动的当下”，都是 current（水流、电流、当前的）；在千家万户之间不停跑动流通的钱币，叫做 currency（货币）；船只或学业一路向前奔跑的路线，是 course（航线、课程、进程）；连接各个房间让人快步穿行的长通道，叫 corridor（走廊）；偶尔跑出日常轨道（ex- 向外 + curs）去郊外玩一趟，就是 excursion（短途游览）；而一个灵感突然“朝你跑过来”（ob- + cur）撞进脑海，正是 occur（发生、浮现）！',
    curated: true,
    words: [
      {
        word: 'current',
        partOfSpeech: 'n. / adj.',
        meaning: '水流；气流；电流；当前的',
        literal: 'currere（流动）+ -ent → 正在奔流之物、正在流逝的此刻',
        branch: '奔流与当下',
        connection:
          '河水在流动、电线里的电子在流动、时间也像溪水一样从指尖流过——所以“此刻正在流动的时间”就是“当前的”。',
        example: 'Warm ocean currents keep the island’s winter climate mild.',
        exampleZh: '温暖的洋流让这座岛屿的冬季气候保持温和。',
        scenePrompt:
          'A fluid sculptural editorial illustration of layered turquoise and pale-lime ocean water ribbons swirling smoothly past a small cream coral island.',
        imageUrl: '/images/roots/currere-run/current.webp',
      },
      {
        word: 'currency',
        partOfSpeech: 'n.',
        meaning: '货币；通货；流通度',
        literal: 'current（流通流动的）+ -cy → 在市场上不断流转的钱',
        branch: '奔流与当下',
        connection:
          '硬币和纸钞如果锁在箱底不动就失去价值，它们之所以叫 currency，正是因为要像活水一样在买卖之间不停“奔跑流通”。',
        example: 'Travelers exchanged their local currency at the airport counter.',
        exampleZh: '旅客们在机场柜台兑换了当地货币。',
        scenePrompt:
          'A lively circular studio arrangement of sculpted brass coins and crisp cream-and-mint abstract banknotes flowing in a smooth continuous ring across a dark forest mat.',
        imageUrl: '/images/roots/currere-run/currency.webp',
      },
      {
        word: 'course',
        partOfSpeech: 'n.',
        meaning: '路线；航向；课程；一道菜',
        literal: '拉丁语 cursus → 奔跑经过的完整轨迹',
        branch: '路线与进程',
        connection:
          '高尔夫球场起伏的赛道是 course，船只在海上划出的航线是 course，按部就班学完一学期的知识路线，同样叫 course（课程）！',
        example: 'The sailing crew plotted a steady course around the rocky cape.',
        exampleZh: '帆船队沿着多岩海角规划出一条稳健的航线。',
        scenePrompt:
          'An overhead sunlit nautical cream chart on a wooden desk with a graceful curved terracotta dotted route line guiding a tiny wooden sailboat past emerald islands.',
        imageUrl: '/images/roots/currere-run/course.webp',
      },
      {
        word: 'corridor',
        partOfSpeech: 'n.',
        meaning: '走廊；通道；生态廊道',
        literal: '意大利语 corridore（源自 currere 奔跑）→ 供人快步穿行的长道',
        branch: '路线与进程',
        connection:
          '最初竟指城堡城墙上供传令兵飞奔传递军情的“奔跑道”，后来演变成连接教室与房间的明亮走廊，以及野生动物迁徙的“绿色廊道”。',
        example: 'Sunbeams stretched down the quiet museum corridor toward the courtyard.',
        exampleZh: '阳光沿着安静的博物馆走廊一直延伸向庭院。',
        scenePrompt:
          'A crisp sunlit architectural corridor lined with repeating cream stone arches and polished terracotta floor tiles leading smoothly toward a lush green courtyard garden.',
        imageUrl: '/images/roots/currere-run/corridor.webp',
      },
      {
        word: 'excursion',
        partOfSpeech: 'n.',
        meaning: '短途旅行；远足；郊游',
        literal: 'ex-（向外）+ curs-（奔跑）→ 跑出日常小圈子去逛一逛',
        branch: '外出与浮现',
        connection:
          '周末暂时离开课桌或工位，“向外跑出去”乘小火车看看海港、爬爬山，这种轻松愉快的短途出游就是 excursion。',
        example: 'Our biology class planned a weekend excursion to the tidal marshes.',
        exampleZh: '我们生物班计划周末去潮汐湿地做一次短途考察。',
        scenePrompt:
          'A cheerful vintage mint excursion tram curving along a sunlit coastal hillside path beside a picnic basket, sunhat, and sparkling sea views.',
        imageUrl: '/images/roots/currere-run/excursion.webp',
      },
      {
        word: 'occur',
        partOfSpeech: 'v.',
        meaning: '发生；出现；突然想到（occur to）',
        literal: 'ob-（迎面朝向）+ currere（跑来）→ 迎面撞进眼前或脑海',
        branch: '外出与浮现',
        connection:
          '为什么“突然想到一个点子”说 It occurred to me？字面意思是“那个绝妙念头一路小跑着扑进了我的脑海”！',
        example: 'A clever solution suddenly occurred to him while walking the dog.',
        exampleZh: '他在遛狗时脑海里突然冒出一个巧妙的办法。',
        scenePrompt:
          'A playful editorial still life where a glowing warm amber paper spark zips gracefully along a curved lime trail directly into a stylized calm ceramic silhouette head.',
        imageUrl: '/images/roots/currere-run/occur.webp',
      },
    ],
  },
  {
    slug: 'memor-mindful',
    title: '留在心湖里的每一道回响',
    root: 'memor / memoria (PIE *(s)mer-)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '铭记的、念念不忘的（mindful / remembering）',
    coreImage: '珍藏旧照片的木盒、静静伫立的纪念碑、一页页写满往事的回忆录',
    story:
      '拉丁语形容词 memor 表示“留心记在心里的”。由此诞生的名词 memory 就是“记忆”与电脑的“内存”；把过往画面“再次唤回心头”（re- 再次 + memor），经法语演变成为日常高频词 remember（记得）；为了长久铭记重要人物或历史而竖起的建筑是 memorial（纪念碑、纪念的）；作者回望自己一生写下的亲历故事叫 memoir（回忆录）；而大家聚在一起“共同缅怀”（com- 共同 + memor），便是庄重温暖的 commemorate（纪念）！',
    curated: true,
    words: [
      {
        word: 'memory',
        partOfSpeech: 'n.',
        meaning: '记忆；回忆；存储器；内存',
        literal: 'memor（铭记）+ -y → 留在头脑与芯片中的印记',
        branch: '心底留存',
        connection:
          '夏夜蝉鸣的童年记忆存在人类大脑里，照片与代码存在电脑芯片里——两者都是把瞬间珍藏起来的“记忆库”。',
        example: 'The scent of roasted chestnuts brought back a warm childhood memory.',
        exampleZh: '烤栗子的香气唤起了一段温暖的童年回忆。',
        scenePrompt:
          'An open cedar keepsake box on a sunlit cream linen cloth filled with pressed autumn leaves, a smooth beach pebble, a brass key, and softly glowing golden firefly orbs.',
        imageUrl: '/images/roots/memor-mindful/memory.webp',
      },
      {
        word: 'remember',
        partOfSpeech: 'v.',
        meaning: '记得；想起；铭记',
        literal: 're-（再次）+ memor（记起）→ 重新把画面唤回心中',
        branch: '心底留存',
        connection:
          '拉丁语 rememorari 传到法语时，嘴巴发 m-r 之间顺口添了个过渡音 b，于是就变成了我们从小就背会的 remember！',
        example: 'I still remember the exact melody my grandfather whistled.',
        exampleZh: '我至今仍清楚记得外公吹过的那段确切旋律。',
        scenePrompt:
          'A delicate terracotta string tied neatly into a little bow around a carved wooden finger ornament beside a glowing amber hourglass on a forest-green desk.',
        imageUrl: '/images/roots/memor-mindful/remember.webp',
      },
      {
        word: 'memorial',
        partOfSpeech: 'n. / adj.',
        meaning: '纪念碑；纪念馆；纪念的',
        literal: 'memoria（记忆）+ -al → 用来长久保存记忆的场所或石碑',
        branch: '铭记与缅怀',
        connection:
          '把容易随风淡去的往事托付给石头、青铜与静谧的园林，让后人走过时依然能停下脚步缅怀，这就是 memorial。',
        example: 'Fresh white lilies lined the quiet stone memorial in the park.',
        exampleZh: '公园里静谧的石质纪念碑旁摆满了洁白的百合花。',
        scenePrompt:
          'A peaceful sunlit park clearing featuring a graceful minimalist cream limestone memorial arch beside a calm reflecting pool and white ceramic lilies.',
        imageUrl: '/images/roots/memor-mindful/memorial.webp',
      },
      {
        word: 'memoir',
        partOfSpeech: 'n.',
        meaning: '回忆录；个人自传随笔',
        literal: '法语 mémoire（记忆、备忘记录）→ 亲笔写下的往事录',
        branch: '书写往事',
        connection:
          '比起面面俱到的官方传记，memoir 更像作者泡上一壶茶，翻开记忆相册，亲口向你讲述生命里最难忘的片段。',
        example: 'The mountaineer published a heartfelt memoir about crossing the Andes.',
        exampleZh: '这位登山家出版了一本真挚动人的安第斯山脉穿越回忆录。',
        scenePrompt:
          'A stitched cream-and-terracotta cloth notebook resting open on a sunlit cafe table with a brass fountain pen, vintage compass, and a pressed mountain wildflower.',
        imageUrl: '/images/roots/memor-mindful/memoir.webp',
      },
      {
        word: 'commemorate',
        partOfSpeech: 'v.',
        meaning: '纪念；庆祝重要时刻',
        literal: 'com-（共同）+ memor（铭记）+ -ate → 众人齐心铭记于心',
        branch: '铭记与缅怀',
        connection:
          '发行纪念邮票、栽种一棵纪念树或举办周年音乐会，把值得珍视的日子变成大家共同记住的仪式。',
        example: 'The town planted fifty cherry trees to commemorate its centennial.',
        exampleZh: '这座小镇种下五十棵樱花树来纪念建城一百周年。',
        scenePrompt:
          'A celebratory sunlit town plaza where a gleaming commemorative brass medallion sits beside a newly planted blooming cherry sapling tied with a festive lime ribbon.',
        imageUrl: '/images/roots/memor-mindful/commemorate.webp',
      },
    ],
  },
  {
    slug: 'credere-trust',
    title: '把真心托付给对方的信任契约',
    root: 'credere (PIE *ḱred-dʰeh₁-)',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '相信、托付真心（to trust / to put one’s heart in）',
    coreImage: '彼此托付的信用凭证、令人惊叹到难以置信的奇景、欣然点头应允的资助',
    story:
      '拉丁语 credere（相信）背后藏着一个极其诗意的原始印欧复合词 *ḱred-dʰeh₁-：把你的“心”（*ḱred，与 cor / heart 同源）郑重“放进”对方手里！银行因相信你会履约而给你的额度是 credit（信用、学分、功劳）；值得托付信赖的叫 credible（可信的）；精彩到几乎“超出相信边界”（in- 否定）的，就是 incredible（不可思议的）；一生笃信的准则叫 creed（信条）；而古法语里“欣然相信并答应给予”的 creanter，更演变成了今天的 grant（授予、助学金）！',
    note: '深层词源彩蛋：credere 里的 *ḱred- 与本图鉴中 kard-heart 词族的 cor（心）同源——所谓“信任”，字面上就是把心放出去！',
    curated: true,
    words: [
      {
        word: 'credit',
        partOfSpeech: 'n. / v.',
        meaning: '信用；信用卡；学分；赞扬归功',
        literal: '拉丁语 creditum → 基于信任托付出去之物',
        branch: '信用与认可',
        connection:
          '因为信任你而先借给你钱（信用卡），因为认可你的学习付出而计入“学分”，电影片尾列出全体工作人员致谢名单也叫 credits。',
        example: 'She deserves full credit for organizing the neighborhood book swap.',
        exampleZh: '组织社区图书交换活动，她理应获得全部赞誉。',
        scenePrompt:
          'A sleek sculpted forest-green and gold ceramic emblem card resting cleanly on a wooden balance scale beside a gleaming brass star token in bright studio daylight.',
        imageUrl: '/images/roots/credere-trust/credit.webp',
      },
      {
        word: 'credible',
        partOfSpeech: 'adj.',
        meaning: '可信的；可靠的',
        literal: 'cred-（相信）+ -ible（能够……的）→ 经得起信任的',
        branch: '真实可信',
        connection:
          '有详实数据、有目击来源、经得起反复查验的消息来源，才配得上 credible（可信的）。',
        example: 'Always verify surprising headlines with two credible news sources.',
        exampleZh: '遇到令人惊讶的新闻标题，一定要通过两个可靠信源核实。',
        scenePrompt:
          'A tidy editorial magnifying glass checking two matching crisp cream-and-mint stamped verification seals side by side on a warm oak study desk.',
        imageUrl: '/images/roots/credere-trust/credible.webp',
      },
      {
        word: 'incredible',
        partOfSpeech: 'adj.',
        meaning: '难以置信的；惊人的；极好的',
        literal: 'in-（不）+ credible（可信的）→ 好得或奇特得几乎不敢相信',
        branch: '真实可信',
        connection:
          '原本指“离谱到没法相信”，后来在日常口语里大多用来欢呼美到窒息的日落、精彩绝伦的表演或不可思议的巧合！',
        example: 'We watched an incredible meteor shower from the quiet hilltop.',
        exampleZh: '我们在安静的山顶观赏了一场令人惊叹的流星雨。',
        scenePrompt:
          'A breathtaking stylized night sky in deep forest teal illuminated by a dazzling arc of glowing golden-lime shooting stars over tiny silhouette pine hills.',
        imageUrl: '/images/roots/credere-trust/incredible.webp',
      },
      {
        word: 'creed',
        partOfSpeech: 'n.',
        meaning: '信条；信念；准则',
        literal: '拉丁语 credo → “我坚信”',
        branch: '内心信条',
        connection:
          '中世纪誓词的第一句话总是拉丁语 Credo（我信……），久而久之，人们用来指引行动的人生准则与共同信念就叫做 creed。',
        example: 'Kindness and curiosity formed the simple creed of their studio.',
        exampleZh: '善良与好奇心构成了他们工作室质朴的信条。',
        scenePrompt:
          'A smooth carved warm limestone tablet standing upright on a sunlit wooden shelf beside a tiny glowing olive-branch brass compass symbolizing steady guiding principles.',
        imageUrl: '/images/roots/credere-trust/creed.webp',
      },
      {
        word: 'grant',
        partOfSpeech: 'v. / n.',
        meaning: '授予；准予；拨款；助学金',
        literal: '经古法语 graanter（源自 credere 承诺信任）→ 欣然应允并给予支持',
        branch: '信用与认可',
        connection:
          '因为信任一个年轻研究团队的潜力，基金会欣然批准一笔科研资助（research grant）；愿望成真时也说 grant a wish！',
        example: 'The museum won a national grant to restore its antique globe collection.',
        exampleZh: '博物馆获得了一笔国家拨款，用于修复其古董地球仪藏品。',
        scenePrompt:
          'A handsome cream envelope sealed with a glowing lime wax emblem resting beside a miniature antique brass globe on a sunlit scholar desk.',
        imageUrl: '/images/roots/credere-trust/grant.webp',
      },
    ],
  },
  {
    slug: 'tenere-hold',
    title: '一双稳稳握住不松开的掌心',
    root: 'tenere / -tain / -tin-',
    originLanguage: '拉丁语 Latin',
    category: '拉丁源头',
    coreMeaning: '握住、保持、容纳（to hold / to keep）',
    coreImage: '紧紧装满果实的木箱、小心保养的钟表齿轮、在欢声笑语里留住客人的客厅',
    story:
      '拉丁语 tenere 意为“抓牢、握住”，经由法语演变出 -tain，又在复合词里化作 -tin-。把东西“全部拢在一起握住”（con- 共同 + tain），就是 contain（包含、容纳）；“用手托着保持原样”（manu 手 + tain），是 maintain（维持、保养）；牢牢“握回来不放手”（re- + tain），叫 retain（保留、记住）；从下方“一直撑住”（sub- + tain），是 sustain（支撑、可持续）；“在宾客之间留住大家的心”（inter- + tain），竟成了 entertain（款待、娱乐）；而首尾相接一直“握着不断开”，正是 continue（继续）！',
    curated: true,
    words: [
      {
        word: 'contain',
        partOfSpeech: 'v.',
        meaning: '包含；容纳；控制情绪',
        literal: 'con-（一起）+ tenere（握住）→ 统统收拢在内部',
        branch: '容纳与留存',
        connection:
          '一个收纳箱（container）把积木全都兜在里面，一颗柠檬里“含有”丰富维生素 C，憋住笑意不溢出叫 contain a smile。',
        example: 'This wooden crate contains freshly harvested pears from the valley.',
        exampleZh: '这只木箱里装着刚从山谷采摘的新鲜梨子。',
        scenePrompt:
          'A neatly crafted slatted pale-wood orchard crate brimming with plump emerald and golden pears resting cleanly on a sunlit cream studio surface.',
        imageUrl: '/images/roots/tenere-hold/contain.webp',
      },
      {
        word: 'maintain',
        partOfSpeech: 'v.',
        meaning: '维持；保养；坚持认为',
        literal: 'manu（手）+ tenere（握住）→ 亲手稳稳护持使之良好',
        branch: '护持与延续',
        connection:
          '同时串联了 manus（手）与 tenere（握）两大词根：给单车链条上油保养、保持花园整洁或稳住友谊温度，都离不开一双勤劳的手。',
        example: 'Regular tuning helps maintain the warm tone of a wooden guitar.',
        exampleZh: '定期调音和保养有助于保持木吉他温润的音色。',
        scenePrompt:
          'A tidy luthier workbench with a warm wooden acoustic guitar being gently cared for beside a soft cream polishing cloth, brass tuning key, and tiny oil bottle.',
        imageUrl: '/images/roots/tenere-hold/maintain.webp',
      },
      {
        word: 'retain',
        partOfSpeech: 'v.',
        meaning: '保留；保持；牢记',
        literal: 're-（向回）+ tenere（握住）→ 稳稳留住不让流失',
        branch: '容纳与留存',
        connection:
          '苔藓森林像海绵一样把雨水留住（retain moisture），用词源故事背下的单词也能长久留在记忆里不轻易溜走。',
        example: 'Thick clay walls help old courtyard houses retain cool air in summer.',
        exampleZh: '厚实的黏土墙帮助老庭院房屋在夏天留住清凉空气。',
        scenePrompt:
          'A tactile close-up of lush emerald moss cushions cradling gleaming dewdrops like tiny crystal beads on a cool forest-green stone surface in soft morning light.',
        imageUrl: '/images/roots/tenere-hold/retain.webp',
      },
      {
        word: 'sustain',
        partOfSpeech: 'v.',
        meaning: '支撑；维持生命；使可持续',
        literal: 'sub-（从下方）+ tenere（托住）→ 从下面稳稳撑住不垮',
        branch: '护持与延续',
        connection:
          '肥沃土壤与阳光雨露持续“托住”整片森林生机，由此衍生出今天环保领域的核心词 sustainable（可持续的）。',
        example: 'Clean mountain springs sustain farms and orchards across the basin.',
        exampleZh: '清澈的山泉滋养支撑着整个盆地的农场与果园。',
        scenePrompt:
          'A serene architectural miniature of clear spring water flowing gently from terraced green hills to nourish a circular sunlit garden of thriving herbs and fruit trees.',
        imageUrl: '/images/roots/tenere-hold/sustain.webp',
      },
      {
        word: 'entertain',
        partOfSpeech: 'v.',
        meaning: '款待；使娱乐；心怀（想法）',
        literal: 'inter-（在彼此之间）+ tenere（留住）→ 让宾客宾至如归、流连忘返',
        branch: '留客欢愉',
        connection:
          '最初指主人摆出美食、音乐与好故事，让围坐一堂的客人“留住兴致”，由此演变为今天的“娱乐、款待”。',
        example: 'The street puppeteer entertained laughing children along the plaza.',
        exampleZh: '街头木偶艺人把广场上大笑的孩子们逗得乐不可支。',
        scenePrompt:
          'A whimsical miniature tabletop puppet theater painted deep forest green with coral velvet curtains and two joyful carved wooden marionettes under warm golden stage lights.',
        imageUrl: '/images/roots/tenere-hold/entertain.webp',
      },
      {
        word: 'continue',
        partOfSpeech: 'v.',
        meaning: '继续；延续；延伸',
        literal: 'con-（彼此相连）+ tenere（握牢）→ 手拉手不断开地向前延展',
        branch: '护持与延续',
        connection:
          '一节节链环紧扣、故事翻到下一页接着讲、小径越过山脊继续延伸——核心画面就是“连成一体、不曾松手”。',
        example: 'The coastal trail continues past the lighthouse to a sandy cove.',
        exampleZh: '海岸步道越过灯塔继续延伸向一片沙滩海湾。',
        scenePrompt:
          'A smooth unbroken pale-cream stone ribbon trail winding gracefully past a tiny forest-green pine grove and curving onward toward bright sunlit hills.',
        imageUrl: '/images/roots/tenere-hold/continue.webp',
      },
    ],
  },
];

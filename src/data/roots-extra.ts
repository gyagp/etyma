import type { EtymologyFamily } from '../lib/word-roots';

export const greekAndGermanicRootsExpansion: EtymologyFamily[] = [
  {
    slug: 'bios-life',
    title: '从微小细胞到万物的生命之网',
    root: 'bios (bio-)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '生命、生活（life）',
    coreImage: '培养皿中活跃的微小生命、水陆双栖的青蛙、彼此依偎共生的珊瑚与小丑鱼',
    story:
      '古希腊语 bios 指“生命”与“生活历程”（注意：它偏重鲜活的生命历程，而 zōon 偏重动物）。研究一切鲜活生命奥秘的学问是 biology（生物学）；专门对抗有害细菌的药物叫 antibiotic（抗生素：anti- 对抗 + bio 生命）；既能在水里游又能在陆地跳、过着“双重生命”的青蛙蝾螈是 amphibian（两栖动物）；小到肉眼看不见的“微小生命”是 microbe（微生物）；而两种生物手拉手“共同生活、互惠互利”（sym- 共同 + bios），正是诗意的 symbiosis（共生关系）！',
    curated: true,
    words: [
      {
        word: 'biology',
        partOfSpeech: 'n.',
        meaning: '生物学；生命科学',
        literal: 'bio-（生命）+ -logy（学问、研究）→ 研究生命规律的科学',
        branch: '生命科学',
        connection:
          '从一朵蕨类叶片的脉络到深海鲸鱼的迁徙，只要关乎呼吸、生长与繁衍的奥秘，都属于 biology 的版图。',
        example: 'Marine biology reveals how tiny plankton feed the whole ocean.',
        exampleZh: '海洋生物学揭示了微小的浮游生物如何养活整片海洋。',
        scenePrompt:
          'A bright sunlit botanical lab desk with a clear glass dome enclosing sprouting ferns, a delicate butterfly specimen, and glass slides arranged neatly on cream linen.',
        imageUrl: '/images/roots/bios-life/biology.webp',
      },
      {
        word: 'antibiotic',
        partOfSpeech: 'n. / adj.',
        meaning: '抗生素；抗菌的',
        literal: 'anti-（对抗）+ bio-（生命体）→ 对抗致病微生物的物质',
        branch: '守护健康',
        connection:
          '青霉素等抗生素最初是在霉菌与细菌的生存竞争中发现的——专门“对抗”入侵人体的致病微生命，拯救了无数生命。',
        example: 'Fleming’s discovery of the first antibiotic transformed modern medicine.',
        exampleZh: '弗莱明发现第一种抗生素彻底改变了现代医学。',
        scenePrompt:
          'A clean reassuring laboratory still life of a round glass petri dish on a pale-mint mat showing a crisp luminous protective golden ring clearing away dark dots.',
        imageUrl: '/images/roots/bios-life/antibiotic.webp',
      },
      {
        word: 'amphibian',
        partOfSpeech: 'n. / adj.',
        meaning: '两栖动物；水陆两用的',
        literal: 'amphi-（两侧、双重）+ bio-（生活）→ 过着水陆“双重生活”的生灵',
        branch: '多样生灵',
        connection:
          '小蝌蚪在水中摆尾呼吸，长大后跳上青苔岩石鸣叫——青蛙一生横跨水与陆两个世界，完美诠释了“双重生命”。',
        example: 'A tree frog is a vibrant amphibian that begins life in ponds.',
        exampleZh: '树蛙是一种鲜活的两栖动物，它的生命始于池塘之中。',
        scenePrompt:
          'A charming sculpted emerald-and-lime ceramic tree frog perched gracefully on a smooth river stone right at the sunlit boundary between crystal turquoise water and mossy land.',
        imageUrl: '/images/roots/bios-life/amphibian.webp',
      },
      {
        word: 'microbe',
        partOfSpeech: 'n.',
        meaning: '微生物；细菌',
        literal: 'micro-（极小）+ bio-（生命）→ 微小到肉眼不可见的生命',
        branch: '多样生灵',
        connection:
          '别以为微生物都是坏家伙：把面团吹松软的酵母、酿出酸奶的乳酸菌、帮森林落叶化为肥土的菌群，全都是勤劳的 microbe！',
        example: 'Helpful soil microbes break down fallen leaves into rich nutrients.',
        exampleZh: '有益的土壤微生物把落叶分解成肥沃的养分。',
        scenePrompt:
          'A playful sunlit editorial close-up through a brass circular lens showing cheerful translucent lime, cream, and coral cellular microbe orbs floating gently in clear teal water.',
        imageUrl: '/images/roots/bios-life/microbe.webp',
      },
      {
        word: 'symbiosis',
        partOfSpeech: 'n.',
        meaning: '共生关系；互惠依存',
        literal: 'sym-（共同一起）+ bios（生活）→ 彼此相伴、共同生活',
        branch: '共生之网',
        connection:
          '海葵用触手保护小丑鱼，小丑鱼帮海葵清理残渣；蜜蜂采蜜同时为花授粉——大自然最美的合作智慧就叫 symbiosis。',
        example: 'Clownfish and sea anemones are a classic example of ocean symbiosis.',
        exampleZh: '小丑鱼和海葵是海洋共生关系的经典范例。',
        scenePrompt:
          'A warm tactile underwater miniature of a bright tangerine clay clownfish nestled peacefully amid swaying pale-mint and lime coral anemone tendrils in sunlit teal water.',
        imageUrl: '/images/roots/bios-life/symbiosis.webp',
      },
    ],
  },
  {
    slug: 'metron-measure',
    title: '丈量万物尺度与对称之美',
    root: 'metron (meter / metr-)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '尺子、测量、节律（measure）',
    coreImage: '精准的木尺与仪表盘、穿过圆心的直径线、蝴蝶左右完全对称的斑纹',
    story:
      '古希腊语 metron 表示“测量、尺度”。国际通用的长度单位“米”与各种计费仪表都叫 meter；测量温度高低（thermo- 热 + meter）的玻璃管是 thermometer（温度计）；一条笔直“穿过圆心去测量”（dia- 穿过 + meter）的线段叫 diameter（直径）；左右两边“拥有共同尺度”（sym- 共同 + metry）的和谐美感，就是 symmetry（对称）；而古埃及尼罗河洪水退去后人们重新“丈量土地”（geo- 大地 + metry），竟诞生了数学分支 geometry（几何学）！',
    curated: true,
    words: [
      {
        word: 'meter',
        partOfSpeech: 'n.',
        meaning: '米（长度单位）；仪表；诗歌格律',
        literal: '直接取自希腊语 metron → 丈量长度、用量与节拍的尺',
        branch: '基础尺度',
        connection:
          '既能量桌子的长度（米），也能记录水电用量（水表、电表），在音乐和诗歌里还指一拍一拍整齐跳动的“节律”。',
        example: 'The botanical greenhouse stretches fifty meters along the south wall.',
        exampleZh: '这座植物温室沿着南墙绵延五十米长。',
        scenePrompt:
          'A warm sunlit craftsman drafting desk featuring a folded brass-and-oak measuring rule beside a sleek forest-green dial gauge with a bright terracotta needle.',
        imageUrl: '/images/roots/metron-measure/meter.webp',
      },
      {
        word: 'thermometer',
        partOfSpeech: 'n.',
        meaning: '温度计；体温计',
        literal: 'thermo-（热量）+ metron（测量）→ 测量冷热程度的尺子',
        branch: '精密仪表',
        connection:
          '液体遇热膨胀上升、遇冷收缩下降，古希腊词根一拼接，就把“量热器”说得清清楚楚。',
        example: 'The porch thermometer showed a crisp twelve degrees at dawn.',
        exampleZh: '门廊温度计显示黎明时分是清爽的十二摄氏度。',
        scenePrompt:
          'A clean stylized vintage wooden-backed glass wall thermometer with a bright glowing terracotta liquid column rising neatly beside a sunlit cream window frame.',
        imageUrl: '/images/roots/metron-measure/thermometer.webp',
      },
      {
        word: 'diameter',
        partOfSpeech: 'n.',
        meaning: '直径',
        literal: 'dia-（横穿而过）+ metron（测量）→ 笔直穿过圆心的量度',
        branch: '几何与比例',
        connection:
          '想量出一棵千年古树树干有多粗，或者一只大披萨有多宽？直接拉一根线“横穿圆心”量到底，这就是 diameter。',
        example: 'The ancient redwood trunk measured over four meters in diameter.',
        exampleZh: '这棵古老红杉的树干直径超过四米。',
        scenePrompt:
          'A tactile wooden studio cross-section of a smooth circular tree ring slice on pale linen, with one crisp bright terracotta brass rod spanning cleanly straight through its exact center.',
        imageUrl: '/images/roots/metron-measure/diameter.webp',
      },
      {
        word: 'symmetry',
        partOfSpeech: 'n.',
        meaning: '对称；匀称之美',
        literal: 'sym-（共同一致）+ metron（尺寸比例）→ 左右完全呼应的比例',
        branch: '几何与比例',
        connection:
          '雪花的六瓣晶体、蝴蝶展开的双翼、古典园林的左右回廊——两边分毫不差地“共享同一尺度”，让人一眼感到宁静和谐。',
        example: 'A butterfly’s painted wings display breathtaking natural symmetry.',
        exampleZh: '蝴蝶彩绘般的双翼展现出令人惊叹的自然对称之美。',
        scenePrompt:
          'A stunning tactile top-down editorial illustration of a sculpted forest-green, lime, and terracotta butterfly resting with perfectly mirrored wings on a cream drafting grid.',
        imageUrl: '/images/roots/metron-measure/symmetry.webp',
      },
      {
        word: 'geometry',
        partOfSpeech: 'n.',
        meaning: '几何学；几何形状',
        literal: 'geo-（大地）+ metron（丈量）→ 最初是丈量土地的学问',
        branch: '几何与比例',
        connection:
          '古希腊历史学家记载，尼罗河每年泛滥冲毁田界，人们为了重新划分农田面积不断总结三角形与圆的规律，由此长出了整个几何学！',
        example: 'Beehives and spiral seashells follow surprisingly elegant geometry.',
        exampleZh: '蜂巢和螺旋贝壳遵循着令人惊叹的优雅几何规律。',
        scenePrompt:
          'A warm sunlit study tabletop featuring tactile wooden geometric solids—a forest-green pyramid, cream sphere, lime cube, and brass compass dividers casting crisp shadows.',
        imageUrl: '/images/roots/metron-measure/geometry.webp',
      },
    ],
  },
  {
    slug: 'logos-word',
    title: '从一句言辞生发的理性与故事',
    root: 'logos (log- / -logue)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '话语、理性、条理（word / reason / account）',
    coreImage: '两人面对面展开的对话、条理分明的目录册、揭开剧幕的序言',
    story:
      '古希腊语 logos 既指说出口的“话语”，也指话语背后严密的“理性与秩序”（英语里所有以 -logy 结尾的学科，如 biology、chronology，全都是它的孩子）。研究清晰推理条理的学问是 logic（逻辑）；两个人你来我往“穿过彼此展开的话语”（dia- 相互 + logue）就是 dialogue（对话）；按顺序从头到尾“细数列出”（cata- 向下逐一 + logue）的清单叫 catalogue（目录）；为自己行为给出解释与致歉的“辩白之辞”（apo- 离开辩解 + logy）演变成 apology（道歉）；而走在正剧“前面说的一段话”（pro- 在前 + logue），正是 prologue（序幕、前言）！',
    curated: true,
    words: [
      {
        word: 'logic',
        partOfSpeech: 'n.',
        meaning: '逻辑；条理；推理方法',
        literal: 'logos（理性与条理）+ -ic → 清晰严密的思考法则',
        branch: '理性条理',
        connection:
          '写程序、破推理谜题或写议论文时，环环相扣、不自相矛盾的那根“理性主线”就是 logic。',
        example: 'Step-by-step logic helped us solve the tricky escape-room riddle.',
        exampleZh: '循序渐进的逻辑推理帮我们解开了那道棘手的密室谜题。',
        scenePrompt:
          'A clean sunlit wooden puzzle tabletop where smooth cream, lime, and forest-green interlocking geometric tiles click together in an orderly luminous chain.',
        imageUrl: '/images/roots/logos-word/logic.webp',
      },
      {
        word: 'dialogue',
        partOfSpeech: 'n.',
        meaning: '对话；对白；坦诚交流',
        literal: 'dia-（跨越双方）+ logos（话语）→ 在彼此之间流动的话语',
        branch: '交流叙事',
        connection:
          '注意前缀 dia- 不是“二”，而是“穿过、在……之间”，所以哪怕三五位朋友围坐畅聊，思想在彼此间自由穿梭都是 dialogue！',
        example: 'Open dialogue turned a tense debate into a creative partnership.',
        exampleZh: '坦诚对话把一场紧张的争论转化成了富有创意的合作。',
        scenePrompt:
          'Two cozy terracotta and forest-green ceramic armchairs facing each other on a warm woven rug with soft floating golden-and-mint sculpted speech ribbons arching between them.',
        imageUrl: '/images/roots/logos-word/dialogue.webp',
      },
      {
        word: 'catalogue',
        partOfSpeech: 'n. / v.',
        meaning: '目录；藏品一览；编目整理',
        literal: 'cata-（自上而下逐项）+ logos（清点陈述）→ 逐条列出的清单',
        branch: '梳理编目',
        connection:
          '植物园把所有花卉品种逐一编号配图装订成册，图书馆把万卷藏书做成可检索索引，都是把纷繁世界“说得明明白白”。',
        example: 'The exhibition catalogue displays every ceramic vessel in detail.',
        exampleZh: '这本展览目录详尽展示了每一件陶瓷器皿。',
        scenePrompt:
          'An open museum linen catalog booklet on a pale-cream table surrounded by tiny neatly indexed terracotta pottery miniatures and colored mint archive tabs.',
        imageUrl: '/images/roots/logos-word/catalogue.webp',
      },
      {
        word: 'apology',
        partOfSpeech: 'n.',
        meaning: '道歉；致歉；古义为辩解之辞',
        literal: 'apo-（站出来回应）+ logos（陈述）→ 诚恳说明并致歉的话语',
        branch: '交流叙事',
        connection:
          '古希腊哲学家苏格拉底的《申辩篇》就叫 Apology——原本指“站出来说明理由”，后来逐渐演变成承认过失、诚心修复关系的“道歉”。',
        example: 'A sincere apology and a fresh pastry quickly mended their quarrel.',
        exampleZh: '一句真诚的道歉外加一块新鲜糕点，很快化解了他们的争执。',
        scenePrompt:
          'A gentle sunlit café table scene showing a tiny bouquet of fresh white daisies and a neatly folded cream-and-coral envelope resting beside a warm teacup.',
        imageUrl: '/images/roots/logos-word/apology.webp',
      },
      {
        word: 'prologue',
        partOfSpeech: 'n.',
        meaning: '序言；序幕；开场白',
        literal: 'pro-（在前面）+ logos（讲述）→ 正文之前先说的一段话',
        branch: '交流叙事',
        connection:
          '古希腊戏剧在主角登场前，总有一位讲述者走上台交代背景，这便是 prologue（而全剧落幕后的收尾辞则是 epilogue）。',
        example: 'The novel’s short prologue hints at a forgotten map in the attic.',
        exampleZh: '小说简短的序幕暗示了阁楼里藏着一张被遗忘的地图。',
        scenePrompt:
          'A charming miniature stage with deep forest-green velvet curtains just beginning to part under a warm golden spotlight, revealing an antique rolled map on a wooden stool.',
        imageUrl: '/images/roots/logos-word/prologue.webp',
      },
    ],
  },
  {
    slug: 'skopein-view',
    title: '透过镜筒看见遥远与微小的奇境',
    root: 'skopein (-scope)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '观察、瞄准、瞭望（to look at / to examine）',
    coreImage: '对准星空的黄铜望远镜、观察细胞世界的显微镜、转动万千花纹的万花筒',
    story:
      '古希腊语 skopein 表示“专心凝视、观察审视”。你视野所能覆盖的“眼界与范围”直接叫 scope（范围、眼界）；把目光投向“远方”（tele- 遥远 + scope）的仪器就是 telescope（望远镜）；把目光聚焦到“极小世界”（micro- 微小 + scope）的仪器叫 microscope（显微镜）；潜艇伸出水面“环顾四周”（peri- 周围 + scope）的潜望镜是 periscope；而把“美丽（kalos）+ 形状（eidos）+ 观看（scope）”拼在一起，竟然造出了童年最梦幻的玩具——kaleidoscope（万花筒）！',
    curated: true,
    words: [
      {
        word: 'scope',
        partOfSpeech: 'n.',
        meaning: '范围；眼界；施展空间',
        literal: '希腊语 skopos（瞄准的目标、视野所及）→ 目光能覆盖的领域',
        branch: '眼界与边界',
        connection:
          '做研究或定项目计划时先划定 scope，就像站在山坡上先看清自己视野覆盖的范围，决定要把精力聚焦在哪一片风景。',
        example: 'Adding oral history interviews broadened the scope of our project.',
        exampleZh: '加入口述历史访谈拓宽了我们课题的研究范围。',
        scenePrompt:
          'A gleaming circular brass surveyor viewfinder frame resting over a stylized layered green-and-cream relief valley map, neatly framing a sunlit focal area.',
        imageUrl: '/images/roots/skopein-view/scope.webp',
      },
      {
        word: 'telescope',
        partOfSpeech: 'n.',
        meaning: '望远镜',
        literal: 'tele-（遥远）+ scope（观看）→ 看向远方的镜筒',
        branch: '望远探微',
        connection:
          '17 世纪伽利略把望远镜对准木星卫星，人类第一次借助“远看之器”打破肉眼极限，看见浩瀚星海。',
        example: 'Through the backyard telescope, Jupiter’s tiny moons sparkled clearly.',
        exampleZh: '透过后院的望远镜，木星的几颗小卫星清晰地闪烁着。',
        scenePrompt:
          'A sleek cream-and-brass refracting telescope mounted on a warm oak tripod on a rooftop terrace, angled gracefully toward a deep teal starry sky and crescent moon.',
        imageUrl: '/images/roots/skopein-view/telescope.webp',
      },
      {
        word: 'microscope',
        partOfSpeech: 'n.',
        meaning: '显微镜',
        literal: 'micro-（微小）+ scope（观看）→ 观察微尘世界之镜',
        branch: '望远探微',
        connection:
          '一滴普通池塘水放到显微镜镜头下，立刻展开成充满绿藻与晶莹微粒的神奇宇宙——字面就是“观微之镜”。',
        example: 'Under the microscope, a single snowflake revealed crisp hexagonal arms.',
        exampleZh: '在显微镜下，一片雪花展现出清晰的六边形晶枝。',
        scenePrompt:
          'A charming sculptural forest-green and brass classroom microscope resting on a sunlit cream lab bench, illuminating a glowing translucent turquoise glass slide.',
        imageUrl: '/images/roots/skopein-view/microscope.webp',
      },
      {
        word: 'periscope',
        partOfSpeech: 'n.',
        meaning: '潜望镜',
        literal: 'peri-（环绕四周）+ scope（观察）→ 绕开障碍环顾四周的镜筒',
        branch: '巧借折射',
        connection:
          '利用两面成 45 度角的平面镜折射光线，潜艇藏在水下也能伸出镜筒“环视海面”；科学课上用纸盒和小镜子就能亲手做一只！',
        example: 'The submarine raised its periscope to scan the misty horizon.',
        exampleZh: '潜艇升起潜望镜扫视薄雾笼罩的海平线。',
        scenePrompt:
          'A playful cutaway editorial model of a matte mint-and-brass periscope tube rising gracefully above calm teal waves, catching a golden sunbeam from the sunlit horizon.',
        imageUrl: '/images/roots/skopein-view/periscope.webp',
      },
      {
        word: 'kaleidoscope',
        partOfSpeech: 'n.',
        meaning: '万花筒；瞬息万变的绚丽景象',
        literal: 'kalos（美丽）+ eidos（形状）+ scope（观看）→ 观赏美丽图形的圆筒',
        branch: '巧借折射',
        connection:
          '1816 年苏格兰物理学家发明这只装满彩色碎玻璃与三棱镜的圆筒时，亲手挑了三个最美希腊词根拼出它的名字：“看美形之筒”。',
        example: 'One gentle twist of the kaleidoscope bloomed into a fresh star pattern.',
        exampleZh: '轻轻一转万花筒，眼前便绽放出全新的星芒图案。',
        scenePrompt:
          'A tactile brass-trimmed forest-green kaleidoscope cylinder resting on cream paper beside a glowing circular mosaic mandala of translucent lime, coral, and teal glass petals.',
        imageUrl: '/images/roots/skopein-view/kaleidoscope.webp',
      },
    ],
  },
  {
    slug: 'kosmos-order',
    title: '宇宙星空与梳妆镜里的同一种秩序',
    root: 'kosmos (cosm-)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '秩序、和谐装饰、宇宙（order / ornament / universe）',
    coreImage: '星系井然旋转的浩瀚宇宙、小巧精致的彩妆盒、汇集世界风貌的国际都会',
    story:
      '古希腊语 kosmos 最原始的意思并不是“外太空”，而是“井然有序的排列与优美装点”！古希腊哲学家毕达哥拉斯仰望繁星按恒定轨道运转，感叹天地万物是一场极致的秩序之美，于是用 kosmos 称呼整个 cosmos（宇宙）与 cosmic（宇宙的）。同一颗词根落回日常生活，把容颜打理得整洁悦目居然叫 cosmetic（化妆品）！把全宇宙当作自己城邦（polis）的“世界公民”是 cosmopolitan（国际化的）；而浓缩大千世界的“小宇宙”，正是 microcosm（缩影）！',
    note: '最令人拍案叫绝的同源：cosmos（宇宙）和 cosmetic（化妆品）同出一源——因为古希腊人眼里，星辰运转和梳妆打扮都是在创造“秩序与美”。',
    curated: true,
    words: [
      {
        word: 'cosmos',
        partOfSpeech: 'n.',
        meaning: '宇宙；有序的和谐整体',
        literal: '希腊语 kosmos → 井然有序运行的宏大天地',
        branch: '星辰秩序',
        connection:
          '与 chaos（混沌）正好相反，cosmos 强调宇宙并非杂乱无章，而是像精密时钟般遵循引力与光律和谐运转（秋日摇曳的波斯菊也叫 cosmos！）。',
        example: 'Gazing at the Milky Way reminds us how vast the cosmos truly is.',
        exampleZh: '凝望银河提醒我们宇宙究竟有多么辽阔。',
        scenePrompt:
          'A poetic sculptural brass armillary sphere cradling glowing cream, lime, and terracotta planets suspended in harmonious concentric rings against a deep forest-teal night sky.',
        imageUrl: '/images/roots/kosmos-order/cosmos.webp',
      },
      {
        word: 'cosmetic',
        partOfSpeech: 'n. / adj.',
        meaning: '化妆品；美容的；表面的修饰',
        literal: 'kosmos（装点、理顺秩序）+ -ic → 令人容光焕发的装点之物',
        branch: '雅致装点',
        connection:
          '希腊词根 kosmein 意思是“整理妆点”，所以唇膏、香粉和护肤霜叫 cosmetics；引申到设计里，只改外表不动内核的改动叫 cosmetic changes。',
        example: 'Natural beeswax and rose oil are popular ingredients in gentle cosmetics.',
        exampleZh: '天然蜂蜡和玫瑰精油是温和化妆品中很受欢迎的原料。',
        scenePrompt:
          'A refined editorial vanity tray in pale limestone holding a sleek matte terracotta compact mirror, cream ceramic balm jar, and a fresh botanical sprig in warm daylight.',
        imageUrl: '/images/roots/kosmos-order/cosmetic.webp',
      },
      {
        word: 'cosmopolitan',
        partOfSpeech: 'adj. / n.',
        meaning: '国际化的；世界性的；世界公民',
        literal: 'kosmos（世界）+ politēs（公民）→ 以整个世界为家园的人',
        branch: '大千世界',
        connection:
          '当古希腊哲人被问及来自哪座城邦时，他答道：“我是 kosmopolitēs（世界公民）。”如今常用来形容多元文化交融的国际大都市。',
        example: 'The harbor district grew into a lively cosmopolitan neighborhood.',
        exampleZh: '这片海港区发展成了一个充满活力的国际化街区。',
        scenePrompt:
          'A lively stylized isometric harbor plaza blending warm terracotta tiled roofs, mint café awnings, hanging paper lanterns, and tiny wooden boats from varied cultures.',
        imageUrl: '/images/roots/kosmos-order/cosmopolitan.webp',
      },
      {
        word: 'cosmic',
        partOfSpeech: 'adj.',
        meaning: '宇宙的；浩瀚无比的',
        literal: 'kosmos（宇宙）+ -ic → 属于浩瀚星空尺度的',
        branch: '星辰秩序',
        connection:
          '穿过数十亿光年抵达地球的星尘（cosmic dust）与宇宙射线，都在诉说这片浩瀚天地的宏大尺度。',
        example: 'Tiny grains of cosmic dust settle softly onto Earth every single day.',
        exampleZh: '微小的宇宙尘埃每天都在轻柔地飘落到地球上。',
        scenePrompt:
          'A dreamy editorial deep-space swirl of luminous golden-lime stardust ribbons and smooth ceramic nebula spheres curving gracefully across rich dark forest teal.',
        imageUrl: '/images/roots/kosmos-order/cosmic.webp',
      },
      {
        word: 'microcosm',
        partOfSpeech: 'n.',
        meaning: '微观世界；缩影；小宇宙',
        literal: 'micro-（微小）+ kosmos（宇宙）→ 浓缩万物秩序的小天地',
        branch: '大千世界',
        connection:
          '一方玻璃生态瓶里既有苔藓、水循环又有小虫，就像整颗地球的缩影；一座热闹的早市，也是整座城市烟火气的 microcosm。',
        example: 'A glass terrarium acts as a thriving microcosm of a rainforest.',
        exampleZh: '一只玻璃生态瓶就像一片欣欣向荣的雨林缩影。',
        scenePrompt:
          'A crystal-clear spherical glass terrarium resting on a sunlit oak table, containing a lush miniature rainforest of emerald moss, tiny fern fronds, pebbles, and soft morning mist.',
        imageUrl: '/images/roots/kosmos-order/microcosm.webp',
      },
    ],
  },
  {
    slug: 'pathos-feeling',
    title: '跨越心墙的共情与感同身受',
    root: 'pathos (-path)',
    originLanguage: '古希腊语 Ancient Greek',
    category: '古希腊源头',
    coreMeaning: '感受、情绪、体察苦乐（feeling / experience / suffering）',
    coreImage: '并肩递上暖茶的同情、走进他人鞋履体会世界的共情、毫无波澜的冷漠',
    story:
      '古希腊语 pathos 指人类内心真切的“感受与悲欢”（与表示“小路”的日耳曼词 path 毫无关系！）。陪着朋友“一起感受”（sym- 共同 + pathy）他的难过，就是 sympathy（同情）；进一步“走进对方内心去感受”（em- 进入 + pathy）他的处境，是 empathy（共情、同理心）；对一切喜怒都“没有感觉”（a- 无 + pathy），成为 apathy（冷漠）；触动人心或令人觉得可怜无助的叫 pathetic（惹人怜悯的、可悲的）；而专门研究人体为何生病受苦的医学分支，正是 pathology（病理学）！',
    note: '小心假亲戚：英语里表示“小路”的 path（pathway / footpath）源自古英语 pæþ，与希腊语词根 pathos（感受）拼写巧合，并非同源。',
    curated: true,
    words: [
      {
        word: 'sympathy',
        partOfSpeech: 'n.',
        meaning: '同情；慰问；赞同共鸣',
        literal: 'sym-（一起）+ pathos（感受）→ 与你并肩分担悲喜',
        branch: '温暖共鸣',
        connection:
          '听到朋友丢失心爱小猫时心里跟着一沉并送上安慰，这种“和你一起难过”的温热心意，就是 sympathy。',
        example: 'Friends sent heartfelt notes of sympathy after the storm damaged her garden.',
        exampleZh: '暴风雨毁坏了她的花园后，朋友们寄来了真挚的慰问卡片。',
        scenePrompt:
          'A gentle sunlit window table where one warm terracotta ceramic hand-warmer mug is placed beside a wilted potted flower and a caring handwritten cream note tied with twine.',
        imageUrl: '/images/roots/pathos-feeling/sympathy.webp',
      },
      {
        word: 'empathy',
        partOfSpeech: 'n.',
        meaning: '共情；同理心；设身处地',
        literal: 'em-（进入内部）+ pathos（感受）→ 走进对方的内心世界去体会',
        branch: '温暖共鸣',
        connection:
          '比“站在旁边同情”更深一步：empathy 邀请你换上对方的鞋子、从对方的角度看世界，真正理解他的喜怒与顾虑。',
        example: 'Reading diverse stories builds deeper empathy for people everywhere.',
        exampleZh: '阅读多元的故事能培养我们对世界各地人们更深的同理心。',
        scenePrompt:
          'Two translucent overlapping glass lenses—one warm amber and one calm mint—resting on a sunlit cream cloth, blending into a glowing luminous heart-warm bridge at their center.',
        imageUrl: '/images/roots/pathos-feeling/empathy.webp',
      },
      {
        word: 'apathy',
        partOfSpeech: 'n.',
        meaning: '冷漠；漠不关心；无动于衷',
        literal: 'a-（没有、缺乏）+ pathos（感受）→ 内心不起一丝波澜',
        branch: '情绪缺席',
        connection:
          '原本在古希腊哲学里指“不为冲动所扰的淡定”，后来演变成对身边大事小事都提不起兴趣、事不关己的冷漠状态。',
        example: 'Hands-on community workshops helped replace voter apathy with curiosity.',
        exampleZh: '动手参与的社区工作坊帮大家用好奇心取代了漠不关心。',
        scenePrompt:
          'A calm minimalist editorial scene of a flat still grey ceramic pebble resting untouched on a cool slate tray while lively glowing lime paper leaves drift past above it.',
        imageUrl: '/images/roots/pathos-feeling/apathy.webp',
      },
      {
        word: 'pathetic',
        partOfSpeech: 'adj.',
        meaning: '可怜的；令人叹息的；差劲的',
        literal: 'pathos（哀伤之情）+ -etic → 勾起怜悯与叹息的',
        branch: '触动怜悯',
        connection:
          '最初指戏剧中极富感染力、让人落泪的动人场面（贝多芬《悲怆奏鸣曲》Pathétique 即源于此），现代口语里常用来形容雨中瑟瑟发抖的小狗般“可怜兮兮”或表现惨淡。',
        example: 'The drenched puppy gave us a pathetic look until we wrapped it in a towel.',
        exampleZh: '淋湿的小狗可怜兮兮地望着我们，直到我们用毛巾把它裹起来。',
        scenePrompt:
          'A charming sculpted tiny clay puppy sitting beside a drooping terracotta umbrella on a rainy cream stone stoop, looking wistfully toward a warm glowing doorway.',
        imageUrl: '/images/roots/pathos-feeling/pathetic.webp',
      },
      {
        word: 'pathology',
        partOfSpeech: 'n.',
        meaning: '病理学；病变机理',
        literal: 'pathos（病痛受苦）+ -logy（研究学科）→ 探究疾病成因的科学',
        branch: '医学探源',
        connection:
          '在医学语境下，pathos 专门指身体承受的“病痛与异常”，病理学家通过分析细胞切片找出病因，为精准治疗点亮方向。',
        example: 'Plant pathology helps farmers protect wheat crops from leaf rust.',
        exampleZh: '植物病理学帮助农民保护小麦作物免受叶锈病侵害。',
        scenePrompt:
          'A crisp scientific studio tabletop showing a delicate pressed green botanical leaf beside a brass magnifying lens and neat cream diagnostic specimen slides.',
        imageUrl: '/images/roots/pathos-feeling/pathology.webp',
      },
    ],
  },
  {
    slug: 'hal-whole',
    title: '从完好无缺流淌出的治愈与假日',
    root: '*hailaz (whole / heal / holy)',
    originLanguage: '古英语与原始日耳曼语 Old English / Proto-Germanic',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '完整无损、健全、神圣（whole / uninjured / sound）',
    coreImage: '严丝合缝拼合完整的圆盘、温柔愈合的伤口、阳光充沛的悠闲假日',
    story:
      '原始日耳曼语 *hailaz 的核心画面是“完好无缺、没有破损”。英语里最直接的继承者是 whole（完整的，15 世纪人们误加了不发音的 w）；让受伤破碎的身心“恢复完整”的动作，就是 heal（治愈）；处于完整充沛、没有病痛的状态，叫做 health（健康）；在古人眼里，完整无瑕的事物带着祝福与敬意，于是演变成 holy（神圣的）；把“神圣的”（holy）和“日子”（day）连在一起，竟然成了人人盼望的 holiday（假日、节日）！而令人身心舒畅的质朴食物与风气，则是 wholesome（有益健康的）。',
    note: '拼写小秘密：whole 的 w 原本根本不存在（古英语是 hāl），所以同家族的 heal、health、holy、holiday 都没有 w！',
    curated: true,
    words: [
      {
        word: 'whole',
        partOfSpeech: 'adj. / n.',
        meaning: '完整的；全部的；整体',
        literal: '古英语 hāl → 完好无损、没有缺口的整块',
        branch: '完整无缺',
        connection:
          '一整块未切开的全麦面包（whole wheat）、整整一个下午（the whole afternoon），都在描绘“圆满没有缺角”的状态。',
        example: 'The whole class cheered when the solar-powered car crossed the finish.',
        exampleZh: '当太阳能小车冲过终点线时，全班同学都欢呼起来。',
        scenePrompt:
          'A warm tactile wooden puzzle circle made of forest-green, lime, and cream segments fitted seamlessly together into one complete glowing unbroken disc on sunlit linen.',
        imageUrl: '/images/roots/hal-whole/whole.webp',
      },
      {
        word: 'heal',
        partOfSpeech: 'v.',
        meaning: '治愈；愈合；抚平创伤',
        literal: '古英语 hǣlan → 使破碎或受伤之处“重新变完整”',
        branch: '恢复健全',
        connection:
          '擦伤的膝盖长出新皮肤、闹别扭的朋友重归于好、被砍伐的林地重新长出嫩芽——所谓“治愈”，就是让残缺重新完整。',
        example: 'Fresh air and steady rest helped his sprained ankle heal quickly.',
        exampleZh: '新鲜空气和充分休息帮他扭伤的脚踝迅速痊愈。',
        scenePrompt:
          'A serene Japanese-inspired kintsugi cream ceramic bowl gracefully mended along a delicate gleaming golden seam, holding a fresh sprouting emerald leaf in warm daylight.',
        imageUrl: '/images/roots/hal-whole/heal.webp',
      },
      {
        word: 'health',
        partOfSpeech: 'n.',
        meaning: '健康；良好状态',
        literal: 'hāl（完整健全）+ -th（抽象名词后缀）→ 身心完好无损的状态',
        branch: '恢复健全',
        connection:
          '古人祝酒说“祝你健康”，字面就是在祝你“浑身完整健全、充满元气”；不仅人有健康，森林生态也有 forest health。',
        example: 'Daily walks and colorful vegetables support lifelong heart health.',
        exampleZh: '每天散步和吃色彩丰富的蔬菜有助于维护终生心脏健康。',
        scenePrompt:
          'A vibrant sunlit wooden kitchen board arranged with a crisp green apple, fresh herbs, a glass of sparkling water, and running shoes beside bright morning window light.',
        imageUrl: '/images/roots/hal-whole/health.webp',
      },
      {
        word: 'holy',
        partOfSpeech: 'adj.',
        meaning: '神圣的；庄严的；纯洁无瑕的',
        literal: '古英语 hālig（源自 *hailaz 完整无玷）→ 必须保持完整、不可侵犯的',
        branch: '神圣与庆典',
        connection:
          '在古老日耳曼文化中，“完美无缺、不可亵渎”自然升华为敬畏与神圣，因此从“完整”走向了 holy。',
        example: 'Pilgrims walked quietly along the ancient stone trail to the holy site.',
        exampleZh: '朝圣者沿着古老石径静静走向那处神圣遗址。',
        scenePrompt:
          'A tranquil sunlit stone sanctuary archway in soft cream limestone framing a peaceful courtyard olive tree bathed in a warm diagonal beam of golden morning light.',
        imageUrl: '/images/roots/hal-whole/holy.webp',
      },
      {
        word: 'holiday',
        partOfSpeech: 'n.',
        meaning: '假日；节日；假期旅行',
        literal: 'holy（神圣庆典）+ day（日子）→ 古时停工欢庆的圣日',
        branch: '神圣与庆典',
        connection:
          '中世纪庄园农夫一年到头辛勤劳作，只有在宗教庆典的“圣日”（holy day）才能放下农具歇息欢聚——久而久之，所有放假的日子都成了 holiday！',
        example: 'We spent the autumn holiday cycling along quiet lakeside trails.',
        exampleZh: '我们在秋日假期里沿着安静的湖畔小路骑行。',
        scenePrompt:
          'A joyful sunlit seaside still life of a woven straw sunhat, vintage mint luggage tag, brass sunglasses, and colorful fluttering festive pennants over calm turquoise water.',
        imageUrl: '/images/roots/hal-whole/holiday.webp',
      },
      {
        word: 'wholesome',
        partOfSpeech: 'adj.',
        meaning: '有益健康的；质朴暖心的',
        literal: 'whole（健全）+ -some（富有……的）→ 滋养身心的',
        branch: '完整无缺',
        connection:
          '一碗热腾腾的燕麦蔬果汤叫 wholesome meal，一部不煽情却让人看完心里暖融融的家庭电影，也常被赞作 wholesome！',
        example: 'Nothing beats a wholesome bowl of lentil soup after hiking in the rain.',
        exampleZh: '雨中徒步归来，没有什么比一碗营养暖心的扁豆汤更惬意了。',
        scenePrompt:
          'A comforting sunlit rustic table holding a steaming forest-green ceramic bowl of hearty vegetable soup beside a crusty whole-grain bread loaf and wooden spoon.',
        imageUrl: '/images/roots/hal-whole/wholesome.webp',
      },
    ],
  },
  {
    slug: 'faran-travel',
    title: '一路平安前行的渡口、车费与祝福',
    root: '*faraną (fare / ferry / ford)',
    originLanguage: '古英语与原始日耳曼语 Old English / Proto-Germanic',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '行进、渡过、旅途经历（to go / to travel / to cross）',
    coreImage: '驶过江面的渡轮、涉水走过的浅滩渡口、临别挥手送出的“一路顺风”',
    story:
      '原始日耳曼语 *faraną 是最古老的“出行、前行”动词（德语 fahren 至今仍是“乘车出行”）。在英语里，出门坐车买的那张旅途票钱叫 fare（车费，也指“过得如何”）；送别朋友时祝他“走得好”（fare + well），浓缩成了深情的 farewell（告别、珍重）；希望整座社区人人“一路过得好”（well + fare），就是 welfare（福利、福祉）；载人过河的小船叫 ferry（渡轮）；河道里能涉水“走过去”的浅滩，正是 ford（浅滩，也成了许多地名如 Oxford 牛津的词尾）；而军队开赴前线的征战，则称作 warfare（战争）！',
    note: '地名彩蛋：世界名校牛津 Oxford 的字面意思正是 ox（牛）+ ford（浅滩渡口）——“牛群可以涉水渡河的地方”！',
    curated: true,
    words: [
      {
        word: 'fare',
        partOfSpeech: 'n. / v.',
        meaning: '车费；船费；膳食；进展如何',
        literal: '古英语 faru → 启程旅途所需的路费与一路境况',
        branch: '启程与路费',
        connection:
          '最初直接指“一趟旅程”，后来演变成搭公交地铁付的“车票钱”，而动词 how did you fare 则像老友重逢般问你“这一路走得顺不顺？”。',
        example: 'Students receive a reduced bus fare with their school transit card.',
        exampleZh: '学生凭校园交通卡可享受优惠公交车费。',
        scenePrompt:
          'A charming vintage cream-and-terracotta tram ticket punched neatly beside two gleaming brass fare tokens on a sunlit pale-mint wooden station counter.',
        imageUrl: '/images/roots/faran-travel/fare.webp',
      },
      {
        word: 'farewell',
        partOfSpeech: 'n. / int.',
        meaning: '告别；辞行；一路平安',
        literal: 'fare（前行、度日）+ well（安好）→ 愿你此去一路顺风',
        branch: '祝愿与福祉',
        connection:
          '每次说出 farewell，你其实都在用千年古英语的温柔句式祝福对方：“愿你在接下来的旅途中走得平平安安！”',
        example: 'We gathered at the harbor pier for a warm sunset farewell.',
        exampleZh: '我们在海港码头相聚，举行了一场温暖的日落送别。',
        scenePrompt:
          'A poetic golden-hour harbor pier where a small cream sailboat glides calmly out to sea while a warm terracotta scarf flutters gently beside a wooden mooring post.',
        imageUrl: '/images/roots/faran-travel/farewell.webp',
      },
      {
        word: 'welfare',
        partOfSpeech: 'n.',
        meaning: '福利；幸福安康；公益保障',
        literal: 'well（良好）+ fare（境况、行进）→ 民众生活安稳顺遂',
        branch: '祝愿与福祉',
        connection:
          '把 farewell 两个词根颠倒过来就成了 welfare：无论是保护野生动物的福祉（animal welfare）还是公共社会保障，都是希望每个生命“过得好”。',
        example: 'Clean neighborhood parks play a vital role in community welfare.',
        exampleZh: '整洁的社区公园在提升居民福祉方面发挥着重要作用。',
        scenePrompt:
          'A bright harmonious miniature neighborhood square with shaded green park trees, a cozy library pavilion, and sunlit benches symbolizing shared community wellbeing.',
        imageUrl: '/images/roots/faran-travel/welfare.webp',
      },
      {
        word: 'ferry',
        partOfSpeech: 'n. / v.',
        meaning: '渡轮；渡船；摆渡运送',
        literal: '古诺尔斯语 ferja（使人前行渡水）→ 往返两岸的摆渡船',
        branch: '渡水过河',
        connection:
          '在没有跨海大桥的年代，人们靠木船摇桨把行人与马车“送过河去”，今天往返海岛与港湾的客滚船依然叫 ferry。',
        example: 'A painted green ferry carried commuters smoothly across the misty strait.',
        exampleZh: '一艘绿色的渡轮平稳载着通勤者穿过薄雾笼罩的海峡。',
        scenePrompt:
          'A cheerful stylized forest-green and cream passenger ferry gliding gracefully across calm sunlit turquoise water between two pine-topped rocky shores.',
        imageUrl: '/images/roots/faran-travel/ferry.webp',
      },
      {
        word: 'ford',
        partOfSpeech: 'n. / v.',
        meaning: '浅滩；涉水渡口；涉水过河',
        literal: '原始日耳曼语 *furduz → 河道里足够浅、能走过去的地方',
        branch: '渡水过河',
        connection:
          '古代行旅遇到宽阔河流，总要寻找卵石铺底、水只没过脚踝的“可通行处”——这就是 ford，英国的牛津（Oxford）和斯特拉特福（Stratford）都以此得名！',
        example: 'Hikers rolled up their trousers to cross the clear pebble ford.',
        exampleZh: '徒步者卷起裤脚，涉水走过清澈的鹅卵石浅滩。',
        scenePrompt:
          'A sparkling sunlit shallow mountain stream with smooth flat cream stepping stones crossing cleanly between two mossy emerald riverbanks.',
        imageUrl: '/images/roots/faran-travel/ford.webp',
      },
      {
        word: 'warfare',
        partOfSpeech: 'n.',
        meaning: '战争；作战方式；交锋',
        literal: 'war（战争）+ fare（出征远行）→ 开赴战场展开较量',
        branch: '启程与路费',
        connection:
          '中世纪指披挂上阵、奔赴疆场的远征行动，现代常用来指称不同历史时期的作战形态或抽象领域的攻防交锋。',
        example: 'Historians studied how radar changed naval warfare in the twentieth century.',
        exampleZh: '历史学家研究了雷达如何改变了二十世纪的海战方式。',
        scenePrompt:
          'An editorial museum tabletop strategy diorama with minimalist carved wooden medieval watchtowers and abstract terracotta-and-slate chess pieces facing across a stylized river map.',
        imageUrl: '/images/roots/faran-travel/warfare.webp',
      },
    ],
  },
  {
    slug: 'skeran-cut',
    title: '一把剪刀剪出的衬衫、短裙与海岸线',
    root: '*skeraną (shear / share / shore / shirt / skirt)',
    originLanguage: '古英语与古诺尔斯语 Old English / Old Norse',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '裁剪、切开、划分（to cut / to divide）',
    coreImage: '给绵羊剪毛的大剪刀、切分共享的派、海浪切割出的海岸线、裁剪而成的衬衫与短裙',
    story:
      '原始日耳曼语 *skeraną 表示干脆利落的“裁剪、切分”，它藏在英语最让人惊喜的一组日用词里！用大剪刀给绵羊剪毛就是 shear（修剪）；把一块蛋糕切开分给彼此，每人拿到的那一份是 share（分享、股份）；海水把陆地与海洋“切开分界”的那条边线，叫 shore（海岸）；剪掉多余长度剩下的那一截叫 short（短的）；而最绝妙的一对维京双胞胎——古英语把“剪裁短衣”念成 sh- 成了 shirt（衬衫），古诺尔斯语把同一词念成 sk- 传进英语，居然变成了 skirt（裙子）！',
    note: '维京语音双生花：英语本土 sh- 对应北欧维京 sk-，就像 shirt / skirt（同指裁剪衣物）、ship / skipper 一样，见证了千年前英伦三岛的语言融合！',
    curated: true,
    words: [
      {
        word: 'shear',
        partOfSpeech: 'v. / n.',
        meaning: '剪羊毛；修剪；大剪刀（shears）',
        literal: '古英语 scieran → 用利刃一剪裁下',
        branch: '利刃裁剪',
        connection:
          '最原汁原味地保留了“剪裁”本义：牧民每年初夏用大剪刀为绵羊褪去厚重冬毛，园丁修剪绿篱也用 garden shears。',
        example: 'Shepherds shear the flock each late spring before warm weather arrives.',
        exampleZh: '牧羊人每年晚春趁天热之前给羊群剪毛。',
        scenePrompt:
          'A crisp editorial farm-craft still life showing a pair of forged brass-and-forest-green garden shears resting beside soft curly cream wool clouds on a wooden workbench.',
        imageUrl: '/images/roots/skeran-cut/shear.webp',
      },
      {
        word: 'share',
        partOfSpeech: 'v. / n.',
        meaning: '分享；分担；一份；股份',
        literal: '古英语 scearu → 切开划分出来的那一份',
        branch: '切分共享',
        connection:
          '把一只热腾腾的苹果派均匀切分（*skeraną），递给围坐一圈的朋友每人一块——从“切下来的一份”自然温暖地演化为“分享”与公司“股份”。',
        example: 'We sliced the warm peach tart to share with every table.',
        exampleZh: '我们把温热的蜜桃派切开，分给每一桌的朋友享用。',
        scenePrompt:
          'A cozy sunlit ceramic pie dish seen from above showing a golden fruit tart neatly divided into equal inviting slices, one slice gently lifted onto a pale-mint dessert plate.',
        imageUrl: '/images/roots/skeran-cut/share.webp',
      },
      {
        word: 'shore',
        partOfSpeech: 'n.',
        meaning: '海岸；湖岸；滨',
        literal: '源自“切割分界” → 水域与陆地一刀切开的交界边线',
        branch: '地形界线',
        connection:
          '站在高处俯瞰，蔚蓝海浪与金黄沙滩之间那道清晰的弯弯分界，就像大自然用剪刀“裁开”的水陆之边。',
        example: 'Gentle waves lapped softly against the pebble shore at twilight.',
        exampleZh: '黄昏时分，温柔的海浪轻拍着鹅卵石海岸。',
        scenePrompt:
          'A crisp top-down stylized coastline diorama where clear layered teal ocean waves meet a clean sweeping curve of warm cream sandy shore dotted with smooth shells.',
        imageUrl: '/images/roots/skeran-cut/shore.webp',
      },
      {
        word: 'shirt',
        partOfSpeech: 'n.',
        meaning: '衬衫；衬衣',
        literal: '古英语 scyrte → 裁剪得利落短巧的上衣',
        branch: '裁剪成衣',
        connection:
          '最初指用亚麻布“剪短”制成、刚好盖过腰际的日常贴身罩衫（与 short 同源），后来专指有领有袖的衬衫。',
        example: 'He ironed a crisp linen shirt for the summer chamber concert.',
        exampleZh: '他为夏日室内音乐会熨好了一件挺括的亚麻衬衫。',
        scenePrompt:
          'A freshly folded cream-and-mint woven linen collared shirt resting neatly on a sunlit tailor table beside wooden buttons and a terracotta measuring tape.',
        imageUrl: '/images/roots/skeran-cut/shirt.webp',
      },
      {
        word: 'skirt',
        partOfSpeech: 'n. / v.',
        meaning: '裙子；下摆；绕过边缘',
        literal: '古诺尔斯语 skyrta → 维京人带来同源词，后专指腰部以下的裙装',
        branch: '裁剪成衣',
        connection:
          '和 shirt 原本是完全相同的“裁剪短衣”！进入英语后两人默契分工：本土读音 shirt 负责上半身，维京读音 skirt 负责下半身，而动词 skirt 还保留了“沿边缘绕行”的意象！',
        example: 'Her pleated forest-green skirt swirled lightly in the autumn breeze.',
        exampleZh: '她那条深森绿色的百褶裙在秋风中轻轻扬起。',
        scenePrompt:
          'A sculpted pleated forest-green wool skirt arranged gracefully on a sunlit cream dressmaker tabletop beside brass scissors and a tiny lime thread spool.',
        imageUrl: '/images/roots/skeran-cut/skirt.webp',
      },
      {
        word: 'short',
        partOfSpeech: 'adj.',
        meaning: '短的；矮的；简短的；短缺的',
        literal: '古英语 sceort → 被剪掉一截之后的“短小”',
        branch: '利刃裁剪',
        connection:
          '一根长木条被锯掉一半、一篇冗长草稿被“剪裁”得干净利落，留下的精悍长度就是 short。',
        example: 'Taking the garden path is a pleasant short walk to the bakery.',
        exampleZh: '走花园小路去面包店是一段惬意的短途步行。',
        scenePrompt:
          'A playful editorial comparison on a cream desk: three brightly painted cedar pencils side by side stepping from tall forest green to one cute short terracotta stub beside wood shavings.',
        imageUrl: '/images/roots/skeran-cut/short.webp',
      },
    ],
  },
  {
    slug: 'ghardh-enclose',
    title: '一圈篱笆围出的庭院、果园与童年',
    root: '*gardaz (garden / yard / orchard / kindergarten)',
    originLanguage: '古英语与原始日耳曼语 Old English / Proto-Germanic',
    category: '古诺尔斯与日耳曼',
    coreMeaning: '围栏、院落、圈起的绿地（enclosure / fenced yard）',
    coreImage: '木篱笆围起的繁花花园、硕果累累的果园、回廊环绕的宁静庭院、洋溢欢笑的幼儿园',
    story:
      '原始日耳曼语 *gardaz 指“用篱笆或围墙圈起来的一方小天地”（与古斯拉夫语 grad“城市”同源）。古英语里它读作 geard，演变成屋前屋后的 yard（院子，后来也成为丈量长度的“码”）；传到法语里又镀上一层花香回到英语，成了 garden（花园）！专门种植香草果树的“草木之园”（wort 草木 + yard）缩略成 orchard（果园）；城堡回廊围合的露天广场叫 courtyard（庭院）；而 19 世纪德国教育家把幼儿比作幼苗、把托育所诗意命名为“孩子们的花园”（Kinder 孩子 + Garten 花园），英语直接原样借用，诞生了充满童趣的 kindergarten（幼儿园）！',
    note: '跨语种呼应：yard（古英语本土）、garden（经法语回流）与 kindergarten 里的 garten（德语）是同一颗日耳曼词根的三重变奏！',
    curated: true,
    words: [
      {
        word: 'garden',
        partOfSpeech: 'n. / v.',
        meaning: '花园；菜园；园艺种植',
        literal: '经古北法语 gardin（源自 *gardaz）→ 精心围起栽花种草的园子',
        branch: '繁花绿园',
        connection:
          '篱笆把野地和居所温柔隔开，在圈出的方寸泥土里种满玫瑰、番茄与迷迭香，便成了一座生机勃勃的 garden。',
        example: 'Mint, rosemary, and cherry tomatoes thrived in the sunny courtyard garden.',
        exampleZh: '薄荷、迷迭香和圣女果在阳光充足的庭院花园里长得郁郁葱葱。',
        scenePrompt:
          'A lush miniature sunlit garden neatly enclosed by a low pale-oak picket fence, overflowing with terracotta flowerpots, blooming herbs, and tiny lime stepping stones.',
        imageUrl: '/images/roots/ghardh-enclose/garden.webp',
      },
      {
        word: 'yard',
        partOfSpeech: 'n.',
        meaning: '院子；庭院；码（长度单位）',
        literal: '古英语 geard → 环绕房屋的围合院落',
        branch: '居所院落',
        connection:
          '与 garden 其实是同一个词的“土生土长”版本！前院（front yard）、后院（backyard）、校园操场（schoolyard）都保留了这份围合空间感。',
        example: 'We strung warm paper lanterns across the backyard for the autumn dinner.',
        exampleZh: '我们在后院拉起一串温暖的纸灯笼准备秋日晚餐。',
        scenePrompt:
          'A cozy sunlit backyard enclosed by a warm wooden fence featuring a tidy emerald lawn, a hanging rope swing on an oak branch, and a small cream garden shed.',
        imageUrl: '/images/roots/ghardh-enclose/yard.webp',
      },
      {
        word: 'orchard',
        partOfSpeech: 'n.',
        meaning: '果园；果树林',
        literal: '古英语 ortgeard（wort 草木植物 + geard 围园）→ 围起来专种果树的园子',
        branch: '繁花绿园',
        connection:
          '千年前原本拼作 wyrt-geard（草木之院），连读久了磨平了辅音，变成了今天一听就仿佛闻到苹果梨花香的 orchard！',
        example: 'Families visited the hillside orchard to pick crisp autumn apples.',
        exampleZh: '一家家游客来到山坡果园采摘爽脆的秋日苹果。',
        scenePrompt:
          'A charming sunlit hillside orchard neatly arranged in rows of miniature forest-green clay apple trees dotted with bright coral apples beside woven wicker harvest baskets.',
        imageUrl: '/images/roots/ghardh-enclose/orchard.webp',
      },
      {
        word: 'courtyard',
        partOfSpeech: 'n.',
        meaning: '庭院；天井；四合院中庭',
        literal: 'court（围合殿院）+ yard（院落）→ 四周建筑环抱的露天中庭',
        branch: '居所院落',
        connection:
          '有趣的是 court 来自拉丁语同源词根 *gʰórtos，所以 courtyard 几乎是把拉丁语“院子”和古英语“院子”叠加在一起，构成静谧优雅的中庭！',
        example: 'A quiet stone fountain murmured in the center of the museum courtyard.',
        exampleZh: '一座安静的石质喷泉在博物馆庭院中央潺潺作响。',
        scenePrompt:
          'A tranquil sunlit architectural courtyard framed on four sides by warm cream stone arcades, centering on a minimalist tiled turquoise fountain and potted citrus trees.',
        imageUrl: '/images/roots/ghardh-enclose/courtyard.webp',
      },
      {
        word: 'kindergarten',
        partOfSpeech: 'n.',
        meaning: '幼儿园；学前班',
        literal: '德语 Kinder（孩子们）+ Garten（花园）→ 滋养幼童成长的花园',
        branch: '童心花园',
        connection:
          '德国教育家福禄贝尔相信，孩子不是等待灌装的容器，而是需要阳光、游戏与悉心照料的小嫩芽，于是创造了这个温柔传遍世界的词！',
        example: 'Our neighborhood kindergarten has a sunny vegetable patch for little hands.',
        exampleZh: '我们社区的幼儿园有一片供小朋友亲手打理的向阳菜畦。',
        scenePrompt:
          'A joyful sunlit miniature kindergarten garden featuring tiny raised wooden planter boxes, colorful terracotta watering cans, painted wooden building blocks, and cheerful sprouts.',
        imageUrl: '/images/roots/ghardh-enclose/kindergarten.webp',
      },
    ],
  },
];

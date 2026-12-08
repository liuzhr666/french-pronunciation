// 每条依次是课次、分类、标题、规则和例句。例句文字对应词句库或原轨精选片段。
window.classroomKnowledge = [
  [1, "拼读", "u 和 ou：音不同", "u 常读 [y]：保持发 [i] 的舌位，把嘴唇收圆。ou 常读 [u]，舌位更靠后。", ["tu", "tout"]],
  [1, "拼读", "常见字母组合：eau、oi、ch、gn", "先把字母组合看成一个整体：eau 通常读 [o]，oi 读 [wa]，ch 多读 [ʃ]，gn 多读 [ɲ]。", ["beau", "moi", "chat", "Espagne"]],
  [1, "句型", "见面与告别：Bonjour / Salut", "白天见面可以说 Bonjour。Salut 用于熟人，见面或告别都可以。正式场合用 Au revoir 告别。", ["Bonjour", "Salut", "Au revoir"]],

  [2, "拼读", "鼻化元音：bon 和 bonne", "n 或 m 在词尾、或后接辅音时，常和前面的元音组成鼻化元音，不单独读 n 或 m。bon 读鼻音；bonne 的双写 n 要读出来。", ["bon", "bonne"]],
  [2, "语法", "être 的现在时", "je suis、tu es、il/elle est、nous sommes、vous êtes、ils/elles sont。用 être 表示身份、国籍或状态；先选人称，再选变位。", ["Je suis français.", "Vous êtes français."]],
  [2, "句型", "问姓名：s’appeler", "Comment vous appelez-vous ? 用来礼貌地询问姓名；和熟人可以说 Comment tu t’appelles ?。回答用 Je m’appelle 加名字。", ["Comment vous appelez-vous ?", "Comment tu t’appelles ?"]],

  [3, "拼读", "连诵：vous êtes 中间的 [z]", "vous 单读时不发尾音 s；接 êtes 时读出 [z]。连诵要看词组，不能看见元音就接；et 后不连诵。", ["Vous êtes français."]],
  [3, "拼读", "问句语调：语序可以不变", "口语里用陈述语序提出是非问句时，句末通常上扬。听 Il s’appelle Paul ? 的句尾。", ["Il s’appelle Paul ?"]],
  [3, "语法", "介绍身份：C’est un / une…", "用 C’est 加名词组介绍别人。un 用于阳性单数，une 用于阴性单数，复数用 Ce sont des…；直接说国籍时可用 il/elle est 加国籍形容词。", ["C’est un étudiant.", "Il est italien."]],

  [4, "拼读", "国籍词：阴性词尾可能改变读音", "国籍形容词要和人物性别配合。italien 的结尾是鼻化元音；italienne 的结尾读 [jɛn]，能听到 [n]。", ["italien", "italienne"]],
  [4, "语法", "省音：j’habite 与 l’étudiant", "je、le、la 等词接元音或哑音 h 时，去掉词尾元音并写撇号。这里是省音：少读一个元音。", ["J’habite à Paris.", "l’étudiant"]],
  [4, "句型", "辨认人物：Qui est-ce ?", "Qui est-ce ? 问「这是谁」；答 C’est 加姓名或身份。说「住在某城市」用 habiter à 加城市名。", ["Qui est-ce ?", "J’habite à Paris."]],

  [5, "语法", "定冠词：le、la、l’、les", "单数按性别用 le / la；元音或哑音 h 前用 l’；复数一律用 les。听单复数时先听冠词，名词结尾的 s 往往听不见。", ["la voisine", "les voisines"]],
  [5, "语法", "aller 与目的地：à、en、au、aux", "aller 的现在时是 vais、vas、va、allons、allez、vont。城市前一般用 à；阴性国名、元音开头的阳性国名前通常用 en；辅音开头的阳性国名前通常用 au，复数国名前用 aux。", ["en France", "au Japon", "aux États-Unis"]],
  [5, "句型", "问近况：Comment ça va ?", "问近况可以说 Comment ça va ?；礼貌场合可以说 Comment allez-vous ?。Ça va bien 表示「我很好」。", ["Comment ça va ?", "Comment allez-vous ?", "Ça va bien."]],

  [6, "语法", "说年龄用 avoir", "年龄用 avoir 加数字和 ans。avoir 现在时：j’ai、tu as、il/elle a、nous avons、vous avez、ils/elles ont。", ["J’ai vingt ans.", "Quel âge avez-vous ?"]],
  [6, "语法", "mon、ma、mes：看后面的名词", "先看是谁的，再看物品的性和数。以「我的」为例，阳单 mon，阴单 ma，复数 mes。阴性单数用元音或哑音 h 开头时也用 mon，如 mon amie。", ["mon ami", "mon amie"]],
  [6, "拼读", "数字词尾随位置变化：six", "six 单独读时词尾常听到 [s]；six ans 的 x 连诵读 [z]；six livres 的 x 不响。读年龄和数量时，连后面的名词一起练。", ["six", "six ans", "six livres"]],
  [6, "句型", "quel / quelle 要配合名词", "Quel est votre nom ? 的 nom 是阳性；Quelle est votre adresse ? 的 adresse 是阴性。两种形式读音相同，书写要区分。", ["Quel est votre nom ?", "Quelle est votre adresse ?"]],

  [7, "语法", "数字的写法：80、81、200、201", "传统拼写中 80 是 quatre-vingts，81 是 quatre-vingt-un。cent 前有倍数且后面没有别的数时加 s：deux cents；接着写单位就去掉 s：deux cent un。mille 不加 s。", ["quatre-vingts", "quatre-vingt-un", "deux cents", "deux cent un"]],
  [7, "语法", "ne…pas 和 n’…pas", "把 ne 和 pas 放在变位动词两边；遇元音或哑音 h，ne 写成 n’。在标准书面法语中，两部分都写。", ["Je n’aime pas cette ville.", "Il n’habite pas à Paris."]],
  [7, "句型", "三种问法：语调、est-ce que、倒装", "语调问句沿用陈述语序；est-ce que 后也用陈述语序；倒装把主语代词放在动词后，用连字符连接。像 A-t-il ? 这样的问法插入 -t- 便于发音。", ["Est-ce que tu parles français ?", "Parlez-vous français ?"]],

  [8, "拼读", "半元音：[j]、[ɥ]、[w]", "从近似 [i]、[y]、[u] 的舌位迅速滑向后面的元音，不另成一个音节。听 pied 的 [j]、huit 的 [ɥ] 和 moi 的 [w]。", ["pied", "huit", "moi"]],
  [8, "语法", "大数：从右往左三位一组", "按 milliard（十亿）、million（百万）、mille（千）和个位组来读。million、milliard 是名词，复数加 s；数词 mille 不变，也不说 un mille 来表示一千。", ["un million", "deux millions", "mille"]],
  [8, "句型", "il y a 表示「有」", "说某处有某物，用 Il y a 加名词组；名词变复数时，il y a 本身不变。可以把地点放句首，也可以放句末。", ["Il y a une table dans ma chambre.", "Il y a des chaises."]],
  [8, "句型", "aimer：喜欢事物和喜欢做某事", "泛指喜欢一类事物，常用 aimer 加带定冠词的名词；喜欢做某事用 aimer 加动词原形，中间不加介词。", ["J’aime la musique.", "J’aime lire."]],

  [9, "拼读", "拼名字：听清 G 和 J", "两个字母都以 [ʒ] 起头；G 的元音是 [e]，J 的元音是 [i]。拼姓名和邮箱时注意区分。", ["G · J"]],
  [9, "语法", "缩合冠词：au、aux、du、des", "à + le = au，à + les = aux；de + le = du，de + les = des。la 和 l’ 不缩合，保留 à la、à l’、de la、de l’。", ["au cinéma", "à la gare", "du bureau", "de la table"]],
  [9, "语法", "重读人称代词：moi、toi、lui…", "在 chez、avec、pour 等介词后，或把人单独提出来对比时，用 moi、toi、lui、elle、nous、vous、eux、elles。例如「我家」可以说 chez moi。", ["chez moi", "avec eux"]],
  [9, "句型", "说位置：à côté de 和 à droite de", "这类方位短语表达「在某物旁边／右边」时保留 de，再接参照物。遇 de + le 或 de + les 要缩合。", ["à côté de la table", "à droite du bureau"]],

  [10, "语法", "名词复数：-s、-x 和常用例外", "多数名词加 s；s、x、z 结尾常不变。许多 -eau 词加 x，许多 -al 词变 -aux。还有 un œil → des yeux 这样的特殊形式。", ["un chapeau", "des chapeaux", "un œil", "des yeux"]],
  [10, "语法", "leur / leurs：看有几个东西", "leur 后接单数名词，leurs 后接复数名词。词尾 s 往往听不见；放到整句里，名词、动词和形容词的形式也可能跟着变。", ["Leur chambre est grande.", "Leurs chambres sont grandes."]],
  [10, "句型", "描述人物：être、avoir、porter", "身高或总体特征用 être；说眼睛或头发可以用 avoir；说穿衣和戴眼镜用 porter。颜色形容词通常放在名词后。", ["Il est grand.", "Il porte un pantalon noir.", "Ils portent des lunettes."]],

  [11, "语法", "形容词配合：看它修饰谁", "形容词跟被描述的名词配合。lunettes 是阴性复数，所以写 noires；与戴眼镜的人的性别无关。", ["des lunettes noires", "des chaussures vertes"]],
  [11, "语法", "beau / bel / belle：看性别和开头的音", "阳性单数通常用 beau；放在以元音或哑音 h 开头的阳性单数名词前用 bel；阴性单数用 belle。nouveau / nouvel / nouvelle 和 vieux / vieil / vieille 也遵循这个位置规则。", ["un beau pull", "un bel ami", "une belle maison", "un vieil homme"]],
  [11, "语法", "零数量否定：un、une、des → de / d’", "否定句表达「一个也没有」时，直接宾语或 il y a 后的 un、une、des 通常改 de；元音或哑音 h 前改 d’。定冠词 les 保留；être 后的表语也保留原冠词。", ["Je n’ai pas de frère.", "Elle n’a pas les cheveux raides.", "Ce n’est pas un étudiant."]],
  [11, "句型", "画像作业：从头发写到衣着", "先用 elle est 简介人物，再用 elle a 写头发、眼睛，用 elle porte 写穿戴。描述颜色时，检查每个形容词跟哪个名词配合。", ["Elle a les cheveux raides.", "Elle a une robe verte et des chaussures noires."]],
  [12, "句型", "画像讲评：马尾辫和排队", "une queue de cheval 表示马尾辫；faire la queue 表示排队。写头发的颜色和形状，形容词跟阳性复数 cheveux 配合。", ["une queue de cheval", "faire la queue", "les cheveux roux et frisés"]],
  [12, "语法", "问价和评价：combien、comment、cher", "combien 问数量或金额，comment 问特点或状态。être 后的形容词跟主语配合；coûter cher 的 cher 不变形。", ["Combien coûte cette robe ?", "Comment est-ce que tu trouves ce pantalon ?", "Cette robe est très chère.", "Cette robe coûte cher."]],
  [12, "句型", "咖啡馆点单、读金额与买单", "用 Je voudrais… 提出礼貌请求；5,50 € 读 cinq euros cinquante；买单用 L’addition, s’il vous plaît。", ["Je voudrais un café, s’il vous plaît.", "cinq euros cinquante", "L’addition, s’il vous plaît."]]
];

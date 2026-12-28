'use strict';
// Course bibliography. Never append these records to Delisle’s printed bibliography.
// Each use is indexed by the French headword, with the printed locator, PDF page,
// type of evidence, Chinese expression and an explanation of the scope.
const ZH_BOOKS = {
 liu21: {
  cite:'刘云虹（2021）《再论异质性与翻译立场》，《西北工业大学学报（社会科学版）》第 3 期，第 72–80 页。',
  url:'https://jfzx.nwpu.edu.cn/xbwz/xb_pdf/2021_3/10.pdf',
  uses:[
   ['nivellement','第 78 页左栏',7,'相关论述','抹平原作的异质性','刘云虹讨论译者为提高可读性和可接受性而抹去原作特征的做法，并以昆德拉对独特语句的重视说明其代价。这与 Delisle 第 237 页的定义相近。上方中文释义据此概括。'],
   ['hétérogénéité','第 72 页',1,'中文用例','异质性','文章从语言与文化两方面讨论异质性在文学翻译中的表现。'],
   ['altérité','第 77 页',6,'中文用例','他异性','对应第二义。作者在贝尔曼的伦理论述中用“他异性”谈如何对待他者。'],
   ['traduction ethnocentrique','第 77 页',6,'中文用例','民族中心主义翻译','作者在介绍贝尔曼对西方翻译传统的反思时采用这一说法。'],
   ['traduction hypertextuelle','第 77 页',6,'中文用例','超文本翻译','此处谈贝尔曼批评的翻译方式，与数字媒介中的超文本有别。'],
   ['éthique du traduire','第 77–78 页',6,'中文用例','翻译伦理','文中对读贝尔曼与韦努蒂关于伦理和差异的讨论。'],
   ['éthique du traducteur','第 77–78 页',6,'相关论述','翻译伦理与译者的选择','作者讨论译者在面对异域文化时如何处理差异。'],
   ['épreuve de l’étranger','第 76 页，第二节',5,'相关论述','“异”的考验','作者区分语言造成的困难和面对异域文化时译者的立场选择。'],
   ['traducteur-niveleur','第 77–78 页',6,'相关论述','译者对异质性的处理','文章讨论译者在追求流畅时抹去原作特征的风险，未给此类译者命名。'],
   ['acceptabilité sociale','第 78 页',7,'相关论述','可接受性与异质性','作者从文学外译的角度讨论可接受性与保留差异之间的关系。']
  ]},
 hou15: {
  cite:'侯镌琳（2015）《从贝尔曼到本雅明——“两会报告”法文翻译之所思》，中共中央党史和文献研究院网站，1 月 22 日。',
  url:'https://www.dswxyjy.org.cn/n1/2019/0617/c427185-31162266.html',
  uses:[
   ['nivellement','第一节第 3 段、注 [v]',0,'同义词译例','均化／同质化','Delisle 在第 238 页列出同义词 homogénéisation。侯镌琳将贝尔曼的这一用语译为“均化”，另列“同质化”。译名对应的是 homogénéisation，不能据此断定 nivellement 的中文定名。'],
   ['homogénéisation','第一节第 3 段、注 [v]',0,'法汉对译','均化／同质化','贝尔曼十三种变形倾向的第七项。正文列出两个译法，注 [v] 列出法文 l’homogénéisation，并说明译名出自本文作者。'],
   ['tendance déformante','第一节、注 [ii]、[v]',0,'法汉对译','变形倾向','注 [ii] 解释了对 tendances déformantes 的翻译选择，注 [v] 列出各项法文名称。'],
   ['belles infidèles','注 [vii]',0,'法汉对译','不忠的美人们','作者并列 Les belles infidèles 和中文译名，用复数指一类译作。'],
   ['allongement','第一节第 3 段及第 3 小节、注 [v]',0,'法汉对译','延长','此处专指贝尔曼所列的 l’allongement。词典另将此词引向 amplification 的相关义项。'],
   ['analytique','第一节第 1 段、注 [ii]',0,'相关论述','贝尔曼的翻译分析','对应第二义。作者讨论如何识别翻译中不易察觉的变形倾向。']
  ]},
 zhang20:{
  cite:'张道振（2020）《放纵式忠实与翻译效果的测量》，《外语学刊》第 5 期，第 101–106 页。',
  url:'https://rlls.hlju.edu.cn/__local/3/EC/9F/96A7F04224252903DECDEAD426D_AD177AD1_15919A.pdf?e=.pdf',
  uses:[
   ['nivellement','第 105 页，第 3 节末段',5,'相关论述','常规化与扁平化','张道振从 Philip Lewis 的翻译理论出发，讨论如何保留作家偏离常规的语言形式。可对读第 237 页说明 2、3 的文体层面。'],
   ['fidélité','第 101 页',1,'相关论述','放纵式忠实','本文讨论 Philip Lewis 的 abusive fidelity，可与一般意义上的忠实作比较。']
  ]},
 lm06:{
  cite:'刘康龙、穆雷（2006）《语料库语言学与翻译研究》，《中国翻译》第 27 卷第 1 期，第 59–64 页。',
  url:'https://trans-lab.github.io/file/corpus_linguistics_translation.pdf',
  uses:[
   ['nivellement','第 60 页左栏、右栏第 4 小节',2,'术语辨析','平整化（levelling out）','刘康龙、穆雷用“平整化”指 Baker 提出的译文特征趋中假说。Delisle 关注的是单部作品的独特性在翻译中被削弱。两者的研究对象和判断依据不同。'],
   ['normalisation','第 60 页，第 3、4 小节',2,'术语辨析','规范化与平整化','作者将 normalisation 和 levelling out 分列。此处中文“规范化”见于语料库研究，Delisle 第 243 页则将 normalisation 指向文学翻译中的 nivellement。'],
   ['explicitation','第 60 页，第 2 小节',2,'中文用例','明晰化','文中将明晰化与 explicitation 并列，讨论如何在译文中明示原文的隐含信息。'],
   ['universaux de traduction','第 60 页',2,'相关论述','简略化、明晰化、规范化与平整化','可与第 3 义对读。此文所列四项假说与 Delisle 第 455 页所列假说并非逐项对应。']
  ]},
 yw15:{
  cite:'严苡丹、王羽西（2015）《张爱玲自译文学作品中陌生化手法的再现研究》，《外语学刊》第 4 期，第 121–125 页。',
  url:'https://rlls.hlju.edu.cn/__local/3/DF/E1/6B1AE475F0DF8AA0C4550069216_E31C8177_3C6C7.pdf?e=.pdf',
  uses:[
   ['autotraduction','第 121 页',1,'中文用例','自译','研究对象为张爱玲将自己的中文小说译成英文的实践。'],
   ['littérarité','第 121–122 页',1,'中文用例','文学性','作者从陌生化手法的保留与消失考察译作的文学性。'],
   ['normalisation','第 121–122 页',1,'相关论述','陌生化手法的常规化','文中讨论如何在译文中保留偏离常规的表达，可与本条所指的 nivellement 对读。']
  ]},
 du10:{
  cite:'杜欣欣（2010）〈文學、翻譯、批評：從貝爾曼翻譯評論看馬若瑟之《趙氏孤兒》〉，《編譯論叢》第 3 卷第 2 期，第 61–99 页。',
  url:'https://ctr.naer.edu.tw/v03.2/ctr030223.pdf',
  uses:[
   ['position traductive','第 63 页',3,'中文用例','翻译立场','杜欣欣在介绍贝尔曼的译者研究方法时使用“翻譯立場”。'],
   ['projet de traduction','第 63 页',3,'中文用例','翻译计划','作者使用“翻譯計畫”，与翻译立场、译者视野并列。'],
   ['horizon du traducteur','第 63 页',3,'中文用例','译者视野','作者以“譯者視野”概括贝尔曼翻译批评中的一项考察维度。'],
   ['critique des traductions','第 63 页',3,'中文用例','翻译批评','文章以贝尔曼的“翻譯批評”为方法，对马若瑟的法译本展开分析。'],
   ['épreuve de l’étranger','第 63 页',3,'中文用例','异域的考验','此处是作者对贝尔曼著作书名的译法，供理解第一义时参照。'],
   ['intraduisibilité','第 63 页',3,'中文用例','不可译性','文章以不可译性为类比，论及语言与认知差异。'],
   ['traduisibilité','第 63 页',3,'中文用例','可译性','文章将“可譯性”与 translatability 并列。']
  ]},
 ht23:{
  cite:'胡开宝、田绪军（2023）《基于多语语料库的翻译研究：议题与意义》，《北京第二外国语学院学报》第 2 期，第 3–17 页。',
  url:'https://journal.bisu.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=758',
  uses:[
   ['universaux de traduction','第 5 页',3,'中文用例','翻译共性／翻译普遍性','对应第 3 义，作者并列 translation universals 与几种中文名称，说明这个概念所指的语言特征。'],
   ['loi de la normalisation linguistique','第 5 页',3,'相关论述','规范化','此处是语料库翻译学的规范化假说。对读 Delisle 第 455 页第 3 义说明 8 时，应与第 243 页的文学翻译用法分开。'],
   ['loi de la simplification','第 5 页',3,'相关论述','简化','文中介绍译文简化假说的验证情况。'],
   ['loi de l’explicitation','第 5、8 页',3,'相关论述','显化','第 8 页以代词改译为所指人或事物的名称为例，说明如何检验显化假说。'],
   ['explicitation','第 8 页',6,'中文用例','显化','文中以代词的指称信息在译文中明示为例。'],
   ['norme','第 8–9 页',6,'中文用例','翻译规范','对应第三义。文中区分图里的预备规范、初始规范与操作规范。'],
   ['acceptabilité sociale','第 8 页',6,'相关论述','可接受性','文中谈图里的初始规范，介绍译文对目的语文化规范的顺应。'],
   ['sourcier','第 8 页',6,'术语辨析','偏向源语文本','胡开宝、田绪军讨论的是图里的初始规范。可与拉德米拉尔对原作形式的强调比较。此文没有给 sourcier 定名。'],
   ['cibliste','第 8 页',6,'术语辨析','偏向目的语文化','这里是图里初始规范中的取向，适合对读拉德米拉尔的分类。此文没有给 cibliste 定名。'],
   ['stratégie de traduction','第 12 页，第 4 小节',10,'中文用例','翻译策略','文中区分策略、方法与技巧三个层次。'],
   ['traduction littérale','第 12 页',10,'中文用例','直译','作者将直译与意译并列，归入翻译方法。'],
   ['traduction libre','第 12 页',10,'相关论述','意译','供对照直译与意译的分类，未覆盖本词条中所有历史用法。']
  ]},
 xu21:{
  cite:'徐安妮（2021）〈譯者隱身與「被隱身」：以長篇小說《海神家族》的德語翻譯為例〉，《文山評論：文學與文化》第 15 卷第 1 期，第 159–192 页。',
  url:'https://wreview.nccu.edu.tw/attachments/article/428/WR-2021-0031.R2%20%E8%AD%AF%E8%80%85%E9%9A%B1%E8%BA%AB%E8%88%87%E3%80%8C%E8%A2%AB%E9%9A%B1%E8%BA%AB%E3%80%8D20220104.pdf',
  uses:[
   ['invisibilité','第 168–169 页',10,'中文用例','译者隐身','文章以韦努蒂的著作为依据，讨论流畅的译文何以使读者忽略译者的介入。'],
   ['naturalisation','第 168 页',10,'相关论述','归化','此处对应韦努蒂语境中的 domesticating，供参照本条第一义。'],
   ['traduction dépaysante','第 168 页',10,'相关论述','异化','此处用 foreignizing 说明让读者接触异域文化的选择。'],
   ['traduidu','第 168 页',10,'相关论述','翻译腔','作者列举 translationese 等英文名称，讨论译文的流畅性。'],
   ['tendance déformante','第 176 页，注 9',18,'中文用例','变形倾向','本页介绍贝尔曼的变形倾向，附英语术语。']
  ]},
 shao16:{
  cite:'邵霞（2016）《副文本与翻译研究——从序跋角度窥探小说翻译》，《西华大学学报（哲学社会科学版）》第 35 卷第 3 期，第 85–88 页。',
  url:'https://aj.xhu.edu.cn/xhdxxbzskb/cn/article/pdf/preview/883d2252-7e56-430a-acb8-65334c705e74.pdf',
  uses:[
   ['paratexte','第 85 页',1,'法汉对译','副文本','文章列明法语 paratexte 和英语 paratext，以热奈特的论述为出发点讨论译作序跋。'],
   ['visibilité','第 86 页，第二节',2,'相关论述','译者显身','以《檀香刑》英译本为例，说明译者如何借助前言解释自己的选择。'],
   ['invisibilité','第 86 页，第二节',2,'中文用例','译者隐身','此处以译者前言为切入点，讨论“隐身”与“显身”。'],
   ['note du traducteur','第 86 页，第二节',2,'中文用例','译者注','文中分析葛浩文在前言中对《檀香刑》标题的解释。'],
   ['préface de traducteur','第 86 页',2,'中文用例','译者前言','结合小说翻译实例讨论译者如何通过前言沟通文化差异。']
  ]},
 feng25:{
  cite:'冯全功（2025）《元翻译话语的具体表现与潜在作用》，《北京第二外国语学院学报》第 5 期，第 67–80 页。',
  url:'https://journal.bisu.edu.cn/EN/article/downloadArticleFile.do?attachType=PDF&id=1076',
  uses:[
   ['préface de traducteur','第 68 页',2,'中文用例','译者序','作者将译者序列为副文本，举傅雷《高老头》重译本序等例。'],
   ['paratexte','第 67–68 页',1,'中文用例','副文本','文中以译者序等为例，说明译者如何在译作之外谈论翻译。'],
   ['traductologie','第 68 页',2,'相关论述','翻译话语','与本条第二义对读，关注对翻译和译者的论述。']
  ]},
 jia19:{
  cite:'贾洪伟（2019）《国内翻译史研究的几个问题》，《外国语文》第 35 卷第 1 期，第 118–127 页。',
  url:'https://xb.sisu.edu.cn/__local/B/75/97/A68EA7BD50EE9B11984FB5189AD_97A9F943_18AF57.pdf',
  uses:[
   ['histoire de la traduction','第 118–119 页',1,'中文用例','翻译史','可比较学科归属。Delisle 将翻译史列为翻译学分支，贾洪伟则从史学的专题史角度界定其性质。'],
   ['historiographie','第 118–119 页',1,'相关论述','翻译史学','作者区分史、史学和翻译史研究，适合与本条有关历史书写和史学反思的不同义项对读。'],
   ['traductologie','第 118–119 页',1,'中文用例','翻译学','作者讨论翻译学与翻译史学的关系，可与本条的第一义对读。']
  ]},
 qi12:{
  cite:'齐明珍、刘艳丽、张美叶（2012）《期待视野视角下成语典故英译研究》，《河北工程大学学报（社会科学版）》第 29 卷第 3 期，第 90–93 页。',
  url:'https://hebeu.alljournals.cn/social/article/pdf/20120327',
  uses:[
   ['horizon d’attente','第 90 页，第一节',1,'中文用例','期待视野','作者讨论读者在阅读前产生的预期及其在阅读中的调整。'],
   ['esthétique de la réception','第 90 页',1,'中文用例','接受美学','作者从接受美学引入期待视野，分析读者对成语典故的理解。'],
   ['réception','第 90 页',1,'中文用例','译作接受','作者考察译语读者的既有经验如何影响对译作的接受。'],
   ['lecteur','第 90–91 页',1,'相关论述','译语读者','文章考察目标语读者的经验与阅读期待。']
  ]},
 hf12:{
  cite:'黄远鹏、范敏（2012）《再论翻译中的形式对等》，《北京航空航天大学学报（社会科学版）》第 25 卷第 4 期，第 92–95、120 页。',
  url:'https://bhxb.buaa.edu.cn/bhsk/cn/article/pdf/preview/9375.pdf',
  uses:[
   ['équivalence','第 93–94 页',2,'相关论述','对等','本文从奈达的理论出发，考察不同对等标准之间的关系。'],
   ['équivalence formelle','第 93 页',2,'中文用例','形式对等','文中列明 formal equivalence，分析这一概念在奈达理论中的位置。'],
   ['équivalence dynamique','第 93–94 页',2,'中文用例','动态对等','文中列明 dynamic equivalence，并从接受者的反应说明其衡量标准。'],
   ['équivalence fonctionnelle','第 94 页',3,'中文用例','功能对等','作者从读者的理解和欣赏讨论奈达理论用语的变化，可与词典的同义参照比较。']
  ]},
 li22:{
  cite:'李冬冬（2022）《译者行为批评视阈下的〈阿Q正传〉魏简法译本研究》，《外国语文》第 38 卷第 5 期，第 115–122 页。',
  url:'https://xb.sisu.edu.cn/__local/3/E7/1A/A75BCB39B4F6DC937FAEF841092_7E0A1DFB_17A08A.pdf',
  uses:[
   ['retraduction','第 115 页，摘要',1,'中文用例','重译／复译','作者在讨论魏简法译《阿Q正传》时，分别使用“法语复译”和“重译”指称同一翻译实践。']
  ]},
 wang23:{
  cite:'王军（2023）《安东尼·皮姆的翻译研究之迁移·译史·伦理》，北京，中国社会科学出版社。',
  url:'https://www.researchgate.net/publication/379863563_andongnipimudefanyiyanjiuzhiqianyiyishilunli_Anthony_Pym%27s_Translation_Studies_Transfer_History_Ethics',
  uses:[
   ['retraduction','第 144–145 页',0,'中文用例','重译','本书介绍皮姆依据不同译本之间的关系所作的区分。'],
   ['retraduction active','第 144–145 页',0,'中文用例','主动重译','书中介绍多个译本在相近时代和文化环境中相互回应的情形。'],
   ['retraduction passive','第 144–145 页',0,'中文用例','被动重译','书中讨论时间、文化或地域差异使不同译本相互影响较小的情形。']
  ]},
 shao07:{
  cite:'邵爱英（2007）《1919年～1949年中国翻译界的转译现象》，《电子科技大学学报（社科版）》第 9 卷第 4 期，第 59–62 页。',
  url:'https://www.social.uestc.edu.cn/cn/article/pdf/preview/1008%E2%80%948105%282007%2904%E4%B8%800059%E4%B8%8004.pdf',
  uses:[
   ['traduction indirecte','第 59 页，第一节',1,'中文用例','间接翻译／转译','作者引述《翻译学辞典》，在 indirect translation 下并列两个中文名称。'],
   ['traduction-relais','第 59 页，第一节',1,'中文用例','转译','文中说明译者如何以已有的另一语种译本为底本进行翻译。'],
   ['langue-pivot','第 59 页',1,'中文用例','中介语／媒介语','对应本条第一义，指出在源语与最终译入语之间起中介作用的语言。'],
   ['traduction-pivot','第 59 页',1,'相关论述','媒介语翻译','文章介绍经由中介译本开展翻译的做法。']
  ]},
 wang15:{
  cite:'王向远（2015）《“翻译度”与缺陷翻译及译文老化——以张我军译夏目漱石〈文学论〉为例》，《日语学习与研究》第 6 期，第 102–113 页。',
  url:'https://ryxy.cbpt.cnki.net/portal/journal/portal/client/paper/cf16f6d256b941adf2b9ede54ff2bdb0',
  uses:[
   ['vieillissement','第 102 页，篇名及摘要',0,'中文用例','译文老化／译本老化','题名和摘要分别使用这两个说法。作者比较新旧译文，讨论语言发展和翻译方式对阅读的影响。']
  ]},
 zhou16:{
  cite:'周红民（2016）《翻译、改编与外国文学经典的传播——〈鲁滨逊漂流记〉的个案考察》，《当代外语研究》第 16 卷第 2 期，第 80–84 页。',
  url:'https://www.qk.sjtu.edu.cn/cfls/CN/Y2016/V16/I02/80',
  uses:[
   ['adaptation','第 80 页，题名及摘要',0,'中文用例','改编','文章以《鲁滨逊漂流记》为例讨论文学改编与翻译的界限。这里的用法适用于作品层面，不宜套用于所有局部变通。']
  ]},
 huang14:{
  cite:'黄碧蓉（2014）《“伪翻译”：“翻译”之边界行走者》，《外语学刊》第 6 期，第 92–94 页。',
  url:'https://rlls.hlju.edu.cn/__local/A/FB/48/ECA49591EF24E370B27ECA92371_A2882A87_2EF99.pdf?e=.pdf',
  uses:[
   ['pseudotraduction','第 92 页',1,'中文用例','伪翻译／伪译','文中介绍图里关于 pseudotranslation 的定义，讨论无对应原作的文本何以被当作译作。']
  ]},
 dq07:{
  cite:'邓巨、秦中书（2007）《苏珊·巴斯奈特翻译思想述评》，《四川文理学院学报》第 3 期，第 104–106 页。',
  url:'https://dxsz.cbpt.cnki.net/portal/journal/portal/client/paper/d9263d9336b3a4782d3d712de44b2ac7',
  uses:[
   ['tournant culturel','第 104 页，摘要',0,'中文用例','文化转向','文中以巴斯奈特为例说明翻译研究对文化因素的关注。']
  ]}
};

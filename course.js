/* 课程内容。专题的 id 同时用于链接与本地笔记，保留原有 id 可避免旧笔记错位。 */
const seminars = [
  {
    id:1, title:'翻译学的研究对象', fr:'L’objet de la traductologie',
    question:'翻译如何成为研究对象？',
    lead:'把一段法语译成中文，接着说说自己为什么这样译。这两步之后，我们距离一项翻译研究还有多远？',
    label:'一处差异，三种问题',
    example:[['原文','Il a fini par accepter.'],['译文 A','他终于答应了。'],['译文 B','他最后还是答应了。']],
    prompt:'先不评判优劣。圈出两个译本里标记时间或说话人态度的词。假如你想知道译者是否有意强调人物的犹豫，这两句译文能给你答案吗？',
    focus:'从判断到证据',
    body:[
      '两种译法都交代了结果。A 用“终于”，B 用“最后”和“还是”。有人从 A 中读出如释重负，也有人从 B 中听出结果与先前预期的反差。前一句描述了文字上的差别，后一句提出了有待检验的读者反应。两者需要的证据不同。',
      '借用 James S. Holmes 的学科划分，描述翻译研究可以考察译作、翻译过程，以及译作在接受文化中的功能。一个译例可以引出几条不同的研究路径。下面第三个问题只考察读者反应。若要进一步说明译作的社会功能，还需把阅读放回具体的出版与传播环境。',
      '先给问题划定范围。比如只考察这两种汉译在同一段对话中的效果。若两个版本既用了不同的时间副词，又有无“还是”之别，读者反应即使不同，也很难把差异单独归因于“还是”。可以再增加一个版本作比较。'
    ],
    paths:[
      ['译文比较','两种译法怎样呈现结果？','把前后文补齐，标出时间副词与语气成分，再找相同结构的其他译例，检验这个观察能否成立。'],
      ['翻译过程','译者曾考虑过哪些表达？','保留带有时间顺序的草稿或修订记录，再请译者回顾某次修改。访谈给出事后的解释，草稿显示改动的先后，两份材料可以互相核对。'],
      ['读者接受','哪一版更容易让人读出犹豫？','让两组读者分别读同一语境下的一个版本，用自己的话复述人物的态度。预先约定怎样判断复述中是否出现了犹豫，并保留难以归类的回答。']
    ],
    task:'把“译者想表现人物的犹豫”改写成一个可以调查的问题。列出所需材料，再举出一种会迫使你修改原解释的观察结果。',
    terms:['traductologie','descriptive','processus'], refs:['berman','munday','ladmiral']
  },
  {
    id:2, title:'意义与对等', fr:'Sens et équivalence',
    question:'我们说两种译法“对等”，指的是什么？',
    lead:'一条告示既传递信息，也要求人们采取行动。评价它的译文之前，先说清楚你关心哪一种效果。',
    label:'博物馆的出口',
    example:[['原文','Merci de ne pas emprunter cette porte.'],['译文 A','请勿从此门通行。'],['译文 B','感谢您不从此门通行。']],
    prompt:'把两句话分别放在门上的标牌和工作人员的致谢信里。你会保留哪一种？判断依据有没有改变？',
    focus:'对等的比较单位',
    body:['若把 merci 单独拿出来看，B 保留了致谢的形式。把整句话放回门口的告示，我们还要解释读者如何识别其中的请求。“对应”可以落到某个词组上，交际效果却要结合文本用途判断。','Nida 的形式对等与动态对等提供了两种观察角度。讨论后者时，应交代面对的读者、阅读情境，以及所比较的反应。只问哪句“更自然”，仍然无法得知读者会怎样行动。'],
    paths:[
      ['措辞','“感谢”保留了什么？','分别标出致谢、否定和动作指向，对照汉法两种语言中同类标牌的常见措辞。'],
      ['用途','告示希望读者做什么？','向只读过一个版本的读者展示相同的示意图，请他们选择通行路线，并说明原因。'],
      ['反例','更礼貌是否就更清楚？','分别记录礼貌度评价和路线选择，找出两者不一致的回答。']
    ],
    task:'另拟一条中文告示。指定比较单位与目标读者，写明怎样观察你的改写是否达到了预期效果。',
    terms:['equivalence','correspondance','dynamique'],refs:['poirier','nida']
  },
  {
    id:3, title:'译者的选择', fr:'Les choix du traducteur',
    question:'一次停顿，能说明译员遇到了困难吗？',
    lead:'口译录音里有停顿、重复和改口。要从声音推断译员当时在想什么，需要哪些中间证据？',
    label:'一句话里的停顿',
    example:[['发言','Le conseil a finalement rejeté la proposition.'],['口译','委员会最终……否决了这项提议。'],['标记','省略号表示一次停顿，未标注时长。']],
    prompt:'你会把这次停顿解释为找词、等待信息、换气，还是强调？先写出两种解释，再设想一项能帮你区分二者的观察。',
    focus:'从声音推断过程',
    body:['转写稿告诉我们停顿出现在哪里。只有将原声和译声放到同一条时间轴上，才能判断停顿开始时发言人是否已经说出 rejeté。','即使译员已经听到了动词，也可能在调整句式、等待宾语，或有意突出结果。把类似位置的表达放在一起比较，再听译员自己的回顾，可以缩小解释范围。'],
    paths:[
      ['时间关系','停顿前听到了多少？','对齐两条录音，标记原语动词、宾语和译语停顿的起止时刻。'],
      ['个体习惯','这次停顿特别长吗？','先找同一译员在相近语速、句长和句法位置的停顿作参照，再考虑跨译员比较。'],
      ['回顾材料','回忆与录音是否一致？','让译员在回听时描述自己当时注意到什么。问题中避开“找不到词”之类的预设。']
    ],
    task:'为两种可能的停顿原因各写下一项可观察的迹象。说明在哪种情况下，你仍然无法在两者之间作出判断。',
    terms:['processus','decision','retrospection'],refs:['gile05','gile11']
  },
  {
    id:4, title:'翻译规范', fr:'Les normes de traduction',
    question:'反复出现的译法，何时能称为规范？',
    lead:'一套丛书里的译法高度一致。要解释这种一致性，可以从译者、编辑、丛书定位和时代习惯分别入手。',
    label:'同一家出版社的三本小说',
    example:[['原文','Monsieur Dupont'],['甲、乙、丙译本','杜邦先生'],['同一时期的另一译本','杜邦']],
    prompt:'前三本书由不同译者译出，却经同一位编辑之手。你会如何解释它们的一致性？',
    focus:'规律与规范',
    body:['在描述翻译研究中，规范牵涉某个群体对适当译法的共同期待。重复出现的形式是寻找规范的线索。仅凭三处相同的译法，很难区分共同期待、语言惯例与编辑统一改稿。','把“杜邦先生”限定在相似的叙述位置，再对照人物初次出场与后文复现、叙述与称呼等不同情形。若样本间的功能不同，表面上的统计规律就可能误导我们。'],
    paths:[
      ['比较样本','是不是丛书的惯例？','找同一位译者在另一家出版社的作品，也找同一出版社其他译者的作品。'],
      ['生产环节','是谁改的？','核对交稿、校样、终稿和编辑手册，把明确规定与实际修改分开记录。'],
      ['例外','何时可以省略称谓？','检索不符合预期的用例，判断人物关系和叙述视角能否解释这些例外。']
    ],
    task:'设计一个小型对照语料库。写出纳入和排除译例的标准，并说明你能把结论推广到什么范围。',
    terms:['norme','corpus','descriptive'],refs:['toury','yeung']
  },
  {
    id:5, title:'译本的流传与接受', fr:'Circulation et réception',
    question:'一本书再版多次，就意味着它受到认同吗？',
    lead:'一部译作可以被再版、节选、评论，也可能被误读。每一类痕迹只能照亮它在异域生活的一部分。',
    label:'一部虚构译作留下的三条记录',
    example:[['书目记录','十年内出版了三个版本。'],['报刊书评','评论者认为译序误解了原作者。'],['课程大纲','某门课程选读其中一章。']],
    prompt:'这三条记录能分别说明作品的可获得性、评价和使用情况吗？哪一条最容易被过度解读？',
    focus:'从版本线索走向接受史',
    body:['同一译作的不同版本可能更换译序、删改正文，甚至改变目标读者。先核实书名、译者、版本和刊行时间，才能知道评论者接触到的是哪一种文本。','书评可以帮助我们重建某位评论者的阅读立场。课程书目可以说明这部作品进入了某种教学安排。两类材料都很有价值，但都不能单独代表普通读者的看法。'],
    paths:[
      ['版本','三次出版对应几种译文？','抽取相同章节和译者署名，核对改译、重译与重印的区别。'],
      ['评价','批评具体指向什么？','对照译序与书评引文，分开记录对原作者、译者及出版者的判断。'],
      ['使用','进入课堂后怎样被阅读？','寻找教师的选段说明和课堂问题，核对被指定阅读的实际版本。']
    ],
    task:'任选一条记录，写出它足以支持的一句话和它尚不足以支持的一句话。为第二句设计一次补充检索。',
    terms:['reception','paratexte','retraduction'],refs:['yeung','berman']
  },
  {
    id:6, title:'研究问题与方法', fr:'Questions et méthodes',
    question:'怎样判断一个解释是否经得起检验？',
    lead:'“译文加了说明，所以读者更容易读懂。”这里的“读懂”指认出一个词、记住一项事实，还是能向别人解释它？',
    label:'说明文字的作用',
    example:[['原文','村民们正在包粽子。'],['译文 A','Les villageois préparent des zongzi.'],['译文 B','Les villageois préparent des zongzi, des portions de riz gluant enveloppées dans des feuilles.']],
    prompt:'如果直接问“粽子用什么做”，答案已经写在 B 里。这样测到的是当场提取信息、延时记忆，还是已有知识？',
    focus:'怎样收集有用的材料',
    body:['先把“读懂”改写成可以观察的行为。例如，读者合上文本后，能否向未读过这句话的人说明粽子是什么？再明确评分时怎样处理“知道原料却说不出包裹方式”之类的回答。','把原先就熟悉粽子的读者和初次接触该词的读者分开考察。记录文本长度与阅读时间。即使 B 组回答更完整，也要考虑新增信息量等其他解释。'],
    paths:[
      ['对象','你想知道谁的阅读体验？','说明目标读者的语言背景及相关知识，确定抽样范围。'],
      ['测量','怎样判定回答是否充分？','先写出评分依据，各自试评几条回答，再讨论判断不一致的情况。'],
      ['论证','什么结果会改变你的看法？','预想正向、无明显差异和反向三种结果，各写一句最有把握的结论。']
    ],
    task:'用不超过一百五十字写一个研究设想。写清研究问题、材料、比较方法，并指出一个现有设计尚无法排除的解释。',
    terms:['problematique','hypothese','triangulation'],refs:['gile11','gile05']
  }
];

/* 稳定的短名用于专题与词条之间的双向链接。 */
const glossary = {
 traductologie:['翻译学','traductologie','对笔译、口译及相关实践进行系统研究的学科。研究者可以考察文本、参与者、制度及翻译活动的社会影响。'],
 descriptive:['描述翻译研究','études descriptives de la traduction','考察特定条件下已经发生的翻译现象。研究者可以描述译文怎样写成、翻译经历了什么过程、译作发挥了什么作用。'],
 processus:['翻译过程','processus de traduction','译者从接触原文到形成译文所经历的活动。修改、查阅与停顿可以留下痕迹，理解和判断则需要借助不同材料来推断。'],
 equivalence:['对等','équivalence','依据明确标准在原文与译文之间建立的关系。讨论对等时，要说明比较的单位，以及要保持的意义、功能或效果。'],
 correspondance:['对应','correspondance','在语言系统或惯常用法中可以找到的相对稳定的配对关系。一个词有常见的对应词，并不保证它适用于所有语境。'],
 dynamique:['动态对等','équivalence dynamique','Nida 提出的概念。考察译文读者与信息的关系在多大程度上接近原文读者与原信息的关系。研究时需说明读者群体和反应的比较依据。'],
 decision:['翻译决策','prise de décision en traduction','译者在可行方案之间作出选择的过程。成品显示最后采用的表达，其他候选方案则要另找证据。'],
 retrospection:['回溯报告','verbalisation rétrospective','任务结束后，请参与者回顾当时的想法。可用录音或屏幕记录提示回忆，也要考虑遗忘和事后解释的影响。'],
 norme:['翻译规范','norme de traduction','特定社会群体在一定时期内对翻译行为的共同期待。译文中的规律、评论与编辑要求都可以成为研究线索。'],
 corpus:['语料库','corpus','按照研究目的和明确标准收集、整理的一组材料。收录和排除的依据会影响研究结论的适用范围。'],
 reception:['接受','réception','作品被特定读者阅读、解释、评价和使用的过程。争议、批评或拒斥也可以成为接受研究的对象。'],
 paratexte:['副文本','paratexte','围绕作品正文、影响读者接触和理解作品的文字或其他要素，例如译者序、封面和出版说明。'],
 retraduction:['重译','retraduction','已有译本之后，同一原作再次被译入同一种语言。研究时需要说明如何区分重译、修订和重印。'],
 problematique:['问题意识与研究问题','problématique','由既有解释、材料中的疑点和相互关联的问题构成的论证起点。法语中的 question de recherche 通常指由此提出的具体研究问题。'],
 hypothese:['研究假设','hypothèse de recherche','有待材料检验的暂定解释或预期。提出假设时，也要设想什么样的结果会使它受到质疑。'],
 triangulation:['多方互证','triangulation','从不同来源、方法或观察者的角度考察同一问题。遇到结论不一致时，先检查每种材料所能回答的问题。']
};

/* id: [作者, 年, 题名, 刊物及页码, 导读问题, 访问方式, 网址, DOI] */
const readings = {
 berman:['Antoine Berman','1989','La traduction et ses discours','Meta, 34(4), 672–679','译者在序言中解释一次取舍，研究者再分析这段解释。两人分别在谈什么？','全文 PDF','https://hte.upf.edu/wp-content/uploads/Berman_Meta.pdf','10.7202/002062ar'],
 ladmiral:['Jean-René Ladmiral','2010','Sur le discours méta-traductif de la traductologie','Meta, 55(1), 4–14','把两种语言作对比，与解释一次具体的翻译行为，各需收集什么材料？','全文 PDF','https://www.erudit.org/fr/revues/meta/2010-v55-n1-meta3696/039597ar.pdf','10.7202/039597ar'],
 munday:['J. Munday & E. Vasserman','2022','The name and nature of translation studies: A reappraisal','Translation and Translanguaging in Multilingual Contexts, 8(2), 101–113','回看 Holmes 的学科分类。研究机器翻译译后编辑时，哪些问题会跨越几个分支？','机构库作者稿','https://eprints.whiterose.ac.uk/id/eprint/193893/','10.1075/ttmc.00089.mun'],
 poirier:['Éric Poirier','2003','Conséquences didactiques et théoriques du caractère conventionnel et arbitraire de la traduction des unités phraséologiques','Meta, 48(3), 402–410','找出作者讨论对应与对等的一个例子。翻译同一个片段时，两种处理方式怎样同时出现？','全文 PDF','https://www.erudit.org/en/journals/meta/2003-v48-n3-meta615/007600ar.pdf','10.7202/007600ar'],
 nida:['Eugene A. Nida','1964','Toward a Science of Translating','Brill · 初版 1964，所链接版本为 2003 年重印本','若以读者反应讨论对等，比较双方的读者应当具备哪些可比条件？','出版社书前页','https://brill.com/downloadpdf/display/book/9789004495746/front-1.pdf',''],
 gile05:['Daniel Gile','2005','La recherche sur les processus traductionnels et la formation en interprétation de conférence','Meta, 50(2), 713–726','选取文中一个研究结论，说明把它用于口译教学前，还要考虑哪些条件。','全文 PDF','https://www.erudit.org/en/journals/meta/2005-v50-n2-meta881/011013ar.pdf','10.7202/011013ar'],
 toury:['Gideon Toury','1995','The Nature and Role of Norms in Translation','Descriptive Translation Studies – and beyond, chap. 2, 53–69 · John Benjamins','一位译者反复采用的写法，怎样才能成为推断群体规范的依据？','出版社书目','https://benjamins.com/catalog/btl.4.c2','10.1075/btl.4.c2'],
 yeung:['Sabrina Choi-Kit Yeung','2016','Comparaison des traductions japonaise et chinoise de Paul Morand pendant les années 1920 et 1930','Meta, 61(2), 369–395','作者怎样借助译本之外的材料，解释译者在文化传播中的角色？','全文 PDF','https://www.erudit.org/en/journals/meta/2016-v61-n2-meta02699/1037764ar.pdf','10.7202/1037764ar'],
 gile11:['Daniel Gile','2011','La recherche traductologique : méthodes ou approche ?','TTR, 24(2), 41–64','如何把一次翻译实践中形成的直觉改写成可能被材料推翻的假设？','全文 PDF','https://www.erudit.org/en/journals/ttr/2011-v24-n2-ttr0392/1013394ar.pdf','10.7202/1013394ar']
};

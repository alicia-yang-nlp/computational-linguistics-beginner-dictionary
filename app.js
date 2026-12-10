const categories = ["全部", "学科导览", "语言基础", "数据与表示", "模型与方法", "语言分析", "应用任务"];

const entries = [
  {
    id: 1, term: "计算语言学", english: "Computational Linguistics", category: "基础概念", complete: true,
    summary: "研究如何用计算机表示、分析和生成自然语言的交叉学科。",
    definition: "计算语言学把语言学的问题和计算方法放在一起：既关心人类语言有什么结构，也关心怎样让计算机处理这些结构。它是自然语言处理的重要理论基础。",
    example: "“小明看见了小王”中，计算机需要识别谁是动作发出者、谁是被看见的人。",
    application: "机器翻译、语音助手、搜索引擎、文本校对和大语言模型，都与计算语言学的思想有关。",
    source: "参考：ACL Anthology 计算语言学综述资料；Stanford CS224N 课程介绍。"
  },
  {
    id: 2, term: "自然语言处理", english: "Natural Language Processing · NLP", category: "基础概念", complete: true,
    summary: "让计算机处理人类日常使用的语言。",
    definition: "自然语言处理简称 NLP，研究怎样让计算机读懂、分析、翻译、回答或生成文字和语音。这里的“自然语言”指中文、英语等人类语言，不是专门为程序设计的代码语言。",
    example: "你在搜索框输入“附近适合学习的咖啡店”，系统要把这句话转换成可以检索和排序的信息。",
    application: "搜索、推荐、客服机器人、自动翻译、摘要、情感分析和问答系统。",
    source: "参考：Stanford CS224N；Jurafsky & Martin，《Speech and Language Processing》。"
  },
  {
    id: 3, term: "语言数据", english: "Language Data", category: "基础概念", complete: true,
    summary: "计算机用来学习和分析语言的文字、语音或标注信息。",
    definition: "语言数据可以是书籍、新闻、聊天记录、录音、字幕，也可以是人们对这些材料做出的标记，例如词性、实体类别或句法关系。计算机系统的效果，和数据的数量、质量及代表性密切相关。",
    example: "一组新闻文章加上“人名、地点、机构”的标注，就可以用来训练命名实体识别系统。",
    application: "训练模型、评估系统、发现语言规律，以及检查系统是否对不同人群和场景都公平有效。",
    source: "参考：Universal Dependencies 项目介绍；Stanford NLP 课程资料。"
  },
  {
    id: 4, term: "语料库", english: "Corpus", category: "基础概念", complete: true,
    summary: "经过整理、保存，可以用于语言研究的大规模语言材料集合。",
    definition: "语料库是有组织的语言数据集合。它可以包含文章、对话、网页、语音转写或带有人工标注的句子。语料库不是随便堆在一起的文本，通常还会记录来源、时间、体裁和标注方式。",
    example: "如果想研究“然而”在正式写作中的用法，可以在新闻语料库里查找它前后出现的词。",
    application: "词频统计、词典编写、机器翻译训练、语言变化研究和模型评测。",
    source: "参考：Universal Dependencies treebanks；Stanford CS224N 课程说明。"
  },
  {
    id: 5, term: "语言模型", english: "Language Model", category: "基础概念", complete: true,
    summary: "根据上下文判断或生成语言序列的模型。",
    definition: "语言模型学习语言中不同词语或字符组合出现的可能性。它可以回答“这句话接下来最可能出现什么”，也可以用来比较两种表达哪一种更自然。大语言模型是在更大数据和更大模型规模上训练出的语言模型。",
    example: "看到“今天下雨了，我带了……”时，语言模型可能会预测“雨伞”。",
    application: "输入法联想、自动补全、机器翻译、文本生成和对话系统。",
    source: "参考：Stanford CS224D/CS224N 课程资料；Jurafsky & Martin，《Speech and Language Processing》。"
  }
];

const remaining = [
  ["人工语言与自然语言", "Language & Formal Language", "语言学基础", "人工语言有明确、固定的规则，例如编程语言；自然语言则是在社会中逐渐形成的中文、英语等人类语言。", "看到“请打开文件”时，人类会结合常识理解意思；程序语言通常要求每个符号和结构都严格符合语法。", "区分两者有助于理解：自然语言处理面对的是有歧义、会变化、依赖上下文的语言。"],
  ["规则与统计方法", "Rules & Statistical Methods", "基础概念", "规则方法把专家写下的语言规律交给计算机；统计方法则从大量数据中学习哪些模式更常见。", "规则可以规定“数字后面常出现量词”，统计方法则从语料中估计这种现象出现的概率。", "早期分词、词性标注常依赖规则；现代系统通常把规则、统计学习和神经网络结合起来。"],
  ["机器学习", "Machine Learning", "基础概念", "机器学习让程序从示例数据中学习输入和输出之间的规律，而不是为每种情况手写规则。", "给系统许多已经标好“垃圾邮件”或“正常邮件”的例子，它可以学习如何判断新邮件。", "文本分类、推荐、语音识别和机器翻译都可以使用机器学习。"],
  ["深度学习", "Deep Learning", "基础概念", "深度学习使用多层神经网络，逐层学习从输入到结果的表示和规律。", "模型可以先学习字符或词的局部模式，再组合成句子和段落层面的信息。", "深度学习推动了现代语音识别、机器翻译、图像文字识别和大语言模型的发展。"],
  ["生成式人工智能", "Generative AI", "基础概念", "生成式人工智能能够根据输入生成新的文字、图片、音频或其他内容。", "输入“写一段介绍春天的文字”，系统会生成一段此前并不存在的文本。", "写作辅助、代码生成、教育问答和创意设计是常见应用，但生成结果仍需要核查。"],
  ["语音", "Phonetics", "语言学基础", "语音研究人类怎样发出、传播和听见声音，也关注声音的物理特征。", "普通话里的“妈”和“马”声母相同，但元音和声调组合不同。", "语音知识帮助系统处理录音、发音差异、口音和语音识别。"],
  ["音位", "Phoneme", "语言学基础", "音位是某种语言中能够区别词义的最小语音单位，是语言系统中的抽象类别。", "英语中 /p/ 和 /b/ 可以区别 pat 和 bat，因此属于不同音位。", "音位分析用于发音词典、语音识别和语音合成的建模。"],
  ["文字与字符", "Writing & Character", "语言学基础", "文字是记录语言的符号系统；字符是文本中可以被编码和处理的基本单位。", "“中”是一个汉字字符；一个词可能由多个字符组成。", "理解文字、字符和编码的区别，有助于处理中文分词、乱码和多语言文本。"],
  ["词", "Word", "语言学基础", "词通常是能够独立使用、具有相对完整意义的语言单位，但不同语言对“词”的边界定义并不完全相同。", "“学习”“语言”可以分别作为词使用；中文句子中词与词之间通常没有空格。", "词是词性标注、词典构建和很多 NLP 任务的常用分析单位。"],
  ["词素", "Morpheme", "语言学基础", "词素是能够表达意义或语法功能的最小语言单位，一个词可以由一个或多个词素组成。", "英文 unhappy 可以分成 un- 和 happy 两个词素。", "词素分析有助于理解词的构成，也能帮助系统处理新词和词形变化。"],
  ["词法", "Morphology", "语言学基础", "词法研究词的内部结构、构成方式和变化规律。", "“可读性”可以看作由“可读”和表示性质的后缀构成。", "词法分析用于词典、拼写检查、机器翻译和跨语言文本处理。"],
  ["句子", "Sentence", "语言学基础", "句子是能够表达相对完整意思的语言单位，通常包含一定的结构和语调或标点边界。", "“小王今天去图书馆。”表达了一个完整事件。", "句子边界识别、句法分析和文本摘要都需要先确定句子的范围。"],
  ["句法", "Syntax", "语言学基础", "句法研究词语如何组合成短语和句子，以及这些组合的结构关系。", "“小明看书”和“书看小明”使用了相同词语，但排列关系改变了意思。", "句法信息可以帮助机器识别主语、谓语、宾语和复杂修饰关系。"],
  ["语义", "Semantics", "语言学基础", "语义研究语言表达本身所传达的意义，以及词语和句子之间的意义关系。", "“银行”可能指金融机构，也可能指河岸，具体意义需要结合语境判断。", "语义分析用于搜索、问答、相似度计算和机器翻译。"],
  ["语用", "Pragmatics", "语言学基础", "语用研究语言在具体场景中如何被理解，包括说话人的意图、听话人的推断和共享背景。", "有人说“这里有点冷”，可能是在陈述事实，也可能是在委婉地请求关窗。", "对话系统要理解礼貌、暗示和上下文，不能只依赖字面意义。"],
  ["字符", "Character", "文本处理", "字符是文本编码和处理时看到的基本符号单位，例如汉字、字母、数字或标点。", "“NLP”包含三个拉丁字母字符；“你好”包含两个汉字字符。", "字符计数、编码转换、文本清洗和中文预处理都以字符为基础。"],
  ["分词", "Tokenization", "文本处理", "分词是把连续的文本切分成模型或程序可以进一步处理的单位，这些单位可以是词、子词或字符。", "句子 I love NLP 可以切成 I / love / NLP。", "分词是文本分类、搜索、语言模型和机器翻译的常见预处理步骤。"],
  ["中文分词", "Chinese Word Segmentation", "文本处理", "中文分词是确定连续汉字文本中词语边界的过程，因为中文书写通常不在词之间加空格。", "“我喜欢学习计算语言学”可以切分为“我 / 喜欢 / 学习 / 计算语言学”。", "搜索索引、词性标注和中文文本分析都会受到分词结果影响。"],
  ["词形还原", "Lemmatization", "文本处理", "词形还原把词的不同变化形式归并到词典中的基本形式，同时尽量保留正确的词义和词性。", "英文 running、ran 可能都还原到 lemma run。", "词形还原可以减少稀疏性，帮助搜索和文本分析把相关词形放在一起。"],
  ["词干提取", "Stemming", "文本处理", "词干提取用简单规则去掉词缀，得到一个近似的词干，不一定是一个真正存在的词。", "英文 studies 可能被截成 studi，这个结果不一定能独立作为单词使用。", "它速度快、实现简单，常用于搜索和早期文本检索系统。"],
  ["停用词", "Stop Words", "文本处理", "停用词是某些任务中被认为信息量较低、可能被过滤的常见词。", "在某些英文搜索系统中，the、a 等词可能被视为停用词。", "过滤停用词可以减少索引体积，但对否定词等有意义的词不能机械删除。"],
  ["词性", "Part of Speech", "文本处理", "词性表示词在句子中的语法类别或作用，例如名词、动词、形容词和介词。", "“学习”在“学习语言”中通常是动词，在“学习很重要”中也可以作名词理解。", "词性信息能帮助句法分析、词义消歧和文本纠错。"],
  ["词性标注", "POS Tagging", "文本处理", "词性标注是为句子中的词或词语标记词性类别的任务。", "在“猫吃鱼”中，可以标注为“猫/名词 吃/动词 鱼/名词”。", "它是句法分析、信息抽取和语法检查的基础步骤。"],
  ["命名实体", "Named Entity", "文本处理", "命名实体是文本中指向特定对象的名称或表达，例如人名、地点、机构、日期和产品。", "“北京”“OpenAI”“2026 年”都可能是命名实体。", "识别实体可以把新闻或网页变成可检索的结构化信息。"],
  ["命名实体识别", "Named Entity Recognition · NER", "文本处理", "命名实体识别是从文本中找出实体并判断其类别的任务。", "在“马云访问杭州”中，系统可以标注“马云/人物”“杭州/地点”。", "新闻分析、知识图谱、简历解析和客服系统都常用 NER。"],
  ["句法分析", "Parsing", "句法与意义", "句法分析是根据语法结构分析句子，输出词语之间的层次或依存关系。", "对“小王读书”进行分析，可以识别“小王”是主语，“读”是谓语，“书”是宾语。", "机器翻译、问答和信息抽取可以利用句法结构减少歧义。"],
  ["依存句法", "Dependency Parsing", "句法与意义", "依存句法用有方向的关系连接词语，表示一个词依赖于另一个词以及这种依赖的类型。", "在“猫吃鱼”中，“猫”可以通过 nsubj 关系连接到“吃”，“鱼”通过 obj 连接到“吃”。", "Universal Dependencies 等资源用统一标签描述多种语言的依存关系。"],
  ["短语结构", "Phrase Structure", "句法与意义", "短语结构把句子看成由名词短语、动词短语等层层组合而成的结构。", "“红色的书”可以作为一个名词短语，其中“红色的”修饰“书”。", "短语结构适合展示层次关系，也常用于语法教学和句法树构建。"],
  ["句法树", "Parse Tree", "句法与意义", "句法树用树状结构可视化句子的组成成分或依存关系。", "句法树可以从句子根节点展开到短语、词，展示每个词在结构中的位置。", "句法树帮助研究者检查解析结果，也可以作为模型训练和教学材料。"],
  ["词义", "Word Sense", "句法与意义", "词义是一个词在特定语言和语境中表达的意义；一个词可能对应多个词义。", "“苹果”可以指水果，也可以指公司，词义由上下文和知识共同决定。", "词义表示是搜索、翻译、问答和词义消歧的基础。"],
  ["词义消歧", "Word Sense Disambiguation", "句法与意义", "词义消歧是在上下文中判断多义词到底使用哪一种词义。", "“我在银行存钱”里的“银行”应理解为金融机构，而不是河岸。", "它可以提升机器翻译、信息检索和阅读理解的准确性。"],
  ["同义词与反义词", "Synonyms & Antonyms", "句法与意义", "同义词意义相近，反义词意义相对或相反，但这种关系通常依赖具体语境。", "“高兴”和“开心”常被视为近义词；“高”和“低”是常见反义关系。", "同义词扩展可以改善搜索召回，反义词识别有助于情感和观点分析。"],
  ["词语共现", "Co-occurrence", "句法与意义", "词语共现指两个词在相同文本窗口或语境中一起出现的现象。", "“咖啡”常和“杯子”“早餐”“店铺”在相近语境中出现。", "共现统计可以帮助发现搭配、主题和词语之间的语义关系。"],
  ["词向量", "Word Embedding", "句法与意义", "词向量把词表示成一串数字，使语义相近或用法相似的词在向量空间中更接近。", "训练后，“北京”和“上海”可能比“北京”和“香蕉”更接近。", "词向量常用于相似度计算、分类、推荐和神经网络输入。"],
  ["上下文", "Context", "句法与意义", "上下文是一个词、句子或表达周围的语言材料和场景信息，它会影响理解。", "“苹果发布新品”中的“苹果”更可能指公司，而“我吃了苹果”中的“苹果”更可能指水果。", "现代语言模型会利用上下文来预测、理解和生成文本。"],
  ["文本分类", "Text Classification", "常见任务", "文本分类是把一段文字分配到一个或多个预先定义的类别。", "把新闻分成体育、财经、科技和文化类别，就是文本分类。", "垃圾邮件过滤、工单路由、新闻推荐和内容审核都使用文本分类。"],
  ["情感分析", "Sentiment Analysis", "常见任务", "情感分析判断文本表达的情绪、态度或评价倾向，例如正面、负面和中性。", "“这家餐厅服务很棒”通常会被判断为正面评价。", "电商评价分析、舆情监测和客户反馈整理是常见应用。"],
  ["信息抽取", "Information Extraction", "常见任务", "信息抽取从非结构化文本中找出实体、关系、事件或属性，转成结构化数据。", "从“苹果公司周一发布新产品”中抽取公司、时间、事件和产品信息。", "知识图谱、企业情报、合同分析和新闻数据库都需要信息抽取。"],
  ["自动摘要", "Text Summarization", "常见任务", "自动摘要从较长文本中生成较短版本，保留主要事实或中心意思。", "系统可以把一篇长新闻压缩成两三句要点。", "新闻速读、会议记录、研究资料整理和客服工单概览都能使用自动摘要。"],
  ["机器翻译", "Machine Translation", "常见任务", "机器翻译使用计算方法把一种自然语言的内容转换成另一种语言。", "把中文“我喜欢学习语言”翻译为英文 “I enjoy learning languages.”", "网页本地化、跨语言搜索、旅行沟通和字幕制作都使用机器翻译。"],
  ["问答系统", "Question Answering", "常见任务", "问答系统根据问题和可用知识，返回一个答案或相关信息。", "用户问“北京是哪个国家的首都”，系统需要找到并组织正确答案。", "搜索引擎、客服、企业知识库和教育辅导中都常见问答系统。"],
  ["文本生成", "Text Generation", "常见任务", "文本生成是根据提示、上下文或结构化输入产生新的文字内容。", "给出文章提纲后，系统可以生成一段连贯的介绍。", "写作辅助、对话、代码注释、营销文案和报告草稿都可能使用文本生成。"],
  ["语音识别", "Automatic Speech Recognition", "常见任务", "语音识别把人说的话从声音信号转换成文字。", "手机把“明天上午九点提醒我开会”转换为文字和日程信息。", "听写、会议转写、语音助手和字幕生成是常见应用。"],
  ["文本转语音", "Text-to-Speech", "常见任务", "文本转语音把文字转换成可以播放的人工语音。", "导航软件把“前方路口右转”读给驾驶者听。", "无障碍阅读、导航、有声内容和智能客服都使用文本转语音。"],
  ["大语言模型", "Large Language Model · LLM", "常见任务", "大语言模型是在大量文本上训练、能够处理和生成语言的模型，通常具有较大的参数规模和上下文能力。", "用户输入一个问题，模型根据上下文生成解释、摘要或代码。", "对话助手、检索增强、写作与编程辅助是常见应用；输出仍可能出现错误，需要核查。"],
  ["人工智能", "Artificial Intelligence · AI", "学科导览", "人工智能研究怎样让机器完成通常需要人类智能参与的任务，例如感知、学习、推理和决策。", "导航软件根据路况选择更合适的路线，就是人工智能参与日常服务的例子。", "它是机器学习、自然语言处理、计算机视觉和智能机器人等方向的总称或上位概念。"],
  ["图灵测试", "Turing Test", "学科导览", "图灵测试是一种讨论机器是否表现出类似人类智能的方法：如果人通过文字交流难以判断对方是人还是机器，机器就被认为表现得很像人。", "评测者分别和人类及聊天程序对话，再猜测每个回答来自谁。", "它帮助人们思考机器智能和人类语言交流之间的关系，但不能单独代表今天所有的 AI 评测。"],
  ["人工智能伦理", "AI Ethics", "学科导览", "人工智能伦理关注 AI 系统是否安全、公平、透明、尊重隐私，并且由谁对它造成的影响负责。", "招聘模型如果因为训练数据问题而系统性偏向某些群体，就需要进行伦理审查。", "它用于指导数据收集、模型开发、上线评估和风险治理。"],
  ["歧义", "Ambiguity", "语言基础", "歧义是一个词、短语或句子可能有不止一种理解方式。", "“我看见了拿望远镜的小王”可能表示我用望远镜看，也可能表示小王拿着望远镜。", "识别和消解歧义是搜索、翻译、问答和对话系统理解语言时的核心问题。"],
  ["搭配", "Collocation", "语言基础", "搭配是一些词习惯性地一起出现，组合起来比随意替换词语更自然。", "中文里常说“提出问题”和“解决问题”，但通常不说“制造问题”来表达同一个意思。", "搭配信息可以帮助语言学习、机器翻译、写作纠错和文本生成。"],
  ["文本清洗", "Text Cleaning", "数据与表示", "文本清洗是整理原始文本，去掉乱码、重复内容、无关符号或明显错误的过程。", "把网页中重复出现的导航栏、广告和多余空格去掉，留下正文内容。", "高质量的清洗可以减少噪声，让训练、搜索和统计结果更可靠。"],
  ["正则表达式", "Regular Expression · Regex", "数据与表示", "正则表达式是一种描述文本模式的规则，可以用来查找、匹配或替换符合条件的字符串。", "用一个模式匹配所有类似 2026-12-10 的日期。", "它常用于文本清洗、格式检查、日志处理和从网页中提取信息。"],
  ["字符编码", "Character Encoding", "数据与表示", "字符编码规定文字如何转换成计算机可以保存和传输的数字，常见编码包括 UTF-8。", "同一份中文文件如果用错误的编码打开，可能会显示成“乱码”。", "统一编码可以保证多语言文本在文件、网页和程序之间正确交换。"],
  ["词元", "Token", "数据与表示", "词元是文本经过切分后交给模型处理的基本单位，可以是一个词、子词、字符或标点。", "在某个分词规则下，“我喜欢 NLP。”可能被切成“我”“喜欢”“NLP”“。”四个词元。", "模型通常按词元计量输入长度、训练数据和使用成本。"],
  ["分词器", "Tokenizer", "数据与表示", "分词器是把原始文本转换成词元序列和数字编号的程序或组件。", "同一句话经过不同分词器，可能得到不同数量和边界的词元。", "它连接人类文字与模型输入，影响模型能处理的文本长度和语言表现。"],
  ["子词", "Subword", "数据与表示", "子词是介于完整词和单个字符之间的文本单位，常把常见部分合并、把生词拆成较小片段。", "一个不常见的英文长词可能被分成词根和后缀几个子词。", "子词方法能减少未登录词问题，并兼顾词表大小和语言覆盖范围。"],
  ["n 元组", "n-gram", "数据与表示", "n 元组是连续的 n 个字符、词或词元组成的序列，例如二元组包含两个相邻单位。", "句子“我爱学习”可以产生“我爱”“爱学习”这样的二元词组。", "n 元组常用于统计语言模型、拼写检查、搜索匹配和文本特征提取。"],
  ["词频", "Word Frequency", "数据与表示", "词频表示一个词在文本或语料库中出现了多少次，是观察语言使用情况的基础统计量。", "统计一批新闻后，可以发现“经济”比某个罕见人名出现得更多。", "词频用于关键词提取、搜索排序、停用词判断和语料分析。"],
  ["标注", "Annotation", "数据与表示", "标注是人为或自动地给文本添加类别、边界、关系或其他说明信息。", "在句子中把“北京”标成地点，把“访问”标成动作。", "标注数据可以训练和评估命名实体识别、句法分析和文本分类模型。"],
  ["数据集", "Dataset", "数据与表示", "数据集是为某个研究或应用任务整理的一组数据，通常包含输入、标签以及训练和评测划分。", "一个情感分析数据集可以包含用户评论和对应的正面、负面标签。", "数据集用于训练模型、比较方法和检查系统在新样本上的表现。"],
  ["向量数据库", "Vector Database", "数据与表示", "向量数据库专门保存和检索表示文本、图片或其他对象的数字向量，通常按向量相似度寻找结果。", "用户提问后，系统把问题转换成向量，从知识库中找出语义最接近的段落。", "它是语义搜索、推荐系统和检索增强生成的重要基础设施。"],
  ["神经网络", "Neural Network", "模型与方法", "神经网络由许多相互连接的计算单元组成，通过调整连接权重来学习输入与输出之间的规律。", "模型可以根据大量句子学习哪些词语常在相似上下文中出现。", "神经网络是深度学习、语言模型、图像识别和语音识别的基础。"],
  ["预训练", "Pre-training", "模型与方法", "预训练是先用大量通用数据让模型学习语言或其他领域的基本规律，再用于具体任务。", "模型先阅读大量无标签文本学习词语关系，之后再学习如何回答客服问题。", "预训练可以减少每个具体任务都从零开始训练所需的数据和时间。"],
  ["微调", "Fine-tuning", "模型与方法", "微调是在已有预训练模型的基础上，用特定任务或领域的数据继续训练，使它更适合目标场景。", "用法律问答数据微调通用语言模型，让它更熟悉合同和法规表达。", "微调用于领域适配、分类、问答、指令遵循和风格控制。"],
  ["Transformer", "Transformer", "模型与方法", "Transformer 是一种使用注意力机制处理序列信息的神经网络架构，能够并行关注句子中不同位置的内容。", "理解“它”指向谁时，模型可以同时参考句子前后多个词。", "它是许多现代语言模型、机器翻译系统和多模态模型的核心架构。"],
  ["模型参数", "Model Parameters", "模型与方法", "模型参数是模型在训练过程中学到的数字，用来决定它如何处理输入并产生输出。", "训练结束后，模型中的大量权重共同保存了从文本中学习到的模式。", "参数数量会影响模型的容量、计算成本、内存需求和部分任务表现。"],
  ["上下文窗口", "Context Window", "模型与方法", "上下文窗口是模型一次能够读取和参考的最大词元范围。", "如果一篇文章超过模型的上下文窗口，系统可能需要先分段或做摘要。", "它决定模型能否同时处理长文档、长对话和较大的代码文件。"],
  ["零样本学习", "Zero-shot Learning", "模型与方法", "零样本学习让模型在没有见过目标任务示例的情况下，仅根据任务说明直接完成任务。", "没有提供分类样例，只告诉模型“判断这条评论是正面还是负面”，模型也尝试给出结果。", "它适合快速处理新任务，但效果可能不如提供示例或专门训练的系统稳定。"],
  ["提示词", "Prompt", "模型与方法", "提示词是给模型的指令、问题、背景和格式要求，用来引导它生成所需结果。", "提示模型“用三句话总结下面的文章，并列出两个关键词”，比只输入文章更明确。", "提示词用于对话、写作、信息抽取、代码生成和工作流自动化。"],
  ["幻觉", "Hallucination", "模型与方法", "幻觉是模型生成了听起来合理但事实不正确、没有依据或并不存在的信息。", "模型可能编造一本不存在的书，甚至给出看似具体的作者和出版年份。", "使用引用、检索、事实核查和人工复核，可以降低幻觉带来的风险。"],
  ["检索增强生成", "Retrieval-Augmented Generation · RAG", "模型与方法", "检索增强生成先从外部知识库找到相关内容，再让生成模型根据这些内容组织答案。", "企业问答系统先检索内部规章，再引用检索到的段落回答员工问题。", "RAG 可以让模型使用较新的、较专门的资料，并提高答案的可追溯性。"],
  ["算力", "Computing Power", "模型与方法", "算力是计算设备在一定时间内执行计算的能力，通常和处理器、显卡数量及速度有关。", "训练更大的模型需要更多 GPU 同时进行矩阵计算。", "算力影响模型训练速度、推理延迟、成本和能够处理的任务规模。"],
  ["数据中心", "Data Center", "模型与方法", "数据中心是集中放置服务器、网络设备和存储系统的设施，为计算和在线服务提供基础条件。", "一个在线 AI 服务可以在数据中心运行模型，并把结果返回到用户的手机。", "模型训练、云服务、数据存储和大规模推理都依赖数据中心。"],
  ["边缘/端侧 AI", "Edge AI", "模型与方法", "边缘或端侧 AI 是把模型部署在手机、摄像头、汽车或其他靠近数据产生位置的设备上。", "手机可以直接在本地完成语音唤醒，不必把每段声音都上传到服务器。", "它有助于降低延迟、减少网络依赖和保护部分隐私，但设备算力通常更有限。"],
  ["实体链接", "Entity Linking", "语言分析", "实体链接把文本中的实体提及对应到知识库中唯一的实体。", "“苹果发布新品”中的“苹果”可以链接到苹果公司，而“我吃苹果”中的“苹果”链接到水果概念。", "它能把文本中的名称和结构化知识连接起来，用于搜索、问答和知识图谱。"],
  ["共指消解", "Coreference Resolution", "语言分析", "共指消解判断不同表达是否指向同一个人、物体或事件。", "“小王买了一本书，他晚上读完了”中，“他”指的是“小王”。", "它帮助系统理解长文本中的人物关系、事件过程和代词指向。"],
  ["语义相似度", "Semantic Similarity", "语言分析", "语义相似度衡量两个词、句子或文档表达的意思有多接近。", "“如何退货”和“商品怎么退款”虽然用词不同，但语义相似度可能很高。", "它用于搜索召回、重复问题合并、推荐和问答匹配。"],
  ["语义角色标注", "Semantic Role Labeling · SRL", "语言分析", "语义角色标注识别事件中谁做了什么、对谁做、在什么时间或地点做等角色。", "在“张三给李四一份报告”中，可以标出张三是施事、李四是接收者、报告是被给予的事物。", "它用于信息抽取、问答、机器翻译和事件理解。"],
  ["关系抽取", "Relation Extraction", "语言分析", "关系抽取从文本中识别实体之间的关系，例如任职、位于、属于或合作。", "从“北京是中国的首都”中抽取“北京—首都—中国”的关系。", "它可以把新闻、网页和文档转成知识图谱中的结构化事实。"],
  ["事件抽取", "Event Extraction", "语言分析", "事件抽取识别文本中发生了什么，以及事件的参与者、时间、地点和其他属性。", "从“公司于周一发布新产品”中抽取发布事件、公司、时间和产品。", "它用于新闻监测、风险预警、舆情分析和企业信息整理。"],
  ["内容审核", "Content Moderation", "应用任务", "内容审核是检查文字、图片、音频或视频是否违反平台规则、法律要求或社区规范。", "系统先标记疑似诈骗或暴力内容，再交给人工审核员复核。", "社交平台、评论区、直播和在线社区都需要内容审核来维护安全环境。"],
  ["对话系统", "Dialogue System", "应用任务", "对话系统通过文字或语音与用户多轮交流，理解需求并给出回应或执行操作。", "用户说“帮我查一下订单”，系统追问订单号后返回物流状态。", "智能客服、语音助手、教育辅导和办公助手都属于对话系统。"],
  ["生成式 AI 搜索", "Generative AI Search", "应用任务", "生成式 AI 搜索先查找相关信息，再用自然语言整理答案，而不只是返回一串网页链接。", "用户询问一个复杂问题，系统综合多篇资料后给出带来源的要点。", "它适合探索式检索和复杂问答，但答案仍需要检查来源和时效性。"],
  ["知识图谱", "Knowledge Graph", "应用任务", "知识图谱用实体、属性和关系组织结构化知识，通常可以表示成相互连接的网络。", "图谱可以记录“鲁迅—出生地—绍兴”这样的事实。", "搜索、问答、推荐、企业知识管理和关系分析都可以使用知识图谱。"],
  ["智能推荐系统", "Recommendation System", "应用任务", "推荐系统根据用户行为、内容特征或相似用户，为用户筛选可能感兴趣的项目。", "视频平台根据你看过的课程推荐相关的计算语言学视频。", "电商、新闻、短视频、音乐和在线教育平台都广泛使用推荐系统。"],
  ["数字人", "Digital Human", "应用任务", "数字人是以虚拟形象、语音和 AI 交互能力呈现的数字角色，可以模拟人的表达和服务。", "线上展厅中的虚拟讲解员可以介绍展品并回答访客问题。", "数字人用于直播、客服、教育、展览和品牌服务，也需要注意身份和内容真实性。"],
  ["光学字符识别", "Optical Character Recognition · OCR", "应用任务", "光学字符识别把图片、扫描件或照片中的文字识别成可以编辑和搜索的文本。", "拍摄纸质发票后，系统自动读出日期、金额和商家名称。", "OCR 用于档案数字化、票据处理、证件识别和图像中的文字搜索。"],
  ["多模态大模型", "Multimodal LLM", "应用任务", "多模态大模型能够同时处理文字、图片、音频或视频等不同类型的信息。", "用户上传一张图表并提问，模型根据图像内容用文字解释趋势。", "它支持图文问答、视觉理解、文档分析和更自然的人机交互。"],
  ["智能体", "AI Agent", "应用任务", "智能体是能够根据目标规划步骤、调用工具并根据结果继续行动的 AI 系统。", "用户要求整理一份报告，智能体可以搜索资料、读取文件、生成草稿并列出引用。", "它适合自动化多步骤工作，但需要权限控制、过程监控和结果复核。"],
  ["自动驾驶", "Autonomous Driving", "应用任务", "自动驾驶使用传感器、地图和 AI 系统感知道路环境，并辅助或执行车辆控制。", "车辆识别前方行人和车道线后，减速并保持在车道内行驶。", "它结合计算机视觉、路径规划、控制和边缘计算，安全要求很高。"],
  ["智慧城市", "Smart City", "应用任务", "智慧城市利用传感器、数据平台和 AI 改善交通、能源、公共安全和城市服务。", "系统根据实时车流调整信号灯，帮助减少拥堵。", "它可以提升公共服务效率，但必须重视数据隐私、透明度和公共利益。"],
  ["具身智能", "Embodied AI", "应用任务", "具身智能让 AI 通过机器人或其他实体设备感知环境、做出决策并采取行动。", "家务机器人看到桌上的杯子后，规划路线并把它拿到水槽边。", "它连接语言理解、视觉、运动控制和现实世界交互，是机器人智能的重要方向。"],
  ["AI 教育", "AI in Education", "应用任务", "AI 教育是把人工智能用于教学、学习、评价或教育管理的实践。", "学习平台根据学生错题推荐下一组练习，并给出分步骤提示。", "它可以支持个性化学习和教师备课，同时需要保护学生数据并保持教师监督。"],
  ["行业大模型", "Vertical LLM", "应用任务", "行业大模型是在通用模型基础上结合某个行业知识、术语和流程训练或适配的模型。", "医疗行业模型可以更熟悉病历格式和医学术语，但仍需要专业人员审核。", "金融、医疗、法律、制造和政务等领域可以用它处理专业文本和工作流程。"],
  ["AI 原生应用", "AI-Native Application", "应用任务", "AI 原生应用从产品设计开始就把模型的理解、生成、预测或代理能力作为核心功能。", "一款写作工具不是简单增加聊天框，而是让模型贯穿选题、改写、引用和协作流程。", "它可以重构搜索、办公、教育和创作产品的交互方式，但也要设计清晰的控制和反馈机制。"]
].map(([term, english, category, definition, example, application], index) => ({
  id: index + 6, term, english, category, complete: true,
  summary: definition,
  definition, example, application,
  source: "参考：Stanford CS224N 课程资料、Universal Dependencies 项目资料及相关 NLP 教材；本词条为面向初学者的改写。"
}));

const allEntries = [...entries, ...remaining];

const categoryByTerm = {
  "计算语言学": "学科导览", "自然语言处理": "学科导览", "人工智能": "学科导览", "图灵测试": "学科导览", "人工智能伦理": "学科导览",
  "人工语言与自然语言": "语言基础", "语音": "语言基础", "音位": "语言基础", "文字与字符": "语言基础", "词": "语言基础", "词素": "语言基础", "词法": "语言基础", "句子": "语言基础", "句法": "语言基础", "语义": "语言基础", "语用": "语言基础", "歧义": "语言基础", "搭配": "语言基础",
  "语言数据": "数据与表示", "语料库": "数据与表示", "字符": "数据与表示", "分词": "数据与表示", "中文分词": "数据与表示", "词形还原": "数据与表示", "词干提取": "数据与表示", "停用词": "数据与表示", "文本清洗": "数据与表示", "正则表达式": "数据与表示", "字符编码": "数据与表示", "词元": "数据与表示", "分词器": "数据与表示", "子词": "数据与表示", "n 元组": "数据与表示", "词频": "数据与表示", "标注": "数据与表示", "数据集": "数据与表示", "向量数据库": "数据与表示",
  "规则与统计方法": "模型与方法", "机器学习": "模型与方法", "深度学习": "模型与方法", "语言模型": "模型与方法", "生成式人工智能": "模型与方法", "大语言模型": "模型与方法", "神经网络": "模型与方法", "预训练": "模型与方法", "微调": "模型与方法", "Transformer": "模型与方法", "模型参数": "模型与方法", "上下文窗口": "模型与方法", "零样本学习": "模型与方法", "提示词": "模型与方法", "幻觉": "模型与方法", "检索增强生成": "模型与方法", "算力": "模型与方法", "数据中心": "模型与方法", "边缘/端侧 AI": "模型与方法",
  "词性": "语言分析", "词性标注": "语言分析", "命名实体": "语言分析", "命名实体识别": "语言分析", "句法分析": "语言分析", "依存句法": "语言分析", "短语结构": "语言分析", "句法树": "语言分析", "词义": "语言分析", "词义消歧": "语言分析", "同义词与反义词": "语言分析", "词语共现": "语言分析", "词向量": "语言分析", "上下文": "语言分析", "实体链接": "语言分析", "共指消解": "语言分析", "语义相似度": "语言分析", "语义角色标注": "语言分析", "关系抽取": "语言分析", "事件抽取": "语言分析",
  "文本分类": "应用任务", "情感分析": "应用任务", "信息抽取": "应用任务", "自动摘要": "应用任务", "机器翻译": "应用任务", "问答系统": "应用任务", "文本生成": "应用任务", "语音识别": "应用任务", "文本转语音": "应用任务", "内容审核": "应用任务", "对话系统": "应用任务", "生成式 AI 搜索": "应用任务", "知识图谱": "应用任务", "智能推荐系统": "应用任务", "数字人": "应用任务", "光学字符识别": "应用任务", "多模态大模型": "应用任务", "智能体": "应用任务", "自动驾驶": "应用任务", "智慧城市": "应用任务", "具身智能": "应用任务", "AI 教育": "应用任务", "行业大模型": "应用任务", "AI 原生应用": "应用任务"
};

const relatedByTerm = {
  "计算语言学": ["自然语言处理", "语言学基础", "机器学习"],
  "自然语言处理": ["计算语言学", "语言模型", "应用任务"],
  "语言数据": ["语料库", "文本分类", "命名实体识别"],
  "语料库": ["语言数据", "词语共现", "语言模型"],
  "语言模型": ["深度学习", "大语言模型", "文本生成"],
  "中文分词": ["分词", "词性标注", "中文"],
  "机器学习": ["深度学习", "文本分类", "语言数据"],
  "深度学习": ["机器学习", "语言模型", "词向量"],
  "大语言模型": ["语言模型", "生成式人工智能", "文本生成"],
  "命名实体识别": ["命名实体", "信息抽取", "词性标注"],
  "依存句法": ["句法分析", "句法树", "词性标注"],
  "词义消歧": ["词义", "上下文", "机器翻译"],
  "词向量": ["词语共现", "深度学习", "上下文"],
  "情感分析": ["文本分类", "词义", "上下文"],
  "机器翻译": ["语言模型", "词义消歧", "语料库"],
  "问答系统": ["信息抽取", "大语言模型", "上下文"],
  "语音识别": ["语音", "音位", "文本转语音"],
  "文本转语音": ["语音", "音位", "语音识别"]
};

const industryByCategory = {
  "学科导览": ["智能搜索与知识服务", "教育科技与学习工具"],
  "语言基础": ["语言教育与智能批改", "语音与无障碍产品"],
  "数据与表示": ["企业文档检索", "多语言内容管理"],
  "模型与方法": ["智能客服与办公助手", "内容创作与开发工具"],
  "语言分析": ["舆情洞察与内容审核", "合同、简历与新闻解析"],
  "应用任务": ["在线服务与客户体验", "内容生产与信息管理"]
};

const industryByTerm = {
  "文本分类": ["客服工单分流", "内容审核与新闻推荐"],
  "情感分析": ["电商评价洞察", "品牌舆情监测"],
  "信息抽取": ["合同与报告解析", "企业情报与知识图谱"],
  "自动摘要": ["会议纪要整理", "新闻与研究资料速读"],
  "机器翻译": ["跨境电商与本地化", "旅行和跨语言沟通"],
  "问答系统": ["企业知识库助手", "在线客服与教育辅导"],
  "文本生成": ["写作与办公辅助", "营销内容与代码说明"],
  "语音识别": ["会议转写与字幕", "语音助手与车载交互"],
  "文本转语音": ["无障碍阅读", "导航与智能客服"],
  "大语言模型": ["知识工作辅助", "产品内智能助手"]
};

const categoryConcepts = {
  "学科导览": ["计算语言学", "自然语言处理", "语言模型"],
  "语言基础": ["词", "句法", "语义", "语用"],
  "数据与表示": ["语料库", "分词", "中文分词", "词形还原"],
  "模型与方法": ["机器学习", "深度学习", "语言模型", "大语言模型"],
  "语言分析": ["词性标注", "句法分析", "词义消歧", "上下文"],
  "应用任务": ["文本分类", "信息抽取", "机器翻译", "问答系统"]
};

function resolveRelated(entry) {
  const preferred = relatedByTerm[entry.term] || categoryConcepts[entry.category] || [];
  return preferred
    .filter(term => term !== entry.term && allEntries.some(item => item.term === term))
    .slice(0, 3);
}

allEntries.forEach(entry => {
  entry.category = categoryByTerm[entry.term] || entry.category;
  entry.related = resolveRelated(entry);
  entry.industryApplications = industryByTerm[entry.term] || industryByCategory[entry.category];
});
let selectedCategory = "全部";
let selectedId = 1;

const termGrid = document.querySelector("#termGrid");
const entryContent = document.querySelector("#entryContent");
const searchInput = document.querySelector("#searchInput");
const resultsCount = document.querySelector("#resultsCount");
const categorySelect = document.querySelector("#categorySelect");
const termSelect = document.querySelector("#termSelect");
const entryPanel = document.querySelector("#entryPanel");

const clarityByTerm = {
  "词素": "把一个词拆成更小的“有意义部分”。它比“词”更小，但不一定能单独使用。",
  "分词": "先决定文本应该切成哪些处理单位。单位可以是词，也可以是子词或字符。",
  "中文分词": "中文没有像英文那样用空格分隔词，所以系统必须根据词义和上下文推测词语边界。",
  "词性标注": "给每个词贴上“名词、动词、形容词”等语法标签，让机器知道它在句子里扮演什么角色。",
  "命名实体识别": "先找出文本中的重要对象，再判断它属于人物、地点、机构、时间等哪一类。",
  "词向量": "不是把词翻译成另一种语言，而是把词转换成数字位置，让机器可以比较词语之间的相似程度。",
  "依存句法": "关注词语之间“谁依赖谁”的关系，而不是只看词语排在第几个位置。",
  "句法树": "把句子的层次结构画成树，帮助我们看清哪些词组成短语、哪些词承担核心作用。",
  "词义消歧": "同一个词可能有多个意思，系统要结合上下文判断当前使用的是哪一个意思。"
};

const visualByTerm = {
  "词素": {
    caption: "把词拆成有意义的部分",
    html: `<div class="visual-row"><span class="visual-token alt">un-</span><span class="visual-arrow">+</span><span class="visual-token">happy</span><span class="visual-arrow">=</span><span class="visual-token neutral">unhappy</span></div><div class="visual-note">前缀 + 词根，共同组成一个词。</div>`
  },
  "分词": {
    caption: "从连续文字中切出处理单位",
    html: `<div class="visual-row"><span class="visual-token neutral">I love NLP</span><span class="visual-arrow">→</span><span class="visual-token">I</span><span class="visual-token">love</span><span class="visual-token">NLP</span></div>`
  },
  "中文分词": {
    caption: "判断中文词语边界",
    html: `<div class="visual-row"><span class="visual-token neutral">我喜欢学习计算语言学</span><span class="visual-arrow">→</span><span class="visual-token">我</span><span class="visual-token">喜欢</span><span class="visual-token">学习</span><span class="visual-token">计算语言学</span></div>`
  },
  "词性标注": {
    caption: "给词语贴上语法标签",
    html: `<div class="visual-row"><span class="visual-token">猫 / 名词</span><span class="visual-token alt">吃 / 动词</span><span class="visual-token">鱼 / 名词</span></div>`
  },
  "命名实体识别": {
    caption: "识别对象，并判断对象类型",
    html: `<div class="visual-row"><span class="visual-token alt">马云 / 人物</span><span class="visual-token neutral">访问</span><span class="visual-token">杭州 / 地点</span></div>`
  },
  "词向量": {
    caption: "把词放进可以比较距离的数字空间",
    html: `<div class="visual-row"><span class="visual-token">猫</span><span class="visual-arrow">↔ 近</span><span class="visual-token">狗</span><span class="visual-arrow">　远</span><span class="visual-token neutral">飞机</span></div><div class="visual-note">相似语境中的词，通常会在空间中更接近。</div>`
  },
  "依存句法": {
    caption: "看清词语之间的依赖关系",
    html: `<div class="visual-row"><span class="visual-token">猫</span><span class="visual-arrow">主语 →</span><span class="visual-token alt">吃</span><span class="visual-arrow">← 宾语</span><span class="visual-token">鱼</span></div>`
  },
  "句法树": {
    caption: "把句子的层次结构画出来",
    html: `<div class="visual-row"><span class="visual-token neutral">句子</span><span class="visual-arrow">→</span><span class="visual-token">主语：小王</span><span class="visual-token alt">谓语：读书</span></div>`
  },
  "词义消歧": {
    caption: "用上下文判断同一个词的具体意思",
    html: `<div class="visual-row"><span class="visual-token neutral">我在银行存钱</span><span class="visual-arrow">→</span><span class="visual-token">金融机构</span></div><div class="visual-row"><span class="visual-token neutral">河岸边的银行</span><span class="visual-arrow">→</span><span class="visual-token alt">河岸</span></div>`
  }
};

const problemByTerm = {
  "文本分类": "把客服工单自动分到“退款、物流、产品咨询”等类别。",
  "情感分析": "从大量用户评价中找出满意、抱怨和需要跟进的问题。",
  "信息抽取": "从合同或报告中提取人物、日期、金额和关键事件。",
  "自动摘要": "把一篇长报告压缩成几条可以快速阅读的要点。",
  "机器翻译": "把产品说明或网页内容转换成另一种语言并保持主要意思。",
  "问答系统": "让用户直接询问企业知识库，并得到相关答案。",
  "文本生成": "根据提纲生成报告初稿、教学材料或客服回复。",
  "语音识别": "把会议、访谈或通话录音转换成可检索的文字。",
  "文本转语音": "把文章或导航指令转换成自然、清晰的语音。",
  "词性标注": "为后续句法分析、语法检查或信息抽取准备基础标签。",
  "命名实体识别": "从新闻、简历或合同中找出人物、机构、地点和日期。",
  "词向量": "让系统可以计算两个词的相似度，并用于分类或推荐。"
};

function renderTermSelect() {
  const categoryEntries = allEntries.filter(entry => selectedCategory === "全部" || entry.category === selectedCategory);
  if (!categoryEntries.some(entry => entry.id === selectedId)) selectedId = categoryEntries[0]?.id || 1;
  termSelect.innerHTML = categoryEntries.map(entry =>
    `<option value="${entry.id}">${String(entry.id).padStart(2, "0")} · ${entry.term} — ${entry.english}</option>`
  ).join("");
  termSelect.value = String(selectedId);
}

function renderFilters() {
  categorySelect.innerHTML = categories.map(category =>
    `<option value="${category}">${category === "全部" ? "全部分类" : category}</option>`
  ).join("");
  categorySelect.value = selectedCategory;
}

function getVisibleEntries() {
  const query = searchInput.value.trim().toLowerCase();
  return allEntries.filter(entry => {
    const matchesCategory = selectedCategory === "全部" || entry.category === selectedCategory;
    const searchable = `${entry.term} ${entry.english} ${entry.summary}`.toLowerCase();
    return matchesCategory && searchable.includes(query);
  });
}

function renderTerms() {
  const visible = getVisibleEntries();
  resultsCount.textContent = visible.length;
  termGrid.innerHTML = visible.length ? visible.map(entry =>
    `<button class="term-card ${entry.id === selectedId ? "selected" : ""}" data-id="${entry.id}">
      <span class="number">${String(entry.id).padStart(2, "0")} · ${entry.category}</span>
      <h3>${entry.term}</h3>
      <p>${entry.english}</p>
    </button>`
  ).join("") : `<div class="empty-state">没有找到匹配的词条。</div>`;

  termGrid.querySelectorAll(".term-card").forEach(card => {
    card.addEventListener("click", () => {
      selectedId = Number(card.dataset.id);
      renderTerms();
      renderEntry();
      scrollToEntry();
    });
  });
}

function renderEntry() {
  const entry = allEntries.find(item => item.id === selectedId) || allEntries[0];
  termSelect.value = String(entry.id);
  const diagram = entry.id <= 5
    ? `<div class="diagram"><span>语言</span><i></i><span>数据</span><i></i><span>模型</span></div>`
    : "";
  const related = entry.related.map(term =>
    `<button class="related-chip" data-related-term="${term}">${term}</button>`
  ).join("");
  const industry = entry.industryApplications.map(item =>
    `<div class="industry-item">${item}</div>`
  ).join("");
  const clarity = clarityByTerm[entry.term]
    ? `<div class="clarity-block"><div class="label">先这样理解</div><p>${clarityByTerm[entry.term]}</p></div>`
    : "";
  const visual = visualByTerm[entry.term]
    ? `<div class="visual-example"><div class="visual-caption">${visualByTerm[entry.term].caption}</div>${visualByTerm[entry.term].html}</div>`
    : "";
  const realProblem = problemByTerm[entry.term]
    ? `<div class="label">一个真实问题</div><p class="application">${problemByTerm[entry.term]}</p>`
    : "";
  entryContent.innerHTML = `
    <h3>${entry.term}</h3>
    <div class="english">${entry.english}</div>
    <div class="definition-block">
      <div class="label">核心释义</div>
      <p class="definition">${entry.definition}</p>
    </div>
    ${clarity}
    ${visual}
    ${diagram}
    <div class="label">例句</div>
    <div class="example">${entry.example}</div>
    <div class="label">它能做什么</div>
    <p class="application">${entry.application}</p>
    ${realProblem}
    <div class="label">相关概念</div>
    <div class="chip-list">${related}</div>
    <div class="label">行业应用</div>
    <div class="industry-list">${industry}</div>
    <div class="label">资料来源</div>
    <p class="source">${entry.source}</p>
  `;
  entryContent.querySelectorAll("[data-related-term]").forEach(button => {
    button.addEventListener("click", () => {
      const relatedEntry = allEntries.find(item => item.term === button.dataset.relatedTerm);
      if (!relatedEntry) return;
      selectedId = relatedEntry.id;
      selectedCategory = "全部";
      searchInput.value = "";
      renderFilters();
      renderTermSelect();
      renderTerms();
      renderEntry();
      scrollToEntry();
    });
  });
}

function scrollToEntry() {
  window.requestAnimationFrame(() => {
    entryPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

searchInput.addEventListener("input", renderTerms);
termSelect.addEventListener("change", () => {
  selectedId = Number(termSelect.value);
  renderTerms();
  renderEntry();
  scrollToEntry();
});
categorySelect.addEventListener("change", () => {
  selectedCategory = categorySelect.value;
  searchInput.value = "";
  renderFilters();
  renderTermSelect();
  renderTerms();
  renderEntry();
});
renderFilters();
renderTermSelect();
renderTerms();
renderEntry();

document.querySelectorAll("[data-scroll-to]").forEach(button => {
  button.addEventListener("click", () => document.getElementById(button.dataset.scrollTo).scrollIntoView());
});

document.querySelector("[data-browse-all]").addEventListener("click", () => {
  selectedCategory = "全部";
  searchInput.value = "";
  renderFilters();
  renderTermSelect();
  renderTerms();
  document.getElementById("dictionary").scrollIntoView();
});

document.querySelectorAll("[data-map-category]").forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.mapCategory;
    searchInput.value = "";
    renderFilters();
    renderTermSelect();
    renderTerms();
    renderEntry();
    scrollToEntry();
    document.getElementById("dictionary").scrollIntoView();
  });
});

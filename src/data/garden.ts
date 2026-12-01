export const courseGroups = [
  { id: 'systems', title: '计算机系统与体系结构', description: '从一条指令，到一台机器，再到协作的系统。' },
  { id: 'software', title: '软件与算法', description: '理解问题的结构，也练习把想法写成程序。' },
  { id: 'mathematics', title: '数学基础', description: '用定义、证明与抽象，连接不同的知识。' },
  { id: 'humanities', title: '人文与其他', description: '留一些空间，给技术之外的阅读与好奇。' },
];
export const courses = [
  { id: 'introduction-to-computer-systems', title: '计算机系统导论', group: 'systems', description: '信息表示、汇编、存储、链接与系统编程。', topics: ['信息表示', '机器级程序', '存储层次', '系统编程'], goal: '把程序执行的过程与机器、操作系统联系起来。' },
  { id: 'computer-organization', title: '计算机组成原理', group: 'systems', description: '控制器、存储层次、中断与输入输出。', topics: ['控制器', '存储系统', '中断与异常', '输入输出'], goal: '理解处理器、存储和外设如何协同工作。' },
  { id: 'operating-systems-honors', title: '操作系统（实验班）', group: 'systems', description: '进程、并发、虚拟内存，以及实验中的系统实现。', topics: ['进程与线程', '同步', '虚拟内存', '系统实验'], goal: '把操作系统的抽象与实验中的机制相互印证。' },
  { id: 'computer-networks', title: '计算机网络', group: 'systems', description: '从应用层到链路层，理解端到端通信。', topics: ['应用层', '传输层', '网络层', '链路层'], goal: '沿协议栈解释一次网络通信的全过程。' },
  { id: 'parallel-distributed-computing', title: '并行与分布式计算', group: 'systems', description: '异构计算、CUDA、算子优化与分布式训练。', topics: ['CUDA', '并行计算', '算子优化', '集合通信'], goal: '理解并行程序的执行与通信成本，并通过实践验证。' },
  { id: 'computer-architecture-lab', title: '计算机组织与体系结构实习', group: 'systems', description: '体系结构课程与实验的资料入口。', topics: ['体系结构', '实验实践'], goal: '结合课程资料梳理体系结构实验；具体范围以课程概览为准。' },
  { id: 'data-structures-and-algorithms', title: '数据结构与算法', group: 'software', description: '数据结构、算法分析、书面作业与 OJ 题解。', topics: ['线性结构', '树与图', '排序与查找', '复杂度'], goal: '根据问题选择数据结构，并说明算法的正确性与复杂度。' },
  { id: 'compilers', title: '编译原理', group: 'software', description: '从正则表达式、自动机到词法与语法分析。', topics: ['自动机', '词法分析', '语法分析', '复习与习题'], goal: '理解源程序如何被识别、分析并转换。' },
  { id: 'software-engineering', title: '软件工程', group: 'software', description: '需求、建模、架构、课程项目与测试。', topics: ['需求分析', '面向对象建模', '软件架构', '软件测试'], goal: '将需求、设计、实现与验证连接成可维护的工程过程。' },
  { id: 'information-security', title: '信息安全', group: 'software', description: '课程作业中的推导，以及期末知识回顾。', topics: ['课程作业', '安全基础', '复习总结'], goal: '通过作业与复习梳理安全问题的假设与边界。' },
  { id: 'natural-language-processing', title: '自然语言处理', group: 'software', description: '词法、句法、语义，以及现代汉语分析。', topics: ['词法分析', '句法分析', '语义分析'], goal: '连接语言现象与计算表示，理解不同层次的语言分析。' },
  { id: 'discrete-mathematics', title: '离散数学', group: 'mathematics', description: '集合、关系、逻辑、图论与组合计数。', topics: ['集合与关系', '图与树', '组合计数', '逻辑与自动机'], goal: '用离散结构和证明方法表达、分析计算问题。' },
  { id: 'set-and-graph-theory', title: '集合论与图论', group: 'mathematics', description: '集合论与图论的概念、证明方法和复习路线。', topics: ['集合论', '关系与函数', '图论', '证明方法'], goal: '沿课程提纲掌握集合与图的基本结构和证明思路。' },
  { id: 'music-and-mathematics', title: '音乐与数学', group: 'mathematics', description: '从节奏与振动，到调式、和弦和对称。', topics: ['节奏与振动', '律学', '和声', '音乐对称'], goal: '从数学关系理解音乐中的节奏、音高与结构。' },
  { id: 'british-american-drama', title: '英美戏剧', group: 'humanities', description: '剧本片段、课堂词汇与作品阅读。', topics: ['戏剧阅读', '剧本片段', '课堂笔记'], goal: '结合文本与课堂线索，理解戏剧中的人物与表达。' },
];
export const researchAreas = [
  { id: 'agents', title: 'AI Agents', subtitle: '记忆、技能与自我改进', description: '经验如何被保存、检索，并成为下一次决策的依据？', pattern: /agent|skill|memory|hyperagents|self.improvement|evol/i },
  { id: 'performance', title: 'Performance Optimization', subtitle: '算子优化与性能分析', description: '从测量到优化，关注策略的前提与可验证的收益。', pattern: /kernel|profil|optimization|htam|pragma|sage/i },
  { id: 'architecture', title: 'Computer Architecture', subtitle: '数据流与计算架构', description: '程序抽象、存储访问与硬件执行如何相互影响？', pattern: /architecture|dataflow|streaming|cache|spatial|nupea|ripple/i },
  { id: 'systems', title: 'Compiler & Systems', subtitle: '编译器、运行时与系统', description: '从经典系统设计中理解抽象、隔离与实现。', pattern: /compiler|runtime|operating.system|virtualization|multiprogramming|concurrency/i },
];
export const navigation = [
  { title: '首页', english: 'Home', href: '/' },
  { title: '知识', english: 'Knowledge', href: '/courses/' },
  { title: '研究', english: 'Research', href: '/papers/' },
  { title: '项目', english: 'Projects', href: '/projects/' },
  { title: '杂谈', english: 'Essays', href: '/essays/' },
  { title: '生活', english: 'Life', href: '/interests/' },
];

import { Project, CareerNode, Lead, MediaFile, Product, Service, Article } from './types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'opc-platform',
    title: 'AI Native Delivery OS / OPC 智能运营平台',
    subtitle: '面向万亿级供应链的决策大脑，用AI重塑物流履约链路',
    category: 'Operation',
    industry: 'Supply Chain',
    status: 'In Dev',
    isExperienceable: true,
    tags: ['大模型Agent', '路径规划算法', '决策智能', '多模态LLM'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800',
    summary: '通过引入混合式AI决策引擎，将大型电商及物流履约中心的派单、调度与路径规划从手动配置升级为全自动智能调度，实现履约效率提升24%。',
    background: '传统物流履约和运营控制（OPC）极其依赖人工经验，面对每日百万级的订单量和突发的恶劣天气，调度人员往往难以在短时间内找出全局最优解，导致车辆空驶率高、配送超时严重。',
    role: '作为主导项目的 CAIO 与产品负责人，我完成了从0到1的商业化定义。通过跨团队协调 30+ 研发与运营人员，基于强化学习算法与多Agent协作模型设计了系统的顶层架构，并推动了多城市灰度测试。',
    aiIntegration: '系统集成了多模态大模型和时空规划算法。多Agent系统（基于大模型）负责解析复杂的客户特殊配送需求，转化为算法可读取的约束条件；底层强化学习模型基于历史履约数据进行高并发路径规划与动态调度，确保了冷启动与高峰期的双重稳定。',
    process: '第一阶段：构建数字孪生沙盘，基于历史数据拟合配送时空网；第二阶段：上线 Agent 调度助理，替代 70% 常规派单对话；第三阶段：闭环链路打通，全链路实现动态再规划能力，降低突发异常响应时间至 3 秒以内。',
    reflection: '重度线下场景的 AI 落地切忌“唯技术论”。算法模型的优化极限受限于一线履约人员的真实配合度与物理环境噪声。建立完善的“人机协作回退机制”是项目得以平稳上线的核心关键。',
    deliverables: [
      'OPC 智能调度控制台系统 (已在3个核心枢纽上线)',
      '基于 LLM 的异常处理 Agent 自动化应答工具',
      '两项关于物流时空节点动态规划的国家发明专利'
    ],
    stats: [
      { label: '整体履约成本降低', value: '18%' },
      { label: '车辆平均空驶率', value: '⬇️ 14%' },
      { label: '紧急异常自主恢复率', value: '92.4%' }
    ]
  },
  {
    id: 'neural-trade',
    title: 'Neural Trade Engine 智能量化交易引擎',
    subtitle: '多模态时序预测与情感分析结合的量化交易系统',
    category: 'Product',
    industry: 'Finance',
    status: 'Live',
    isExperienceable: true,
    tags: ['时间序列LSTM', '社交媒体情感分析', '高频预测', '向量数据库'],
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800',
    summary: '融合高频金融时间序列预测与实时舆情分析的智能量化策略引擎，支持秒级行情解码与多模型共识买卖决策。',
    background: '传统的量化交易模型对非结构化数据（如突发新闻、社交媒体舆论）的理解能力较弱，在黑天鹅事件或社交媒体引发的群体性交易事件中极易出现回撤。',
    role: '独立完成系统的数学建模与原型设计。指导数据团队搭建了从主流金融媒体及社交网络进行实时流式抓取的向量化清洗管道，并完成了离线回测模型的验证与实盘部署。',
    aiIntegration: '采用双流架构：时序分支利用微调后的时序 Transformer 捕捉价格波动规律；文本分支利用定制的 Fin-BERT 对全球财经新闻及社交讨论进行分钟级情感偏向打分。两路信号输入到基于强化学习的仓位决策网络中，自适应调整多空头寸。',
    process: '1. 数据层：构建基于 Redis 与 Milvus 的混合存储；2. 模型层：在 A100 集群上进行历史 5 年数据的微调回测；3. 交易层：打通主流模拟盘 API 接口，实现低延迟实盘模拟跟单。',
    reflection: '金融市场是极度复杂的自适应系统。过度拟合历史数据是量化 AI 的最大陷阱。引入对抗生成网络 (GAN) 模拟极端黑天鹅场景下的压力测试，极大地增强了模型的线上稳健性。',
    deliverables: [
      '实时金融时序预测与舆情仪表盘',
      '量化多因子回测与归因分析报告生成器',
      '支持千级标的实时检索的向量计算数据库'
    ],
    stats: [
      { label: '年化回测收益率', value: '34.2%' },
      { label: '最大回撤控制在', value: '4.8%以内' },
      { label: '舆情情感分析准确率', value: '88.5%' }
    ]
  },
  {
    id: 'genai-roadmap',
    title: 'Enterprise GenAI Roadmap 企业级生成式AI落地蓝图',
    subtitle: '为世界500强企业打造的 AI 数字化转型战略顶层设计与实施标准',
    category: 'Strategy',
    industry: 'Enterprise',
    status: 'Concept',
    isExperienceable: false,
    tags: ['AI 战略路线图', 'ROI 评估框架', 'AI 安全合规', '组织能力重塑'],
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800',
    summary: '针对大型传统企业，输出一整套从底层算力基建评估、中层通用大模型选型、到上层具体业务场景闭环落地的全流程战略指南体系。',
    background: '许多传统企业面对大模型浪潮，极易陷入两极化：要么盲目投入巨额预算自研却无法量化收效，要么由于合规和数据安全隐患因噎废食，缺乏体系化的落地策略。',
    role: '作为企业首席 AI 转型顾问，深度调研了制造、零售和金融行业代表性巨头，确立了以“业务ROI导向、安全红线隔离、敏捷小步快跑”为核心的咨询规划逻辑。',
    aiIntegration: '建立大模型赋能矩阵：评估了国内外 30+ 款开源及闭源大模型在特定垂直任务（如供应链管理、法律合规审核、智能营销文案）下的性价比与部署方案，并设计了专有数据本地化部署与混动云安全网关标准。',
    process: '第一阶段（1-2个月）：进行组织级 AI 熟练度评估与核心应用场景识别；第二阶段（3-6个月）：搭建最小可行性平台（MVP），引入混合大模型架构；第三阶段（长期）：构建去中心化的 AI 创新工作组（AI CoE），制定企业 AI 合规白皮书。',
    reflection: '企业的 AI 转型本质上不是技术变革，而是管理和生产关系的重塑。必须通过快速建立 1-2 个能够降低 50% 成本的标杆项目来赢取中高层的信任，从而化阻力为助力。',
    deliverables: [
      '《企业级大模型落地评估与 ROI 测算模型》电子表格',
      '《生成式 AI 企业合规指引与敏感数据脱敏规范》',
      '50+ 场景的 AI 生产力重塑应用卡片库'
    ],
    stats: [
      { label: '规划覆盖业务场景', value: '120+' },
      { label: '平均预估提效空间', value: '30% - 45%' },
      { label: '数据合规风险归零率', value: '100%' }
    ]
  },
  {
    id: 'automated-qa',
    title: 'Automated QA Agentic Pipeline 智能自主测试系统',
    subtitle: '基于 AI Agent 深度遍历与用例自愈的自动化软件研发质检平台',
    category: 'R&D',
    industry: 'Enterprise',
    status: 'Live',
    isExperienceable: true,
    tags: ['AI Agent', 'UI 自动识别', '自动化脚本自愈', '全链路压测'],
    image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=800',
    summary: '由大语言模型驱动的智能质检测试平台，能够自主探索复杂Web/App界面、编写高覆盖率测试用例、并在前端重构时自动识别并修复失效脚本。',
    background: '传统测试高度依赖人工编写脚本。随着业务频繁迭代，测试脚本的维护成本极高，甚至超过了新功能开发的耗时，导致持续交付（CI/CD）流程受阻。',
    role: '担任 R&D 研发总监兼技术架构师，攻克了基于 DOM 树和大模型多模态视觉结合的控件定位难题。设计了高并发、沙箱隔离的 Agent 执行框架，保障了整个流水线的高安全和稳定性。',
    aiIntegration: '系统内部配备了“探索 Agent”和“自愈 Agent”。探索 Agent 像真实用户一样对页面进行深度强化学习探索；一旦检测到错误或崩溃，自愈 Agent 会结合错误栈、DOM差异和上下文，自主修改测试代码并重新运行，直到通过。',
    process: '从 CI 构建触发开始：1. 代码拉取与容器沙箱建立；2. AI 探索用例自动生成；3. 回归测试执行与脚本失效自动修复；4. 详尽的 AI 归因诊断报告生成与 Slack/钉钉自动通知。',
    reflection: 'Agent 做自动化不能给它无限权限。在数据库操作等高危链路，我们通过设置严格的“影子数据库隔离”与“沙箱事务回滚”，从而在保障 R&D 提效的同时完美杜绝了脏数据的产生。',
    deliverables: [
      '支持自主用例重构的 AI QA 核心引擎',
      '多模态 UI 变化智能识别系统 (视觉定位误差 < 2px)',
      'CI/CD 插件库 (支持 Jenkins / GitHub Actions)'
    ],
    stats: [
      { label: '测试脚本维护人工耗时', value: '⬇️ 82%' },
      { label: '代码分支测试覆盖率', value: '94.6%' },
      { label: '用例异常自动修复率', value: '78.5%' }
    ]
  }
];

export const CAREER_HISTORY: CareerNode[] = [
  {
    id: 'c1',
    role: 'AI事业部总经理 / 首席人工智能官 (CAIO) / AI业务负责人',
    company: '某知名头部数字科技企业 & 供应链巨头',
    period: '2023 - 至今',
    description: '全面负责集团 AI 战略规划、核心大模型技术攻关与商业化落地。组建 50 人建制的 AI 战略和研发中心（包含算法、工程、产品和商业化团队），向集团 CEO 汇报。',
    highlights: [
      '主导构建了“AI Native Delivery OS”智能运营平台，推动大型高频线下履约中心全面算法智能化，降低直接运营成本近20%，成为行业数字转型标杆。',
      '从零搭建企业大模型 Agent 中台，打通内部 12 个异构系统（ERP, CRM, WMS 等），实现企业内部日常事务及经营分析的 AI 赋能率达 85%。',
      '策划并落地了多套金融及物流场景的专有 LLM 蒸馏与微调方案，算力消耗降低 60%，实现了企业级低算力、高精度部署。'
    ]
  },
  {
    id: 'c2',
    role: '资深 AI 产品专家 / 数字化产品团队负责人',
    company: '头部互联网大厂 / 跨境电商平台',
    period: '2020 - 2023',
    description: '负责国际化业务线智能推荐算法、AI 自动化翻译以及智能客服系统的产品规划与落地。',
    highlights: [
      '主导推出面向海外商家的“AI 智能运营副驾驶” (AI Copywriter & Analyst)，帮助十万余小微企业一键生成多语言高转化文案，GMV 提升 12.4%。',
      '优化海量商品类目图谱多模态匹配引擎，大幅提升海外长尾流量的流量获取效率，相关核心推荐转化率提升 8.6%。'
    ]
  },
  {
    id: 'c3',
    role: '高级产品经理 / 商业分析师',
    company: '顶尖咨询机构 / 金融科技独角兽',
    period: '2017 - 2020',
    description: '为金融和零售客户提供数据驱动的产品规划和数字化转型咨询服务，协助落地核心业务预测模型。',
    highlights: [
      '为多家中大型银行设计智能反洗钱与实时风控系统，参与构建基于图神经网络和时序序列的风控预测模型。',
      '深度撰写多份行业数字化、AI落地前景白皮书，协助客户进行组织敏捷化改造，赋能千名高管。'
    ]
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: '周经理',
    company: '某知名头部创投基金 (Venture Capital)',
    email: 'zhou.invest@vcfund.com',
    topic: '企业AI合作',
    message: '赵总您好，我们在科技赛道持续关注 AI 赋能传统供应链的方向。看到您在 AI Native Delivery OS 的成果，非常震撼。想约您这周做一个线上交流，探讨行业发展趋势和潜在的合作/投资可能。',
    status: 'New',
    date: '2026-07-19 14:32',
    notes: '该基金在AI产业投资额较大，其投后企业有多家物流与零售巨头，合作契合度高。'
  },
  {
    id: 'lead-2',
    name: '王女士',
    company: '顶尖国际猎头机构 (Alpha Executive Search)',
    email: 'ellen.wang@alphahunt.com',
    topic: '猎头用工',
    message: '赵先生您好，目前我们受某家世界500强企业及顶尖新能源车企的委托，正在寻找一位具备极强商业头脑的 CAIO / AI 业务总经理，负责整体智能化乘用车及物流闭环战略。不知您近期是否有看新机会的意向？期待与您建立联系。',
    status: 'New',
    date: '2026-07-18 10:15',
    notes: '猎头提供的机会和我的履历高度匹配，后续可以保持良好社交，了解行业薪酬水位。'
  },
  {
    id: 'lead-3',
    name: '陈教授',
    company: '某知名重点高校人工智能实验室',
    email: 'chen.lab@fudan.edu.cn',
    topic: '其他',
    message: '元章你好，我们实验室目前正在整理一期关于“大模型Agent在真实工业履约场景下的可靠性挑战”的学术论坛，鉴于你在 OPC 智能控制平台的成功实践，特邀请你作为产业界专家代表作一期主题分享，时间大概在下月中旬。',
    status: 'Replied',
    date: '2026-07-15 16:45',
    notes: '已微信回复陈教授，确认参加本次学术论坛，并着手准备演讲大纲。',
    aiSuggestedReply: '陈教授您好，非常荣幸受到您的邀请。在 OPC 智能控制平台的落地实践中，我们确实积累了大量大模型 Agent 在重物理资产、高噪环境下的实操方案和对抗用例。我很乐意在下月中旬参与咱们实验室的学术论坛，分享我们在产业界的第一手避坑经验。我本周会整理出一份演讲提纲发送给您过目，再次感谢您的认可！'
  }
];

export const INITIAL_MEDIA: MediaFile[] = [
  {
    id: 'media-1',
    name: '赵元章_CAIO_AI事业部负责人_中英文简历.pdf',
    url: '#',
    type: 'application/pdf',
    size: '1.4 MB',
    uploadedAt: '2026-07-19',
    tags: ['简历', '中英文', 'PDF']
  },
  {
    id: 'media-2',
    name: 'OPC_Platform_Architecture_V2.png',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800',
    type: 'image/png',
    size: '3.1 MB',
    uploadedAt: '2026-07-18',
    tags: ['系统架构', 'OPC', '图片']
  },
  {
    id: 'media-3',
    name: 'Neural_Trade_Engine_Backtest_Results.xlsx',
    url: '#',
    type: 'application/vnd.ms-excel',
    size: '840 KB',
    uploadedAt: '2026-07-15',
    tags: ['量化交易', '数据', '表格']
  },
  {
    id: 'media-4',
    name: 'Siounex_Professional_Headshot_2026.jpg',
    url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600',
    type: 'image/jpeg',
    size: '1.8 MB',
    uploadedAt: '2026-07-10',
    tags: ['个人形象', '高清', '图片']
  }
];

export const INITIAL_PRODUCTS_CATALOGUE: Product[] = [
  {
    id: 'product-career',
    name: '职越 AI Career',
    englishName: 'AI Career Copilot',
    logo: 'Briefcase',
    status: 'Live',
    url: 'https://aicareer.example.com',
    targetUser: '求职者、跳槽期白领、中高级管理人才',
    problem: '简历撰写千篇一律，无法突出核心项目中的量化 ROI 数据，不匹配大厂及高薪岗位筛选漏斗。',
    features: [
      '智能简历诊断：输入已有简历，15秒内一键识别高光缺失、含糊陈述。',
      '六段式项目叙事生成器：基于背景-角色-判断-AI参与-结果-复盘框架，将平凡项目改写为极具说服力的“证据链”。',
      '岗位匹配度评测：分析目标职位JD，定向微调高亮技能点，输出匹配百分比与话术方案。'
    ],
    screenshot: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800',
    demoUrl: '#',
    price: '限时免费 / 增值功能 ￥39 起',
    privacyNote: '本工具符合 GDPR 标准，用户简历数据经过端到端加密，绝不用于任何第三方模型二次训练。',
    isFeatured: true,
    utmConfig: 'utm_source=siounex_portfolio&utm_medium=product_card',
    changelog: [
      { version: 'v1.2.0', date: '2026-06', log: ['上线智能模拟面试模块', '优化大厂JD解析算法精确度'] },
      { version: 'v1.0.0', date: '2026-04', log: ['产品主线功能正式发布，支持六段式改写模型'] }
    ]
  },
  {
    id: 'product-format',
    name: '公众号排版 Agent',
    englishName: 'WeChat Layout Agent',
    logo: 'Sparkles',
    status: 'Live',
    url: 'https://wechateditor.example.com',
    targetUser: '自媒体作者、企业品牌公关、内容运营人员',
    problem: '传统排版繁杂耗时，且大语言模型输出的原生 Markdown 常常样式简陋，无法在微信公众号直接美观呈现。',
    features: [
      '极简语义转排版：基于自研 Agent 算法，一秒识别文章标题、金句、对比块并套用高质视觉样式。',
      '克制美学风格模板：预置“深邃冷石”、“科技前沿”、“极简盐系”等高度定制化高管风格。',
      'AI 配图与摘要自动补全：结合文章主旨智能推荐免版权图库并撰写高转化引导文案。'
    ],
    screenshot: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800',
    demoUrl: '#',
    price: '订阅制 ￥29/月',
    privacyNote: '我们尊重您的原创内容。草稿在浏览器端沙箱进行，服务器端不保留任何文章备份。',
    isFeatured: true,
    utmConfig: 'utm_source=siounex_portfolio&utm_medium=product_card',
    changelog: [
      { version: 'v2.1.0', date: '2026-05', log: ['新增 AVIF 图片自动压缩压缩功能', '打通剪贴板富文本直粘'] }
    ]
  },
  {
    id: 'product-research',
    name: 'AI 调研智能体',
    englishName: 'AI Research Agent',
    logo: 'Layers',
    status: 'Beta',
    url: 'https://researcher.example.com',
    targetUser: '商业分析师、投资经理、创业项目发起人',
    problem: '行业信息分散、软文与噪音极多，人工撰写一份行业调研报告通常需要 3-5 天，难以快速跟进突发商业热点。',
    features: [
      '多源搜索引擎联动：自动抓取公开研报、学术文献、社交讨论并去除AI软文噪音。',
      '结构化观点解构：自动把材料提炼为“市场规模”、“核心竞争要素”、“技术卡点”三大维度。',
      '一键白皮书导出：自动撰写 5000 字以上的中英文深度研报草稿，自带参考文献锚点链接。'
    ],
    screenshot: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800',
    demoUrl: '#',
    price: '公测期免费',
    privacyNote: '研究数据和输入的线索分析将完全保密，支持在本地私有化集群离线使用。',
    isFeatured: false,
    utmConfig: 'utm_source=siounex_portfolio&utm_medium=product_card',
    changelog: [
      { version: 'v0.9.0-beta', date: '2026-07', log: ['开启行业公开内测，支持生成PDF/Markdown双重格式'] }
    ]
  },
  {
    id: 'product-comic',
    name: 'AI 漫画生成器',
    englishName: 'AI Comic Storyboard',
    logo: 'Cpu',
    status: 'PoC',
    url: 'https://comicgen.example.com',
    targetUser: '创意策划、儿童故事编辑、动画脚本创作者',
    problem: '传统分镜绘画周期长、成本高，且主流生成模型（SD, Midjourney）难以在多张分镜图片中保持同一角色人设一致性。',
    features: [
      '人设一致性锁死算法：仅需一张起手图，多模态多维空间向量自动锁定人物面部、服饰、体态特征。',
      '文本分镜拆解：输入一段小说文字，自动解构为 4/6/9 宫格连环画分镜提示词。',
      '气泡对白与字幕合成：在网页端直接一键排版，导出高分辨率连环画画稿。'
    ],
    screenshot: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800',
    demoUrl: '#',
    price: '案例展示 / PoC 验证中',
    privacyNote: '生成画作所有权完全归属于创作者。PoC 环境自动销毁 24 小时未下载图片。',
    isFeatured: false,
    utmConfig: 'utm_source=siounex_portfolio&utm_medium=product_card',
    changelog: [
      { version: 'v0.1.0-poc', date: '2026-03', log: ['在内部黑客马拉松获奖，验证了人设锁定向量算法的效能'] }
    ]
  }
];

export const INITIAL_SERVICES: Service[] = [
  {
    id: 'service-strategy',
    name: 'AI 战略诊断',
    targetUser: '寻找 AI 突围路线的传统企业决策人、VP 或创业者',
    problem: '空有一腔变革热情却缺乏抓手。预算大、周期长，不知道大模型能在哪个核心业务流程上交付真实 ROI 证明。',
    deliverables: [
      '《企业业务现状与大模型契合度诊断报告》',
      '《业务 ROI 测算表与技术选型白皮书》',
      '《核心场景 90 天落地极速路线图 (Roadmap)》'
    ],
    process: [
      '第一步：收集公司现状（人员、核心业务流转、技术基建情况）；',
      '第二步：1对1 视频连线，进行 60 分钟高密度战略对齐、问题定位；',
      '第三步：在 3 个工作日内交付可落地路线图及 ROI 精算报告。'
    ],
    duration: '3 - 5 个工作日内闭环',
    cooperationModel: '单次顾问采购 / 专家诊断约时制',
    relatedCaseId: 'genai-roadmap',
    faq: [
      { q: '没有深度算法积累可以做吗？', a: '可以，诊断的核心在于“商业逻辑与流程注入”，我们会首选通用轻量级 API 方案和无代码/低代码流程 Agent 来建立起首期验证，不堆砌繁杂算力。' },
      { q: '对于公司的数据安全有何考量？', a: '所有的现状收集均提供严密的信息脱敏指引，绝不获取企业核心物理资产和未公开数据库权限。' }
    ]
  },
  {
    id: 'service-co-create',
    name: 'AI 产品共创',
    targetUser: '有前沿业务想法，但缺乏自研算法和产品团队的中大型企业',
    problem: '外部外包公司不懂大模型特性，导致交付的产品全是“套壳网页”或充满大模型幻觉，极难上线生产环境。',
    deliverables: [
      '《高保真 AI 产品原型设计与核心 PRD》',
      '具备“人机协作回退机制”的生产级 MVP 平台',
      '完整的模型选型、系统蒸馏白皮书及前后端交付源码'
    ],
    process: [
      '澄清并确定真实痛点（拒绝套壳，确保 AI 是最佳解决方案）；',
      '敏捷开发：首期交付 1.0 原型，利用高频数据在离线沙网中跑通逻辑；',
      '系统打磨，建立异常降级策略，交付可稳定上线的全套资产。'
    ],
    duration: '2 - 3 个月（视方案复杂程度）',
    cooperationModel: '联合产品共创 / 分阶段里程碑付款 / 技术入股联合运营',
    relatedCaseId: 'opc-platform',
    faq: [
      { q: '联合共创的项目产权归谁？', a: '通常采用明确边界的授权机制，可根据双方资金、人员与技术注入比例进行商业分配，我们致力于沉淀真正的企业数字资产。' }
    ]
  },
  {
    id: 'service-run',
    name: 'AI 经营陪跑',
    targetUser: '期望持续推进大模型智能化建设、需要高级专家外脑的 CEO/GM',
    problem: '买了大语言模型账号，但员工仅用来写写日报，无法深度渗透到供应链、财务等经营分析高价值环节。',
    deliverables: [
      '全员 AI 技能熟练度季度评估看板',
      '3-4 个部门核心业务流程（如客户营销、技术质检）自动化 Agent 建立与微调',
      '定期外脑对齐会，规避业内最新大模型升级对业务产生的不可抗力风险'
    ],
    process: [
      '全量调研关键流转瓶颈与全员 AI 技能水位；',
      '针对营销、研发、法务等重点痛点，驻场搭建 2-3 个自主 Agent 闭环；',
      '月度对齐汇报，基于指标评估人效节省度，迭代下一步智能化计划。'
    ],
    duration: '按季度 / 半年期 / 年度长期陪跑合约',
    cooperationModel: '长期战略顾问 / 运营联合合伙人机制',
    relatedCaseId: 'automated-qa',
    faq: [
      { q: '如何考核陪跑结果？', a: '通常与企业实际的业务指标挂钩（例如直接履约成本、研发测试用例自愈率、人工客服替代率等），我们始终坚持 ROI 与效率双丰收。' }
    ]
  }
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'article-1',
    title: 'AI 时代的交付模式：重塑软件工程全生命周期',
    summary: '大模型不是简单的辅助写代码，而是在重塑软件工程从需求定义、界面原型、持续集成的全套流转与生命周期。本文详解 Siounex 亲自落地过的 QA Agent 闭环逻辑。',
    type: '项目复盘',
    tags: ['软件工程', 'AI Agent', 'CI/CD', '质量保证'],
    publishDate: '2026-07-10',
    updateDate: '2026-07-15',
    readTimeMin: 8,
    relatedProjectId: 'automated-qa',
    cover: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800',
    content: `## 核心观察

在过去，软件工程的生命周期被划分为严格的需求分析、UI设计、前后端编码、人工测试与运维部署。随着大语言模型（LLM）与多智能体系统（Multi-Agent Systems）的成熟，传统的线性瀑布模型或敏捷开发正在向**“AI自主遍历与自愈”**的全新交付模式演进。

很多人以为用 AI 写代码（如 Copilot）就是极限。但在真实生产环境中，最沉重的成本在于**“重构引起的测试失效”**和**“异构数据的联调校验”**。

---

## 实践路径：搭建 AI 驱动的自主测试闭环

作为研发负责人，我们团队探索出了基于 Agentic Pipeline 的自动化质检体系，核心思路如下：

1. **多模态 UI 识别**：采用双流定位。一方面通过树桩 DOM 深度解析核心元素；另一方面，利用视觉大模型进行画面对比。在前端重构导致 classname 或 DOM 树层级发生改变时，依靠视觉特征实现秒级高精度识别。
2. **代码逻辑自愈**：一旦构建（Build）报错或 E2E 测试断言失效，传统脚本会直接挂掉、阻断发布。我们引入了“自愈智能体”。它会分析错误日志（Error Stack）、读取差异，并自动调用 esbuild 或 ts-node 在沙箱中重写测试代码，自愈通过率高达 78.5%。
3. **数据隔离机制**：使用“影子数据库”进行事务级回滚。AI 执行任何高危的 CRUD 动作均处于隔离沙箱内，从而在跑通真实业务流的同时，规避脏数据的泄露与污染风险。

---

## 复盘与启示

大模型最强大的不是“生成代码的绝对质量”，而是其**“针对反馈的自我修正能力 (Self-Correction)”**。把大模型置入一个具有完备“反馈闭环”的系统内，比单次无反馈的提示词输入，能爆发出高出数个量级的可靠性。

软件开发的未来不再是堆砌人力进行功能陈列，而是看谁能构建更稳定、更聪明的 AI 闭航闭环。`
  },
  {
    id: 'article-2',
    title: 'OPC 与超级个体：如何用 AI 工具杠杆数倍人效？',
    summary: '大型供应链、履约调度极其依赖人工经验。本文探讨如何将高频复杂派单、卡车路径规划利用强化学习与大模型 Agent 深度耦合，实现个人或小团队完成万人流转的管理奇迹。',
    type: '行业研判',
    tags: ['供应链', 'OPC', '决策智能', '人机协同'],
    publishDate: '2026-06-25',
    updateDate: '2026-06-28',
    readTimeMin: 6,
    relatedProjectId: 'opc-platform',
    cover: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800',
    content: `## 背景与痛点

万亿级的物流供应链运营控制（OPC）是一个极度重物理资产、高不确定性的领域。一个枢纽节点的车辆延误，会像蝴蝶效应般引起数十个下游网点的派单爆仓。

传统做法是建立庞大的运营指挥部，招聘成百上千的一线调度专员，依靠对讲机、Excel 和个人经验进行高频微调。这种模式有两大命门：一是**经验难以传承**；二是**决策天花板极低**。人脑无法对百辆车辆在多约束条件（时间窗、装载率、突发天气）下计算全局最优解。

---

## 解决方案：混合式 AI 调度大脑

我们主导开发的 AI Native Delivery OS 将逻辑重构为两层：

- **大脑解析层 (Agent)**：大语言模型作为对客与对指挥中心的沟通界面。其核心在于将“客户在电话/聊天中提到的非结构化特殊诉求（例如：由于医院急需、要求优先送达并放在1楼侧门，避开拥堵时段）”转化为系统可以直接解析的数学约束规则。
- **肢体计算层 (RL / OR-Tools)**：把大语言模型解析出的规则作为参数输入，通过强化学习算法（Reinforcement Learning）和动态图搜索，在 3 秒内对上千条路径进行高并发测算，找出最优行驶节点。

---

## ROI 数据复盘

通过建立这套**“大模型提取意图 -> 强化学习极致算路”**的混合架构，我们推动了 3 个核心枢纽的业务升级，实现了极其惊艳的商业结果：
- **履约成本直接降低 18%**：大幅降低了空驶率和二次派送发生频次。
- **异常事件自主响应率达 92.4%**：从前需要调度人员打 10 多个电话确认的突发事件，现在由系统协同多方在一键闭环内解决。

这证明了：AI 实战不是讲科幻概念，而是去碰泥泞的物理世界，用算法把泥土捏成金子。`
  },
  {
    id: 'article-3',
    title: '用 AI 快速做产品：从灵感到验证的“极速路线”',
    summary: '分享如何在一个没有百万预算的初创或内部孵化环境下，利用微调大模型、无代码数据库及轻量中间件，在短短 3 周内上线高黏性的 AI 工具并拿到种子用户的实操。',
    type: '工具实践',
    tags: ['敏捷开发', 'MVP', '商业化验证', '低代码'],
    publishDate: '2026-05-12',
    updateDate: '2026-05-14',
    readTimeMin: 5,
    cover: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800',
    content: `## 为什么大部分 AI 创新死于“摇篮”？

90% 的企业或团队在面对 AI 创意时，会陷入“高筑技术壁垒”的误区：招聘多名高昂的算法科学家，花费几个月采购算力、处理清洗语料，结果等他们把自研模型跑通时，市面上的通用模型已经迭代了两个版本。

**MVP（最小可行性产品）的核心在于“时间差”和“商业闭环证明”。**

---

## Siounex 的 3 周极速验证标准

1. **第一周：痛点具象化与 Prompt 工程边界**：坚决不自研模型。直接使用国内外顶尖 API 接口，通过多阶段链式提示词（Chained Prompts）或简单的 RAG（检索增强生成），在 3 天内跑通核心逻辑。
2. **第二周：无代码/低代码搭建系统骨架**：前端使用轻量框架，后端配合现成的无代码数据库或托管服务。最快速度把“黑盒算法”装入可交互的 UI 界面中。
3. **第三周：小范围公测，建立数据回传**：引入用户行为分析埋点，抓取两个核心指标：一个是**“使用频次（黏性）”**；另一个是**“AI 结果的主动修改率”**（代表 AI 输出的准确度）。

我们以《职越 AI Career》产品为例，最初的 1.0 版本完全由我单枪匹马在 2 周内搭建完成。通过快速收集早期种子用户的简历改写痛点，我们在 3 个月内完成了 12 次微调迭代，帮助数千人优化了简历。

---

## 结论

在 AI 时代，**“完成度”远比“自研率”更具商业说服力。** 用最快的速度把大模型价值送达终端用户手中，你才能在真正的用户反馈中建立起属于你的产品护城河。`
  }
];


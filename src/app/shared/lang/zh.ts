export const UIResourceZH = {
  // My Story Section
  my_story: {
    kicker: '成长旅程与轨迹',
    title: '我的故事',
    subtitle: '从最初的代码逻辑，到全维系统工程视角的演进之路...',
    stages: [
      {
        step: '01 // FOUNDATION',
        badge: '根基底蕴',
        title: '扎根于软件研发',
        desc: '我的技术旅途始于软件工程——将业务构想转化为鲜活、实用的生产级 Web 系统。比起单纯让代码运行，我更着迷于拆解真实的业务痛点，用优雅而严谨的工程方案筑牢业务基石。',
        tags: ['.NET 后端', '前端', '数据库']
      },
      {
        step: '02 // ENGINEERING',
        badge: '深度架构',
        title: '深耕后端与系统架构',
        desc: '在研发过程中，我深知编写功能仅仅是冰山一角。我渴望洞察系统底层运转的脉络：从规范的 REST API、职责分明的整洁架构（Clean Architecture），到数据库深度调优、严密的鉴权体系与高内聚的业务流程。',
        tags: ['C# / .NET', 'PostgreSQL / SQL Server', '整洁架构']
      },
      {
        step: '03 // INFRASTRUCTURE',
        badge: '2025 跃升',
        title: '从软件迈向系统基础设施',
        desc: '2025年见证了我工程师视角的关键跃升：主动跨越应用层边界，深入掌控基础设施世界。直面物理与虚拟服务器、企业级网络、VMware/Hyper-V 集群、Active Directory 与 Zabbix/DevOps 可观测体系，从物理底层到真实生产环境全景透视系统。',
        tags: ['VMware / Hyper-V', '网络', 'AD / GPO', 'Zabbix / Grafana']
      },
      {
        step: '04 // INTEGRATION',
        badge: '全维贯通',
        title: '贯通软件 · 基础架构 · 硬件 · AI',
        desc: '如今，以往积累的各项能力在此汇聚合流：无缝串联后端架构、基础设施、CI/CD 交付与底层硬件设备集成，并积极借助 AI 与自动化重塑工程效率，致力于构筑真正端到端（End-to-End）的闭环解决方案。',
        tags: ['DevOps', '硬件集成', 'AI 工程化', '自动化']
      }
    ],
    schematic_title: '// 架构全景 :: 软件 · 基础设施 · 硬件 · AI',
    schematic_spec: 'SYS-SPEC #2025-PROD',
  },

  // Career Roadmap
  roadmap: {
    kicker: 'CAREER PROGRESSION ROADMAP',
    title: '职业进阶与未来路线规划',
    current_badge: '● 当前所处阶段 (系统与 DEVOPS)',
    certs_label: '认证凭证 / CREDENTIALS:',
    levels: [
      {
        level: '01',
        title: 'IT 毕业生、企业办公运维与初级 .NET / Angular 开发者',
        badge: '学习基础 & 1年开发经验',
        status: 'completed',
        skills: [
          'C# / .NET 与 Angular 基础应用研发',
          'PC与服务器硬件维修、企业局域网维护',
          'Microsoft 365 (Entra ID, Exchange Online)',
          '终端故障排查与技术支持',
          '数据分析入门 (Excel、SQL、Python)'
        ],
        desc: '知识筑基与初期实战阶段：掌握计算机体系结构、硬件诊断流程、企业数字化办公环境搭建及 Microsoft 365 云上身份管理，并具备 1 年 C# .NET 与 Angular 基础应用开发经验。',
      },
      {
        level: '02',
        title: '网络与系统运维管理',
        badge: '网络与系统实操',
        status: 'completed',
        certs: ['Cisco CCNA', 'Cisco CCNP', 'Linux LPIC-1', 'Linux LPIC-2', 'Windows MCSA'],
        skills: ['Cisco 路由与交换 (VLAN, OSPF, BGP)', 'Linux 运维管理 (RHEL/Ubuntu/CentOS)', 'Windows Server 与活动目录 (AD)', '网络拓扑与架构图绘制'],
        desc: '基础设施学习与实践阶段：配置与维护企业级多分支 Cisco 网络，管理 Linux/Windows 生产服务器，并熟练绘制技术拓扑图。',
      },
      {
        level: '03',
        title: '云原生与 DevOps 自动化',
        badge: '云与自动化实操',
        status: 'completed',
        certs: ['Microsoft Azure AZ-104'],
        skills: ['Microsoft Azure 云计算服务', 'Docker 容器化封装', 'Kubernetes (K8s) 集群编排', 'Jenkins 自动化 CI/CD 流水线', 'Grafana 与 Prometheus 可观测性', 'Local LLM Ollama & DeepSeek', 'Rasa Framework (Training Chatbot AI)'],
        desc: '云计算与自动化学习阶段：深入 Azure 云服务，掌握 Docker 容器化技术，编排 Kubernetes 集群，搭建 Jenkins CI/CD 自动化流水线。',
      },
      {
        level: '04',
        title: 'IT 系统、DevOps 与数字化转型工程师 (Systems & Digital Transformation)',
        badge: '当前阶段 · 系统与数字化转型',
        status: 'current',
        skills: [
          '企业数字化转型 (Digital Transformation)、业务流程自动化与系统集成',
          '虚拟机集群 (VM Server)、Active Directory (OU/GPO) 与二层交换网络',
          '通过 C# .NET 调用 DLL / SDK 对接入禁 (EAC)、人脸识别与考勤终端设备',
          'Zabbix 基础设施监控、GLPI 资产管理运维与 Agent 服务治理',
          '后台常驻任务 (Background Jobs)、数据库负载均衡与数据同步',
          '设备日志分析、Grafana 可观测仪表盘与 AI 系统自动化脚本',
          'ERP 与 MES 系统运维与研究 — 生产数据分析',
          'Proxmox/VMware 虚拟化、Veeam Backup 备份与 RustDesk/MeshCentral 远程运维'
        ],
        desc: '当前实战核心聚焦于 IT 系统运维、DevOps、网络工程与企业数字化转型：推进业务与生产流程数字化；精通 VM 虚拟化集群、Active Directory OU 组织架构、二层网络；利用 C# .NET 调用硬件 DLL/SDK 连接门禁 (EAC) 与人脸考勤设备，处理数据库负载均衡、后台任务调度，并借助 Grafana 与 Claude AI 深度分析设备日志与自动化运维。',
      },
      {
        level: '05',
        title: '高级系统运维与基础设施主管 (Senior Operations Lead)',
        badge: '下一里程碑 · 高级主管',
        status: 'target',
        skills: ['24/7 数据中心生产系统运维', '重大故障应急响应指挥 (Incident Commander)', '保障 99.99% SLA/SLO 与性能调优', '企业级安全防护与 DevSecOps', '技术团队统筹与领导力 (Team Lead)'],
        desc: '下一阶段进阶目标：全面统筹企业核心生产环境的稳定运行与容灾保障，确保系统 99.99% 高可用，指挥突发故障应对并带领工程团队。',
      },
      {
        level: '06',
        title: '企业级解决方案架构师 (Solution Architect)',
        badge: '远期愿景 · 架构师',
        status: 'target',
        skills: ['高可用与异地容灾架构 (HA/DR)', '企业级跨区域混合云规划', 'FinOps 成本优化与零信任安全', '贯通底层物理网络、DevOps 与商业价值'],
        desc: '终极技术愿景：制定企业级全栈技术战略，设计高韧性跨区域分布式架构，实现底层硬件基础设施到顶层云原生业务应用的端到端贯通。',
      },
    ],
  },

  // Observability Widget (Grafana Style)
  observability: {
    kicker: '实时系统指标可观测体系 (GRAFANA METRICS)',
    uptime_label: '系统可用率 (UPTIME)',
    uptime_val: '99.98%',
    latency_label: 'P95 响应延迟',
    latency_val: '124ms',
    reqs_label: '实时请求吞吐量',
    reqs_val: '3.2k req/s',
    exp_label: '综合工程实战经验',
    exp_val: '2年运维 + 1年开发',
  },

  // Tech Matrix / Skills Component
  tech_skill: '五层全栈技术能力矩阵 (Tech Matrix)',
  tech_skill_desc: '纵贯端到端技术链条：涵盖硬件设备、网络路由、云原生 DevOps、分布式后端应用以及前沿 AI 技术。',

  // Credential Vault
  credentials_title: '国际权威认证库 (Credential Vault)',
  credentials_desc: '所有核心工程素养均获得国际知名权威技术机构的独立认证考核。',
  credentials: [
    { name: 'CCNA', issuer: 'Cisco Systems', code: 'CISCO-CCNA', category: '网络工程' },
    { name: 'CCNP', issuer: 'Cisco Systems', code: 'CISCO-CCNP', category: '高级网络' },
    { name: 'LPIC-1', issuer: 'Linux Professional Institute', code: 'LPI-LPIC-1', category: 'Linux 系统' },
    { name: 'LPIC-2', issuer: 'Linux Professional Institute', code: 'LPI-LPIC-2', category: 'Linux 高级' },
    { name: 'MCSA', issuer: 'Microsoft Corporation', code: 'MS-MCSA', category: 'Windows 服务' },
    { name: 'AZ-104', issuer: 'Microsoft Azure Administrator', code: 'MS-AZ-104', category: '云基础设施' },
    { name: 'C1 CEFR', issuer: '国际英语能力认证 — C1 级 (CEFR)', code: 'CEFR-C1', category: '语言能力' },
    { name: 'HSK 4', issuer: '中外语言交流合作中心 (汉考国际) — HSK 4 级', code: 'CTI-HSK4', category: '语言能力' },
    { name: 'SSCP', issuer: '(ISC)² – International Information System Security Certification Consortium', code: 'ISC2-SSCP', category: '信息安全' },
    { name: 'CSSLP', issuer: '(ISC)²', code: 'ISC2-CSSLP', category: '信息安全' },
    { name: 'SC-200', issuer: 'Microsoft Corporation', code: 'MS-SC-200', category: '安全运营' },
  ],

  // Experience Component
  experience_experience: '生产环境实战经历',
  experience_list: [
    {
      role: 'IT 系统、DevOps 与硬件集成工程师 (IT Staff)',
      company: 'Elite Long Thành (隆成企业)',
      period: '06/2025 - 至今',
      tags: [
        'IT 系统与网络工程',
        '虚拟机集群 (VM Server)',
        'Active Directory (OU/GPO)',
        '二层交换与 VLAN',
        'C# .NET SDK & DLL',
        '门禁 EAC 与人脸识别考勤',
        'Zabbix & GLPI 监控资产',
        '后台常驻任务 (Worker Jobs)',
        'Grafana 遥测与日志分析',
        'Claude AI 自动化脚本',
        'Jenkins CI/CD 流水线',
        'Angular 与 React Native',
        'PostgreSQL 与 SQL Server',
        'Proxmox 与 VMware 虚拟化',
        'Veeam Backup 备份与容灾',
        'RustDesk 与 MeshCentral 远程运维'
      ],
      desc: '全面承担与 Level 04 一致的 IT 系统、DevOps 与网络工程核心职责：精通虚拟机集群、Active Directory OU/GPO 组策略与二层网络；利用 C# .NET 深度调用 DLL/SDK 集成门禁 (EAC) 与人脸考勤硬件，处理数据库负载均衡、后台任务调度，并借助 Grafana 与 Claude AI 进行日志分析与自动化运维。',
      highlights: [
        {
          title: '系统运维与二层网络工程 (System & Network Infrastructure)',
          desc: '全面运维 VM Server 虚拟化服务器集群 (VMware/Hyper-V)，设计并实施 Active Directory OU 权限划分与 GPO 组策略；排查与调优二层网络 (VLAN, Trunking)，确保企业业务 24/7 零故障平稳运行。',
        },
        {
          title: '门禁 EAC 与人脸考勤硬件集成 (via C# .NET SDK/DLL)',
          desc: '利用 C# .NET 深度封装与调用底层 C++ DLL/SDK，无缝对接入禁控制 (EAC)、人脸识别机及指纹考勤机；构建数据库负载均衡与后台异步任务 (Background Jobs)，实现海量考勤事件毫秒级同步入库。',
        },
        {
          title: '基础设施监控、资产管理与 AI 运维 (Zabbix, GLPI & Grafana)',
          desc: '部署与维护覆盖全网服务器与交换机的 Zabbix 监控集群，运用 GLPI 规范化硬件资产生命周期与工单流转；深度采集与分析 EAC 设备日志，定制 Grafana 实时可观测大屏并编写 Claude AI 智能运维脚本。',
        },
        {
          title: '企业全流程软件交付与安保移动端巡检 (Internal Software & Mobile Patrol)',
          desc: '研发 IT 设备资产管理与企业内部信息交流门户 (基于动态 RBAC 权限与 Redis 缓存)；基于 React Native & Expo 开发安保巡检移动端，采用 SQLite 离线优先架构实现无网打卡与后台静默同步。',
        },
        {
          title: 'DevOps CI/CD 自动化流水线与数据协同 (DevOps & Data Team Support)',
          desc: '搭建 Jenkins 自动化构建与持续发布流水线至 IIS/Windows Server；实施定期容灾备份；协助数据分析 (DA) 团队调优 SQL 查询，验证数据源以保障 Power BI 报表精准可靠。',
        },
      ],
    },
    {
      role: '全栈软件开发工程师 (.NET 后端与前端)',
      company: 'Sunshine Software 与 ALTA Software',
      period: '07/2023 - 04/2025',
      tags: ['.NET 6/8', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'Angular', 'React.js', 'PostgreSQL', 'SQL Server', 'Clean Architecture', 'RESTful API', 'Redis 缓存', 'Jira / Scrum'],
      desc: '深度整合全栈软件工程实战经验：涵盖高并发高可用后端微服务设计 (.NET 6/8, Clean Architecture) 到现代化交互式前端工程落地 (Angular, React.js)。',
      highlights: [
        {
          title: '深度后端开发实战 (Sunshine Software · Dotnet Developer)',
          desc: '基于 .NET 6/8 与 Entity Framework Core，在 PostgreSQL / SQL Server 上运用模块化 Clean Architecture 构建并稳定维护高性能 RESTful API。',
        },
        {
          title: 'SALE SAAS 与 KIDYSCHOOL 商业项目',
          desc: '主导销售管理、档案日程模块研发，设计高复杂度细粒度权限校验体系，构建高安全性家校沟通数据接口。',
        },
        {
          title: 'ESMARTV6 核心系统升级迁移 (.NET 8 Migration)',
          desc: '主导核心框架由 V5 升级迁移至 .NET 8，大幅提升吞吐性能与可维护性；精细重构复杂财务会计核算、支付追踪及自动账单生成接口。',
        },
        {
          title: '前端工程与交互性能调优 (ALTA Software · Intern Frontend Developer)',
          desc: '熟练运用 JavaScript, TypeScript, HTML5, CSS3, React.js / Angular；深入分析客户业务诉求提出前沿界面方案；在 Agile/Scrum (Jira) 敏捷协作下主动排查修复缺陷并调优交互性能。',
        },
      ],
    },
  ],

  // Contact Component
  contact_contact: '联系我',
  contact_titleContact: '期待与您就技术架构、系统工程或职业机遇展开深入交流',
  contact_bio: '随时欢迎联系，探讨分布式系统架构项目、DevOps/云基础设施优化，或 Backend & IT System 相关的职业机会。',
  contact_thanks: '感谢您！消息已成功提交至系统，我会尽快回复！',
  contact_namePlaceholder: '张三',
  contact_messagePlaceholder: '请填写项目或职位相关的详细信息...',
  contact_email: 'levantuan.work@gmail.com',
  contact_nameContact: '您的姓名',
  contact_emailContact: '电子邮箱',
  contact_messageContact: '留言详情',
  contact_sendContact: '即刻发送消息',

  // Footer
  footer: '© 2026 Lê Văn Tuấn (黎文俊) · dev·archive. 保留所有权利。Technical Blueprint Tone 07.',

  // Skills Page — Sections 01-06 (Systems -> Grand Convergence)
  skills_page: {
    replay_label: '重新播放命令',
    systems: {
      title: '服务器系统管理与企业级运维',
      group1_title: '01. 操作系统与身份',
      group2_title: '02. 虚拟化与灾备',
      group3_title: '03. 监控、自动化与硬件',
    },
    networking: {
      title: '企业网络基础设施与网络安全',
      group1_title: '01. 多厂商网络设备',
      group2_title: '02. 路由与交换',
      group3_title: '03. 边界安全与防护',
    },
    cloud_devops: {
      title: '云运维、DevOps 与系统自动化',
      group1_title: '01. 云平台与容器',
      group2_title: '02. CI/CD 自动化流水线',
      group3_title: '03. 基础设施与运维监控',
    },
    backend: {
      title: '基于 ASP.NET Core 的后端开发与分布式系统',
      group1_title: '01. 框架与架构',
      group2_title: '02. 存储、缓存与消息队列',
      group3_title: '03. 安全、实时通信与测试',
    },
  },
};

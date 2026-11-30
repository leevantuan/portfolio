export const UIResourceENG = {
  // My Story Section
  my_story: {
    kicker: 'JOURNEY & EVOLUTION',
    title: 'My Story',
    subtitle: 'From the very first lines of code to full-spectrum engineering...',
    stages: [
      {
        step: '01 // FOUNDATION',
        badge: 'FOUNDATION',
        title: 'Starting from Software Development',
        desc: 'My journey in tech took flight with software engineering—turning ideas into living, production-ready web systems. Rather than just making code compile, I was fascinated by deconstructing intricate business requirements and crafting clean, dependable solutions to solve them.',
        tags: ['.NET Backend', 'Frontend', 'Database']
      },
      {
        step: '02 // ENGINEERING',
        badge: 'CORE ENGINEERING',
        title: 'Diving into Backend & System Architecture',
        desc: 'As I ventured deeper, I realized that shipping features is merely the tip of the iceberg. I felt a strong pull to master how systems truly breathe under the hood: standardizing REST APIs, enforcing Clean Architecture boundaries, tuning databases, and orchestrating robust authentication and high-throughput workflows.',
        tags: ['C# / .NET', 'PostgreSQL / SQL Server', 'Clean Architecture']
      },
      {
        step: '03 // INFRASTRUCTURE',
        badge: '2025 PIVOT',
        title: 'From Software to System Infrastructure',
        desc: '2025 marked a defining leap in my engineering perspective: stepping beyond the application layer to command the underlying infrastructure. Diving headfirst into Servers, Enterprise Networking, VMware/Hyper-V virtualization, Active Directory, and Zabbix/DevOps observability, I gained a panoramic view of systems from bare-metal foundation to battle-tested production.',
        tags: ['VMware / Hyper-V', 'Network', 'AD / GPO', 'Zabbix / Grafana']
      },
      {
        step: '04 // INTEGRATION',
        badge: 'FULL-SPECTRUM',
        title: 'Bridging Software · Infrastructure · Hardware · AI',
        desc: 'Today represents the convergence point of every discipline I have built: connecting seamlessly from Backend and Infrastructure to CI/CD and physical Hardware Integration, while unleashing the power of AI and automation to elevate engineering velocity and architect complete, end-to-end solutions.',
        tags: ['DevOps', 'Hardware Integration', 'AI Engineering', 'Automation']
      }
    ],
    schematic_title: '// SCHEMATIC ARCHITECTURE :: SOFTWARE · INFRASTRUCTURE · HARDWARE · AI',
    schematic_spec: 'SYS-SPEC #2025-PROD',
  },

  // Career Roadmap
  roadmap: {
    kicker: 'CAREER PROGRESSION ROADMAP',
    title: 'Career Progression & Future Roadmap',
    current_badge: '● CURRENT LEVEL (SYSTEM & DEVOPS)',
    certs_label: 'VERIFIED CREDENTIALS:',
    levels: [
      {
        level: '01',
        title: 'Fresher IT Graduate, Workplace Admin & Fresher .NET / Angular',
        badge: 'FOUNDATION & 1-YR DEV EXP',
        status: 'completed',
        skills: [
          'C# / .NET & Angular Foundation Development',
          'PC & Server Hardware Repair & LAN Networking',
          'Microsoft 365 (Entra ID, Exchange Online)',
          'Endpoint Troubleshooting & Technical Support',
          'Foundational Data Analysis (Excel, SQL, Python)'
        ],
        desc: 'Foundational learning and initial production experience: mastered computer hardware architecture, user support processes, cloud digital workplace administration via Microsoft 365, and built foundational applications with C# .NET & Angular (1 year experience).',
      },
      {
        level: '02',
        title: 'Network & System Administrator',
        badge: 'SYSTEM & NETWORK FOUNDATION',
        status: 'completed',
        certs: ['Cisco CCNA', 'Cisco CCNP', 'Linux LPIC-1', 'Linux LPIC-2', 'Windows MCSA'],
        skills: ['Cisco Routing & Switching (VLAN, OSPF, BGP)', 'Linux Administration (RHEL/Ubuntu/CentOS)', 'Windows Server & Active Directory', 'Network Topology & Diagramming'],
        desc: 'Infrastructure learning and hands-on practice: configured multi-branch Cisco networks, managed Linux/Windows production servers, and engineered technical diagrams.',
      },
      {
        level: '03',
        title: 'Cloud & DevOps Automation Engineer',
        badge: 'DEVOPS & CLOUD FOUNDATION',
        status: 'completed',
        certs: ['Microsoft Azure AZ-104'],
        skills: ['Microsoft Azure Cloud Services', 'Docker Containerization', 'Kubernetes (K8s) Orchestration', 'CI/CD Pipelines with Jenkins', 'Grafana & Prometheus Observability', 'Local LLM Ollama & DeepSeek', 'Rasa Framework (Training Chatbot AI)'],
        desc: 'Cloud and automation learning phase: adopted Azure cloud infrastructure, mastered Docker containers, orchestrated Kubernetes pods, and automated Jenkins CI/CD pipelines.',
      },
      {
        level: '04',
        title: 'IT Systems, DevOps & Digital Transformation Engineer',
        badge: 'CURRENT LEVEL · SYSTEM & DIGITAL TRANSFORMATION',
        status: 'current',
        skills: [
          'Enterprise Digital Transformation, Process Automation & System Integration',
          'VM Server Clusters, Active Directory (OU/GPO) & Layer 2 Switching',
          'EAC, Face ID & Biometrics Integration via C# .NET DLL / SDK',
          'Zabbix Infrastructure Monitoring, GLPI Asset Management & Agent Services',
          'Background Worker Jobs, Database Load Balancing & Event Sync',
          'EAC/Device Log Analytics, Grafana Telemetry & AI Automation',
          'ERP & MES Systems — Production Data Analysis & Process Research',
          'Proxmox/VMware Virtualization, Veeam Backup & RustDesk/MeshCentral Remote Ops'
        ],
        desc: 'Current production focus centered on IT Systems, DevOps, Enterprise Networking & Digital Transformation: accelerating operational digitization; managing virtualized VM servers, Active Directory OUs, Layer 2 networks, Zabbix/GLPI monitoring; engineering C# .NET middleware to interface with EAC and Face ID hardware SDKs/DLLs, managing database load balancing, background worker jobs, and telemetry log analysis via Grafana & Claude AI.',
      },
      {
        level: '05',
        title: 'Senior System Operations & Infrastructure Lead',
        badge: 'NEXT SENIOR MILESTONE',
        status: 'target',
        skills: ['24/7 Datacenter & Multi-Node Cluster Operations', 'Incident Response & Crisis Commander', 'SLA/SLO 99.99% & Performance Optimization', 'Enterprise Security & DevSecOps Hardening', 'Technical Leadership & Team Coordination'],
        desc: 'Next strategic milestone: leading end-to-end management and continuous operation of mission-critical production infrastructure, maintaining 99.99% uptime and guiding technical teams.',
      },
      {
        level: '06',
        title: 'Solution Architect',
        badge: 'LONG-TERM TARGET · ARCHITECT',
        status: 'target',
        skills: ['Enterprise High Availability & HA/DR Architecture', 'Enterprise Multi-Region Cloud & Hybrid Cloud', 'FinOps Cost Optimization & Zero-Trust Security', 'Bridging Physical Network, DevOps & Business Strategy'],
        desc: 'Ultimate architectural destination: formulating enterprise technology roadmaps, designing resilient distributed solutions, and bridging infrastructure, software, and executive business value.',
      },
    ],
  },

  // Observability Widget (Grafana Style)
  observability: {
    kicker: 'REAL-TIME OBSERVABILITY (GRAFANA METRICS)',
    uptime_label: 'SYSTEM UPTIME',
    uptime_val: '99.98%',
    latency_label: 'P95 LATENCY',
    latency_val: '124ms',
    reqs_label: 'QUERY THROUGHPUT',
    reqs_val: '3.2k req/s',
    exp_label: 'COMBINED EXPERIENCE',
    exp_val: '2Y INFRA + 1Y DEV',
  },

  // Tech Matrix / Skills Component
  tech_skill: 'Full-Spectrum Technical Matrix (5 Layers)',
  tech_skill_desc: 'Comprehensive engineering coverage spanning physical hardware, network routing, cloud DevOps, distributed backend architectures, and AI craft.',

  // Credential Vault
  credentials_title: 'Credential Vault (International Certifications)',
  credentials_desc: 'All core competencies are independently verified by prestigious international certification bodies.',
  credentials: [
    { name: 'CCNA', issuer: 'Cisco Systems', code: 'CISCO-CCNA', category: 'Networking' },
    { name: 'CCNP', issuer: 'Cisco Systems', code: 'CISCO-CCNP', category: 'Networking' },
    { name: 'LPIC-1', issuer: 'Linux Professional Institute', code: 'LPI-LPIC-1', category: 'Linux Server' },
    { name: 'LPIC-2', issuer: 'Linux Professional Institute', code: 'LPI-LPIC-2', category: 'Linux Engineer' },
    { name: 'MCSA', issuer: 'Microsoft Corporation', code: 'MS-MCSA', category: 'Windows Server' },
    { name: 'AZ-104', issuer: 'Microsoft Azure Administrator', code: 'MS-AZ-104', category: 'Cloud Infrastructure' },
    { name: 'C1 CEFR', issuer: 'International English Proficiency — Level C1 (CEFR)', code: 'CEFR-C1', category: 'Language' },
    { name: 'HSK 4', issuer: 'Chinese Proficiency Test — Level 4 (HSK 4)', code: 'CTI-HSK4', category: 'Language' },
    { name: 'SSCP', issuer: '(ISC)² – International Information System Security Certification Consortium', code: 'ISC2-SSCP', category: 'Security' },
    { name: 'CSSLP', issuer: '(ISC)²', code: 'ISC2-CSSLP', category: 'Security' },
    { name: 'SC-200', issuer: 'Microsoft Corporation', code: 'MS-SC-200', category: 'Security Operations' },
  ],

  // Experience Component
  experience_experience: 'Production Work Experience',
  experience_list: [
    {
      role: 'IT Systems, DevOps & Hardware Integration Engineer (IT Staff)',
      company: 'Elite Long Thanh',
      period: '06/2025 - Present',
      tags: [
        'IT Systems & Network',
        'VM Server & Layer 2',
        'Active Directory (OU/GPO)',
        'C# .NET SDK & DLL',
        'EAC & Face ID Biometrics',
        'Zabbix & GLPI Monitoring',
        'Background Worker Jobs',
        'Grafana Telemetry & Logs',
        'Claude AI Automation',
        'Jenkins CI/CD',
        'Angular & React Native',
        'PostgreSQL & SQL Server',
        'Proxmox VE & VMware ESXi',
        'Veeam Backup & DR',
        'RustDesk & MeshCentral'
      ],
      desc: 'Executing a holistic IT Systems, DevOps & Enterprise Networking role aligned with Level 04: managing virtualized VM servers, Active Directory OU/GPO hierarchies, Layer 2 networks, Zabbix/GLPI monitoring; engineering C# .NET middleware to interface with EAC and Face ID hardware SDKs/DLLs, managing database load balancing, background worker jobs, and telemetry log analytics via Grafana & Claude AI.',
      highlights: [
        {
          title: 'System Administration & Layer 2 Networking (Infrastructure Core)',
          desc: 'Administering virtualized VM Server clusters (VMware/Hyper-V), Active Directory OUs and GPO security policies; troubleshooting Layer 2 switching networks (VLAN, Trunking), ensuring 24/7 continuous uptime.',
        },
        {
          title: 'EAC & Face ID Hardware Integration (via C# .NET SDK/DLL)',
          desc: 'Developing C# .NET middleware interfacing with hardware DLLs/SDKs for enterprise access control (EAC), facial recognition terminals, and fingerprint devices; implementing database load balancing and background workers for real-time event synchronization.',
        },
        {
          title: 'Telemetry, Asset Management & AI Operations (Zabbix, GLPI & Grafana)',
          desc: 'Operating Zabbix monitoring across servers/networks and GLPI for asset inventory and ticketing; processing EAC device logs and designing real-time Grafana telemetry dashboards with Claude AI automation scripts.',
        },
        {
          title: 'Internal Software & Mobile Patrol Delivery (Full-Stack & Mobile)',
          desc: 'Architecting internal enterprise modules (IT Asset Tracker, Corporate Portal, dynamic RBAC with Redis); engineering mobile security guard patrol application (React Native & Expo) with offline-first SQLite database and automated background sync.',
        },
        {
          title: 'DevOps CI/CD Automation & Data Team Support',
          desc: 'Automating Jenkins CI/CD build and release pipelines to IIS/Windows Server; handling regular backup routines; collaborating with Data Analysis team to optimize SQL extraction queries for Power BI reporting.',
        },
      ],
    },
    {
      role: 'Software Developer (.NET Backend & Frontend)',
      company: 'Sunshine Software & ALTA Software',
      period: '07/2023 - 04/2025',
      tags: ['.NET 6/8', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'Angular', 'React.js', 'PostgreSQL', 'SQL Server', 'Clean Architecture', 'RESTful API', 'Redis Caching', 'Jira / Scrum'],
      desc: 'Consolidated end-to-end software development experience: spanning high-throughput backend architecture (.NET 6/8, Clean Architecture) to modern responsive frontend engineering (Angular, React.js).',
      highlights: [
        {
          title: 'Backend Engineering Specialization (Sunshine Software · Dotnet Developer)',
          desc: 'Designed and developed RESTful APIs adopting modular Clean Architecture with Entity Framework Core and PostgreSQL / SQL Server.',
        },
        {
          title: 'Projects SALE SAAS & KIDYSCHOOL',
          desc: 'Engineered sales features, profile management, daily scheduling modules, and complex RBAC authorization matrices with secure parent-school communication APIs.',
        },
        {
          title: 'Project ESMARTV6 (.NET 8 Migration)',
          desc: 'Executed core system migration from V5 to .NET 8, significantly improving throughput; optimized RESTful APIs for complex accounting logic, payment tracking, and automated billing workflows.',
        },
        {
          title: 'Frontend Development & Optimization (ALTA Software · Intern Frontend Developer)',
          desc: 'Utilized JavaScript, TypeScript, HTML5, CSS3, React.js / Angular; analyzed client business requirements; proactively debugged frontend issues and optimized client performance in an Agile/Scrum environment via Jira.',
        },
      ],
    },
  ],

  // Contact Component
  contact_contact: 'Contact',
  contact_titleContact: 'Get in touch to discuss collaboration and architecture opportunities',
  contact_bio: 'Ready to connect and discuss distributed system architecture projects, DevOps/Cloud infrastructure optimization, or Backend & IT System career opportunities.',
  contact_thanks: 'Thank you! Your message has been received. I will respond as soon as possible!',
  contact_namePlaceholder: 'John Doe',
  contact_messagePlaceholder: 'Share details about the project or opportunity...',
  contact_email: 'levantuan.work@gmail.com',
  contact_nameContact: 'Your name',
  contact_emailContact: 'Email address',
  contact_messageContact: 'Message content',
  contact_sendContact: 'Send message now',

  // Footer
  footer: '© 2026 Le Van Tuan · dev·archive. All rights reserved. Technical Blueprint Tone 07.',

  // Skills Page — Sections 01-06 (Systems -> Grand Convergence)
  skills_page: {
    replay_label: 'Replay command',
    systems: {
      title: 'Server Systems Administration & Enterprise Operations',
      group1_title: '01. OPERATING SYSTEMS & IDENTITY',
      group2_title: '02. VIRTUALIZATION & DISASTER RECOVERY',
      group3_title: '03. MONITORING, AUTOMATION & HARDWARE',
    },
    networking: {
      title: 'Enterprise Network Infrastructure & Network Security',
      group1_title: '01. MULTI-VENDOR NETWORK HARDWARE',
      group2_title: '02. ROUTING & SWITCHING',
      group3_title: '03. PERIMETER SECURITY & DEFENSE',
    },
    cloud_devops: {
      title: 'Cloud Operations, DevOps & System Automation',
      group1_title: '01. CLOUD PLATFORM & CONTAINERS',
      group2_title: '02. AUTOMATED CI/CD PIPELINES',
      group3_title: '03. INFRASTRUCTURE & OPERATIONS MONITORING',
    },
    backend: {
      title: 'Backend Development & Distributed Systems with ASP.NET Core',
      group1_title: '01. FRAMEWORK & ARCHITECTURE',
      group2_title: '02. STORAGE, CACHE & MESSAGE QUEUE',
      group3_title: '03. SECURITY, REAL-TIME & TESTING',
    },
  },
};

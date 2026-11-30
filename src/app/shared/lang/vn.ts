export const UIResourceVN = {
  // My Story Section
  my_story: {
    kicker: 'HÀNH TRÌNH & ĐỊNH HƯỚNG PHÁT TRIỂN',
    title: 'Câu Chuyện Của Tôi',
    subtitle: 'Hành trình từ những dòng code đầu tiên đến tư duy hệ sinh thái toàn diện...',
    stages: [
      {
        step: '01 // FOUNDATION',
        badge: 'NỀN MÓNG',
        title: 'Bắt đầu từ Software Development',
        desc: 'Hành trình công nghệ của tôi khởi đầu từ những dòng code phần mềm — nơi ý tưởng được chuyển hóa thành các hệ thống web thực tế. Thay vì chỉ viết code cho chạy, tôi luôn bị cuốn hút bởi việc bóc tách bài toán nghiệp vụ và giải quyết chúng bằng những giải pháp phần mềm mạch lạc, tin cậy.',
        tags: ['.NET Backend', 'Frontend', 'Database']
      },
      {
        step: '02 // ENGINEERING',
        badge: 'CHIỀU SÂU KỸ THUẬT',
        title: 'Đi sâu vào Backend & System Architecture',
        desc: 'Càng dấn thân, tôi nhận ra việc tạo nên một tính năng chỉ là bề nổi của tảng băng chìm. Tôi bị thôi thúc phải hiểu tận cùng cách một hệ thống thực sự vận hành phía sau: từ thiết kế REST API chuẩn mực, kiến trúc Clean Architecture tách bạch, đến tối ưu Database, bảo mật phân quyền và luồng xử lý nghiệp vụ phức tạp.',
        tags: ['C# / .NET', 'PostgreSQL / SQL Server', 'Clean Architecture']
      },
      {
        step: '03 // INFRASTRUCTURE',
        badge: 'BƯỚC NGOẶT 2025',
        title: 'Từ Software đến System Infrastructure',
        desc: 'Năm 2025 đánh dấu bước chuyển mình lớn trong tư duy làm nghề: tôi chủ động bước ra khỏi tầng ứng dụng để làm chủ hạ tầng vận hành bên dưới. Trực tiếp đắm mình vào thế giới Server, Network, Ảo hóa VMware/Hyper-V, Active Directory và hệ thống giám sát Zabbix/DevOps, tôi thấu suốt toàn diện một hệ thống từ nền móng hạ tầng đến môi trường production thực chiến.',
        tags: ['VMware / Hyper-V', 'Network', 'AD / GPO', 'Zabbix / Grafana']
      },
      {
        step: '04 // INTEGRATION',
        badge: 'GIAO THOA TOÀN DIỆN',
        title: 'Kết nối Software · Infrastructure · Hardware · AI',
        desc: 'Hiện tại là điểm giao thoa của mọi nền tảng tôi tích lũy: kết nối thông suốt từ Backend, Hạ tầng, CI/CD đến Tích hợp phần cứng thiết bị (Hardware Integration), đồng thời khai phóng sức mạnh của AI và automation để nâng tầm tốc độ cũng như chất lượng kỹ thuật — kiến tạo những giải pháp end-to-end hoàn chỉnh.',
        tags: ['DevOps', 'Hardware Integration', 'AI Engineering', 'Automation']
      }
    ],
    schematic_title: '// KIẾN TRÚC TOÀN DIỆN :: SOFTWARE · INFRASTRUCTURE · HARDWARE · AI',
    schematic_spec: 'SYS-SPEC #2025-PROD',
  },

  // Career Roadmap
  roadmap: {
    kicker: 'CAREER PROGRESSION ROADMAP',
    title: 'Định Hướng Tương Lai',
    current_badge: '● CẤP ĐỘ HIỆN TẠI (SYSTEM & DEVOPS)',
    certs_label: 'CHỨNG CHỈ BẢO CHỨNG / CREDENTIALS:',
    levels: [
      {
        level: '01',
        title: 'Fresher IT Graduate, Workplace Admin & Fresher .NET / Angular',
        badge: 'HỌC VIỆC & 1 NĂM DEV NỀN TẢNG',
        status: 'completed',
        skills: [
          'Lập trình nền tảng C# / .NET & Angular',
          'Sửa chữa phần cứng PC/Server & Mạng LAN',
          'Microsoft 365 (Entra ID, Exchange Online)',
          'Khắc phục sự cố thiết bị đầu cuối & Hỗ trợ kỹ thuật',
          'Tìm hiểu Data Analysis cơ bản (Excel, SQL, Python)'
        ],
        desc: 'Giai đoạn học hỏi và tích lũy kiến thức cơ sở: nắm vững kiến trúc phần cứng máy tính, quy trình hỗ trợ người dùng, quản trị Microsoft 365 cùng 1 năm kinh nghiệm nền tảng phát triển ứng dụng với C# .NET & Angular.',
      },
      {
        level: '02',
        title: 'Network & System Administrator',
        badge: 'HỌC & THỰC HÀNH HẠ TẦNG',
        status: 'completed',
        certs: ['Cisco CCNA', 'Cisco CCNP', 'Linux LPIC-1', 'Linux LPIC-2', 'Windows MCSA'],
        skills: ['Cisco Routing & Switching (VLAN, OSPF, BGP)', 'Linux Administration (RHEL/Ubuntu/CentOS)', 'Windows Server & Active Directory', 'Vẽ sơ đồ mạng & tài liệu hóa kiến trúc'],
        desc: 'Giai đoạn học và thực hành chuyên sâu hạ tầng mạng & hệ điều hành: cấu hình thiết bị mạng Cisco, quản trị máy chủ Linux/Windows và tài liệu hóa sơ đồ mạng.',
      },
      {
        level: '03',
        title: 'Cloud & DevOps Automation Engineer',
        badge: 'HỌC & THỰC HÀNH DEVOPS',
        status: 'completed',
        certs: ['Microsoft Azure AZ-104'],
        skills: ['Microsoft Azure Cloud Services', 'Docker Containerization', 'Kubernetes (K8s) Orchestration', 'CI/CD Pipelines với Jenkins', 'Giám sát Grafana & Prometheus', 'Local LLM Ollama & DeepSeek', 'Rasa Framework (Training Chatbot AI)'],
        desc: 'Giai đoạn học và thực hành đám mây & tự động hóa: làm quen môi trường Azure Cloud, đóng gói container Docker, dàn trận Kubernetes và triển khai CI/CD Jenkins.',
      },
      {
        level: '04',
        title: 'IT Systems, DevOps & Chuyển Đổi Số (Digital Transformation)',
        badge: 'HIỆN TẠI · SYSTEM & CHUYỂN ĐỔI SỐ',
        status: 'current',
        skills: [
          'Chuyển đổi số doanh nghiệp, tự động hóa quy trình & tích hợp hệ thống (Digital Transformation)',
          'Quản trị VM Server, Active Directory (OU/GPO) & Xử lý mạng Layer 2',
          'Tích hợp thiết bị EAC, Face ID, Vân tay qua DLL & SDK bằng C# .NET',
          'Hạ tầng giám sát Zabbix, quản lý tài sản GLPI & Agent Services',
          'Lập trình Background Jobs, cân bằng tải & kết nối Database',
          'Phân tích logs thiết bị EAC, viễn trắc Grafana & Tự động hoá với AI',
          'Vận Hành & Nghiên Cứu Hệ Thống ERP/MES — Phân Tích Dữ Liệu Sản Xuất',
          'Ảo Hóa Proxmox/VMware, Sao Lưu Veeam Backup & Remote Ops RustDesk/MeshCentral'
        ],
        desc: 'Trọng tâm thực chiến hiện tại chuyên sâu về IT System, DevOps, Mạng & Chuyển đổi số doanh nghiệp: thúc đẩy số hóa quy trình vận hành; làm chủ cụm VM Server, Active Directory OU, mạng Layer 2, giám sát Zabbix/GLPI; sử dụng C# .NET làm cầu nối tích hợp DLL/SDK thiết bị EAC & Face ID chấm công, xử lý cân bằng tải dữ liệu, lập trình Background Jobs và phân tích logs viễn trắc với Grafana & Claude AI.',
      },
      {
        level: '05',
        title: 'Senior System Operations & Infrastructure Lead',
        badge: 'MỐC SENIOR TIẾP THEO',
        status: 'target',
        skills: ['Quản lý & Vận hành hệ thống Datacenter 24/7', 'Chỉ huy ứng phó sự cố (Incident Commander)', 'Đảm bảo SLA/SLO & Tối ưu hiệu năng hạ tầng', 'Bảo mật hệ thống & DevSecOps Production', 'Điều phối & Lãnh đạo đội ngũ kỹ thuật (Team Lead)'],
        desc: 'Mốc phát triển tiếp theo: chịu trách nhiệm quản lý, vận hành và duy trì tính liên tục của hệ thống sản xuất đa máy chủ, đảm bảo SLA 99.99% và dẫn dắt đội ngũ kỹ thuật.',
      },
      {
        level: '06',
        title: 'Solution Architect',
        badge: 'ĐÍCH ĐẾN DÀI HẠN · ARCHITECT',
        status: 'target',
        skills: ['Kiến trúc tổng thể High Availability & HA/DR', 'Enterprise Multi-Region Cloud & Hybrid Cloud', 'Tối ưu hóa chi phí (FinOps) & Zero-Trust Security', 'Kết nối toàn diện Network - DevOps - Software - Business'],
        desc: 'Đích đến kiến trúc tối cao: hoạch định chiến lược công nghệ tổng thể cấp doanh nghiệp, thiết kế giải pháp phân tán chịu tải cao và liên kết thông suốt từ hạ tầng mạng đến bài toán kinh doanh.',
      },
    ],
  },

  // Observability Widget (Grafana Style)
  observability: {
    kicker: 'HỆ THỐNG GIÁM SÁT THỜI GIAN THỰC (GRAFANA METRICS)',
    uptime_label: 'HỆ THỐNG SẴN SÀNG (UPTIME)',
    uptime_val: '99.98%',
    latency_label: 'ĐỘ TRỄ P95 LATENCY',
    latency_val: '124ms',
    reqs_label: 'LƯU LƯỢNG TRUY VẤN',
    reqs_val: '3.2k req/s',
    exp_label: 'TỔNG KINH NGHIỆM THỰC TẾ',
    exp_val: '2Y INFRA + 1Y DEV',
  },

  // Tech Matrix / Skills Component
  tech_skill: 'Ma Trận Năng Lực Kỹ Thuật (4 Tầng)',
  tech_skill_desc: 'Bao quát toàn diện chuỗi công nghệ từ hạ tầng máy chủ, mạng doanh nghiệp, đám mây DevOps đến kiến trúc backend phân tán.',

  // Credential Vault
  credentials_title: 'Kho Chứng Chỉ Quốc Tế (Credential Vault)',
  credentials_desc: 'Toàn bộ các kỹ năng cốt lõi đều được kiểm chứng độc lập qua các chứng chỉ kỹ thuật quốc tế danh giá.',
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
  experience_experience: 'Kinh Nghiệm Thực Chiến',
  experience_list: [
    {
      role: 'IT Systems, DevOps & Hardware Integration Engineer (IT Staff)',
      company: 'Elite Long Thành',
      period: '06/2025 - Hiện tại',
      tags: [
        'IT Systems & Network',
        'VM Server & Layer 2',
        'Active Directory (OU/GPO)',
        'C# .NET SDK & DLL',
        'EAC, Face ID & Vân Tay',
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
      desc: 'Đảm nhiệm toàn diện vai trò IT Systems, DevOps & Mạng tương tự Level 04: quản trị cụm máy chủ ảo VM Server, phân cấp Active Directory OU/GPO, cấu hình mạng Layer 2, giám sát Zabbix/GLPI; lập trình C# .NET tích hợp DLL/SDK phần cứng thiết bị EAC & Face ID chấm công, xử lý cân bằng tải Database, Background Jobs và phân tích logs viễn trắc Grafana với Claude AI.',
      highlights: [
        {
          title: 'Quản trị Hệ thống Máy chủ & Mạng Layer 2 (System & Network Infrastructure)',
          desc: 'Quản trị cụm máy chủ ảo VM Server (VMware/Hyper-V), thiết lập phân quyền Active Directory OU & GPO; cấu hình và xử lý mạng Layer 2 (VLAN, Trunking, Switching), đảm bảo toàn bộ hệ thống vận hành liên tục 24/7.',
        },
        {
          title: 'Tích hợp phần cứng EAC, Face ID & Chấm công (Hardware Integration via C# .NET)',
          desc: 'Lập trình C# .NET giao tiếp qua DLL và SDK thiết bị phần cứng kiểm soát ra vào (EAC), nhận diện khuôn mặt Face ID và máy chấm công vân tay; xử lý cân bằng tải Database (PostgreSQL/SQL Server) và phát triển Background Jobs đồng bộ dữ liệu thời gian thực.',
        },
        {
          title: 'Giám sát viễn trắc, Quản lý tài sản & AI (Zabbix, GLPI, Grafana & Claude AI)',
          desc: 'Vận hành hệ thống giám sát Zabbix cho Server/Network, phần mềm quản lý tài sản phần cứng & ticketing GLPI; thu thập và phân tích dữ liệu logs thiết bị EAC, xây dựng Dashboard Grafana viễn trắc kết hợp kịch bản tự động hóa bằng Claude AI.',
        },
        {
          title: 'Hệ thống phần mềm nội bộ & Ứng dụng tuần tra di động (Internal Software & Mobile Patrol)',
          desc: 'Xây dựng các hệ thống nội bộ công ty (Quản lý tài sản/thiết bị IT, Cổng thông tin & ticket hỗ trợ tập trung, phân quyền động RBAC với Redis); phát triển ứng dụng di động tuần tra an ninh (React Native & Expo) hỗ trợ lưu trữ SQLite offline-first và tự động đồng bộ ngầm.',
        },
        {
          title: 'Vận hành DevOps CI/CD & Hỗ trợ kỹ thuật dữ liệu (DevOps & Data Team Support)',
          desc: 'Thiết lập pipeline CI/CD tự động hoá với Jenkins deploy lên IIS/Windows Server; sao lưu dữ liệu định kỳ; hỗ trợ đội ngũ Data Analysis điều chỉnh câu truy vấn SQL trích xuất dữ liệu và đối soát nguồn dữ liệu phục vụ báo cáo Power BI.',
        },
      ],
    },
    {
      role: 'Software Developer (.NET Backend & Frontend)',
      company: 'Sunshine Software & ALTA Software',
      period: '07/2023 - 04/2025',
      tags: ['.NET 6/8', 'C#', 'ASP.NET Core', 'Entity Framework Core', 'Angular', 'React.js', 'PostgreSQL', 'SQL Server', 'Clean Architecture', 'RESTful API', 'Redis Caching', 'Jira / Scrum'],
      desc: 'Hợp nhất kinh nghiệm thực chiến chuyên sâu phát triển phần mềm: từ lập trình Backend phân tán chịu tải cao (.NET 6/8, Clean Architecture) đến xây dựng giao diện người dùng hiện đại (Angular, React.js).',
      highlights: [
        {
          title: 'Phát triển Backend chuyên sâu (Sunshine Software · Dotnet Developer)',
          desc: 'Thiết kế và phát triển RESTful API với .NET 6/8 & Entity Framework Core trên PostgreSQL / SQL Server theo kiến trúc Clean Architecture mô-đun hoá.',
        },
        {
          title: 'Dự án SALE SAAS & KIDYSCHOOL',
          desc: 'Xây dựng tính năng quản lý bán hàng, lịch biểu, hệ thống phân quyền phức tạp và bảo mật giao tiếp dữ liệu giữa phụ huynh và nhà trường.',
        },
        {
          title: 'Dự án ESMARTV6 (Di chuyển hệ sinh thái lên .NET 8)',
          desc: 'Chủ trì di chuyển hệ thống lõi từ V5 lên .NET 8, nâng cao hiệu năng và tính bảo trì; tối ưu hoá API xử lý logic kế toán phức tạp, thanh toán và tự động xuất hóa đơn.',
        },
        {
          title: 'Phát triển Frontend & Tối ưu hoá UI/UX (ALTA Software · Intern Frontend Developer)',
          desc: 'Sử dụng JavaScript, TypeScript, HTML5, CSS3, React.js / Angular; phân tích yêu cầu nghiệp vụ thực tế; chủ động rà soát, sửa lỗi và tối ưu hoá hiệu năng giao diện mượt mà theo chuẩn Agile/Scrum qua Jira.',
        },
      ],
    },
  ],

  // Contact Component
  contact_contact: 'Liên Hệ',
  contact_titleContact: 'Kết nối để thảo luận cơ hội hợp tác và kiến trúc hệ thống',
  contact_bio: 'Sẵn sàng kết nối để thảo luận về các dự án kiến trúc hệ thống phân tán, tối ưu hóa hạ tầng DevOps/Cloud, hoặc cơ hội việc làm Backend & IT System.',
  contact_thanks: 'Cảm ơn bạn! Tin nhắn đã được ghi nhận vào hệ thống. Tôi sẽ phản hồi sớm nhất!',
  contact_namePlaceholder: 'Lê Văn A',
  contact_messagePlaceholder: 'Nội dung trao đổi về dự án hoặc tuyển dụng...',
  contact_email: 'levantuan.work@gmail.com',
  contact_nameContact: 'Họ và tên',
  contact_emailContact: 'Email',
  contact_messageContact: 'Nội dung tin nhắn',
  contact_sendContact: 'Gửi tin nhắn ngay',

  // Footer
  footer: '© 2026 Lê Văn Tuấn · dev·archive. Tất cả các quyền được bảo lưu. Technical Blueprint Tone 07.',

  // Skills Page — Sections 01-06 (Systems -> Grand Convergence)
  skills_page: {
    replay_label: 'Gõ lại lệnh',
    systems: {
      title: 'Quản Trị Hệ Thống Máy Chủ & Vận Hành Doanh Nghiệp',
      group1_title: '01. HỆ ĐIỀU HÀNH & ĐỊNH DANH',
      group2_title: '02. ẢO HÓA & SAO LƯU DỰ PHÒNG',
      group3_title: '03. GIÁM SÁT, AUTOMATION & PHẦN CỨNG',
    },
    networking: {
      title: 'Hạ Tầng Mạng Doanh Nghiệp & Network Security',
      group1_title: '01. THIẾT BỊ MẠNG ĐA NỀN TẢNG',
      group2_title: '02. ĐỊNH TUYẾN & CHUYỂN MẠCH',
      group3_title: '03. AN NINH BIÊN & BẢO MẬT',
    },
    cloud_devops: {
      title: 'Vận Hành Cloud, DevOps & Tự Động Hóa Hệ Thống',
      group1_title: '01. NỀN TẢNG CLOUD & CONTAINER',
      group2_title: '02. ĐƯỜNG ỐNG TỰ ĐỘNG HÓA CI/CD',
      group3_title: '03. HẠ TẦNG & GIÁM SÁT VẬN HÀNH',
    },
    backend: {
      title: 'Phát Triển Backend & Distributed Systems với ASP.NET Core',
      group1_title: '01. FRAMEWORK & KIẾN TRÚC',
      group2_title: '02. LƯU TRỮ, CACHE & MESSAGE QUEUE',
      group3_title: '03. BẢO MẬT, THỜI GIAN THỰC & KIỂM THỬ',
    },
  },
};


export interface AiLogMessage {
  sender: string;
  senderRole: string;
  badgeColor: string;
  text: string;
  codeSnippet?: string;
}

export interface AiStepDetail {
  step: number;
  title: string;
  shortName: string;
  leadAi: string;
  role: string;
  statusBadge: string;
  statusColor: string;
  description: string;
  logs: AiLogMessage[];
}

export interface ConvergenceMetric {
  label: string;
  value: string;
  sub: string;
}

export interface ConvergenceSynergy {
  partnerDomain: string;
  partnerNum: string;
  title: string;
  description: string;
  protocol: string;
}

export interface ConvergenceDomain {
  id: '01' | '02' | '03' | '04' | 'ai';
  num: string;
  title: string;
  shortTitle: string;
  categoryBadge: string;
  accentColor: string;
  headline: string;
  coreSkills: string[];
  operationalRole: string;
  metrics: ConvergenceMetric[];
  synergies: ConvergenceSynergy[];
  aiSupercharge: string;
}

export interface ScenarioStep {
  domainNum: string;
  domainName: string;
  badgeColor: string;
  action: string;
  telemetry: string;
  status: string;
}

export interface ConvergenceScenario {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeColor: string;
  description: string;
  totalTime: string;
  steps: ScenarioStep[];
}

export const AI_ORCHESTRATOR_STEPS: AiStepDetail[] = [
  {
    step: 1,
    title: '01. DISCOVER & REQUIREMENT ANALYSIS',
    shortName: 'DISCOVER',
    leadAi: 'Researcher Agent (Gemini 2.0 & ChatGPT)',
    role: 'Context Research & Scope Boundary',
    statusBadge: 'SRS VERIFIED',
    statusColor: '#38BDF8',
    description:
      'Research business requirements, search 1M+ tokens of RFC documentation, audit the current codebase, define feature boundaries, and verify technical dependencies.',
    logs: [
      {
        sender: 'Researcher Subagent',
        senderRole: 'Requirement Engineering',
        badgeColor: '#38BDF8',
        text: 'Problem received: Upgrade the payment and order-processing flow to sustain 10,000 req/s of uninterrupted distributed load.',
      },
      {
        sender: 'Gemini 2.0 (Context Engine)',
        senderRole: 'Deep Codebase & RFC Scan',
        badgeColor: '#F59E0B',
        text: 'Scanned 120 pages of RFC documentation, the legacy database schema, and JWT auth specs: confirmed microservice boundaries and the authorization mechanism.',
      },
      {
        sender: 'Filesystem MCP',
        senderRole: 'Workspace Inspection',
        badgeColor: '#7ED957',
        text: 'Completed extraction of the existing project structure. Handed off the context pack to the Architect Agent.',
      },
    ],
  },
  {
    step: 2,
    title: '02. ARCHITECT & SYSTEM BLUEPRINTING',
    shortName: 'ARCHITECT',
    leadAi: 'Claude 3.7 (Thinking) & ChatGPT',
    role: 'Lead System Architect',
    statusBadge: 'BLUEPRINT SIGNED',
    statusColor: '#7ED957',
    description:
      'Design a distributed Clean Architecture with CQRS & MediatR, structure the RabbitMQ Topic Exchange, model PostgreSQL + Redis data, and size the Azure AKS infrastructure.',
    logs: [
      {
        sender: 'Claude (Lead Architect)',
        senderRole: 'Distributed System Design',
        badgeColor: '#7ED957',
        text: 'Established the blueprint: Ingress Nginx (TLS 1.3) -> ASP.NET Core 8 Web API -> RabbitMQ Topic Exchange -> Worker Consumers -> PostgreSQL ACID + Redis Cache.',
      },
      {
        sender: 'ChatGPT (Adversarial Critic)',
        senderRole: 'Risk & Edge-Case Review',
        badgeColor: '#38BDF8',
        text: 'Critique: Flagged a duplicate-order risk during network instability between the message bus and the database. Requested adding the Outbox Pattern.',
      },
      {
        sender: 'Claude (Lead Architect)',
        senderRole: 'Self-Correction & Prompts',
        badgeColor: '#7ED957',
        text: 'Self-correction complete: integrated Transactional Outbox & Idempotent Consumer into the system directive. Generated system prompts for the Coder.',
      },
    ],
  },
  {
    step: 3,
    title: '03. IMPLEMENTATION & CODE SYNTHESIS',
    shortName: 'IMPLEMENT',
    leadAi: 'Claude Code CLI & Coding Subagents',
    role: 'Hands-on Synthesizer (MCP Enabled)',
    statusBadge: 'CODE SYNTHESIZED',
    statusColor: '#F59E0B',
    description:
      'Claude Code connects MCP tools (Git, Database, Filesystem, Terminal) to create a feature branch, generate C# .NET 8 source code, and configure Entity Framework and Kubernetes YAML.',
    logs: [
      {
        sender: 'Claude Code CLI',
        senderRole: 'MCP Git Tool',
        badgeColor: '#F59E0B',
        text: 'Executed command: git checkout -b feature/event-driven-orders',
      },
      {
        sender: 'Claude Code CLI',
        senderRole: 'Code Generation',
        badgeColor: '#F59E0B',
        text: 'Generated complete source: CreateOrderCommandHandler.cs (CQRS + MediatR + FluentValidation + Redis Cache).',
        codeSnippet: 'public async Task<OrderResponse> Handle(CreateOrderCommand cmd, CancellationToken ct) { ... }',
      },
      {
        sender: 'Claude Code CLI',
        senderRole: 'Infrastructure as Code',
        badgeColor: '#F59E0B',
        text: 'Initialized k8s-deployment.yaml and Helm values configuring CPU limits 500m, memory 1Gi on Azure AKS.',
      },
    ],
  },
  {
    step: 4,
    title: '04. VERIFY, TESTING & QA FAIL LOOP',
    shortName: 'VERIFY',
    leadAi: 'Reviewer Agent & QA Subagent',
    role: 'Automated Testing & Self-Healing',
    statusBadge: '16/16 TESTS PASSED',
    statusColor: '#A855F7',
    description:
      'Run comprehensive testing: Unit Tests (xUnit), Integration Tests (TestContainers), API endpoint tests, and E2E browser tests (Playwright). On failure, bugs are automatically routed back to the Coder for an immediate fix.',
    logs: [
      {
        sender: 'Reviewer Subagent',
        senderRole: 'Code Style & Linter Audit',
        badgeColor: '#A855F7',
        text: 'Verified Clean Architecture compliance: 0 linter warnings, correctly layered Domain/Application/Infrastructure.',
      },
      {
        sender: 'QA Testing Subagent',
        senderRole: 'xUnit Test Runner',
        badgeColor: '#A855F7',
        text: 'Ran command: dotnet test --filter Category=UnitAndIntegration (16/16 tests PASSED — 1.84s).',
      },
      {
        sender: 'QA Testing Subagent',
        senderRole: 'End-to-End Playwright Verification',
        badgeColor: '#7ED957',
        text: 'Playwright browser test: order placement, inventory deduction, and SignalR WebSocket event broadcast all succeeded 100%. QA loop complete!',
      },
    ],
  },
  {
    step: 5,
    title: '05. BUILD & CONTAINER REGISTRY CI/CD',
    shortName: 'BUILD',
    leadAi: 'Release Agent & Jenkins Pipeline',
    role: 'Automated CI/CD Packaging',
    statusBadge: 'IMAGE PUSHED ACR',
    statusColor: '#38BDF8',
    description:
      'A git push triggers the Jenkins CI webhook: compiles the source code, runs automated tests, builds a size-optimized multi-stage Docker image, and pushes it to Azure Container Registry.',
    logs: [
      {
        sender: 'Jenkins CI Engine',
        senderRole: 'Pipeline Trigger',
        badgeColor: '#38BDF8',
        text: 'Webhook received: commit #b84f29a. Starting pipeline #142 (Stage: Checkout -> Compile -> Test -> Docker Build).',
      },
      {
        sender: 'Docker Buildx Engine',
        senderRole: 'Multi-stage Container Build',
        badgeColor: '#38BDF8',
        text: 'Container build complete: Alpine .NET 8 runtime base image, optimized to 114MB.',
      },
      {
        sender: 'Azure Container Registry',
        senderRole: 'Artifact Verification',
        badgeColor: '#7ED957',
        text: 'Pushed image: registry.azurecr.io/orders-api:v1.4.2 (Digest SHA256: 8f9b4a... verified).',
      },
    ],
  },
  {
    step: 6,
    title: '06. SECURITY, SAST & DEVSECOPS SCAN',
    shortName: 'SECURITY',
    leadAi: 'DevSecOps Security Agent',
    role: 'Vulnerability & Policy Enforcement',
    statusBadge: '0 VULNERABILITIES',
    statusColor: '#22C55E',
    description:
      'Multi-layer security checks: static SAST source scanning (SonarQube), Trivy dependency vulnerability scanning, Gitleaks secret-leak scanning, and OWASP Top 10 compliance verification.',
    logs: [
      {
        sender: 'SonarQube SAST Scanner',
        senderRole: 'Static Code Analysis',
        badgeColor: '#22C55E',
        text: 'Scanned 42 source files: 0 Security Hotspots, 0 Code Smells, Quality Gate status: PASSED (Grade A).',
      },
      {
        sender: 'Trivy Container Scanner',
        senderRole: 'CVE Vulnerability Scan',
        badgeColor: '#22C55E',
        text: 'Scanned image registry.azurecr.io/orders-api:v1.4.2: 0 Critical, 0 High vulnerabilities.',
      },
      {
        sender: 'Gitleaks Secret Scanner',
        senderRole: 'Secret & Key Audit',
        badgeColor: '#7ED957',
        text: 'Secret-leak detection scan: 0 API keys, 0 JWT tokens found in commit history. DevSecOps standard achieved!',
      },
    ],
  },
  {
    step: 7,
    title: '07. DEPLOY, AKS ROLLOUT & NETWORK CONFIG',
    shortName: 'DEPLOY',
    leadAi: 'Deployment Orchestrator',
    role: 'Zero-Downtime Infrastructure Rollout',
    statusBadge: '3/3 PODS READY',
    statusColor: '#7ED957',
    description:
      'Deploy to Staging for smoke testing, trigger an uninterrupted rolling update on the Azure AKS cluster, and automatically configure Cisco Core Switch VLAN 10 and FortiGate firewall rules.',
    logs: [
      {
        sender: 'Helm Deployment Agent',
        senderRole: 'Kubernetes Rolling Update',
        badgeColor: '#7ED957',
        text: 'Helm upgrade --install orders-api ./chart: 3/3 Pods Running, Readiness Probes OK, Zero Downtime.',
      },
      {
        sender: 'Cisco Network Controller',
        senderRole: 'L3 Switch Trunk Config',
        badgeColor: '#F59E0B',
        text: 'Automatically configured Core Switch Gi1/0/12 tagged VLAN 10 (Datacenter subnet 192.168.10.0/24). Link UP/UP.',
      },
      {
        sender: 'FortiGate Security Gateway',
        senderRole: 'Firewall Policy Routing',
        badgeColor: '#38BDF8',
        text: 'Activated UTM ingress rule: TLS 1.3 inspection, anti-DDoS rate limiting at 10k req/s.',
      },
    ],
  },
  {
    step: 8,
    title: '08. OPERATE, OBSERVABILITY & SELF-HEALING',
    shortName: 'OPERATE',
    leadAi: 'AI-Ops Telemetry & SRE Auto-Healer',
    role: 'Observability & Autonomous Recovery',
    statusBadge: '99.99% HEALTHY',
    statusColor: '#22C55E',
    description:
      'Monitor Prometheus/Grafana NOC, Zabbix SNMP, and analyze anomalous logs. Upon detecting an incident, AI automatically diagnoses it, triggers the Self-Healing Loop, and restores the system to 100%.',
    logs: [
      {
        sender: 'Prometheus & Grafana NOC',
        senderRole: 'Real-time Metrics Observability',
        badgeColor: '#22C55E',
        text: 'Monitoring the production system: throughput 6,420 req/s, P99 latency 12.4ms, CPU 42%, memory 61%.',
      },
      {
        sender: 'SRE Incident Detection',
        senderRole: 'Anomaly Alerting',
        badgeColor: '#F59E0B',
        text: '[Incident simulation]: Detected a micro-spike on Pod #2 due to elevated cache memory usage.',
      },
      {
        sender: 'AI Auto-Healer Agent',
        senderRole: 'Autonomous Self-Healing Loop',
        badgeColor: '#7ED957',
        text: 'Self-healing triggered: automatically scaled +1 pod and evicted stale Redis cache keys. System fully recovered in 4 seconds!',
      },
    ],
  },
];

export const CONVERGENCE_DOMAINS: ConvergenceDomain[] = [
  {
    id: '01',
    num: '01',
    title: 'Systems & Server Infrastructure',
    shortTitle: 'SYSTEMS / SERVERS',
    categoryBadge: 'CORE FOUNDATION',
    accentColor: '#7ED957',
    headline: 'Physical server infrastructure, enterprise virtualization, identity access management, and comprehensive data backup.',
    coreSkills: [
      'Windows Server & Linux (Ubuntu/RHEL)',
      'Active Directory & Microsoft Entra ID',
      'VMware ESXi, Hyper-V & Proxmox VE Clustering',
      'Veeam Backup & Disaster Recovery',
      'RustDesk & MeshCentral Remote Support',
      'Zabbix & Grafana Telemetry',
    ],
    operationalRole:
      'Ensures 99.98% availability across physical and virtualized servers, holds full control over Identity & Access Management, and administers compute resources and secure enterprise data storage.',
    metrics: [
      { label: 'UPTIME SLA', value: '99.98%', sub: 'High Availability Cluster' },
      { label: 'RPO / RTO', value: '< 15m / 1h', sub: 'Veeam Disaster Recovery' },
      { label: 'IDENTITY OBJECTS', value: '1,500+ Users', sub: 'Entra ID & AD DS Sync' },
    ],
    synergies: [
      {
        partnerNum: '02',
        partnerDomain: 'ENTERPRISE NETWORK',
        title: 'NIC Teaming & LACP VLAN Trunks',
        description:
          'Bonds dual 10GbE SFP+ interfaces to the Cisco Core Switch using the IEEE 802.3ad LACP protocol, isolating Management, vMotion, and SAN iSCSI traffic.',
        protocol: 'LACP 802.3ad / iSCSI',
      },
      {
        partnerNum: '03',
        partnerDomain: 'CLOUD & DEVOPS',
        title: 'Hybrid Cloud Identity & Storage',
        description:
          'Syncs Active Directory to Microsoft Entra ID via Azure AD Connect, and mounts NFS/SMB storage volumes for Azure Kubernetes Service (AKS).',
        protocol: 'Entra Connect / NFSv4',
      },
      {
        partnerNum: '04',
        partnerDomain: 'BACKEND SYSTEMS',
        title: 'Bare-Metal & VM Host Runtime Tuning',
        description:
          'Tunes Linux kernel parameters (sysctl somaxconn, nofile limits) optimized for the ASP.NET Core 8 Kestrel runtime and the PostgreSQL cluster.',
        protocol: 'POSIX / Systemd cgroups',
      },
    ],
    aiSupercharge:
      'Claude Code & AI Subagents automatically analyze millions of syslog / Windows Event Viewer lines, forecast disk exhaustion 7 days in advance, and generate automated PowerShell/Bash maintenance scripts.',
  },
  {
    id: '02',
    num: '02',
    title: 'Enterprise Networking & Network Security',
    shortTitle: 'NETWORK / SECURITY',
    categoryBadge: 'ZERO-TRUST BACKBONE',
    accentColor: '#38BDF8',
    headline: 'Layered L2/L3 network infrastructure, FortiGate perimeter security, inter-branch VPN links, and micro-segmentation.',
    coreSkills: [
      'Cisco Catalyst L3 Routing & Switching',
      'FortiGate NGFW (IPS/IDS, Antivirus, WAF)',
      'UniFi Enterprise SDN APs & Controller',
      'OSPF / BGP Dynamic Routing & IPsec Site-to-Site',
      '802.1X Network Access Control & ACL Hardening',
    ],
    operationalRole:
      'Designs a bottleneck-free Core–Distribution–Access hierarchical network, controls packet flow through next-generation firewalls, isolates sensitive network segments, and defends against malicious intrusion.',
    metrics: [
      { label: 'BACKBONE CAPACITY', value: '20 Gbps', sub: 'Redundant Core Switching' },
      { label: 'FIREWALL THROUGHPUT', value: '4.5 Gbps', sub: 'Deep Packet Inspection' },
      { label: 'VPN ENCRYPTION', value: 'AES-256 GCM', sub: 'IPsec Site-to-Site Mesh' },
    ],
    synergies: [
      {
        partnerNum: '01',
        partnerDomain: 'SYSTEMS & SERVERS',
        title: 'Hardware Isolation & Secure Management',
        description:
          'Isolates VLAN 10 (Management), VLAN 20 (Production Servers), and VLAN 30 (vMotion/iSCSI) with strict ACLs, permitting SSH/RDP only through a Bastion Host.',
        protocol: '802.1Q / PBR ACL',
      },
      {
        partnerNum: '03',
        partnerDomain: 'CLOUD & DEVOPS',
        title: 'DirectCloud & IPsec Tunnel to Azure',
        description:
          'Establishes an IPsec Site-to-Site VPN from the office FortiGate to the Azure Virtual Network Gateway, letting CI/CD runners deploy securely into a private subnet.',
        protocol: 'IPsec IKEv2 / BGP',
      },
      {
        partnerNum: '04',
        partnerDomain: 'BACKEND SYSTEMS',
        title: 'Reverse Proxy, TLS 1.3 & WAF Protection',
        description:
          'Routes public traffic through the FortiGate WAF to filter OWASP Top 10 threats, rate-limit by client IP, and wrap it in TLS 1.3 before forwarding to the Backend API.',
        protocol: 'TLS 1.3 / HTTPS / WAF',
      },
    ],
    aiSupercharge:
      'The AI agent cross-checks OSPF/BGP routing tables, automatically scans for open port vulnerabilities, and verifies ACL rules stay conflict-free against Zero-Trust standards.',
  },
  {
    id: '03',
    num: '03',
    title: 'Cloud, DevOps & System Automation',
    shortTitle: 'CLOUD / DEVOPS',
    categoryBadge: 'CONTINUOUS DELIVERY ENGINE',
    accentColor: '#F59E0B',
    headline: 'Containerized Kubernetes operations, infrastructure automation, and internationally standardized CI/CD delivery pipelines.',
    coreSkills: [
      'Microsoft Azure & AKS (Azure Kubernetes Service)',
      'Docker & Multi-Stage Containerization',
      'Jenkins & GitHub Actions CI/CD Pipeline',
      'Helm Charts & Kubernetes Ingress Controllers',
      'Infrastructure as Code (Terraform / Ansible)',
    ],
    operationalRole:
      'Shortens the release cycle from weeks to minutes, standardizes an immutable build–test–scan–deploy pipeline, and automatically scales with load.',
    metrics: [
      { label: 'DEPLOY LEAD TIME', value: '< 4 Minutes', sub: 'Commit to Production' },
      { label: 'CONTAINER SCALE', value: '1 -> 30 Pods', sub: 'HPA Autoscaling < 30s' },
      { label: 'SECURITY GATING', value: '100% Passed', sub: 'Trivy & SonarQube Gate' },
    ],
    synergies: [
      {
        partnerNum: '01',
        partnerDomain: 'SYSTEMS & SERVERS',
        title: 'Hybrid Runner & Telemetry Aggregation',
        description:
          'Uses on-premise Linux as a self-hosted GitHub Actions runner, and pushes AKS cluster metrics to centralized Zabbix/Grafana via the Prometheus Node Exporter.',
        protocol: 'Prometheus / OpenMetrics',
      },
      {
        partnerNum: '02',
        partnerDomain: 'ENTERPRISE NETWORK',
        title: 'Software-Defined Network & Service Mesh',
        description:
          'Integrates Azure CNI to assign real subnet IP addresses to each pod, and configures Network Security Groups (NSG) in sync with the on-premise firewall policy.',
        protocol: 'Azure CNI / Calico',
      },
      {
        partnerNum: '04',
        partnerDomain: 'BACKEND SYSTEMS',
        title: 'Zero-Downtime Rolling Release & Outbox',
        description:
          'Packages ASP.NET Core 8 into a distroless container optimized to under 120MB, and runs Helm releases with liveness/readiness probes tied to the database health check.',
        protocol: 'Helm / OCI Image',
      },
    ],
    aiSupercharge:
      'AI Subagents review Helm YAML, automatically fix Docker build cache errors, optimize pod memory limits, and write complete Jenkins/GitHub Actions pipeline scripts.',
  },
  {
    id: '04',
    num: '04',
    title: 'Backend Systems & Distributed Architecture',
    shortTitle: 'BACKEND / CQRS',
    categoryBadge: 'TRANSACTION & LOGIC POWER',
    accentColor: '#A855F7',
    headline: 'Distributed architecture design with Clean Architecture, CQRS, Event-Driven patterns, and large-scale database administration.',
    coreSkills: [
      'ASP.NET Core 8 Web API & C# (.NET 8)',
      'Clean Architecture & CQRS Pattern (MediatR)',
      'RabbitMQ Message Broker & Event-Driven Pub/Sub',
      'PostgreSQL & SQL Server with EF Core Optimization',
      'Redis Distributed Caching & Distributed Locking',
    ],
    operationalRole:
      'Handles complex business logic, guarantees ACID data integrity, and scales horizontally to process tens of thousands of concurrent transactions without bottlenecks.',
    metrics: [
      { label: 'THROUGHPUT', value: '10,000+ RPS', sub: 'Distributed Async Flow' },
      { label: 'P99 LATENCY', value: '< 35 ms', sub: 'Redis Caching & CQRS Read' },
      { label: 'EVENT RELIABILITY', value: '99.999%', sub: 'Transactional Outbox Pattern' },
    ],
    synergies: [
      {
        partnerNum: '01',
        partnerDomain: 'SYSTEMS & SERVERS',
        title: 'Kernel Thread Tuning & DB Disk I/O',
        description:
          'Collaborates with the OS administrator to tune Linux vm.dirty_ratio and mount NVMe SSDs for PostgreSQL WAL logs, guaranteeing maximum database IOPS.',
        protocol: 'POSIX / NVMe Direct',
      },
      {
        partnerNum: '02',
        partnerDomain: 'ENTERPRISE NETWORK',
        title: 'TCP Keepalive & Encrypted Payload',
        description:
          'Optimizes TCP socket connection pooling and handles graceful degradation when the network between microservices drops packets or becomes unstable.',
        protocol: 'gRPC / HTTP/2',
      },
      {
        partnerNum: '03',
        partnerDomain: 'CLOUD & DEVOPS',
        title: 'Cloud-Native 12-Factor Compliance',
        description:
          'Fully externalizes configuration into environment variables, exports structured JSON logs for Fluentd, and exposes a /healthz endpoint for Kubernetes probes.',
        protocol: '12-Factor App / OTLP',
      },
    ],
    aiSupercharge:
      'Claude Code connects to the MCP database schema to generate the entire set of CQRS handlers, detect potential N+1 queries, and generate xUnit/E2E Playwright tests covering 90% of business logic.',
  },
  {
    id: 'ai',
    num: 'AI',
    title: 'AI Orchestrator & Autonomous Toolchain',
    shortTitle: 'AI ORCHESTRATOR',
    categoryBadge: 'FORCE MULTIPLIER (10X)',
    accentColor: '#7ED957',
    headline: 'A multi-agent AI orchestration brain connected via MCP, with deep expertise linking all 4 technical pillars.',
    coreSkills: [
      'Claude 3.7 Sonnet (Thinking & Code CLI)',
      'ChatGPT o1/o3-mini (Adversarial Critique)',
      'Gemini 2.0 (Massive Context & RFC Analyzer)',
      'Model Context Protocol (MCP) Standards',
      'Autonomous Self-Correction & Auto-Healing',
    ],
    operationalRole:
      'Chains and synchronizes all 4 technical domains: from requirement analysis, architecture design, and code generation to security scanning, automated testing, monitoring, and system self-healing.',
    metrics: [
      { label: 'SPEEDUP FACTOR', value: '3x - 5x', sub: 'End-to-End Delivery Speed' },
      { label: 'DEFECT ESCAPE', value: '< 0.5%', sub: 'Adversarial Multi-AI Gating' },
      { label: 'SELF-HEAL TIME', value: '< 90s', sub: 'Autonomous MTTR Resolution' },
    ],
    synergies: [
      {
        partnerNum: '01, 02, 03, 04',
        partnerDomain: 'ALL 4 DOMAINS',
        title: 'Full-Spectrum Technical Synchronization',
        description:
          'There is no disconnect between Backend code, Network infrastructure, Server configuration, and the Cloud pipeline — AI acts as the absolute technical glue binding them together.',
        protocol: 'MCP Protocol Bus',
      },
    ],
    aiSupercharge:
      'Transforms an engineer from a lone keyboard operator into a Technical Commander directing an elite army of AI Subagents operating 24/7.',
  },
];

export const CONVERGENCE_SCENARIOS: ConvergenceScenario[] = [
  {
    id: 'dr-self-healing',
    title: 'Service Outage & Automated Recovery (Disaster Recovery & Self-Healing)',
    subtitle: "The system's ability to respond and self-heal without manual intervention",
    badge: 'AUTONOMOUS RECOVERY',
    badgeColor: '#EF4444',
    totalTime: '< 90 Seconds',
    description:
      'Simulates a Backend pod suffering a memory leak that crashes the API overnight. Cross-discipline coordination and the AI agent trigger instant self-recovery.',
    steps: [
      { domainNum: '04', domainName: 'Backend CQRS', badgeColor: '#A855F7', action: 'OOM memory spike error on the Checkout Pod', telemetry: 'Pod /api/v1/checkout fails its liveness probe, returning HTTP 503 Service Unavailable.', status: 'CRITICAL' },
      { domainNum: '01', domainName: 'Server Telemetry', badgeColor: '#7ED957', action: 'Prometheus & Zabbix trigger Alertmanager', telemetry: 'Alertmanager fires a webhook to the Alert Dispatcher: pod crash count > 3 within 60 seconds.', status: 'TRIGGERED' },
      { domainNum: '02', domainName: 'Network Security', badgeColor: '#38BDF8', action: 'FortiGate & Ingress perform intelligent traffic failover', telemetry: "Immediately isolates the failed pod's IP and shifts 100% of payment traffic to the standby replica in Zone B.", status: 'ISOLATED' },
      { domainNum: 'AI', domainName: 'AI Orchestrator', badgeColor: '#7ED957', action: 'Claude Subagent analyzes the crash dump & logs', telemetry: 'Reads the core dump: detects an event-bus loop failing to release memory in the handler. Automatically generates a hotfix commit.', status: 'DIAGNOSED' },
      { domainNum: '03', domainName: 'Cloud / DevOps', badgeColor: '#F59E0B', action: 'Jenkins CI & rolling restart of the AKS cluster', telemetry: 'Builds the hotfix container image, runs automated tests, and performs a zero-downtime AKS rolling update.', status: 'RESOLVED' },
    ],
  },
  {
    id: 'high-concurrency-surge',
    title: 'Peak Traffic Surge (High-Load Elastic Surge)',
    subtitle: 'Real-time elastic infrastructure scaling under a 15,000 req/s load',
    badge: 'ELASTIC SCALING',
    badgeColor: '#38BDF8',
    totalTime: '< 45 Seconds',
    description:
      'A flash-sale campaign explodes traffic to 10x normal levels. The entire network, server, and microservices infrastructure automatically coordinates to scale instantly.',
    steps: [
      { domainNum: '02', domainName: 'Network Backbone', badgeColor: '#38BDF8', action: 'Cisco L3 & FortiGate absorb 15,000 req/s', telemetry: 'Bandwidth usage rises from 450Mbps to 3.2Gbps. FortiGate activates SYN flood protection & rate limiting.', status: 'PEAK INGRESS' },
      { domainNum: '04', domainName: 'Backend CQRS', badgeColor: '#A855F7', action: 'RabbitMQ Buffer & Redis Cache Boost', telemetry: 'Order-write commands are queued into RabbitMQ; the Read API serves 98.4% of requests from Redis RAM without touching the database.', status: 'BUFFERED' },
      { domainNum: '03', domainName: 'Cloud / DevOps', badgeColor: '#F59E0B', action: 'AKS Horizontal Pod Autoscaling (HPA)', telemetry: 'Kubernetes HPA scales from 4 pods to 24 pods within 35 seconds based on CPU & queue-depth metrics.', status: 'AUTOSCALED' },
      { domainNum: '01', domainName: 'Systems & Servers', badgeColor: '#7ED957', action: 'Hyper-V Dynamic Memory & I/O Tuning', telemetry: 'Dynamically allocates an extra 32GB RAM to the database server node, keeping disk I/O stable at < 2ms latency.', status: 'STABILIZED' },
      { domainNum: 'AI', domainName: 'AI Orchestrator', badgeColor: '#7ED957', action: 'Traffic Monitoring & Cost Optimization', telemetry: 'Predicts the post-flash-sale traffic drop-off point and schedules a scale-down to reduce cloud compute costs.', status: 'OPTIMIZED' },
    ],
  },
  {
    id: 'zero-trust-security',
    title: 'Comprehensive Multi-Layer Zero-Trust Security (End-to-End Zero-Trust)',
    subtitle: 'Blocking intrusion attacks from the network perimeter down to every command line',
    badge: 'ZERO-TRUST DEFENSE',
    badgeColor: '#7ED957',
    totalTime: '< 10 Seconds',
    description:
      'Protects enterprise digital assets with 4 layers of defense-in-depth, from user authentication to application segmentation.',
    steps: [
      { domainNum: '01', domainName: 'Identity & Access', badgeColor: '#7ED957', action: 'Microsoft Entra ID & Conditional Access', telemetry: 'Enforces FIDO2/MFA identity verification and checks device compliance status before issuing a token.', status: 'AUTHENTICATED' },
      { domainNum: '02', domainName: 'Network Hardening', badgeColor: '#38BDF8', action: '802.1X NAC & FortiGate Micro-segmentation', telemetry: 'Devices are placed into their designated VLAN, blocking all lateral-movement connections between client machines and the database.', status: 'SEGMENTED' },
      { domainNum: '03', domainName: 'DevSecOps Gate', badgeColor: '#F59E0B', action: 'Trivy & SonarQube Pipeline Scan', telemetry: "Scans find 0 critical CVEs on the container image; a cosign digital signature verifies the build's secure provenance.", status: 'VERIFIED' },
      { domainNum: '04', domainName: 'Backend Security', badgeColor: '#A855F7', action: 'JWT Claims & Anti-Tamper Audit Log', telemetry: 'Encrypts sensitive at-rest data with AES-256 and writes tamper-proof immutable audit logs.', status: 'PROTECTED' },
      { domainNum: 'AI', domainName: 'AI Security Agent', badgeColor: '#7ED957', action: 'Real-Time Anomalous Behavior Review', telemetry: 'Applies heuristic analysis to the request stream, automatically blocking an IP upon detecting a brute-force or SQLi attack.', status: 'SHIELDED' },
    ],
  },
];

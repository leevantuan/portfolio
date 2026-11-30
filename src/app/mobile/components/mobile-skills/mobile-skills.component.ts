import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface SkillGroup {
  key: 'group1_title' | 'group2_title' | 'group3_title';
  fallbackTitle: string;
  tag: string;
  items: string[];
}

export interface SkillDomain {
  id: string;
  num: string;
  tabLabel: string;
  resourceKey: 'systems' | 'networking' | 'cloud_devops' | 'backend';
  fallbackTitle: string;
  subtitle: string;
  badge: string;
  footerLeft: string;
  footerRight: string;
  groups: SkillGroup[];
}

@Component({
  selector: 'app-mobile-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mobile-skills.component.html',
  styleUrl: './mobile-skills.component.css',
})
export class MobileSkillsComponent {
  @Input() lang: string = 'ENG';
  @Input() UIResource: any;

  activeDomainId: string = 'systems';

  readonly domains: SkillDomain[] = [
    {
      id: 'systems',
      num: '01',
      tabLabel: '01. Systems',
      resourceKey: 'systems',
      fallbackTitle: 'Server Systems Administration & Enterprise Operations',
      subtitle: 'Server Administration · Identity & Cloud · Virtualization · Backup',
      badge: 'CORE INFRA',
      footerLeft: 'UPTIME: 99.99% SLA',
      footerRight: 'RPO < 15m · RTO < 1h',
      groups: [
        {
          key: 'group1_title',
          fallbackTitle: '01. OPERATING SYSTEMS & IDENTITY',
          tag: 'HYBRID AD',
          items: [
            'Windows Server',
            'Linux (Ubuntu/RHEL)',
            'Active Directory / GPO',
            'DNS / DHCP Failover',
            'Microsoft Entra ID',
            'Microsoft 365 & Exchange',
          ],
        },
        {
          key: 'group2_title',
          fallbackTitle: '02. VIRTUALIZATION & DISASTER RECOVERY',
          tag: 'HIGH AVAILABILITY',
          items: [
            'VMware vSphere ESXi',
            'vCenter HA Cluster',
            'Hyper-V Cluster',
            'Proxmox VE',
            'Veeam Backup (3-2-1)',
            'Synology NAS RAID 10',
          ],
        },
        {
          key: 'group3_title',
          fallbackTitle: '03. MONITORING, AUTOMATION & HARDWARE',
          tag: 'OBSERVABILITY',
          items: [
            'Zabbix Enterprise',
            'Grafana NOC Dashboards',
            'PowerShell Scripting',
            'Bash Shell Automation',
            'Server Hardware & Storage',
          ],
        },
      ],
    },
    {
      id: 'networking',
      num: '02',
      tabLabel: '02. Network',
      resourceKey: 'networking',
      fallbackTitle: 'Enterprise Network Infrastructure & Network Security',
      subtitle: 'Routing · Switching · Next-Gen Firewall · VPN · Network Ops',
      badge: 'CCNP LEVEL',
      footerLeft: 'TRUNK: 10G FIBER LINK UP',
      footerRight: 'ZERO TRUST ACL',
      groups: [
        {
          key: 'group1_title',
          fallbackTitle: '01. MULTI-VENDOR NETWORK HARDWARE',
          tag: 'HARDWARE',
          items: [
            'Cisco Catalyst (3850/2960)',
            'Cisco Nexus Datacenter',
            'Fortinet FortiGate (1500D)',
            'Ubiquiti UniFi (Switch & AP)',
            'MikroTik RouterBOARD',
          ],
        },
        {
          key: 'group2_title',
          fallbackTitle: '02. ROUTING & SWITCHING',
          tag: 'L2/L3 PROTOCOLS',
          items: [
            'Routing L3 (OSPF, BGP, EIGRP)',
            'VLAN Segmentation (802.1Q)',
            'Spanning Tree (STP / RSTP)',
            'LACP EtherChannel Trunk',
            'Inter-VLAN SVI Routing',
          ],
        },
        {
          key: 'group3_title',
          fallbackTitle: '03. PERIMETER SECURITY & DEFENSE',
          tag: 'ZERO TRUST',
          items: [
            'Next-Gen Firewall UTM',
            'IPsec Site-to-Site VPN',
            'SSL VPN Remote Access',
            'Network ACLs & Port Security',
            '802.1X RADIUS Authentication',
            'Network Topology Diagramming',
          ],
        },
      ],
    },
    {
      id: 'cloud',
      num: '03',
      tabLabel: '03. Cloud & DevOps',
      resourceKey: 'cloud_devops',
      fallbackTitle: 'Cloud Operations, DevOps & System Automation',
      subtitle: 'Azure Cloud · Kubernetes / AKS · CI/CD · Infrastructure Automation',
      badge: 'DEVOPS / NOC',
      footerLeft: 'CLUSTER: AKS-PROD-SEA',
      footerRight: 'ZERO-DOWNTIME · 99.99%',
      groups: [
        {
          key: 'group1_title',
          fallbackTitle: '01. CLOUD PLATFORM & CONTAINERS',
          tag: 'KUBERNETES',
          items: [
            'Microsoft Azure (AZ-104)',
            'Docker & Compose',
            'Kubernetes / Azure AKS',
            'Helm Charts',
            'Nginx / Reverse Proxy',
          ],
        },
        {
          key: 'group2_title',
          fallbackTitle: '02. AUTOMATED CI/CD PIPELINES',
          tag: 'PIPELINES',
          items: [
            'Jenkins CI/CD Pipeline',
            'GitHub Actions',
            'Automated Testing',
            'Multi-stage Builds',
            'Container Registry (ACR)',
          ],
        },
        {
          key: 'group3_title',
          fallbackTitle: '03. INFRASTRUCTURE & OPERATIONS MONITORING',
          tag: 'SCRIPTING',
          items: [
            'Infrastructure Automation',
            'Linux (Ubuntu/RHEL)',
            'PowerShell 7 Core',
            'Bash Shell Scripting',
            'Python Automation',
            'Grafana & Prometheus',
          ],
        },
      ],
    },
    {
      id: 'backend',
      num: '04',
      tabLabel: '04. Backend',
      resourceKey: 'backend',
      fallbackTitle: 'Backend Development & Distributed Systems with ASP.NET Core',
      subtitle: 'Clean Architecture · CQRS / MediatR · Message Broker · Caching',
      badge: 'FULL-SPECTRUM',
      footerLeft: 'LATENCY P95: 12ms',
      footerRight: '.NET 8 LTS · CQRS',
      groups: [
        {
          key: 'group1_title',
          fallbackTitle: '01. FRAMEWORK & ARCHITECTURE',
          tag: 'ARCHITECTURE',
          items: [
            'ASP.NET Core 8 (.NET)',
            'RESTful Web API',
            'Clean Architecture',
            'CQRS / MediatR Pattern',
            'Microservices Patterns',
          ],
        },
        {
          key: 'group2_title',
          fallbackTitle: '02. STORAGE, CACHE & MESSAGE QUEUE',
          tag: 'ASYNC BUS',
          items: [
            'RabbitMQ Message Bus',
            'Redis In-Memory Cache',
            'PostgreSQL (ACID)',
            'MongoDB',
            'Entity Framework Core',
          ],
        },
        {
          key: 'group3_title',
          fallbackTitle: '03. SECURITY, REAL-TIME & TESTING',
          tag: 'TESTING',
          items: [
            'SignalR / WebSockets',
            'JWT & OAuth2 Security',
            'API Gateway Integration',
            'Unit & Integration Tests',
            'Observability & Telemetry',
          ],
        },
      ],
    },
  ];

  selectDomain(id: string): void {
    this.activeDomainId = id;
  }

  getDomainTitle(d: SkillDomain): string {
    return this.UIResource?.skills_page?.[d.resourceKey]?.title || d.fallbackTitle;
  }

  getGroupTitle(d: SkillDomain, g: SkillGroup): string {
    return this.UIResource?.skills_page?.[d.resourceKey]?.[g.key] || g.fallbackTitle;
  }
}

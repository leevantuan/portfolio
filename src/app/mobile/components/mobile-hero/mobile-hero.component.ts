import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MobileStationDetails {
  title: string;
  category: string;
  line1: string;
  line2: string;
}

@Component({
  selector: 'app-mobile-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mobile-hero.component.html',
  styleUrl: './mobile-hero.component.css',
})
export class MobileHeroComponent {
  @Input() lang: string = 'ENG';
  @Input() UIResource: any;
  @Output() viewArchitecture = new EventEmitter<void>();

  selectedNode: string | null = null;

  readonly stationData: Record<string, MobileStationDetails> = {
    servers: {
      title: 'SRV.COMPUTE',
      category: 'DATACENTER',
      line1: 'VMware ESXi Cluster • vCenter HA • Hyper-V',
      line2: 'Windows Server 2022 • Active Directory • Linux',
    },
    cloud: {
      title: 'CLOUD.HYBRID',
      category: 'MULTI-CLOUD & IAAS',
      line1: 'Microsoft Azure (AZ-104) • AKS • Docker',
      line2: 'Jenkins CI/CD • GitHub Actions • Grafana',
    },
    firewall: {
      title: 'SEC.FIREWALL',
      category: 'PERIMETER DEFENSE',
      line1: 'Fortinet FortiGate 1500D • Cisco Catalyst',
      line2: 'IPsec VPN • Next-Gen WAF • IDS/IPS Shield',
    },
    clients: {
      title: 'SYS.CLIENTS',
      category: 'ENDPOINTS & APPS',
      line1: 'Angular 19 • .NET 8 CQRS • TypeScript',
      line2: 'Desktop PC • Mobile PWA • Hardware SDK/DLL',
    },
    network: {
      title: 'NET.ROUTING',
      category: 'CORE & WIRELESS',
      line1: 'Cisco Catalyst 3850X / 2960X • PoE+',
      line2: 'UniFi SDN WiFi • OSPF/BGP • VLAN 10/20/30',
    },
    storage: {
      title: 'STORE.BACKUP',
      category: 'DATA & DATABASES',
      line1: 'PostgreSQL • SQL Server • Redis • MongoDB',
      line2: 'Synology NAS RAID 10 • Veeam Backup 3-2-1',
    },
  };

  get currentInfo(): MobileStationDetails | null {
    return this.selectedNode ? this.stationData[this.selectedNode] ?? null : null;
  }

  selectNode(node: string): void {
    this.selectedNode = this.selectedNode === node ? null : node;
  }

  onViewSpecs(): void {
    this.viewArchitecture.emit();
  }

  scrollToNext(): void {
    const el = document.getElementById('story');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  SimpleChanges,
} from '@angular/core';
import { UIResourceENG } from '../../shared/lang/eng';
import { UIResourceVN } from '../../shared/lang/vn';
import { UIResourceZH } from '../../shared/lang/zh';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css',
})
export class SkillsComponent implements OnInit, AfterViewInit, OnChanges, OnDestroy {
  @Input() lang: string = 'ENG';

  UIResource: any = UIResourceENG;

  // Tabs for interactive terminals & visualizations
  activeLinuxTab: 'tree' | 'systemctl' | 'neofetch' = 'tree';
  activeCiscoTab: 'topology' | 'routes' | 'vlan' = 'topology';
  activeDevOpsTab: 'pipeline' | 'kubectl' = 'pipeline';
  activeBackendTab: 'flow' | 'code' = 'flow';

  // Typewriter state for Section 01 & 02
  linuxTypedCmd: string = '';
  linuxFullCmd: string = 'tree -C --dirsfirst /infrastructure/skills/';
  isLinuxTypingDone: boolean = false;
  private linuxTypeTimer: any = null;

  ciscoTypedCmd: string = '';
  ciscoFullCmd: string = 'show network-topology';
  isCiscoTypingDone: boolean = false;
  private ciscoTypeTimer: any = null;

  private observer: IntersectionObserver | null = null;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.updateResource();
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setupIntersectionObserver();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['lang']) {
      this.updateResource();
      // Angular also calls ngOnChanges for the initial @Input binding on mount, not just
      // on real language switches — only re-reveal on an actual (non-first) change, or
      // every element would be force-revealed immediately on page load instead of on scroll.
      if (!changes['lang'].firstChange && isPlatformBrowser(this.platformId)) {
        setTimeout(() => this.revealAll());
      }
    }
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
    if (this.linuxTypeTimer) clearTimeout(this.linuxTypeTimer);
    if (this.ciscoTypeTimer) clearTimeout(this.ciscoTypeTimer);
  }

  private updateResource(): void {
    switch (this.lang) {
      case 'ENG':
        this.UIResource = UIResourceENG;
        break;
      case 'ZH':
        this.UIResource = UIResourceZH;
        break;
      case 'VI':
      default:
        this.UIResource = UIResourceVN;
        break;
    }
  }

  private setupIntersectionObserver(): void {
    if (!('IntersectionObserver' in window)) {
      this.revealAll();
      this.startLinuxTyping();
      this.startCiscoTyping();
      return;
    }

    const options: IntersectionObserverInit = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1,
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');

          if (entry.target.id === 'systems' || entry.target.querySelector('#systems-terminal')) {
            this.startLinuxTyping();
          }
          if (entry.target.id === 'networking' || entry.target.querySelector('#networking-terminal')) {
            this.startCiscoTyping();
          }
        } else {
          entry.target.classList.remove('is-revealed');
          if (entry.target.id === 'systems' || entry.target.querySelector('#systems-terminal')) {
            this.linuxTypedCmd = '';
            this.isLinuxTypingDone = false;
          }
          if (entry.target.id === 'networking' || entry.target.querySelector('#networking-terminal')) {
            this.ciscoTypedCmd = '';
            this.isCiscoTypingDone = false;
          }
        }
      });
    }, options);

    const scrollTargets = this.el.nativeElement.querySelectorAll('.scroll-reveal-item');
    scrollTargets.forEach((target: Element) => {
      this.observer?.observe(target);
    });
  }

  private revealAll(): void {
    const scrollTargets = this.el.nativeElement.querySelectorAll('.scroll-reveal-item');
    scrollTargets.forEach((target: Element) => {
      target.classList.add('is-revealed');
    });
  }

  // Typewriter for Linux Terminal
  startLinuxTyping(): void {
    if (this.linuxTypedCmd.length > 0 || this.isLinuxTypingDone) return;
    let idx = 0;
    const typeSpeed = 35;

    const typeNext = () => {
      if (idx < this.linuxFullCmd.length) {
        this.linuxTypedCmd += this.linuxFullCmd.charAt(idx);
        idx++;
        this.linuxTypeTimer = setTimeout(typeNext, typeSpeed);
      } else {
        this.isLinuxTypingDone = true;
      }
    };

    this.linuxTypeTimer = setTimeout(typeNext, 200);
  }

  // Typewriter for Cisco Terminal
  startCiscoTyping(): void {
    if (this.ciscoTypedCmd.length > 0 || this.isCiscoTypingDone) return;
    let idx = 0;
    const typeSpeed = 40;

    const typeNext = () => {
      if (idx < this.ciscoFullCmd.length) {
        this.ciscoTypedCmd += this.ciscoFullCmd.charAt(idx);
        idx++;
        this.ciscoTypeTimer = setTimeout(typeNext, typeSpeed);
      } else {
        this.isCiscoTypingDone = true;
      }
    };

    this.ciscoTypeTimer = setTimeout(typeNext, 350);
  }

  switchLinuxTab(tab: 'tree' | 'systemctl' | 'neofetch'): void {
    this.activeLinuxTab = tab;
  }

  switchCiscoTab(tab: 'topology' | 'routes' | 'vlan'): void {
    this.activeCiscoTab = tab;
  }

  switchDevOpsTab(tab: 'pipeline' | 'kubectl'): void {
    this.activeDevOpsTab = tab;
  }

  switchBackendTab(tab: 'flow' | 'code'): void {
    this.activeBackendTab = tab;
  }

  replayLinuxTerminal(): void {
    this.linuxTypedCmd = '';
    this.isLinuxTypingDone = false;
    this.startLinuxTyping();
  }

  replayCiscoTerminal(): void {
    this.ciscoTypedCmd = '';
    this.isCiscoTypingDone = false;
    this.startCiscoTyping();
  }
}

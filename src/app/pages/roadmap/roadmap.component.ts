import { Component, Input, OnChanges, OnInit, OnDestroy, SimpleChanges, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UIResourceVN } from '../../shared/lang/vn';
import { UIResourceENG } from '../../shared/lang/eng';
import { UIResourceZH } from '../../shared/lang/zh';

@Component({
  selector: 'app-roadmap',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './roadmap.component.html',
  styleUrl: './roadmap.component.css',
})
export class RoadmapComponent implements OnInit, OnChanges, OnDestroy, AfterViewInit {
  @Input() lang: string = 'ENG';

  UIResource: any = UIResourceENG;

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    this.updateResource();
  }

  ngAfterViewInit(): void {
    this.setupIntersectionObserver();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['lang']) {
      this.updateResource();
      // Angular also calls ngOnChanges for the initial @Input binding on mount, not just
      // on real language switches — only re-reveal on an actual (non-first) change, or
      // every element would be force-revealed immediately on page load instead of on scroll.
      if (!changes['lang'].firstChange) {
        setTimeout(() => this.revealAll());
      }
    }
  }

  trackByLevel(_index: number, lvl: { level: number | string }): number | string {
    return lvl.level;
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private setupIntersectionObserver(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      this.revealAll();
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
        } else {
          entry.target.classList.remove('is-revealed');
        }
      });
    }, options);

    const targets = this.el.nativeElement.querySelectorAll('.roadmap-reveal-item');
    targets.forEach((target: Element) => {
      this.observer?.observe(target);
    });
  }

  private revealAll(): void {
    const targets = this.el.nativeElement.querySelectorAll('.roadmap-reveal-item');
    targets.forEach((target: Element) => {
      target.classList.add('is-revealed');
    });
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
}

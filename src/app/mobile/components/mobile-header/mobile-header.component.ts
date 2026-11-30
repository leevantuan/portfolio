import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SessionService } from '../../../shared/session.service';

@Component({
  selector: 'app-mobile-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mobile-header.component.html',
  styleUrl: './mobile-header.component.css'
})
export class MobileHeaderComponent {
  @Input() lang: string = 'ENG';
  @Output() langChange = new EventEmitter<string>();

  isMenuOpen: boolean = false;

  constructor(private sessionService: SessionService) {}

  get currentTheme(): 'dark' | 'light' {
    return this.sessionService.currentTheme();
  }

  toggleTheme(): void {
    this.sessionService.toggleTheme();
  }

  onLangSelect(val: string): void {
    this.lang = val;
    this.langChange.emit(val);
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  openResume(): void {
    window.open(
      'https://static.topcv.vn/topcv-cv-uploads/79561995b822783d9e4198be1c9a7a18.pdf#toolbar=0&navpanes=0&scrollbar=0',
      '_blank'
    );
  }
}

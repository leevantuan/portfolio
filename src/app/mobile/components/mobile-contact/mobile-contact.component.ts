import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mobile-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mobile-contact.component.html',
  styleUrl: './mobile-contact.component.css',
})
export class MobileContactComponent {
  @Input() lang: string = 'ENG';
  @Input() UIResource: any;

  openResume(): void {
    window.open(
      'https://static.topcv.vn/topcv-cv-uploads/79561995b822783d9e4198be1c9a7a18.pdf#toolbar=0&navpanes=0&scrollbar=0',
      '_blank'
    );
  }
}

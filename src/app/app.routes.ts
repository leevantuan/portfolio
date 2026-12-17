import { Routes } from '@angular/router';
import { PortfolioHostComponent } from './layout/portfolio-host/portfolio-host.component';

export const routes: Routes = [
  {
    path: '',
    children: [{ path: '', component: PortfolioHostComponent }],
  },
  {
    path: 'storage',
    loadComponent: () =>
      import('./pages/storage/storage-page.component').then((m) => m.StoragePageComponent),
  },
  {
    path: 'docs',
    loadComponent: () =>
      import('./pages/docs/docs-page.component').then((m) => m.DocsPageComponent),
  },
  {
    // Practice UI khi mở trực tiếp /docs: public/docs/index.html (link ngắn của Talk) chuyển sang đây.
    path: 'practice',
    loadComponent: () =>
      import('./pages/docs/docs-page.component').then((m) => m.DocsPageComponent),
  },
  {
    path: 'a1-a2',
    title: 'A1 - A2',
    loadComponent: () =>
      import('./pages/a1-a2/a1-a2-page.component').then((m) => m.A1A2PageComponent),
  },
];

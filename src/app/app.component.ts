import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/header/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>

    <main style="padding: 20px">
      <h2>Main Content</h2>
    </main>

    <app-footer></app-footer>
  `
})
export class AppComponent {}

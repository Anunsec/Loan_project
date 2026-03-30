import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FooterComponent } from './footer/footer.component';
import { SpinnerComponent } from '../shared/components/spinner/spinner.component';
import { ToastContainerComponent } from '../shared/components/toast-container/toast-container.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, FooterComponent, SpinnerComponent, ToastContainerComponent],
  template: `
    <app-navbar />
    <div class="d-flex" style="margin-top: 56px;">
      <app-sidebar />
      <main class="flex-grow-1 p-4 bg-light min-vh-100" style="margin-left: 250px;">
        <router-outlet />
        <app-footer />
      </main>
    </div>
    <app-spinner />
    <app-toast-container />
  `,
  styles: [`
    main { transition: margin-left 0.2s ease; }
  `]
})
export class LayoutComponent {}

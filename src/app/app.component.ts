import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TopbarComponent } from './components/topbar/topbar.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, TopbarComponent, CommonModule],
  template: `
    <div class="shell">
      <app-sidebar [(collapsed)]="sidebarCollapsed" />
      <div class="main-wrap">
        <app-topbar (toggleSidebar)="sidebarCollapsed = !sidebarCollapsed" />
        <main class="page-content">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
  styles: [`
    .shell {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }
    .main-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      min-width: 0;
    }
    .page-content {
      flex: 1;
      overflow: auto;
      padding: 24px;
      background: var(--bg);
    }
  `]
})
export class AppComponent {
  sidebarCollapsed = false;
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

interface NavItem { id: string; icon: string; label: string; route: string; }

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <aside [class.collapsed]="collapsed">
      <div class="logo">
        <div class="logo-icon">⚖️</div>
        <div class="logo-text" *ngIf="!collapsed">
          <span class="brand">CDL</span>
          <span class="tagline">Gestão Jurídica</span>
        </div>
      </div>

      <nav>
        <a *ngFor="let item of navItems"
           [routerLink]="item.route"
           routerLinkActive="active"
           class="nav-item"
           [title]="collapsed ? item.label : ''">
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label" *ngIf="!collapsed">{{ item.label }}</span>
        </a>
      </nav>

      <div class="user-box">
        <div class="avatar">AF</div>
        <div class="user-info" *ngIf="!collapsed">
          <span class="user-name">Dr. André Fonseca</span>
          <span class="user-role">Advogado Sênior</span>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    aside {
      width: 240px;
      height: 100vh;
      background: linear-gradient(180deg, #0d2137 0%, #1a3a5c 100%);
      display: flex;
      flex-direction: column;
      transition: width 0.3s ease;
      flex-shrink: 0;
      box-shadow: 2px 0 12px rgba(0,0,0,0.2);
      overflow: visible;
    }
    aside.collapsed { width: 64px; }

    .logo {
      padding: 18px 14px;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .logo-icon {
      width: 36px; height: 36px;
      border-radius: 8px;
      background: linear-gradient(135deg, #c9a84c, #e8c96a);
      display: flex; align-items: center; justify-content: center;
      font-size: 18px; flex-shrink: 0;
    }
    .brand {
      display: block;
      color: #e8c96a; font-weight: 700; font-size: 16px; letter-spacing: 1px;
      font-family: 'Inter', serif;
    }
    .tagline {
      display: block;
      color: rgba(255,255,255,0.35); font-size: 10px;
      letter-spacing: 2px; text-transform: uppercase; margin-top: 1px;
    }

    nav {
      flex: 1;
      padding: 14px 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .nav-item {
      display: flex; align-items: center; gap: 12px;
      padding: 10px 12px; border-radius: 8px;
      color: rgba(255,255,255,0.55);
      border-left: 3px solid transparent;
      transition: all 0.2s;
      white-space: nowrap;
      font-size: 13px;
    }
    .nav-item:hover {
      background: rgba(255,255,255,0.07);
      color: rgba(255,255,255,0.85);
    }
    .nav-item.active {
      background: rgba(201,168,76,0.15);
      color: #e8c96a;
      border-left-color: #e8c96a;
    }
    .nav-icon { font-size: 16px; flex-shrink: 0; width: 20px; text-align: center; }

    .user-box {
      padding: 12px;
      border-top: 1px solid rgba(255,255,255,0.1);
      display: flex; align-items: center; gap: 10px;
    }
    .avatar {
      width: 34px; height: 34px; border-radius: 50%;
      background: linear-gradient(135deg, #c9a84c, #e8c96a);
      display: flex; align-items: center; justify-content: center;
      color: #0d2137; font-weight: 700; font-size: 13px; flex-shrink: 0;
    }
    .user-name { display: block; color: #fff; font-size: 12px; font-weight: 600; }
    .user-role { display: block; color: rgba(255,255,255,0.35); font-size: 11px; }
  `]
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Output() collapsedChange = new EventEmitter<boolean>();

  navItems: NavItem[] = [
    { id: 'dashboard', icon: '▦', label: 'Dashboard', route: '/dashboard' },
    { id: 'processos', icon: '📂', label: 'Processos', route: '/processos' },
    { id: 'diligencias', icon: '📋', label: 'Diligências', route: '/diligencias' },
    { id: 'documentos', icon: '📄', label: 'Documentos', route: '/documentos' },
    { id: 'clientes', icon: '👥', label: 'Clientes', route: '/clientes' },
    { id: 'config', icon: '⚙', label: 'Configurações', route: '/configuracoes' },
  ];
}

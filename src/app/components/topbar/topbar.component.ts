import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <header class="topbar">
      <button class="menu-btn" (click)="toggleSidebar.emit()">☰</button>
      <div class="spacer"></div>
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input [(ngModel)]="searchQuery" placeholder="Buscar processo, cliente..." />
      </div>
      <div class="actions">
        <div class="notif-wrap">
          <button class="icon-btn">🔔</button>
          <span class="badge">3</span>
        </div>
        <div class="user-chip">
          <div class="chip-avatar">AF</div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .topbar {
      background: #fff;
      padding: 0 20px;
      height: 54px;
      display: flex; align-items: center; gap: 12px;
      border-bottom: 1px solid var(--border);
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
      flex-shrink: 0;
      z-index: 10;
    }
    .menu-btn {
      border: none; background: none; font-size: 18px;
      color: #666; padding: 4px; line-height: 1;
    }
    .menu-btn:hover { color: var(--navy); }
    .spacer { flex: 1; }

    .search-box {
      display: flex; align-items: center; gap: 8px;
      background: #f5f5f5; border-radius: 20px;
      padding: 6px 16px; border: 1px solid var(--border);
    }
    .search-icon { color: #999; font-size: 13px; }
    .search-box input {
      border: none; background: none; outline: none;
      font-size: 13px; width: 200px; color: #333;
    }

    .actions { display: flex; align-items: center; gap: 8px; }

    .notif-wrap { position: relative; }
    .icon-btn {
      border: none; background: #f5f5f5; border-radius: 50%;
      width: 34px; height: 34px; font-size: 15px;
    }
    .icon-btn:hover { background: #eee; }
    .badge {
      position: absolute; top: -2px; right: -2px;
      background: #e53935; color: #fff; border-radius: 50%;
      width: 16px; height: 16px; font-size: 9px;
      display: flex; align-items: center; justify-content: center;
      font-weight: 700;
    }

    .user-chip { display: flex; align-items: center; gap: 8px; }
    .chip-avatar {
      width: 32px; height: 32px; border-radius: 50%;
      background: linear-gradient(135deg, #1e3a5f, #1a6fa8);
      color: #fff; font-size: 12px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer;
    }
  `]
})
export class TopbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  searchQuery = '';
}

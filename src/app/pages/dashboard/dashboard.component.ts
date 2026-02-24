import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { DataService } from '../../data/data.service';
import { Processo } from '../../models/processo.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Visão Geral</h1>
          <p class="subtitle">Terça-feira, 24 de Fevereiro de 2026</p>
        </div>
        <button class="btn-primary">+ Novo Processo</button>
      </div>

      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card" *ngFor="let s of stats" [style.border-top-color]="s.color">
          <div class="stat-icon">{{ s.icon }}</div>
          <div class="stat-value" [style.color]="s.color">{{ s.value }}</div>
          <div class="stat-label">{{ s.label }}</div>
        </div>
      </div>

      <!-- Recent Processes -->
      <div class="card">
        <div class="card-header">
          <h2>Processos Recentes</h2>
          <a routerLink="/processos" class="link-all">Ver todos →</a>
        </div>
        <div class="recent-list">
          <a *ngFor="let p of processos.slice(0,3)"
             [routerLink]="['/processos', p.id]"
             class="recent-item">
            <div class="recent-icon">📂</div>
            <div class="recent-info">
              <span class="recent-name">{{ p.requerente }}</span>
              <span class="recent-meta">{{ p.numero }} · {{ p.tipo }}</span>
            </div>
            <span class="badge-status" [ngClass]="statusClass(p.status)">{{ p.status }}</span>
          </a>
        </div>
      </div>

      <!-- Activity -->
      <div class="card" style="margin-top:16px">
        <div class="card-header"><h2>Atividade Recente</h2></div>
        <div class="activity-list">
          <div class="activity-item" *ngFor="let a of activity">
            <div class="activity-dot"></div>
            <div class="activity-body">
              <span class="activity-action">{{ a.action }}</span>
              <span class="activity-time">{{ a.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 960px; margin: 0 auto; }
    .page-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; }
    h1 { font-size:22px; font-weight:700; color:var(--navy-dark); font-family:'Inter',serif; }
    .subtitle { color:var(--muted); font-size:13px; margin-top:3px; }

    .btn-primary {
      background: linear-gradient(135deg, #1a3a5c, #1a6fa8);
      color:#fff; border:none; border-radius:8px;
      padding:10px 20px; font-size:13px; font-weight:600;
      box-shadow:0 4px 12px rgba(26,111,168,0.3);
    }
    .btn-primary:hover { opacity:0.9; }

    .stats-grid {
      display:grid; grid-template-columns:repeat(4,1fr);
      gap:16px; margin-bottom:20px;
    }
    .stat-card {
      background:#fff; border-radius:12px; padding:20px;
      box-shadow:0 2px 8px rgba(0,0,0,0.06);
      border-top:4px solid #ccc;
    }
    .stat-icon { font-size:26px; margin-bottom:8px; }
    .stat-value { font-size:32px; font-weight:700; margin-bottom:4px; font-family:'Inter',serif; }
    .stat-label { font-size:12px; color:var(--muted); }

    .card {
      background:#fff; border-radius:12px; padding:20px;
      box-shadow:0 2px 8px rgba(0,0,0,0.06);
    }
    .card-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
    h2 { font-size:15px; font-weight:600; color:var(--navy-dark); font-family:'Inter',serif; }
    .link-all { font-size:12px; color:var(--blue); }

    .recent-item {
      display:flex; align-items:center; gap:14px;
      padding:12px 0; border-bottom:1px solid #f5f5f5;
      color:inherit;
    }
    .recent-item:last-child { border-bottom:none; }
    .recent-item:hover { background:#fafafa; }
    .recent-icon { font-size:22px; }
    .recent-info { flex:1; display:flex; flex-direction:column; gap:2px; }
    .recent-name { font-size:13px; font-weight:600; color:var(--text); }
    .recent-meta { font-size:11px; color:var(--muted); }

    .badge-status {
      padding:3px 10px; border-radius:20px; font-size:11px; font-weight:600;
    }
    .status-andamento { background:#e8f4fd; color:#1a6fa8; }
    .status-aguardando { background:#fff8e1; color:#b8860b; }
    .status-concluido { background:#e8f5e9; color:#2e7d32; }

    .activity-list { display:flex; flex-direction:column; gap:0; }
    .activity-item { display:flex; align-items:flex-start; gap:12px; padding:10px 0; border-bottom:1px solid #f5f5f5; }
    .activity-item:last-child { border-bottom:none; }
    .activity-dot { width:8px; height:8px; border-radius:50%; background:var(--blue); margin-top:4px; flex-shrink:0; }
    .activity-body { display:flex; justify-content:space-between; flex:1; gap:8px; }
    .activity-action { font-size:13px; color:#444; }
    .activity-time { font-size:11px; color:var(--muted); white-space:nowrap; }
  `]
})
export class DashboardComponent {
  processos: Processo[];

  stats: { icon: string; value: number; label: string; color: string }[];

  activity = [
    { action: 'Certidão de Aprovação anexada – Proc. 006420', time: '22/02 16:40' },
    { action: 'Despacho emitido – Proc. 004530 (Trabalhista)', time: '19/02 15:30' },
    { action: 'Petição de complementação – Proc. 006420', time: '17/02 09:11' },
    { action: 'Minuta do Contrato juntada – Proc. 004821', time: '15/01 14:30' },
    { action: 'Processo 004821 autuado', time: '12/01 09:00' },
  ];

  constructor(private data: DataService) {
    this.processos = data.processos;
    this.stats = [
      { icon: '📂', label: 'Total de Processos', value: this.processos.length, color: '#1a6fa8' },
      { icon: '⚡', label: 'Em Andamento', value: this.processos.filter(p => p.status === 'Em andamento').length, color: '#2196F3' },
      { icon: '⏳', label: 'Aguardando Docs', value: this.processos.filter(p => p.status === 'Aguardando documentos').length, color: '#FFC107' },
      { icon: '✅', label: 'Concluídos', value: this.processos.filter(p => p.status === 'Concluído').length, color: '#4CAF50' },
    ];
  }

  statusClass(status: string): string {
    if (status === 'Em andamento') return 'badge-status status-andamento';
    if (status === 'Aguardando documentos') return 'badge-status status-aguardando';
    return 'badge-status status-concluido';
  }
}

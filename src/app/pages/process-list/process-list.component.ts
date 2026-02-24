import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../data/data.service';
import { Processo } from '../../models/processo.model';

@Component({
  selector: 'app-process-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>Processos</h1>
          <p class="subtitle">{{ filtered.length }} processo(s) encontrado(s)</p>
        </div>
        <button class="btn-primary">+ Novo Processo</button>
      </div>

      <!-- Filters -->
      <div class="filter-bar">
        <div class="search-box">
          <span>🔍</span>
          <input [(ngModel)]="search" placeholder="Buscar por cliente, nº, tipo..." />
        </div>
        <div class="filter-chips">
          <button *ngFor="let s of statusOptions"
                  (click)="filterStatus = s"
                  [class.active]="filterStatus === s"
                  class="chip">{{ s }}</button>
        </div>
      </div>

      <!-- Table -->
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Número</th>
              <th>Tipo</th>
              <th>Requerente / Cliente</th>
              <th>Responsável</th>
              <th>Setor</th>
              <th>Status</th>
              <th>Prioridade</th>
              <th>Atualizado</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of filtered">
              <td class="col-num">{{ p.numero }}</td>
              <td>{{ p.tipo }}</td>
              <td class="col-bold">{{ p.requerente }}</td>
              <td>{{ p.responsavel }}</td>
              <td class="col-muted">{{ p.setor }}</td>
              <td>
                <span class="dot-badge" [ngClass]="statusClass(p.status)">
                  <i></i>{{ p.status }}
                </span>
              </td>
              <td>
                <span class="prio-badge" [ngClass]="prioClass(p.prioridade)">{{ p.prioridade }}</span>
              </td>
              <td class="col-muted">{{ p.atualizado }}</td>
              <td>
                <a [routerLink]="['/processos', p.id]" class="btn-open">Abrir</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width: 1100px; margin: 0 auto; }
    .page-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
    h1 { font-size:22px; font-weight:700; color:var(--navy-dark); font-family:'Inter',serif; }
    .subtitle { color:var(--muted); font-size:13px; margin-top:3px; }

    .btn-primary {
      background:linear-gradient(135deg,#1a3a5c,#1a6fa8);
      color:#fff; border:none; border-radius:8px;
      padding:10px 20px; font-size:13px; font-weight:600;
    }

    .filter-bar {
      display:flex; gap:12px; align-items:center; margin-bottom:16px; flex-wrap:wrap;
    }
    .search-box {
      display:flex; align-items:center; gap:8px;
      background:#fff; border:1px solid var(--border); border-radius:8px;
      padding:7px 14px; min-width:260px;
    }
    .search-box input { border:none; outline:none; font-size:13px; width:220px; }

    .filter-chips { display:flex; gap:6px; flex-wrap:wrap; }
    .chip {
      border:1px solid var(--border); background:#fff;
      border-radius:20px; padding:5px 14px; font-size:12px; color:#666;
    }
    .chip:hover { background:#f0f0f0; }
    .chip.active { background:var(--blue); color:#fff; border-color:var(--blue); }

    .table-wrap {
      background:#fff; border-radius:12px;
      box-shadow:0 2px 8px rgba(0,0,0,0.06); overflow:auto;
    }
    table { width:100%; border-collapse:collapse; }
    thead tr { background:#f8f9fa; }
    th {
      padding:11px 14px; text-align:left;
      font-size:11px; color:#888; font-weight:600;
      text-transform:uppercase; letter-spacing:0.5px;
      border-bottom:1px solid #eee;
    }
    td { padding:13px 14px; border-bottom:1px solid #f5f5f5; font-size:13px; }
    tr:last-child td { border-bottom:none; }
    tr:hover td { background:#fafafa; }

    .col-num { color:var(--blue); font-weight:600; font-size:12px; }
    .col-bold { font-weight:500; color:var(--text); }
    .col-muted { color:#777; font-size:12px; }

    .dot-badge { display:flex; align-items:center; gap:6px; font-size:12px; font-weight:600; }
    .dot-badge i { width:7px;height:7px;border-radius:50%;display:inline-block; }
    .s-andamento  { color:#1a6fa8; } .s-andamento i  { background:#2196F3; }
    .s-aguardando { color:#b8860b; } .s-aguardando i { background:#FFC107; }
    .s-concluido  { color:#2e7d32; } .s-concluido i  { background:#4CAF50; }

    .prio-badge {
      padding:2px 10px; border-radius:20px;
      font-size:11px; font-weight:600;
    }
    .p-alta  { background:#fdecea; color:#c0392b; }
    .p-media { background:#fff3e0; color:#e67e22; }
    .p-baixa { background:#e8f5e9; color:#27ae60; }

    .btn-open {
      border:1px solid var(--blue); color:var(--blue);
      border-radius:6px; padding:4px 12px; font-size:12px;
    }
    .btn-open:hover { background:var(--blue); color:#fff; }
  `]
})
export class ProcessListComponent {
  processos: Processo[];
  search = '';
  filterStatus = 'Todos';
  statusOptions = ['Todos', 'Em andamento', 'Aguardando documentos', 'Concluído'];

  get filtered(): Processo[] {
    return this.processos.filter(p => {
      const q = this.search.toLowerCase();
      const matchQ = !q || p.requerente.toLowerCase().includes(q) ||
        p.numero.includes(q) || p.tipo.toLowerCase().includes(q);
      const matchS = this.filterStatus === 'Todos' || p.status === this.filterStatus;
      return matchQ && matchS;
    });
  }

  constructor(private data: DataService) {
    this.processos = data.processos;
  }

  statusClass(s: string) {
    if (s === 'Em andamento') return 'dot-badge s-andamento';
    if (s === 'Aguardando documentos') return 'dot-badge s-aguardando';
    return 'dot-badge s-concluido';
  }

  prioClass(p: string) {
    if (p === 'Alta') return 'prio-badge p-alta';
    if (p === 'Média') return 'prio-badge p-media';
    return 'prio-badge p-baixa';
  }
}

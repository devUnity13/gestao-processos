import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../data/data.service';
import { Processo, Peca, Movimentacao } from '../../models/processo.model';

type ViewTab = 'processo' | 'minutas' | 'moviment.';
type DetailTab = 'resumo' | 'documentos' | 'movimentações';

@Component({
  selector: 'app-process-viewer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
<div class="viewer-shell" *ngIf="processo; else notFound">

  <!-- ── TOP BAR ── -->
  <div class="viewer-topbar">
    <div class="breadcrumb">
      <span class="bc-icon">⚖️</span>
      <a routerLink="/processos" class="bc-link">Processos</a>
      <span class="bc-sep">›</span>
      <span class="bc-current">{{ processo.numero }}</span>
      <span class="bc-sep">·</span>
      <span [class]="statusClass(processo.status)" style="font-size:11px;padding:2px 8px;border-radius:10px;">
        {{ processo.status }}
      </span>
    </div>
    <div class="tb-actions">
      <button class="tb-btn-ghost">⬇ Baixar processo</button>
      <button class="tb-btn-gold">+ Peticionar</button>
    </div>
  </div>

  <!-- ── BODY ── -->
  <div class="viewer-body">

    <!-- ── LEFT: PEÇAS INDEX ── -->
    <div class="pecas-panel">
      <!-- tabs -->
      <div class="panel-tabs">
        <button *ngFor="let t of viewTabs"
          (click)="viewTab = t"
          [class.active]="viewTab === t"
          class="panel-tab">{{ t | titlecase }}</button>
      </div>

      <!-- search -->
      <div class="panel-search">
        <input [(ngModel)]="pecaSearch" placeholder="🔍 Pesquisar documento..." />
      </div>

      <!-- process meta -->
      <div class="proc-meta">
        <div class="proc-meta-label">Processo</div>
        <div class="proc-meta-num">{{ processo.numero }}</div>
        <div class="proc-meta-sub">{{ processo.classe }} · {{ processo.totalPaginas }} págs.</div>
      </div>

      <!-- peças list -->
      <div class="pecas-list" *ngIf="viewTab === 'processo'">
        <div *ngFor="let p of filteredPecas; let i = index"
             (click)="selectPeca(p)"
             class="peca-item"
             [class.selected]="pecaSelecionada?.id === p.id">
          <span class="peca-type-icon">{{ tipoIcon(p.tipo) }}</span>
          <div class="peca-info">
            <div class="peca-titulo">{{ p.titulo }}</div>
            <div class="peca-desc" *ngIf="p.descricao">{{ p.descricao }}</div>
            <div class="peca-tags">
              <span class="tipo-chip" [ngClass]="'tipo-' + p.tipo.toLowerCase()">{{ p.tipo }}</span>
              <span class="peca-meta">{{ p.paginas }} pág{{ p.paginas > 1 ? 's' : '' }}.</span>
              <span class="peca-meta">{{ p.data }}</span>
            </div>
            <div class="peca-id">{{ p.id }}</div>
          </div>
        </div>
      </div>

      <div class="empty-tab" *ngIf="viewTab !== 'processo'">
        <span>📋</span>
        <p>Nenhum item disponível</p>
      </div>
    </div>

    <!-- ── CENTER: VIEWER ── -->
    <div class="viewer-center">
      <!-- toolbar -->
      <div class="viewer-toolbar" *ngIf="pecaSelecionada">
        <span class="vt-title">{{ pecaSelecionada.titulo }}</span>
        <span class="vt-sep">·</span>
        <span class="vt-id">{{ pecaSelecionada.id }}</span>
        <div class="vt-spacer"></div>

        <!-- page nav -->
        <button class="vt-btn" (click)="prevPage()" [disabled]="paginaAtual === 1">‹</button>
        <input class="vt-page-input" type="number"
               [value]="paginaAtual"
               (change)="onPageInput($event)"
               [min]="1" [max]="pecaSelecionada.paginas" />
        <span class="vt-of">de {{ pecaSelecionada.paginas }}</span>
        <button class="vt-btn" (click)="nextPage()" [disabled]="paginaAtual === pecaSelecionada.paginas">›</button>

        <div class="vt-divider"></div>

        <!-- zoom -->
        <button class="vt-btn" (click)="zoom = clamp(zoom - 0.1)">−</button>
        <span class="vt-zoom">{{ (zoom * 100) | number:'1.0-0' }}%</span>
        <button class="vt-btn" (click)="zoom = clamp(zoom + 0.1)">+</button>

        <div class="vt-divider"></div>
        <button class="vt-btn-text">⬇ Baixar</button>
        <button class="vt-btn-text">🖨 Imprimir</button>
      </div>

      <!-- meta bar -->
      <div class="viewer-meta-bar" *ngIf="pecaSelecionada">
        <span>Juntado por <strong>{{ pecaSelecionada.autor }}</strong> – {{ pecaSelecionada.setor }} em {{ pecaSelecionada.data }} – {{ pecaSelecionada.hora }}</span>
        <span class="vt-global">
          <strong class="id-highlight">{{ pecaSelecionada.id }}</strong>
          &nbsp;·&nbsp;Pág. {{ globalPage }} de {{ processo.totalPaginas }} do processo
        </span>
      </div>

      <!-- PAGE -->
      <div class="viewer-scroll" *ngIf="pecaSelecionada">
        <div class="page-wrap" [style.transform]="'scale(' + zoom + ')'" [style.transform-origin]="'top center'">
          <div class="mock-page">
            <!-- watermark -->
            <div class="watermark">
              <span *ngFor="let _ of [1,2,3,4,5,6]">{{ pecaSelecionada.autor }}</span>
            </div>

            <!-- PAGE CONTENT -->
            <div class="page-content">
              <ng-container [ngSwitch]="pecaSelecionada.conteudo">

                <!-- CAPA -->
                <ng-container *ngSwitchCase="'CAPA_AUTO'">
                  <div class="doc-capa">
                    <div class="capa-header">
                      <div class="capa-logo">⚖️</div>
                      <div>
                        <strong>LexFlow – Sistema de Processos</strong>
                        <p>Conselho Seccional – Rio de Janeiro</p>
                      </div>
                      <div class="barcode">▐▌▐▌▌▐▌▌▐▌</div>
                    </div>
                    <div class="capa-box">
                      <div class="capa-row"><strong>Processo n.</strong> <u>{{ processo.numero }}/DSI</u> &nbsp; <strong>Classe:</strong> {{ processo.classe }}</div>
                      <div class="capa-row"><strong>Órgão Julgador:</strong> {{ processo.orgao }} &nbsp; <strong>Autuação:</strong> {{ processo.autuacao }}</div>
                      <div class="capa-row"><strong>Origem:</strong> Número do processo: {{ processo.origem }}</div>
                      <div class="capa-row"><strong>Assunto:</strong> {{ processo.assunto }}</div>
                      <div class="capa-row"><strong>Requerente(s):</strong></div>
                      <div class="capa-row capa-indent">{{ processo.requerente }}</div>
                    </div>
                  </div>
                </ng-container>

                <!-- FICHA page 1 -->
                <ng-container *ngSwitchCase="'FICHA'">
                  <ng-container [ngSwitch]="paginaAtual">
                    <div *ngSwitchCase="1" class="doc-ficha">
                      <div class="doc-title">FICHA CADASTRAL DO REQUERENTE</div>
                      <div class="ficha-row" *ngFor="let r of fichaData.slice(0,8)">
                        <span class="ficha-key">{{ r[0] }}</span>
                        <span class="ficha-val">{{ r[1] }}</span>
                      </div>
                    </div>
                    <div *ngSwitchCase="2" class="doc-ficha">
                      <div class="doc-title">FICHA CADASTRAL – Formação Profissional</div>
                      <div class="ficha-row" *ngFor="let r of fichaData.slice(8,14)">
                        <span class="ficha-key">{{ r[0] }}</span>
                        <span class="ficha-val">{{ r[1] }}</span>
                      </div>
                    </div>
                    <div *ngSwitchCase="3" class="doc-ficha">
                      <div class="doc-title">FICHA CADASTRAL – Declarações</div>
                      <div class="ficha-declaracao" *ngFor="let d of fichaDeclaracoes">
                        <div class="decl-title">{{ d.titulo }}</div>
                        <div class="decl-body">{{ d.texto }}</div>
                      </div>
                    </div>
                    <div *ngSwitchCase="4" class="doc-ficha">
                      <div class="doc-title">FICHA CADASTRAL – Assinatura</div>
                      <div style="margin-top:40px;font-size:12px;line-height:2">
                        <p>Declaro que as informações prestadas são verdadeiras e me responsabilizo por sua veracidade, estando ciente das penalidades previstas em caso de falsidade.</p>
                        <div style="margin-top:60px;text-align:center">
                          <div style="border-top:1px solid #333;width:300px;display:inline-block;padding-top:6px;">
                            LEONARDO SIQUEIRA CASTRO DA SILVA<br>
                            <small>Requerente – Rio de Janeiro, 03/02/2026</small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ng-container>
                </ng-container>

                <!-- HISTÓRICO ESCOLAR: 5 pages -->
                <ng-container *ngSwitchCase="'HISTORICO'">
                  <div class="doc-historico">
                    <div class="doc-title">HISTÓRICO ESCOLAR – Curso de Direito</div>
                    <div class="hist-inst">Universidade Federal do Rio de Janeiro – UFRJ · Bacharelado em Direito · 2018–2022</div>
                    <table class="hist-table">
                      <thead>
                        <tr><th>Disciplina</th><th>C.H.</th><th>Nota</th><th>Situação</th></tr>
                      </thead>
                      <tbody>
                        <tr *ngFor="let d of historicoPage">
                          <td>{{ d[0] }}</td>
                          <td>{{ d[1] }}</td>
                          <td>{{ d[2] }}</td>
                          <td><span class="hist-ap">{{ d[3] }}</span></td>
                        </tr>
                      </tbody>
                    </table>
                    <div class="hist-pag">Período: {{ historicoPeriodo }} · Página {{ paginaAtual }} de 5</div>
                  </div>
                </ng-container>

                <!-- DESPACHO -->
                <ng-container *ngSwitchCase="'DESPACHO'">
                  <ng-container [ngSwitch]="paginaAtual">
                    <div *ngSwitchCase="1" class="doc-texto">
                      <div class="doc-title">DESPACHO</div>
                      <p>Trata-se de pedido de inscrição originária nos quadros da Ordem dos Advogados do Brasil, Seccional do Rio de Janeiro, formulado por <strong>{{ processo.requerente }}</strong>.</p>
                      <p>Analisando os documentos juntados aos autos, verifico a necessidade de complementação da instrução processual, motivo pelo qual determino ao requerente que apresente:</p>
                      <ol>
                        <li>Histórico Escolar original ou cópia autenticada;</li>
                        <li>Certidão de aprovação no Exame de Ordem, expedida pela Comissão competente.</li>
                      </ol>
                      <p>Prazo: 15 (quinze) dias úteis, sob pena de arquivamento.</p>
                    </div>
                    <div *ngSwitchCase="2" class="doc-texto">
                      <div class="doc-title">DESPACHO – Continuação</div>
                      <p>Após análise criteriosa da documentação apresentada, verifica-se ainda a necessidade de regularização dos seguintes pontos:</p>
                      <ol start="3">
                        <li>Apresentar certidão de quitação eleitoral atualizada;</li>
                        <li>Comprovar domicílio no estado do Rio de Janeiro há mais de 1 (um) ano.</li>
                      </ol>
                      <p>Ressalto que o prazo estabelecido no despacho anterior conta a partir da data de ciência do presente despacho.</p>
                      <div class="assinatura">
                        Rio de Janeiro, 10 de fevereiro de 2026.<br>
                        <strong>CARLOS ROBERTO MENEZES</strong><br>
                        Diretor – Departamento de Seleção e Inscrição
                      </div>
                    </div>
                  </ng-container>
                </ng-container>

                <!-- PETIÇÃO -->
                <ng-container *ngSwitchCase="'PETICAO'">
                  <div class="doc-texto">
                    <div class="doc-title">PETIÇÃO</div>
                    <p>Excelentíssimo Senhor Diretor do Departamento de Seleção e Inscrição,</p>
                    <p><strong>{{ processo.requerente }}</strong>, já qualificado nos autos do processo em epígrafe, vem respeitosamente à presença de V.Sa., em cumprimento ao despacho prolatado em 10/02/2026, apresentar os documentos faltantes:</p>
                    <ul>
                      <li>Histórico Escolar – <em>documento anexo</em>;</li>
                      <li>Certidão de Aprovação no Exame de Ordem – <em>documento anexo</em>.</li>
                    </ul>
                    <p>Nestes termos, pede deferimento.</p>
                    <div class="assinatura">
                      Rio de Janeiro, 17 de fevereiro de 2026.<br>
                      <strong>{{ processo.requerente }}</strong><br>Requerente
                    </div>
                  </div>
                </ng-container>

                <!-- default doc -->
                <ng-container *ngSwitchDefault>
                  <div class="doc-default">
                    <div class="doc-default-icon">📄</div>
                    <div class="doc-default-name">{{ pecaSelecionada.titulo }}</div>
                    <div class="doc-default-meta">Documento digital – {{ pecaSelecionada.formato }}</div>
                    <div class="doc-default-box">
                      <div>Processo: {{ processo.numero }}</div>
                      <div>Documento: {{ pecaSelecionada.id }}</div>
                      <div>Juntado por: {{ pecaSelecionada.autor }}</div>
                      <div>Data: {{ pecaSelecionada.data }} às {{ pecaSelecionada.hora }}</div>
                      <div>Página {{ paginaAtual }} de {{ pecaSelecionada.paginas }}</div>
                    </div>
                  </div>
                </ng-container>

              </ng-container>
            </div>

            <!-- footer -->
            <div class="page-footer">
              <span>{{ processo.numero }}</span>
              <span>{{ pecaSelecionada.id }} · Pág. {{ globalPage }} de {{ processo.totalPaginas }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- empty state -->
      <div class="viewer-empty" *ngIf="!pecaSelecionada">
        <span>📂</span>
        <p>Selecione um documento no índice para visualizar</p>
      </div>
    </div>

    <!-- ── RIGHT: INFO PANEL ── -->
    <div class="info-panel" *ngIf="pecaSelecionada">
      <div class="info-header">Info do Documento</div>
      <div class="info-body">
        <div class="info-row" *ngFor="let r of docInfo">
          <div class="info-key">{{ r[0] }}</div>
          <div class="info-val">{{ r[1] }}</div>
        </div>
      </div>
      <div class="info-footer">
        <button class="info-btn-primary">📎 Substituir doc.</button>
        <button class="info-btn-danger">🗑 Remover</button>
      </div>
    </div>

  </div>
</div>

<ng-template #notFound>
  <div class="not-found">
    <h2>Processo não encontrado</h2>
    <a routerLink="/processos">← Voltar para lista</a>
  </div>
</ng-template>
  `,
  styles: [`
    :host { display:flex; flex-direction:column; height:calc(100vh - 54px); overflow:visible; margin:-24px; }

    /* TOP BAR */
    .viewer-topbar {
      background:#1e3a5f; color:#fff;
      padding:0 16px; height:46px;
      display:flex; align-items:center; gap:12px;
      border-bottom:2px solid var(--gold);
      flex-shrink:0;
    }
    .breadcrumb { display:flex; align-items:center; gap:8px; flex:1; min-width:0; }
    .bc-icon { font-size:18px; }
    .bc-link { color:rgba(255,255,255,0.6); font-size:13px; }
    .bc-link:hover { color:#fff; }
    .bc-sep { color:rgba(255,255,255,0.25); }
    .bc-current { color:var(--gold); font-size:13px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }

    .tb-actions { display:flex; gap:8px; flex-shrink:0; }
    .tb-btn-ghost { background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2); color:#fff; border-radius:6px; padding:4px 12px; font-size:12px; }
    .tb-btn-gold  { background:var(--gold); border:none; color:#1e3a5f; border-radius:6px; padding:4px 12px; font-size:12px; font-weight:700; }

    .s-andamento  { background:#e8f4fd; color:#1a6fa8; }
    .s-aguardando { background:#fff8e1; color:#b8860b; }
    .s-concluido  { background:#e8f5e9; color:#2e7d32; }

    /* BODY */
    .viewer-body {
      flex:1; display:flex; overflow:hidden;
    }

    /* LEFT PANEL */
    .pecas-panel {
      width:288px; background:#fff;
      display:flex; flex-direction:column;
      border-right:1px solid #ddd; flex-shrink:0;
      overflow:hidden;
    }
    .panel-tabs { display:flex; border-bottom:1px solid #ddd; flex-shrink:0; }
    .panel-tab {
      flex:1; border:none; padding:10px 4px;
      font-size:12px; font-weight:600; font-family:Inter;
      background:transparent; color:#888;
      border-bottom:2px solid transparent; margin-bottom:-1px;
    }
    .panel-tab:hover { color:#555; }
    .panel-tab.active { background:#1e3a5f; color:#fff; border-bottom-color:var(--gold); }

    .panel-search { padding:8px 10px; border-bottom:1px solid #eee; flex-shrink:0; }
    .panel-search input {
      width:100%; border:1px solid #ddd; border-radius:6px;
      padding:6px 10px; font-size:12px; outline:none;
      background:#f9f9f9; box-sizing:border-box;
    }

    .proc-meta { padding:10px 12px; background:#f0f4f8; border-bottom:1px solid #ddd; flex-shrink:0; }
    .proc-meta-label { font-size:10px; color:#aaa; text-transform:uppercase; letter-spacing:0.5px; }
    .proc-meta-num { font-size:12px; font-weight:700; color:#1e3a5f; margin-top:2px; }
    .proc-meta-sub { font-size:11px; color:#888; margin-top:2px; }

    .pecas-list { flex:1; overflow-y:auto; }

    .peca-item {
      display:flex; gap:8px; padding:10px 12px;
      border-bottom:1px solid #f0f0f0; cursor:pointer;
      border-left:3px solid transparent;
      transition:background 0.15s;
    }
    .peca-item:hover { background:#f5f8fc; }
    .peca-item.selected { background:#e8f0f8; border-left-color:#1e3a5f; }
    .peca-type-icon { font-size:16px; flex-shrink:0; margin-top:1px; }
    .peca-info { flex:1; min-width:0; }
    .peca-titulo {
      font-size:12px; font-weight:500; color:#333; line-height:1.3;
      margin-bottom:3px; overflow:hidden; text-overflow:ellipsis;
    }
    .peca-item.selected .peca-titulo { font-weight:700; color:#1e3a5f; }
    .peca-desc { font-size:10px; color:#999; line-height:1.4; margin-bottom:4px; }
    .peca-tags { display:flex; flex-wrap:wrap; gap:4px; align-items:center; margin-bottom:2px; }
    .peca-meta { font-size:10px; color:#bbb; }
    .peca-id { font-size:9px; color:#ccc; font-family:Inter; }

    .tipo-chip { font-size:9px; border-radius:3px; padding:1px 5px; font-weight:700; letter-spacing:0.3px; }
    .tipo-capa      { background:#edf2f7; color:#4a5568; }
    .tipo-documento { background:#ebf8ff; color:#1a6fa8; }
    .tipo-despacho  { background:#fefcbf; color:#744210; }
    .tipo-petição   { background:#faf5ff; color:#553c9a; }
    .tipo-certidão  { background:#f0fff4; color:#276749; }

    .empty-tab { display:flex; flex-direction:column; align-items:center; justify-content:center; flex:1; color:#ccc; gap:8px; font-size:13px; }
    .empty-tab span { font-size:36px; }

    /* CENTER */
    .viewer-center { flex:1; display:flex; flex-direction:column; overflow:hidden; min-width:0; }

    .viewer-toolbar {
      background:#3c3c3c; padding:6px 12px;
      display:flex; align-items:center; gap:6px;
      flex-shrink:0; border-bottom:1px solid #555;
    }
    .vt-title { font-size:11px; color:#ccc; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:200px; }
    .vt-sep   { color:#666; }
    .vt-id    { font-size:10px; color:var(--gold); white-space:nowrap; }
    .vt-spacer { flex:1; }
    .vt-btn {
      background:rgba(255,255,255,0.1); border:none; color:#fff;
      width:26px; height:26px; border-radius:4px; font-size:14px;
    }
    .vt-btn:disabled { opacity:0.3; cursor:default; }
    .vt-btn:not(:disabled):hover { background:rgba(255,255,255,0.2); }
    .vt-page-input {
      width:36px; text-align:center;
      background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2);
      color:#fff; border-radius:4px; padding:2px 4px; font-size:12px; outline:none;
    }
    .vt-of { font-size:11px; color:#888; }
    .vt-zoom { font-size:11px; color:#ccc; width:38px; text-align:center; }
    .vt-divider { width:1px; height:20px; background:#555; margin:0 4px; }
    .vt-btn-text { background:rgba(255,255,255,0.1); border:none; color:#ccc; border-radius:4px; padding:4px 10px; font-size:11px; }
    .vt-btn-text:hover { background:rgba(255,255,255,0.2); }

    .viewer-meta-bar {
      background:#484848; padding:4px 14px;
      display:flex; justify-content:space-between; align-items:center;
      font-size:10px; color:#999; flex-shrink:0;
    }
    .viewer-meta-bar strong { color:#ccc; }
    .vt-global { display:flex; align-items:center; gap:4px; }
    .id-highlight { color:var(--gold); font-weight:700; }

    .viewer-scroll {
      flex:1; overflow:auto; padding:24px;
      display:flex; justify-content:center; background:#525659;
    }
    .page-wrap {
      transform-origin:top center;
      margin-bottom:-100px;
    }

    /* MOCK PAGE */
    .mock-page {
      position:relative; background:#fff;
      width:595px; min-height:842px;
      padding:48px 56px 60px;
      box-shadow:0 4px 20px rgba(0,0,0,0.4);
      box-sizing:border-box; overflow:hidden;
    }
    .watermark {
      position:absolute; top:0;left:0;right:0;bottom:0;
      display:flex; flex-direction:column; justify-content:space-around;
      pointer-events:none; overflow:hidden;
    }
    .watermark span {
      color:rgba(26,111,168,0.05); font-size:12px; font-weight:700;
      transform:rotate(-35deg); white-space:nowrap; letter-spacing:2px;
      padding-left:20px;
    }
    .page-content { position:relative; z-index:1; }
    .page-footer {
      position:absolute; bottom:16px; left:56px; right:56px;
      display:flex; justify-content:space-between;
      font-size:12px; color:#000;
      border-top:1px solid #eee; padding-top:6px;
    }

    /* DOC STYLES */
    .doc-title {
      text-align:center; font-weight:700; font-size:13px;
      border-bottom:2px solid #333; padding-bottom:8px; margin-bottom:16px;
    }
    .doc-capa .capa-header {
      display:flex; align-items:center; gap:14px; margin-bottom:20px;
    }
    .capa-logo { font-size:36px; }
    .capa-header strong { display:block; font-size:13px; }
    .capa-header p { font-size:12px; color:#555; margin:2px 0 0; }
    .barcode { font-family:Inter; font-size:11px; letter-spacing:2px; margin-left:auto; }
    .capa-box { border:1.5px solid #333; padding:20px; }
    .capa-row { font-size:12px; line-height:2; }
    .capa-indent { padding-left:16px; font-weight:500; }

    .doc-ficha .ficha-row {
      display:flex; gap:8px; font-size:12px;
      border-bottom:1px solid #eee; padding:5px 0;
    }
    .ficha-key { font-weight:600; width:160px; flex-shrink:0; color:#444; }
    .ficha-val { color:#222; }
    .ficha-declaracao { margin-bottom:16px; }
    .decl-title { font-weight:700; font-size:12px; margin-bottom:4px; }
    .decl-body  { font-size:11px; color:#555; line-height:1.7; }

    .doc-texto { font-size:12px; line-height:1.9; }
    .doc-texto p { margin-bottom:12px; }
    .doc-texto ol, .doc-texto ul { padding-left:20px; margin-bottom:12px; }
    .doc-texto li { margin-bottom:4px; }
    .assinatura { margin-top:32px; text-align:right; font-size:11px; color:#555; line-height:1.8; }

    .doc-historico { font-size:12px; }
    .hist-inst { font-size:11px; color:#666; margin-bottom:12px; }
    .hist-table { width:100%; border-collapse:collapse; font-size:11px; }
    .hist-table th { background:#1e3a5f; color:#fff; padding:6px 8px; text-align:left; font-size:10px; }
    .hist-table td { padding:5px 8px; border-bottom:1px solid #f0f0f0; }
    .hist-table tr:hover td { background:#f9f9f9; }
    .hist-ap { color:#2e7d32; font-weight:600; font-size:10px; }
    .hist-pag { font-size:10px; color:#999; margin-top:12px; text-align:right; }

    .doc-default { text-align:center; padding-top:80px; }
    .doc-default-icon { font-size:64px; margin-bottom:12px; }
    .doc-default-name { font-size:15px; font-weight:600; color:#444; margin-bottom:6px; }
    .doc-default-meta { font-size:12px; color:#999; margin-bottom:20px; }
    .doc-default-box {
      background:#f5f5f5; border-radius:8px; padding:16px;
      font-size:12px; color:#666; text-align:left;
      display:inline-block; min-width:300px; line-height:2;
    }

    .viewer-empty {
      flex:1; display:flex; flex-direction:column;
      align-items:center; justify-content:center;
      color:#999; gap:12px; background:#525659;
    }
    .viewer-empty span { font-size:52px; }
    .viewer-empty p { font-size:14px; }

    /* RIGHT INFO PANEL */
    .info-panel {
      width:210px; background:#fafafa;
      border-left:1px solid #ddd;
      display:flex; flex-direction:column; flex-shrink:0;
      overflow:hidden;
    }
    .info-header {
      padding:11px 14px; border-bottom:1px solid #eee;
      font-size:11px; font-weight:700; color:#888;
      text-transform:uppercase; letter-spacing:0.5px; flex-shrink:0;
    }
    .info-body { flex:1; overflow:auto; padding:12px 14px; }
    .info-row { margin-bottom:10px; }
    .info-key { font-size:10px; color:#aaa; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:2px; }
    .info-val { font-size:12px; color:#333; word-break:break-word; }
    .info-footer { padding:12px; border-top:1px solid #eee; display:flex; flex-direction:column; gap:6px; }
    .info-btn-primary {
      background:#1e3a5f; border:none; color:#fff;
      border-radius:6px; padding:8px; font-size:12px; font-family:Inter;
    }
    .info-btn-primary:hover { background:#2a4f7a; }
    .info-btn-danger {
      background:#fff; border:1px solid #ddd; color:#e53935;
      border-radius:6px; padding:8px; font-size:12px; font-family:Inter;
    }

    .not-found { text-align:center; padding:60px; }
    .not-found h2 { color:#888; margin-bottom:12px; }
    .not-found a { color:var(--blue); }
  `]
})
export class ProcessViewerComponent implements OnInit {
  processo!: Processo;
  pecaSelecionada: Peca | null = null;
  paginaAtual = 1;
  zoom = 0.85;
  viewTab: ViewTab = 'processo';
  pecaSearch = '';

  viewTabs: ViewTab[] = ['processo', 'minutas', 'moviment.'];

  fichaData: string[][] = [
    ['Nome Completo', 'LEONARDO SIQUEIRA CASTRO DA SILVA'],
    ['CPF', '***.456.789-**'],
    ['RG', '12.345.678-9 SSP/RJ'],
    ['Data de Nasc.', '15/08/1998'],
    ['Nacionalidade', 'Brasileiro'],
    ['Estado Civil', 'Solteiro'],
    ['Endereço', 'Rua das Flores, 142, Apto 301'],
    ['Bairro', 'Tijuca'],
    ['Município / UF', 'Rio de Janeiro / RJ'],
    ['CEP', '20.530-010'],
    ['Telefone', '(21) 9 8765-4321'],
    ['E-mail', 'leonardo.silva@email.com'],
    ['Instituição', 'Universidade Federal do Rio de Janeiro – UFRJ'],
    ['Curso', 'Bacharelado em Direito'],
    ['Início', '03/2018'],
    ['Conclusão', '12/2022'],
    ['IRA / CR', '8.7 / 10.0'],
    ['Exame de Ordem', '40.º Exame – 2º Fase aprovado em 10/2023'],
  ];

  fichaDeclaracoes = [
    { titulo: 'I. Capacidade Civil', texto: 'Declaro possuir plena capacidade civil, não sendo absolutamente ou relativamente incapaz nos termos da legislação vigente.' },
    { titulo: 'II. Idoneidade Moral', texto: 'Declaro não ter sido condenado por crime infamante, não estar em débito com anuidades de entidades classistas e não ter sofrido punição em outro conselho profissional.' },
    { titulo: 'III. Incompatibilidade', texto: 'Declaro não exercer atividade incompatível ou impedida com o exercício da advocacia, conforme art. 28 do Estatuto da Advocacia.' },
  ];

  historicoData: string[][][] = [
    [
      ['Introdução ao Direito', '60h', '9.0', 'Aprovado'],
      ['Teoria Geral do Estado', '60h', '8.5', 'Aprovado'],
      ['Direito Civil I – Parte Geral', '90h', '8.0', 'Aprovado'],
      ['Direito Constitucional I', '90h', '9.5', 'Aprovado'],
      ['Metodologia Jurídica', '60h', '8.0', 'Aprovado'],
      ['Sociologia Jurídica', '60h', '8.5', 'Aprovado'],
    ], [
      ['Direito Civil II – Obrigações', '90h', '7.5', 'Aprovado'],
      ['Direito Penal I – Parte Geral', '90h', '8.0', 'Aprovado'],
      ['Direito Administrativo I', '90h', '9.0', 'Aprovado'],
      ['Direito Processual Civil I', '90h', '8.5', 'Aprovado'],
      ['Filosofia do Direito', '60h', '9.0', 'Aprovado'],
      ['Direito Internacional Público', '60h', '8.0', 'Aprovado'],
    ], [
      ['Direito Civil III – Contratos', '90h', '8.5', 'Aprovado'],
      ['Direito Tributário', '90h', '9.0', 'Aprovado'],
      ['Direito do Trabalho I', '90h', '8.5', 'Aprovado'],
      ['Direito Empresarial I', '90h', '8.0', 'Aprovado'],
      ['Direito Processual Penal', '90h', '8.5', 'Aprovado'],
    ], [
      ['Direito Civil IV – Família', '90h', '9.0', 'Aprovado'],
      ['Direito Civil V – Sucessões', '90h', '8.5', 'Aprovado'],
      ['Direito Ambiental', '60h', '9.5', 'Aprovado'],
      ['Estágio Supervisionado I', '120h', 'APR', 'Aprovado'],
      ['Direito Processual Civil II', '90h', '8.0', 'Aprovado'],
    ], [
      ['TCC – Monografia', '120h', '9.2', 'Aprovado'],
      ['Estágio Supervisionado II', '120h', 'APR', 'Aprovado'],
      ['Prática Processual Cível', '90h', '8.5', 'Aprovado'],
      ['Prática Processual Penal', '90h', '8.0', 'Aprovado'],
      ['Ética Profissional OAB', '60h', '9.5', 'Aprovado'],
    ]
  ];

  historicoPeriodos = ['1.º e 2.º Semestres / 2018', '3.º e 4.º Semestres / 2019', '5.º e 6.º Semestres / 2020', '7.º e 8.º Semestres / 2021', '9.º e 10.º Semestres / 2022'];

  get historicoPage(): string[][] {
    return this.historicoData[Math.min(this.paginaAtual - 1, 4)];
  }
  get historicoPeriodo(): string {
    return this.historicoPeriodos[Math.min(this.paginaAtual - 1, 4)];
  }

  get globalPage(): number {
    if (!this.pecaSelecionada) return 0;
    return this.pecaSelecionada.paginaInicio + this.paginaAtual - 1;
  }

  get filteredPecas(): Peca[] {
    const q = this.pecaSearch.toLowerCase();
    if (!q) return this.processo.pecas;
    return this.processo.pecas.filter(p =>
      p.titulo.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.tipo.toLowerCase().includes(q)
    );
  }

  get docInfo(): string[][] {
    if (!this.pecaSelecionada) return [];
    const p = this.pecaSelecionada;
    const end = p.paginas > 1 ? `${p.paginaInicio}–${p.paginaInicio + p.paginas - 1}` : `${p.paginaInicio}`;
    return [
      ['ID', p.id],
      ['Tipo', p.tipo],
      ['Páginas', `${p.paginas} página${p.paginas > 1 ? 's' : ''}`],
      ['Pág. global', end],
      ['Data', p.data],
      ['Hora', p.hora],
      ['Formato', p.formato],
      ['Autor', p.autor],
      ['Setor', p.setor],
    ];
  }

  constructor(private route: ActivatedRoute, private data: DataService) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    const proc = this.data.getProcesso(id);
    if (proc) {
      this.processo = proc;
      this.pecaSelecionada = proc.pecas[0];
    }
  }

  selectPeca(p: Peca): void {
    this.pecaSelecionada = p;
    this.paginaAtual = 1;
  }

  prevPage(): void { if (this.paginaAtual > 1) this.paginaAtual--; }
  nextPage(): void {
    if (this.pecaSelecionada && this.paginaAtual < this.pecaSelecionada.paginas) this.paginaAtual++;
  }

  onPageInput(e: Event): void {
    const v = parseInt((e.target as HTMLInputElement).value);
    if (this.pecaSelecionada && v >= 1 && v <= this.pecaSelecionada.paginas) {
      this.paginaAtual = v;
    }
  }

  clamp(v: number): number { return Math.min(2, Math.max(0.4, +v.toFixed(1))); }

  tipoIcon(tipo: string): string {
    const m: Record<string, string> = { CAPA: '⬛', DOCUMENTO: '📄', DESPACHO: '📋', PETIÇÃO: '📝', CERTIDÃO: '🏅' };
    return m[tipo] ?? '📄';
  }

  statusClass(s: string): string {
    if (s === 'Em andamento') return 's-andamento';
    if (s === 'Aguardando documentos') return 's-aguardando';
    return 's-concluido';
  }
}

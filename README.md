# ⚖️ LexFlow – Sistema de Gestão de Processos Jurídicos

Protótipo de sistema de gestão de processos jurídicos desenvolvido em **Angular 17**.

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+ 
- npm 9+

### Instalação e execução

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm start
# ou
ng serve

# Acesse: http://localhost:4200
```

### Build para produção
```bash
ng build
# Output em /dist/lexflow
```

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── components/
│   │   ├── sidebar/          # Menu lateral recolhível
│   │   └── topbar/           # Barra superior
│   ├── data/
│   │   └── data.service.ts   # Mock de dados (processos + movimentações)
│   ├── models/
│   │   └── processo.model.ts # Interfaces TypeScript
│   ├── pages/
│   │   ├── dashboard/        # Página inicial com stats e resumo
│   │   ├── process-list/     # Listagem com filtros e busca
│   │   └── process-viewer/   # Visualizador com índice de peças
│   ├── app.component.ts      # Shell principal
│   └── app.routes.ts         # Rotas
└── styles.css                # Estilos globais + variáveis CSS
```

---

## 📄 Funcionalidades implementadas

### Dashboard
- Cards de métricas (total, em andamento, aguardando, concluídos)
- Lista de processos recentes com link direto
- Feed de atividade recente

### Lista de Processos
- Tabela com todos os processos
- Filtros por status (chip buttons)
- Busca por cliente, número ou tipo
- Badges de prioridade e status
- Link direto para o visualizador

### Visualizador de Processo ⭐
- **Índice de peças autuadas** na sidebar esquerda
  - Cada documento é um item clicável com ID único
  - Tipo colorido (CAPA, DOCUMENTO, DESPACHO, PETIÇÃO, CERTIDÃO)
  - Contagem de páginas por peça
  - Data/hora de juntada
- **Visualizador central** estilo PDF
  - Toolbar com zoom (−/+) e navegação de página
  - Barra de metadados: autor · setor · data · ID · página global
  - Marca d'água diagonal do autor
  - Rodapé com número do processo + ID da peça + página global
- **Documentos com múltiplas páginas** (renderizadas individualmente):
  - *Ficha Cadastral* – 4 páginas (dados pessoais, formação, declarações, assinatura)
  - *Histórico Escolar* – 5 páginas (disciplinas por semestre)
  - *Despacho* – 2 páginas
- **Painel direito** com metadados completos do documento selecionado

---

## 🗂️ Dados de exemplo incluídos

| # | Processo | Tipo | Status |
|---|----------|------|--------|
| 1 | 19.0000.2026.006420-0 | Inscrição Originária | Em andamento |
| 2 | 2026.001.004821-3 | Contrato Empresarial | Em andamento |
| 3 | 2026.001.004530-1 | Trabalhista | Aguardando documentos |

---

## 🔧 Próximos passos (produção)

- [ ] Backend: **NestJS** + **PostgreSQL** + TypeORM
- [ ] Autenticação JWT com refresh token
- [ ] Multi-tenant: cada escritório isolado por `tenantId`
- [ ] Upload real de documentos (S3/MinIO)
- [ ] Geração de PDF server-side (Puppeteer)
- [ ] Notificações por e-mail e WhatsApp para prazos
- [ ] Módulo financeiro (honorários, custas)
- [ ] App mobile (Ionic/Capacitor reutilizando este projeto Angular)

---

## 🛠️ Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Angular 17 (Standalone Components) |
| Roteamento | Angular Router (lazy loading) |
| Estilo | CSS puro com variáveis CSS |
| Fontes | Google Fonts (Lora + Inter) |
| Estado | Serviços Angular (sem NgRx neste protótipo) |
| Build | Angular CLI / esbuild |

---

*Desenvolvido como protótipo comercial – LexFlow v1.0*

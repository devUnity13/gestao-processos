import { Injectable } from '@angular/core';
import { Processo, Movimentacao } from '../models/processo.model';

@Injectable({ providedIn: 'root' })
export class DataService {

  readonly processos: Processo[] = [
    {
      id: '006420',
      numero: '19.0000.2026.006420-0',
      classe: 'Inscrição Originária',
      orgao: 'Departamento de Seleção e Inscrição',
      autuacao: '03/02/2026',
      origem: '1.480/2026',
      assunto: 'Pedido de inscrição originária de LEONARDO SIQUEIRA CASTRO DA SILVA',
      requerente: 'LEONARDO SIQUEIRA CASTRO DA SILVA',
      status: 'Em andamento',
      prioridade: 'Alta',
      tipo: 'Inscrição Originária',
      responsavel: 'Dra. Rayssa Fontes da Silva',
      setor: 'Dep. Seleção e Inscrição',
      criado: '03/02/2026',
      atualizado: '22/02/2026',
      totalPaginas: 54,
      pecas: [
        {
          id: 'ID#14260611', titulo: 'Capa', tipo: 'CAPA',
          descricao: 'Capa de documento digital gerada automaticamente via SGD.',
          paginas: 1, paginaInicio: 1,
          data: '03/02/2026', hora: '11:49',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'CAPA_AUTO'
        },
        {
          id: 'ID#14254923', titulo: 'Ficha Cadastral', tipo: 'DOCUMENTO',
          descricao: 'Ficha de cadastro do requerente com dados pessoais e profissionais.',
          paginas: 4, paginaInicio: 2,
          data: '03/02/2026', hora: '11:49',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'FICHA'
        },
        {
          id: 'ID#14254924', titulo: 'Documento de Identidade', tipo: 'DOCUMENTO',
          descricao: null,
          paginas: 1, paginaInicio: 6,
          data: '03/02/2026', hora: '11:49',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'RG'
        },
        {
          id: 'ID#14254925', titulo: 'CPF', tipo: 'DOCUMENTO',
          descricao: null,
          paginas: 1, paginaInicio: 7,
          data: '03/02/2026', hora: '11:49',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'CPF'
        },
        {
          id: 'ID#14254926', titulo: 'Certidão de Nascimento / Casamento / União Estável', tipo: 'DOCUMENTO',
          descricao: null,
          paginas: 1, paginaInicio: 8,
          data: '03/02/2026', hora: '11:49',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'CERTIDAO'
        },
        {
          id: 'ID#14254927', titulo: 'Certificado de Reservista', tipo: 'DOCUMENTO',
          descricao: null,
          paginas: 1, paginaInicio: 9,
          data: '03/02/2026', hora: '11:49',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'RESERVISTA'
        },
        {
          id: 'ID#14254928', titulo: 'Comprovante de Residência', tipo: 'DOCUMENTO',
          descricao: null,
          paginas: 2, paginaInicio: 10,
          data: '03/02/2026', hora: '11:49',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'RESIDENCIA'
        },
        {
          id: 'ID#14254929', titulo: 'Diploma de Bacharel em Direito', tipo: 'DOCUMENTO',
          descricao: 'Diploma de conclusão do curso de Direito emitido por instituição reconhecida pelo MEC.',
          paginas: 3, paginaInicio: 12,
          data: '03/02/2026', hora: '11:50',
          autor: 'RAYSSA FONTES DA SILVA',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'DIPLOMA'
        },
        {
          id: 'ID#14261045', titulo: 'Despacho de Instrução', tipo: 'DESPACHO',
          descricao: 'Despacho determinando a instrução do feito e solicitando complementação de documentos.',
          paginas: 2, paginaInicio: 15,
          data: '10/02/2026', hora: '14:23',
          autor: 'CARLOS ROBERTO MENEZES',
          setor: 'Departamento de Seleção e Inscrição',
          formato: 'PDF', conteudo: 'DESPACHO'
        },
        {
          id: 'ID#14271830', titulo: 'Petição – Complementação Documental', tipo: 'PETIÇÃO',
          descricao: 'Petição do requerente apresentando os documentos solicitados no despacho de instrução.',
          paginas: 1, paginaInicio: 17,
          data: '17/02/2026', hora: '09:11',
          autor: 'LEONARDO SIQUEIRA CASTRO DA SILVA',
          setor: 'Peticionamento Eletrônico',
          formato: 'PDF', conteudo: 'PETICAO'
        },
        {
          id: 'ID#14271831', titulo: 'Histórico Escolar', tipo: 'DOCUMENTO',
          descricao: 'Histórico escolar completo do curso de Direito com todas as disciplinas cursadas.',
          paginas: 5, paginaInicio: 18,
          data: '17/02/2026', hora: '09:12',
          autor: 'LEONARDO SIQUEIRA CASTRO DA SILVA',
          setor: 'Peticionamento Eletrônico',
          formato: 'PDF', conteudo: 'HISTORICO'
        },
        {
          id: 'ID#14285012', titulo: 'Certidão de Aprovação no Exame de Ordem', tipo: 'CERTIDÃO',
          descricao: 'Certidão emitida pela Comissão do Exame de Ordem comprovando aprovação nas duas fases.',
          paginas: 1, paginaInicio: 23,
          data: '22/02/2026', hora: '16:40',
          autor: 'SISTEMA EXAME DE ORDEM',
          setor: 'Peticionamento Eletrônico',
          formato: 'PDF', conteudo: 'EXAME'
        }
      ]
    },
    {
      id: '004821',
      numero: '2026.001.004821-3',
      classe: 'Contrato Empresarial',
      orgao: 'Contratos Corporativos',
      autuacao: '12/01/2026',
      origem: '2.100/2026',
      assunto: 'Contrato de prestação de serviços entre Grupo Minerva S.A. e TechSoft Ltda.',
      requerente: 'Grupo Minerva S.A.',
      status: 'Em andamento',
      prioridade: 'Alta',
      tipo: 'Contrato Empresarial',
      responsavel: 'Dr. André Fonseca',
      setor: 'Contratos Corporativos',
      criado: '12/01/2026',
      atualizado: '22/02/2026',
      totalPaginas: 28,
      pecas: [
        {
          id: 'ID#15100001', titulo: 'Capa', tipo: 'CAPA',
          descricao: 'Capa de documento digital gerada automaticamente via SGD.',
          paginas: 1, paginaInicio: 1,
          data: '12/01/2026', hora: '09:00',
          autor: 'ANDRÉ FONSECA',
          setor: 'Contratos Corporativos',
          formato: 'PDF', conteudo: 'CAPA_AUTO'
        },
        {
          id: 'ID#15100002', titulo: 'Contrato Social – Grupo Minerva S.A.', tipo: 'DOCUMENTO',
          descricao: 'Contrato social consolidado da empresa contratante.',
          paginas: 6, paginaInicio: 2,
          data: '12/01/2026', hora: '09:05',
          autor: 'ANDRÉ FONSECA',
          setor: 'Contratos Corporativos',
          formato: 'PDF', conteudo: 'CONTRATO_SOCIAL'
        },
        {
          id: 'ID#15100003', titulo: 'Procuração', tipo: 'DOCUMENTO',
          descricao: null,
          paginas: 2, paginaInicio: 8,
          data: '12/01/2026', hora: '09:10',
          autor: 'ANDRÉ FONSECA',
          setor: 'Contratos Corporativos',
          formato: 'PDF', conteudo: 'PROCURACAO'
        },
        {
          id: 'ID#15100004', titulo: 'NDA – Acordo de Confidencialidade', tipo: 'DOCUMENTO',
          descricao: 'Non-Disclosure Agreement assinado pelas partes.',
          paginas: 3, paginaInicio: 10,
          data: '12/01/2026', hora: '09:15',
          autor: 'ANDRÉ FONSECA',
          setor: 'Contratos Corporativos',
          formato: 'PDF', conteudo: 'NDA'
        },
        {
          id: 'ID#15100005', titulo: 'Minuta do Contrato de Prestação de Serviços', tipo: 'DOCUMENTO',
          descricao: 'Minuta completa do contrato elaborada pelo setor jurídico para revisão das partes.',
          paginas: 12, paginaInicio: 13,
          data: '15/01/2026', hora: '14:30',
          autor: 'ANDRÉ FONSECA',
          setor: 'Contratos Corporativos',
          formato: 'PDF', conteudo: 'MINUTA_CONTRATO'
        },
        {
          id: 'ID#15100006', titulo: 'Despacho – Revisão Contratual', tipo: 'DESPACHO',
          descricao: 'Despacho solicitando ajuste da cláusula 7ª referente a penalidades.',
          paginas: 1, paginaInicio: 25,
          data: '20/01/2026', hora: '11:00',
          autor: 'BEATRIZ LIMA',
          setor: 'Contratos Corporativos',
          formato: 'PDF', conteudo: 'DESPACHO'
        },
        {
          id: 'ID#15100007', titulo: 'Petição – Resposta à Revisão', tipo: 'PETIÇÃO',
          descricao: 'Resposta da parte contratada às observações do despacho de revisão.',
          paginas: 2, paginaInicio: 26,
          data: '22/01/2026', hora: '16:00',
          autor: 'GRUPO MINERVA S.A.',
          setor: 'Peticionamento Eletrônico',
          formato: 'PDF', conteudo: 'PETICAO'
        }
      ]
    },
    {
      id: '004530',
      numero: '2026.001.004530-1',
      classe: 'Reclamação Trabalhista',
      orgao: 'Direito do Trabalho',
      autuacao: '05/01/2026',
      origem: '1.200/2026',
      assunto: 'Reclamação trabalhista – Maria Cláudia Pereira vs. Empresa XYZ Ltda.',
      requerente: 'Maria Cláudia Pereira',
      status: 'Aguardando documentos',
      prioridade: 'Média',
      tipo: 'Trabalhista',
      responsavel: 'Dra. Beatriz Lima',
      setor: 'Direito do Trabalho',
      criado: '05/01/2026',
      atualizado: '19/02/2026',
      totalPaginas: 18,
      pecas: [
        {
          id: 'ID#15200001', titulo: 'Capa', tipo: 'CAPA',
          descricao: 'Capa de documento digital gerada automaticamente via SGD.',
          paginas: 1, paginaInicio: 1,
          data: '05/01/2026', hora: '10:00',
          autor: 'BEATRIZ LIMA',
          setor: 'Direito do Trabalho',
          formato: 'PDF', conteudo: 'CAPA_AUTO'
        },
        {
          id: 'ID#15200002', titulo: 'CTPS – Carteira de Trabalho', tipo: 'DOCUMENTO',
          descricao: null,
          paginas: 2, paginaInicio: 2,
          data: '05/01/2026', hora: '10:05',
          autor: 'BEATRIZ LIMA',
          setor: 'Direito do Trabalho',
          formato: 'PDF', conteudo: 'CTPS'
        },
        {
          id: 'ID#15200003', titulo: 'Rescisão Contratual', tipo: 'DOCUMENTO',
          descricao: 'Termo de rescisão contratual com valores discriminados.',
          paginas: 3, paginaInicio: 4,
          data: '05/01/2026', hora: '10:08',
          autor: 'BEATRIZ LIMA',
          setor: 'Direito do Trabalho',
          formato: 'PDF', conteudo: 'RESCISAO'
        },
        {
          id: 'ID#15200004', titulo: 'Holerites (últimos 6 meses)', tipo: 'DOCUMENTO',
          descricao: 'Comprovantes de pagamento de salário dos últimos 6 meses.',
          paginas: 6, paginaInicio: 7,
          data: '05/01/2026', hora: '10:10',
          autor: 'BEATRIZ LIMA',
          setor: 'Direito do Trabalho',
          formato: 'PDF', conteudo: 'HOLERITES'
        },
        {
          id: 'ID#15200005', titulo: 'Despacho – Solicitação de Documentos Complementares', tipo: 'DESPACHO',
          descricao: 'Despacho solicitando extratos bancários e comprovante de registro no e-Social.',
          paginas: 1, paginaInicio: 13,
          data: '19/02/2026', hora: '15:30',
          autor: 'BEATRIZ LIMA',
          setor: 'Direito do Trabalho',
          formato: 'PDF', conteudo: 'DESPACHO'
        }
      ]
    }
  ];

  readonly movimentacoesPorProcesso: Record<string, Movimentacao[]> = {
    '006420': [
      { data: '22/02/2026 – 16:40', acao: 'Certidão anexada', desc: 'Certidão de Aprovação no Exame de Ordem juntada pelo requerente.', autor: 'SISTEMA EXAME DE ORDEM' },
      { data: '17/02/2026 – 09:12', acao: 'Histórico Escolar anexado', desc: 'Histórico escolar enviado via Peticionamento Eletrônico.', autor: 'LEONARDO SIQUEIRA CASTRO DA SILVA' },
      { data: '17/02/2026 – 09:11', acao: 'Petição protocolada', desc: 'Petição de complementação documental protocolada pelo requerente.', autor: 'LEONARDO SIQUEIRA CASTRO DA SILVA' },
      { data: '10/02/2026 – 14:23', acao: 'Despacho emitido', desc: 'Despacho de instrução emitido solicitando documentos complementares.', autor: 'CARLOS ROBERTO MENEZES' },
      { data: '03/02/2026 – 11:50', acao: 'Diploma juntado', desc: 'Diploma de Bacharel em Direito anexado ao processo.', autor: 'RAYSSA FONTES DA SILVA' },
      { data: '03/02/2026 – 11:49', acao: 'Processo autuado', desc: 'Processo autuado e documentos iniciais digitalizados e juntados.', autor: 'RAYSSA FONTES DA SILVA' },
      { data: '03/02/2026 – 11:00', acao: 'Processo criado', desc: 'Processo aberto no sistema com número de origem 1.480/2026.', autor: 'SISTEMA' }
    ],
    '004821': [
      { data: '22/01/2026 – 16:00', acao: 'Petição protocolada', desc: 'Resposta da parte contratada às observações do despacho.', autor: 'GRUPO MINERVA S.A.' },
      { data: '20/01/2026 – 11:00', acao: 'Despacho emitido', desc: 'Despacho solicitando ajuste da cláusula 7ª.', autor: 'BEATRIZ LIMA' },
      { data: '15/01/2026 – 14:30', acao: 'Minuta juntada', desc: 'Minuta completa do contrato elaborada e juntada para revisão.', autor: 'ANDRÉ FONSECA' },
      { data: '12/01/2026 – 09:00', acao: 'Processo autuado', desc: 'Processo aberto e documentos iniciais juntados.', autor: 'ANDRÉ FONSECA' }
    ],
    '004530': [
      { data: '19/02/2026 – 15:30', acao: 'Despacho emitido', desc: 'Despacho solicitando extratos bancários e comprovante do e-Social.', autor: 'BEATRIZ LIMA' },
      { data: '05/01/2026 – 10:10', acao: 'Holerites anexados', desc: 'Comprovantes de pagamento dos últimos 6 meses juntados.', autor: 'BEATRIZ LIMA' },
      { data: '05/01/2026 – 10:00', acao: 'Processo autuado', desc: 'Reclamação trabalhista autuada e documentos juntados.', autor: 'BEATRIZ LIMA' }
    ]
  };

  getProcesso(id: string): Processo | undefined {
    return this.processos.find(p => p.id === id);
  }

  getMovimentacoes(id: string): Movimentacao[] {
    return this.movimentacoesPorProcesso[id] ?? [];
  }
}

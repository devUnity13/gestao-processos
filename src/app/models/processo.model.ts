export type StatusProcesso = 'Em andamento' | 'Aguardando documentos' | 'Concluído';
export type Prioridade     = 'Alta' | 'Média' | 'Baixa';
export type TipoPeca       = 'CAPA' | 'DOCUMENTO' | 'DESPACHO' | 'PETIÇÃO' | 'CERTIDÃO';

export interface Peca {
  id:           string;
  titulo:       string;
  tipo:         TipoPeca;
  descricao:    string | null;
  paginas:      number;
  paginaInicio: number;
  data:         string;
  hora:         string;
  autor:        string;
  setor:        string;
  formato:      string;
  conteudo:     string;
}

export interface Processo {
  id:           string;
  numero:       string;
  classe:       string;
  orgao:        string;
  autuacao:     string;
  origem:       string;
  assunto:      string;
  requerente:   string;
  status:       StatusProcesso;
  prioridade:   Prioridade;
  tipo:         string;
  responsavel:  string;
  setor:        string;
  criado:       string;
  atualizado:   string;
  totalPaginas: number;
  pecas:        Peca[];
}

export interface Movimentacao {
  data:  string;
  acao:  string;
  desc:  string;
  autor: string;
}

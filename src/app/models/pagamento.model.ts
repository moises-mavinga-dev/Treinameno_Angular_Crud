import { Reserva } from "./reserva.model";

export enum StatusPagamento {
  Pendente = 0,
  Aprovado = 1,
  Recusado = 2,
  Cancelado = 3
}

export interface Pagamento {
  id: string;
  reservaId: string;
  reserva: Reserva;
  valor: number;
  metodoPagamento: string;
  dataPagamento: Date;
  status: StatusPagamento;
}
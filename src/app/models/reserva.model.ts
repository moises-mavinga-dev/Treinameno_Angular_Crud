import { Pacote } from "./Pacote.model";
import { Pagamento } from "./pagamento.model";
import { Usuario } from "./usuario.model";


export enum StatusReserva {
  Pendente = 0,
  Confirmada = 1,
  Cancelada = 2
}

export interface Reserva {
  id: string;
  usuarioId: string;
  usuario: Usuario;
  pacoteId: string;
  pacote: Pacote;
  dataReserva: Date;
  statusReserva: StatusReserva;
  pagamento?: Pagamento;
}
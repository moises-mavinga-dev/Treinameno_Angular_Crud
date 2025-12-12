import { Destino } from "./destino.model";
import { Reserva } from "./reserva.model";


export interface Pacote {
  id: string;
  nome: string;
  preco: number;
  duracaoDias: number;
  disponibilidade: number;
  destinoId: string;
  destino: Destino;
  reservas: Reserva[];
}

export interface PacoteCreacaoDto{
   nome: string;
 preco: number;
 duracaoDias: number;
 disponibilidade: number;
 destinoId: string;
}
export interface PacoteUpdateDto{
   nome: string;
 preco: number;
 duracaoDias: number;
 disponibilidade: number;
 destinoId: string;
}

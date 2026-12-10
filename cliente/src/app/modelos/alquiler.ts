export interface DatosAlquiler {
  usuarioId: number;
  viviendaId: number;
  entrada: string;
  salida: string;
}

export interface Alquiler extends DatosAlquiler {
  id: number;
  cliente: string;
  vivienda: string;
  precioPorNoche: number;
  total: number;
}

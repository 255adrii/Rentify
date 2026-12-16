export interface DatosVivienda {
  titulo: string;
  ciudad: string;
  precioPorNoche: number;
}

export interface Vivienda extends DatosVivienda {
  id: number;
}

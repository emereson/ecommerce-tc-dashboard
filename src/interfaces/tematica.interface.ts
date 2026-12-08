import {
  CategoriaClase,
  TipClase,
} from "./ajustes/categoriaFormatos.interface";

export interface FormTematica {
  img_tematica: string;
  nombre_tematica: string;
  color_tematica: string;
  mostrar_carrusel: boolean;
}

export interface Tematica {
  id: number;
  img_tematica: string;
  nombre_tematica: string;
  color_tematica: string;
  mostrar_carrusel: boolean;
}

export interface CategoriaClaseId {
  id: number;
  clase_id: number;
  categoria_clase_id: number;

  categoria_clase: CategoriaClase;
}

export interface TipClaseId {
  id: number;
  clase_id: number;
  tip_clase_id: number;
  tip_clase: TipClase;
}

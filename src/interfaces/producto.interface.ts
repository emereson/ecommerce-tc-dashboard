import { Categoria, Formato } from "./ajustes/categoriaFormatos.interface";
import { Tematica } from "./tematica.interface";

export interface ImagenProducto {
  id: number;
  producto_id: number;
  url_banner: string;
}

export interface Producto {
  id: number;
  tematica_id: number;
  categoria_id: number;
  formato_id: number;
  imagen_principal: string;
  nombre_producto: string;
  descripcion_corta: string;
  descripcion_detallada: string;
  archivo_digital_drive: string;
  video_referencia?: string | null;
  precio_soles?: number | string | null;
  precio_dolares?: number | string | null;
  importante_antes_comprar?: string | null;
  status: "ACTIVO" | "INACTIVO";
  mostrar_inicio: boolean;
  producto_destacado: boolean;
  imagenes_productos?: ImagenProducto[];
  tematica?: Tematica;
  categoria?: Categoria;
  formato?: Formato;
}

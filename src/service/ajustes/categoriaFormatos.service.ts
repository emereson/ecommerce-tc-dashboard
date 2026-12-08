import {
  Categoria,
  Formato,
} from "@/src/interfaces/ajustes/categoriaFormatos.interface";
import instance from "../axiosInstance";

export async function getCategorias() {
  const res = await instance.get(`/ajustes/categorias`);
  return res.data.categorias;
}

export async function postCategoria(data: Categoria) {
  const res = await instance.post(`/ajustes/categorias`, data);

  return res.data.categoria;
}

export async function updateCategoria(data: Categoria, id: number) {
  const res = await instance.patch(`/ajustes/categorias/${id}`, data);

  return res.data.categoria;
}

export async function deleteCategoria(id: number) {
  const res = await instance.delete(`/ajustes/categorias/${id}`);

  return res.data;
}

// tips

export async function getFormatos() {
  const res = await instance.get(`/ajustes/formatos`);
  return res.data.formatos;
}

export async function postFormato(data: Formato) {
  const res = await instance.post(`/ajustes/formatos`, data);

  return res.data.formato;
}

export async function updateFormato(data: Formato, id: number) {
  const res = await instance.patch(`/ajustes/formatos/${id}`, data);

  return res.data.formato;
}

export async function deleteFormato(id: number) {
  const res = await instance.delete(`/ajustes/formatos/${id}`);

  return res.data;
}

import instance from "./axiosInstance";
import { Producto } from "@/src/interfaces/producto.interface";

export async function getProductos(): Promise<Producto[]> {
  const res = await instance.get("/productos");
  return res.data.productos ?? res.data.data ?? [];
}

export async function getProductoById(id: string | number): Promise<Producto> {
  const res = await instance.get(`/productos/${id}`);
  return res.data.producto ?? res.data.data;
}

export async function createProducto(formData: FormData) {
  const res = await instance.post("/productos", formData);
  return res.data;
}

export async function updateProducto(id: string | number, formData: FormData) {
  const res = await instance.patch(`/productos/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
}

export async function deleteProducto(id: string | number) {
  const res = await instance.delete(`/productos/${id}`);
  return res.data;
}

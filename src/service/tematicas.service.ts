import instance from "./axiosInstance";

export async function getTematicas() {
  const res = await instance.get(`/tematicas`);

  return res.data.tematicas;
}

export async function postTematica(data: FormData) {
  const res = await instance.post(`/tematicas`, data);

  return res.data.tematica;
}

export async function updateTematica(data: FormData, id: number) {
  const res = await instance.patch(`/tematicas/${id}`, data);

  return res.data.tematica;
}

export async function deleteTematica(id: number) {
  const res = await instance.delete(`/tematicas/${id}`);

  return res.data;
}

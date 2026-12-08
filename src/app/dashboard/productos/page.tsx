"use client";

import Loading from "@/src/components/Loading";
import { Producto } from "@/src/interfaces/producto.interface";
import { getProductos } from "@/src/service/producto.service"; // Ajusta la ruta si el archivo se llama distinto
import { handleAxiosError } from "@/utils/errorHandler";
import { Button } from "@heroui/react";
import { motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { LuPackage, LuPlus } from "react-icons/lu";
import CardProducto from "./componentes/CardProducto";
import ModalNuevoProducto from "./componentes/crudTematicas/ModalNuevoProducto";
import ModalEditarProducto from "./componentes/crudTematicas/ModalEditarProducto";
import ModalEliminarProducto from "./componentes/crudTematicas/ModalEliminarProducto";

// Modales (descomentar cuando los crees)
// import ModalNuevoProducto from "./componentes/crudProductos/ModalNuevoProducto";
// import ModalEditarProducto from "./componentes/crudProductos/ModalEditarProducto";
// import ModalEliminarProducto from "./componentes/crudProductos/ModalEliminarProducto";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

export default function Productos() {
  const [openModal, setOpenModal] = useState(false);
  const [selectModal, setSelectModal] = useState("");
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedProducto, setSelectedProducto] = useState<Producto | null>(
    null,
  );

  const gfindProductos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getProductos();
      setProductos(res);
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    gfindProductos();
  }, [gfindProductos]);

  const handleNew = () => {
    setSelectedProducto(null);
    setSelectModal("nuevo_producto");
    setOpenModal(true);
  };

  const handleEdit = (producto: Producto) => {
    setSelectedProducto(producto);
    setSelectModal("editar_producto");
    setOpenModal(true);
  };

  const handleDelete = (producto: Producto) => {
    setSelectedProducto(producto);
    setSelectModal("eliminar_producto");
    setOpenModal(true);
  };

  return (
    <main className="w-full min-h-screen bg-slate-50 pb-12 overflow-y-auto">
      {/* HEADER SUPERIOR FLOTANTE */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-5 md:px-10 shadow-sm shadow-slate-100">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#fce4ec] text-[#e6206b] rounded-xl shadow-inner border border-pink-100">
              <LuPackage className="text-2xl" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-800 leading-tight font-['Quicksand']">
                Gestión de Productos
              </h1>
              <p className="text-sm text-slate-500 font-medium">
                Administra tu catálogo digital, precios e imágenes.
              </p>
            </div>
          </div>

          <Button
            className="bg-gradient-to-r from-[#e6206b] to-[#ff4b8b] hover:from-[#c21455] hover:to-[#e6206b] text-white font-bold shadow-lg shadow-pink-200 px-6 py-2.5 rounded-xl flex items-center gap-2 transition-all hover:scale-[1.02] border-0"
            onPress={handleNew}
            startContent={<LuPlus className="text-xl stroke-[3]" />}
          >
            Nuevo Producto
          </Button>
        </div>
      </div>

      <motion.div
        className="max-w-[1400px] mx-auto p-6 md:p-10 space-y-6 mt-2"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/* INDICADOR DE CARGA */}
        {loading && (
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center py-16"
          >
            <Loading />
            <p className="mt-4 text-[#e6206b] font-medium animate-pulse">
              Cargando catálogo de productos...
            </p>
          </motion.div>
        )}

        {/* CUADRÍCULA DE PRODUCTOS */}
        {!loading && productos.length > 0 && (
          <motion.section
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6"
          >
            {productos.map((producto) => (
              <CardProducto
                key={producto.id}
                producto={producto}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </motion.section>
        )}

        {/* ESTADO VACÍO */}
        {!loading && productos.length === 0 && (
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-300"
          >
            <LuPackage className="text-6xl text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-700 font-['Quicksand'] mb-1">
              No hay productos registrados
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              Comienza creando tu primer producto para el catálogo.
            </p>
            <Button
              onPress={handleNew}
              className="mt-6 bg-[#e6206b] text-white rounded-xl"
            >
              Crear producto
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* MODALES */}
      <section>
        {selectModal === "nuevo_producto" && (
          <ModalNuevoProducto
            open={openModal}
            onClose={() => setOpenModal(false)}
            gfindProductos={gfindProductos}
          />
        )}
        {selectModal === "editar_producto" && selectedProducto && (
          <ModalEditarProducto
            key={`edit-${selectedProducto.id}`}
            open={openModal}
            onClose={() => setOpenModal(false)}
            selectedProducto={selectedProducto}
            gfindProductos={gfindProductos}
          />
        )}

        {selectModal === "eliminar_producto" && selectedProducto && (
          <ModalEliminarProducto
            key={`del-${selectedProducto.id}`}
            open={openModal}
            onClose={() => setOpenModal(false)}
            selectedProducto={selectedProducto}
            gfindProductos={gfindProductos}
          />
        )}
      </section>
    </main>
  );
}

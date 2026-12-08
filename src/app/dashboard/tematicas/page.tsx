"use client";

import Loading from "@/src/components/Loading";
import { getTematicas } from "@/src/service/tematicas.service";
import { handleAxiosError } from "@/utils/errorHandler";
import { Button } from "@heroui/react";
import { useCallback, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { LuPlus, LuLayoutGrid } from "react-icons/lu";

// Importamos el nuevo componente de tarjeta
import CardTematica from "./componentes/CardTematica";
import ModalNuevaTematica from "./componentes/crudTematicas/ModalNuevaTematica";
import ModalEditarTematica from "./componentes/crudTematicas/ModalEditarTematica";
import ModalEliminarTematica from "./componentes/crudTematicas/ModalEliminarTematica";
import { Tematica } from "@/src/interfaces/tematica.interface";

// Modales
// import ModalNuevaTematica from "./componentes/ModalNuevaTematica";
// import ModalEditarTematica from "./componentes/ModalEditarTematica";
// import ModalEliminarTematica from "./componentes/ModalEliminarTematica";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

export default function TematicasAdmin() {
  const [openModal, setOpenModal] = useState(false);
  const [selectModal, setSelectModal] = useState("");
  const [tematicas, setTematicas] = useState<Tematica[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedTematica, setSelectedTematica] = useState<Tematica | null>(
    null,
  );

  const gfindTematicas = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getTematicas();
      setTematicas(res);
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    gfindTematicas();
  }, [gfindTematicas]);

  // Manejadores de acciones que pasaremos por Props al CardTematica
  const handleNew = () => {
    setSelectedTematica(null);
    setSelectModal("nueva_tematica");
    setOpenModal(true);
  };

  const handleEdit = (tematica: Tematica) => {
    setSelectedTematica(tematica);
    setSelectModal("editar_tematica");
    setOpenModal(true);
  };

  const handleDelete = (tematica: Tematica) => {
    setSelectedTematica(tematica);
    setSelectModal("eliminar_tematica");
    setOpenModal(true);
  };

  return (
    <main className="w-full min-h-screen bg-slate-50 pb-12 overflow-y-auto">
      {/* HEADER SUPERIOR FLOTANTE */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-5 md:px-10 shadow-sm shadow-slate-100">
        <div className="max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-[#fce4ec] text-[#e6206b] rounded-xl shadow-inner border border-pink-100">
              <LuLayoutGrid className="text-2xl" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-800 leading-tight font-['Quicksand']">
                Gestión de Temáticas
              </h1>
              <p className="text-sm text-slate-500 font-medium">
                Administra las categorías principales de tus productos.
              </p>
            </div>
          </div>

          <Button
            className="bg-gradient-to-r from-[#e6206b] to-[#ff4b8b] hover:from-[#c21455] hover:to-[#e6206b] text-white font-bold shadow-lg shadow-pink-200 px-6 py-2.5 rounded-xl flex items-center gap-2 transition-all hover:scale-[1.02] border-0"
            onPress={handleNew}
            startContent={<LuPlus className="text-xl stroke-[3]" />}
          >
            Nueva Temática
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
              Cargando catálogo de temáticas...
            </p>
          </motion.div>
        )}

        {/* CUADRÍCULA DE TEMÁTICAS */}
        {!loading && tematicas.length > 0 && (
          <motion.section
            variants={containerVariants}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6"
          >
            {tematicas.map((tematica) => (
              <CardTematica
                key={tematica.id}
                tematica={tematica}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </motion.section>
        )}

        {/* ESTADO VACÍO */}
        {!loading && tematicas.length === 0 && (
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-300"
          >
            <LuLayoutGrid className="text-6xl text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-700 font-['Quicksand'] mb-1">
              No hay temáticas registradas
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              Comienza creando tu primera temática para el catálogo.
            </p>
            <Button
              onPress={handleNew}
              className="mt-6 bg-[#e6206b] text-white rounded-xl"
            >
              Crear temática
            </Button>
          </motion.div>
        )}
      </motion.div>

      {/* MODALES */}
      <section>
        {selectModal === "nueva_tematica" && (
          <ModalNuevaTematica
            open={openModal}
            onClose={() => setOpenModal(false)}
            gfindTematicas={gfindTematicas}
          />
        )}
        {selectModal === "editar_tematica" && selectedTematica && (
          <ModalEditarTematica
            key={`edit-${selectedTematica.id}`}
            open={openModal}
            onClose={() => setOpenModal(false)}
            selectedTematica={selectedTematica}
            gfindTematicas={gfindTematicas}
          />
        )}
        {selectModal === "eliminar_tematica" && selectedTematica && (
          <ModalEliminarTematica
            key={`del-${selectedTematica.id}`}
            open={openModal}
            onClose={() => setOpenModal(false)}
            selectedTematica={selectedTematica}
            gfindTematicas={gfindTematicas}
          />
        )}
      </section>
    </main>
  );
}

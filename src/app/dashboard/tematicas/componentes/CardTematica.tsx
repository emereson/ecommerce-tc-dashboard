"use client";

import { Tematica } from "@/src/interfaces/tematica.interface"; // Ajusta a la ruta real de tu interfaz
import { Button, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import { LuPencil, LuTrash2, LuStar } from "react-icons/lu";

// Variantes para la animación de entrada de Framer Motion
const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

interface CardTematicaProps {
  tematica: Tematica;
  onEdit: (t: Tematica) => void;
  onDelete: (t: Tematica) => void;
}

export default function CardTematica({
  tematica,
  onEdit,
  onDelete,
}: CardTematicaProps) {
  return (
    <motion.article
      variants={itemVariants}
      className="relative flex flex-col items-center gap-3 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group"
    >
      {/* Indicador visual si está en el carrusel de inicio */}
      {tematica.mostrar_carrusel && (
        <div className="absolute top-3 right-3 z-10">
          <Chip
            size="sm"
            color="warning"
            variant="flat"
            startContent={<LuStar size={12} className="text-yellow-600" />}
            classNames={{
              base: "bg-yellow-100/80 backdrop-blur-sm border border-yellow-200",
              content:
                "text-yellow-700 font-bold text-[10px] font-['Quicksand']",
            }}
          >
            Carrusel
          </Chip>
        </div>
      )}

      {/* Círculo de la imagen con el color dinámico de la BD */}
      <div
        className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 shadow-[inset_0_2px_10px_rgba(0,0,0,0.05)] flex items-center justify-center p-2 shrink-0 transition-all duration-300 overflow-hidden group-hover:scale-105"
        style={{
          // Usa el color de la BD. Si por alguna razón está vacío, usa el rosa claro por defecto
          backgroundColor: tematica.color_tematica || "#fce4ec",
          // Oscurece ligeramente el borde basándose en el color (opcional, o usa transparente)
          borderColor: tematica.color_tematica
            ? `${tematica.color_tematica}80`
            : "#fbcfe8",
        }}
      >
        <img
          // Usa img_tematica o un avatar dinámico de respaldo si recién la crearon y no tiene foto
          src={`${process.env.NEXT_PUBLIC_API_URL_UPLOADS}/${tematica.img_tematica}`}
          alt={tematica.nombre_tematica}
          className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500 bg-white/20 backdrop-blur-sm"
          loading="lazy"
        />
      </div>

      {/* Título de la temática */}
      <span className="text-sm font-bold text-slate-700 text-center  w-full  px-2 font-['Quicksand'] mt-1">
        {tematica.nombre_tematica}
      </span>

      {/* Botones de Acción (Editar y Eliminar) */}
      <div className="flex items-center gap-2 mt-1 w-full justify-center">
        <Button
          isIconOnly
          size="sm"
          className="bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white transition-colors rounded-lg shadow-sm"
          onPress={() => onEdit(tematica)}
          aria-label="Editar temática"
        >
          <LuPencil size={16} />
        </Button>
        <Button
          isIconOnly
          size="sm"
          className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-colors rounded-lg shadow-sm"
          onPress={() => onDelete(tematica)}
          aria-label="Eliminar temática"
        >
          <LuTrash2 size={16} />
        </Button>
      </div>
    </motion.article>
  );
}

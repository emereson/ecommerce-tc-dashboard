"use client";

import { Producto } from "@/src/interfaces/producto.interface"; // Ajusta la ruta
import { Button, Chip } from "@heroui/react";
import { motion } from "framer-motion";
import {
  LuPencil,
  LuTrash2,
  LuStar,
  LuImages,
  LuSparkles,
} from "react-icons/lu";

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
};

interface CardProductoProps {
  producto: Producto;
  onEdit: (p: Producto) => void;
  onDelete: (p: Producto) => void;
}

export default function CardProducto({
  producto,
  onEdit,
  onDelete,
}: CardProductoProps) {
  const esActivo = producto.status === "ACTIVO";
  const totalSecundarias = producto.imagenes_productos?.length || 0;

  return (
    <motion.article
      variants={itemVariants}
      className="relative flex flex-col bg-white p-3.5 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group h-full"
    >
      {/* Contenedor de Imagen Principal */}
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-slate-50 mb-3">
        {/* Badges superiores */}
        <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between gap-1">
          <Chip
            size="sm"
            variant="flat"
            classNames={{
              base: esActivo
                ? "bg-emerald-100/90 backdrop-blur-sm border border-emerald-200"
                : "bg-slate-200/90 backdrop-blur-sm border border-slate-300",
              content: esActivo
                ? "text-emerald-700 font-bold text-[10px] font-['Quicksand']"
                : "text-slate-600 font-bold text-[10px] font-['Quicksand']",
            }}
          >
            {producto.status}
          </Chip>

          {producto.mostrar_inicio && (
            <Chip
              size="sm"
              color="warning"
              variant="flat"
              startContent={<LuStar size={11} className="text-yellow-600" />}
              classNames={{
                base: "bg-yellow-100/90 backdrop-blur-sm border border-yellow-200",
                content:
                  "text-yellow-700 font-bold text-[10px] font-['Quicksand']",
              }}
            >
              Inicio
            </Chip>
          )}
        </div>

        {/* Badge inferior izquierdo: Producto Destacado */}
        {producto.producto_destacado && (
          <div className="absolute bottom-2.5 left-2.5 z-10">
            <Chip
              size="sm"
              variant="flat"
              startContent={<LuSparkles size={11} className="text-white" />}
              classNames={{
                base: "bg-gradient-to-r from-[#e6206b] to-[#ff4b8b] shadow-sm border border-pink-300/50",
                content: "text-white font-bold text-[10px] font-['Quicksand']",
              }}
            >
              Destacado
            </Chip>
          </div>
        )}

        {/* Contador de imágenes secundarias */}
        {totalSecundarias > 0 && (
          <div className="absolute bottom-2.5 right-2.5 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded-full font-['Quicksand']">
            <LuImages size={12} />+{totalSecundarias}
          </div>
        )}

        <img
          src={`${process.env.NEXT_PUBLIC_API_URL_UPLOADS}/${producto.imagen_principal}`}
          alt={producto.nombre_producto}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      {/* Etiquetas de relación (si tu backend hace include) */}
      {(producto.categoria || producto.formato) && (
        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
          {producto.categoria && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-pink-50 text-[#ff4b8b] font-['Quicksand'] truncate max-w-[120px]">
              {producto.categoria.nombre}
            </span>
          )}
          {producto.formato && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-[#3bb5b5] font-['Quicksand'] truncate max-w-[100px]">
              {producto.formato.nombre}
            </span>
          )}
        </div>
      )}

      {/* Título y descripción corta */}
      <h3 className="text-sm font-extrabold text-slate-800 font-['Quicksand'] line-clamp-2 leading-snug mb-1">
        {producto.nombre_producto}
      </h3>

      <p className="text-xs text-slate-500 font-['Quicksand'] line-clamp-2 mb-3 flex-1">
        {producto.descripcion_corta}
      </p>

      {/* Pie de tarjeta: Precios + Acciones */}
      <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100 mt-auto">
        <div className="flex flex-col font-['Quicksand']">
          {producto.precio_soles && (
            <span className="text-sm font-extrabold text-[#e6206b] leading-tight">
              S/ {Number(producto.precio_soles).toFixed(2)}
            </span>
          )}
          {producto.precio_dolares && (
            <span className="text-[11px] font-bold text-slate-400 leading-tight">
              $ {Number(producto.precio_dolares).toFixed(2)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            isIconOnly
            size="sm"
            className="bg-blue-50 text-blue-500 hover:bg-blue-500 hover:text-white transition-colors rounded-lg shadow-sm"
            onPress={() => onEdit(producto)}
            aria-label="Editar producto"
          >
            <LuPencil size={15} />
          </Button>
          <Button
            isIconOnly
            size="sm"
            className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-colors rounded-lg shadow-sm"
            onPress={() => onDelete(producto)}
            aria-label="Eliminar producto"
          >
            <LuTrash2 size={15} />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}

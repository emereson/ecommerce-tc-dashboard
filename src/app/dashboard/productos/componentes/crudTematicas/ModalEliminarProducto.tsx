"use client";

import { Producto } from "@/src/interfaces/producto.interface";
import { deleteProducto } from "@/src/service/producto.service";
import { handleAxiosError } from "@/utils/errorHandler";
import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { useState } from "react";
import { LuTrash2 } from "react-icons/lu";
import { toast } from "sonner";

interface ModalEliminarProductoProps {
  open: boolean;
  onClose: () => void;
  selectedProducto: Producto;
  gfindProductos: () => void;
}

export default function ModalEliminarProducto({
  open,
  onClose,
  selectedProducto,
  gfindProductos,
}: ModalEliminarProductoProps) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await deleteProducto(selectedProducto.id);
      toast.success("Producto eliminado correctamente");
      gfindProductos();
      onClose();
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={open}
      onOpenChange={(isOpen) => !isOpen && !loading && onClose()}
      size="md"
      backdrop="blur"
      classNames={{
        base: "rounded-3xl border border-red-100 font-['Quicksand']",
        header: "border-b border-slate-100 pb-3",
        footer: "border-t border-slate-100 pt-3",
      }}
    >
      <ModalContent>
        <ModalHeader className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-red-50 text-red-500 border border-red-100">
            <LuTrash2 size={20} />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800 leading-tight">
              Eliminar Producto
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Esta acción no se puede deshacer.
            </p>
          </div>
        </ModalHeader>

        <ModalBody className="py-5 space-y-4">
          <p className="text-sm text-slate-600 font-medium">
            ¿Estás seguro de que deseas eliminar este producto y todas sus
            imágenes asociadas?
          </p>

          {/* Vista previa del producto a eliminar */}
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
            <img
              src={`${process.env.NEXT_PUBLIC_API_URL_UPLOADS}/${selectedProducto.imagen_principal}`}
              alt={selectedProducto.nombre_producto}
              className="w-14 h-14 rounded-xl object-cover shrink-0 border border-slate-200 bg-white"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-extrabold text-slate-800 truncate">
                {selectedProducto.nombre_producto}
              </h4>
              {selectedProducto.precio_soles && (
                <p className="text-xs font-bold text-[#e6206b] mt-0.5">
                  S/ {Number(selectedProducto.precio_soles).toFixed(2)}
                </p>
              )}
            </div>
          </div>
        </ModalBody>

        <ModalFooter>
          <Button
            variant="light"
            onPress={onClose}
            isDisabled={loading}
            className="font-bold text-slate-600"
          >
            Cancelar
          </Button>
          <Button
            color="danger"
            isLoading={loading}
            onPress={handleDelete}
            startContent={!loading && <LuTrash2 size={16} />}
            className="font-bold rounded-xl shadow-md shadow-red-200 px-5"
          >
            Sí, eliminar
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

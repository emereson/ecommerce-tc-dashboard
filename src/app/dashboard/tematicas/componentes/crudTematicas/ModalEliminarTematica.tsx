"use client";

import Loading from "@/src/components/Loading";
import { Tematica } from "@/src/interfaces/tematica.interface";
import { deleteTematica } from "@/src/service/tematicas.service";
import { handleAxiosError } from "@/utils/errorHandler";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Button,
} from "@heroui/react";
import { useState } from "react";
import { toast } from "sonner";
import { LuAlignVerticalSpaceAround, LuTrash2 } from "react-icons/lu";

interface Props {
  open: boolean;
  onClose: () => void;
  gfindTematicas: () => void;
  selectedTematica: Tematica;
}

export default function ModalEliminarTematica({
  open,
  onClose,
  gfindTematicas,
  selectedTematica,
}: Props) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      // Llamada al servicio para eliminar por ID
      await deleteTematica(selectedTematica.id);

      toast.success("La temática se eliminó correctamente");
      onClose();
      gfindTematicas(); // Actualizamos la cuadrícula
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={open}
      onOpenChange={onClose}
      size="sm"
      classNames={{
        base: "bg-white rounded-3xl",
        header: "border-b border-slate-100 pb-4 pt-6 px-6",
        body: "py-6 px-6",
        backdrop: "bg-slate-900/40 backdrop-blur-sm",
      }}
    >
      {loading && <Loading />}

      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-extrabold text-red-500 font-['Quicksand'] flex items-center gap-2">
                <LuAlignVerticalSpaceAround size={24} />
                Eliminar Temática
              </h2>
            </ModalHeader>

            <ModalBody>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-20 h-20 rounded-full bg-red-50 border border-red-100 flex items-center justify-center text-red-400 mb-2 shadow-inner">
                  <LuTrash2 size={40} />
                </div>

                <p className="text-slate-600 font-medium text-sm">
                  ¿Estás seguro de que deseas eliminar la temática{" "}
                  <span className="font-extrabold text-slate-800 text-base">
                    "{selectedTematica.nombre_tematica}"
                  </span>
                  ?
                </p>
                <p className="text-xs text-red-400 font-bold bg-red-50 px-3 py-2 rounded-lg w-full">
                  Esta acción no se puede deshacer. Los productos asociados a
                  esta categoría podrían verse afectados.
                </p>
              </div>

              {/* BOTONES DE ACCIÓN */}
              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                <Button
                  color="default"
                  variant="flat"
                  onPress={onClose}
                  disabled={loading}
                  className="font-bold text-slate-600 bg-slate-100 w-1/2"
                >
                  Cancelar
                </Button>
                <Button
                  color="danger"
                  onPress={handleDelete}
                  isLoading={loading}
                  className="font-bold text-white shadow-md shadow-red-200 w-1/2"
                >
                  Sí, eliminar
                </Button>
              </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

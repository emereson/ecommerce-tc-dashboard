import Loading from "@/src/components/Loading";
import { Formato } from "@/src/interfaces/ajustes/categoriaFormatos.interface";
import { deleteFormato } from "@/src/service/ajustes/categoriaFormatos.service";
import { handleAxiosError } from "@/utils/errorHandler";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Button,
  ModalFooter,
} from "@heroui/react";
import { useState } from "react";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
  gfindTips: () => void;
  selectedFormato: Formato;
}

export default function ModalEliminarFormato({
  open,
  onClose,
  selectedFormato,
  gfindTips,
}: Props) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    try {
      setLoading(true);

      await deleteFormato(selectedFormato.id);

      toast.success("El formato fue eliminado correctamente");
      gfindTips();
      onClose();
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={open} onOpenChange={onClose}>
      {loading && <Loading />}

      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="pb-0 text-md">
              Eliminar formato {selectedFormato.nombre}
            </ModalHeader>
            <ModalBody>
              <p>
                ¿Está seguro de que desea eliminar el formato{" "}
                <strong>{selectedFormato.nombre}</strong>? Esta acción no se
                puede deshacer.
              </p>
            </ModalBody>
            <ModalFooter>
              <Button color="primary" onPress={onClose} size="sm">
                Cancelar
              </Button>
              <Button color="danger" onPress={handleDelete} size="sm">
                Eliminar
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

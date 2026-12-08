import Loading from "@/src/components/Loading";
import { Formato } from "@/src/interfaces/ajustes/categoriaFormatos.interface";
import { updateFormato } from "@/src/service/ajustes/categoriaFormatos.service";
import { inputClassNames } from "@/utils/classNames";
import { handleAxiosError } from "@/utils/errorHandler";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Button,
  Input,
} from "@heroui/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
  gfindTips: () => void;
  selectedFormato: Formato;
}

export default function ModalEditarFormato({
  open,
  onClose,
  gfindTips,
  selectedFormato,
}: Props) {
  const { register, handleSubmit, reset } = useForm<Formato>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: Formato) => {
    try {
      setLoading(true);

      await updateFormato(data, selectedFormato.id);

      toast.success("El formato se edito correctamente");
      reset();
      gfindTips();
      onClose();
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={open} onOpenChange={onClose} size="sm">
      {loading && <Loading />}

      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="pb-0 ">Editar Formato</ModalHeader>
            <ModalBody>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-2"
              >
                <Input
                  isRequired
                  classNames={inputClassNames}
                  label="Nombre tip (en español)"
                  placeholder="..."
                  variant="bordered"
                  labelPlacement="outside"
                  {...register("nombre")}
                  radius="sm"
                  size="sm"
                  defaultValue={selectedFormato.nombre}
                />

                <div className="flex justify-end gap-3 mt-4">
                  <Button color="danger" type="button" onPress={onClose}>
                    Cancelar
                  </Button>
                  <Button color="primary" type="submit">
                    Guardar
                  </Button>
                </div>
              </form>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

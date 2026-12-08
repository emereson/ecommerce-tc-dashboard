import Loading from "@/src/components/Loading";
import { Formato } from "@/src/interfaces/ajustes/categoriaFormatos.interface";
import { postFormato } from "@/src/service/ajustes/categoriaFormatos.service";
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
}

export default function ModalCrearFormato({ open, onClose, gfindTips }: Props) {
  const { register, handleSubmit, reset } = useForm<Formato>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: Formato) => {
    try {
      setLoading(true);

      await postFormato(data); // <-- ahora se envía como multipart/form-data

      toast.success("El formato se creó correctamente");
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
            <ModalHeader className="pb-0 ">Agregar nuevo formato</ModalHeader>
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
                />

                <div className="flex justify-end gap-3 mt-4">
                  <Button
                    color="danger"
                    type="button"
                    onPress={onClose}
                    size="sm"
                  >
                    Cancelar
                  </Button>
                  <Button color="primary" type="submit" size="sm">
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

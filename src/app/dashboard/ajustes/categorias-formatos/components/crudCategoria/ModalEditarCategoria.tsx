import Loading from "@/src/components/Loading";
import { Categoria } from "@/src/interfaces/ajustes/categoriaFormatos.interface";
import { updateCategoria } from "@/src/service/ajustes/categoriaFormatos.service";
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
  gfindCategorias: () => void;
  selectedCategoria: Categoria;
}

export default function ModalEditarCategoria({
  open,
  onClose,
  gfindCategorias,
  selectedCategoria,
}: Props) {
  const { register, handleSubmit, reset } = useForm<Categoria>();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: Categoria) => {
    try {
      setLoading(true);

      await updateCategoria(data, selectedCategoria.id); // <-- ahora se envía como multipart/form-data

      toast.success("La categoria se edito correctamente");
      reset();
      gfindCategorias();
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
            <ModalHeader className="pb-0 ">Editar Categoria</ModalHeader>
            <ModalBody>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-2"
              >
                <Input
                  isRequired
                  classNames={inputClassNames}
                  label="Nombre categoria (en español)"
                  placeholder="..."
                  variant="bordered"
                  labelPlacement="outside"
                  {...register("nombre")}
                  radius="sm"
                  size="sm"
                  defaultValue={selectedCategoria.nombre}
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

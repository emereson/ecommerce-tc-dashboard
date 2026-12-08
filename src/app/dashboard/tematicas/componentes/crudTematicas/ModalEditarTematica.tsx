"use client";

import Loading from "@/src/components/Loading";
import { handleAxiosError } from "@/utils/errorHandler";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  Button,
  Input,
  Switch,
} from "@heroui/react";
import { useState, useRef, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import { LuImagePlus, LuPalette, LuPencil, LuType } from "react-icons/lu";
import { Tematica } from "@/src/interfaces/tematica.interface";
import { updateTematica } from "@/src/service/tematicas.service";

interface Props {
  open: boolean;
  onClose: () => void;
  gfindTematicas: () => void;
  selectedTematica: Tematica; // Pasamos la temática a editar
}

export interface FormEditTematica {
  nombre_tematica: string;
  color_tematica: string;
  mostrar_carrusel: boolean;
  img_tematica?: FileList; // Ahora es opcional
}

export default function ModalEditarTematica({
  open,
  onClose,
  gfindTematicas,
  selectedTematica,
}: Props) {
  const { register, handleSubmit, reset, control, setValue, getValues } =
    useForm<FormEditTematica>({
      defaultValues: {
        nombre_tematica: "",
        color_tematica: "#fce4ec",
        mostrar_carrusel: false,
      },
    });

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Estado local para re-renderizar el color de fondo de la imagen en vivo
  const [currentColor, setCurrentColor] = useState<string>("#fce4ec");

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Efecto para precargar los datos de la temática seleccionada cuando el modal se abre
  useEffect(() => {
    if (selectedTematica && open) {
      const initialColor = selectedTematica.color_tematica || "#fce4ec";

      setValue("nombre_tematica", selectedTematica.nombre_tematica);
      setValue("color_tematica", initialColor);
      setValue("mostrar_carrusel", selectedTematica.mostrar_carrusel);
      setCurrentColor(initialColor);

      // Mostrar la imagen actual que viene de la BD
      if (selectedTematica.img_tematica) {
        setImagePreview(
          `${process.env.NEXT_PUBLIC_API_URL_UPLOADS}/${selectedTematica.img_tematica}`,
        );
      }
    }
  }, [selectedTematica, open, setValue]);

  // Manejar el cambio de imagen local (Preview)
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: FormEditTematica) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("nombre_tematica", data.nombre_tematica);
      formData.append("color_tematica", data.color_tematica);
      formData.append("mostrar_carrusel", String(data.mostrar_carrusel));

      // Solo si el usuario subió una NUEVA imagen, la adjuntamos.
      if (data.img_tematica && data.img_tematica.length > 0) {
        formData.append("img", data.img_tematica[0]);
      }

      // IMPORTANTE: Envía el ID para que el backend sepa cuál actualizar
      await updateTematica(formData, selectedTematica.id);

      toast.success("La temática se actualizó correctamente");
      handleClose();
      gfindTematicas();
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    setImagePreview(null);
    setCurrentColor("#fce4ec");
    onClose();
  };

  return (
    <Modal
      isOpen={open}
      onOpenChange={handleClose}
      size="md"
      classNames={{
        base: "bg-white rounded-3xl",
        header: "border-b border-pink-50 pb-4 pt-6 px-6",
        body: "py-6 px-6",
        backdrop: "bg-slate-900/40 backdrop-blur-sm",
      }}
    >
      {loading && <Loading />}

      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-extrabold text-[#b31454] font-['Quicksand']">
                Editar Temática
              </h2>
              <p className="text-xs font-medium text-slate-500 font-['Quicksand']">
                Modifica los datos de esta categoría.
              </p>
            </ModalHeader>

            <ModalBody>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-6"
              >
                {/* 1. SECCIÓN DE IMAGEN CON PREVISUALIZACIÓN */}
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="relative w-32 h-32 rounded-full border-2 border-dashed border-pink-300 flex items-center justify-center cursor-pointer transition-colors overflow-hidden group shadow-inner"
                    style={{ backgroundColor: currentColor + "40" }} // Transparencia aplicada al color
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover rounded-full"
                      />
                    ) : (
                      <div className="flex flex-col items-center text-pink-400">
                        <LuImagePlus size={28} />
                        <span className="text-[10px] font-bold mt-1">
                          Cambiar Imagen
                        </span>
                      </div>
                    )}
                    {/* Overlay al pasar el mouse */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <LuPencil className="text-white text-xl" />
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-400">
                    Haz clic en la imagen para cambiarla
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    {...register("img_tematica")}
                    ref={(e) => {
                      register("img_tematica").ref(e);
                      fileInputRef.current = e;
                    }}
                    onChange={(e) => {
                      register("img_tematica").onChange(e);
                      handleImageChange(e);
                    }}
                  />
                </div>

                {/* 2. CAMPOS DE TEXTO Y COLOR */}
                <div className="space-y-4">
                  <Input
                    isRequired
                    label="Nombre de la Temática"
                    placeholder="Ej. Barbie, Mario Bros..."
                    variant="bordered"
                    labelPlacement="outside"
                    startContent={<LuType className="text-slate-400" />}
                    {...register("nombre_tematica", { required: true })}
                    errorMessage="El nombre es obligatorio"
                    classNames={{
                      inputWrapper:
                        "border-slate-200 hover:border-pink-300 focus-within:!border-[#e6206b]",
                      label: "font-bold text-slate-700 font-['Quicksand']",
                    }}
                  />

                  <div className="flex items-center gap-4">
                    <Input
                      isRequired
                      type="color"
                      label="Color de Fondo"
                      variant="bordered"
                      labelPlacement="outside"
                      startContent={
                        <LuPalette className="text-slate-400 mr-2" />
                      }
                      {...register("color_tematica", {
                        required: true,
                        onChange: (e) => setCurrentColor(e.target.value), // Actualizamos el estado local en tiempo real
                      })}
                      classNames={{
                        base: "w-1/2",
                        inputWrapper:
                          "border-slate-200 hover:border-pink-300 h-10 px-2 overflow-hidden",
                        input:
                          "w-full h-12 cursor-pointer scale-150 rounded-lg",
                        label: "font-bold text-slate-700 font-['Quicksand']",
                      }}
                    />

                    {/* 3. SWITCH CARRUSEL */}
                    <div className="w-1/2 pt-6 flex justify-center">
                      <Controller
                        name="mostrar_carrusel"
                        control={control}
                        render={({ field }) => (
                          <Switch
                            isSelected={field.value}
                            onValueChange={field.onChange}
                            color="danger"
                            size="sm"
                            classNames={{
                              label:
                                "text-sm font-bold text-slate-700 font-['Quicksand']",
                            }}
                          >
                            Destacar en Inicio
                          </Switch>
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* 4. BOTONES DE ACCIÓN */}
                <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-slate-100">
                  <Button
                    color="default"
                    variant="flat"
                    onPress={handleClose}
                    className="font-bold text-slate-600 bg-slate-100"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    className="bg-[#e6206b] text-white font-bold px-6 shadow-md shadow-pink-200"
                  >
                    Guardar Cambios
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

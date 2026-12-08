"use client";

import Loading from "@/src/components/Loading";
import { postTematica } from "@/src/service/tematicas.service"; // Asegúrate de tener este servicio creado y apuntando a tu backend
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
import { useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import { LuImagePlus, LuPalette, LuPencil, LuType } from "react-icons/lu";

interface Props {
  open: boolean;
  onClose: () => void;
  gfindTematicas: () => void;
}

// Interfaz para el formulario de Nueva Temática
export interface FormTematica {
  nombre_tematica: string;
  color_tematica: string;
  mostrar_carrusel: boolean;
  img_tematica: FileList;
}

export default function ModalNuevaTematica({
  open,
  onClose,
  gfindTematicas,
}: Props) {
  const { register, handleSubmit, reset, control, watch } =
    useForm<FormTematica>({
      defaultValues: {
        color_tematica: "#fce4ec", // Color rosa claro por defecto
        mostrar_carrusel: false,
      },
    });

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Referencia oculta para el input de tipo file
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Observamos el valor del archivo para actualizar la vista previa
  const watchImage = watch("img_tematica");

  // Manejar el cambio de imagen para la previsualización
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const onSubmit = async (data: FormTematica) => {
    try {
      setLoading(true);

      // Como tu backend usa multer u otro middleware para leer req.file,
      // DEBEMOS enviar los datos como FormData.
      const formData = new FormData();
      formData.append("nombre_tematica", data.nombre_tematica);
      formData.append("color_tematica", data.color_tematica);

      // Asegurar que el booleano se envíe en un formato que tu backend entienda (como string o bit)
      formData.append("mostrar_carrusel", String(data.mostrar_carrusel));

      // Agregar la imagen si se seleccionó
      if (data.img_tematica && data.img_tematica.length > 0) {
        formData.append("img", data.img_tematica[0]); // IMPORTANTE: El key debe coincidir con lo que espera tu middleware (ej: upload.single('file'))
      } else {
        toast.error("Por favor selecciona una imagen para la temática.");
        setLoading(false);
        return;
      }

      await postTematica(formData);

      toast.success("La temática se creó correctamente");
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
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-extrabold text-[#b31454] font-['Quicksand']">
                Crear Nueva Temática
              </h2>
              <p className="text-xs font-medium text-slate-500 font-['Quicksand']">
                Añade una nueva categoría para tu catálogo.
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
                    className="relative w-32 h-32 rounded-full border-2 border-dashed border-pink-300 bg-pink-50 flex items-center justify-center cursor-pointer hover:bg-pink-100 transition-colors overflow-hidden group"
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
                          Subir Imagen
                        </span>
                      </div>
                    )}
                    {/* Overlay al pasar el mouse por si quieren cambiarla */}
                    {imagePreview && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <LuPencil className="text-white text-xl" />
                      </div>
                    )}
                  </div>

                  {/* Input File Oculto pero registrado con react-hook-form */}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    {...register("img_tematica", {
                      required: "La imagen es obligatoria",
                    })}
                    ref={(e) => {
                      register("img_tematica").ref(e);
                      fileInputRef.current = e;
                    }}
                    onChange={(e) => {
                      register("img_tematica").onChange(e); // Mantener sincronizado RHF
                      handleImageChange(e); // Actualizar Preview UI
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
                      {...register("color_tematica", { required: true })}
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
                    Crear Temática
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

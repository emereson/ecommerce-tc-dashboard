"use client";

import Loading from "@/src/components/Loading";
import {
  Categoria,
  Formato,
} from "@/src/interfaces/ajustes/categoriaFormatos.interface";
import { Tematica } from "@/src/interfaces/tematica.interface";
import {
  getCategorias,
  getFormatos,
} from "@/src/service/ajustes/categoriaFormatos.service";
import { createProducto } from "@/src/service/producto.service";
import { getTematicas } from "@/src/service/tematicas.service";
import { handleAxiosError } from "@/utils/errorHandler";
import {
  Button,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Select,
  SelectItem,
  Switch,
  Textarea,
} from "@heroui/react";
import { useEffect, useRef, useState } from "react";
import {
  LuCalendarCheck,
  LuExternalLink,
  LuEye,
  LuFileText,
  LuFolderOpen,
  LuImage,
  LuInfo,
  LuLayers,
  LuPlus,
  LuUpload,
  LuVideo,
  LuX,
} from "react-icons/lu";
import { toast } from "sonner";

interface ModalNuevoProductoProps {
  open: boolean;
  onClose: () => void;
  gfindProductos: () => void;
}

const initialForm = {
  tematica_id: "",
  categoria_id: "",
  formato_id: "",
  nombre_producto: "",
  descripcion_corta: "",
  descripcion_detallada: "",
  archivo_digital_drive: "",
  video_referencia: "",
  precio_soles: "",
  precio_dolares: "",
  importante_antes_comprar: "",
  status: "ACTIVO",
  mostrar_inicio: false,
  producto_destacado: false,
};

export default function ModalNuevoProducto({
  open,
  onClose,
  gfindProductos,
}: ModalNuevoProductoProps) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  // Catálogos para los Select
  const [tematicas, setTematicas] = useState<Tematica[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [formatos, setFormatos] = useState<Formato[]>([]);

  // Imagen principal
  const [imagenPrincipal, setImagenPrincipal] = useState<File | null>(null);
  const [previewPrincipal, setPreviewPrincipal] = useState<string | null>(null);
  const inputPrincipalRef = useRef<HTMLInputElement>(null);

  // Imágenes secundarias
  const [imagenesSecundarias, setImagenesSecundarias] = useState<File[]>([]);
  const [previewsSecundarias, setPreviewsSecundarias] = useState<string[]>([]);
  const inputSecundariasRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const cargarCatalogos = async () => {
      try {
        const [resTematicas, resCategorias, resFormatos] = await Promise.all([
          getTematicas(),
          getCategorias(),
          getFormatos(),
        ]);
        setTematicas(resTematicas);
        setCategorias(resCategorias);
        setFormatos(resFormatos);
      } catch (err) {
        handleAxiosError(err);
      }
    };

    cargarCatalogos();
  }, [open]);

  const handlePrincipalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (previewPrincipal) URL.revokeObjectURL(previewPrincipal);
    setImagenPrincipal(file);
    setPreviewPrincipal(URL.createObjectURL(file));
  };

  const removePrincipal = () => {
    if (previewPrincipal) URL.revokeObjectURL(previewPrincipal);
    setImagenPrincipal(null);
    setPreviewPrincipal(null);
    if (inputPrincipalRef.current) inputPrincipalRef.current.value = "";
  };

  const handleSecundariasChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const espacioDisponible = 10 - imagenesSecundarias.length;
    if (espacioDisponible <= 0) {
      toast.warning("Máximo 10 imágenes secundarias permitidas.");
      return;
    }

    const archivosNuevos = files.slice(0, espacioDisponible);
    const nuevasPreviews = archivosNuevos.map((file) =>
      URL.createObjectURL(file),
    );

    setImagenesSecundarias((prev) => [...prev, ...archivosNuevos]);
    setPreviewsSecundarias((prev) => [...prev, ...nuevasPreviews]);

    if (inputSecundariasRef.current) inputSecundariasRef.current.value = "";
  };

  const removeSecundaria = (index: number) => {
    URL.revokeObjectURL(previewsSecundarias[index]);
    setImagenesSecundarias((prev) => prev.filter((_, i) => i !== index));
    setPreviewsSecundarias((prev) => prev.filter((_, i) => i !== index));
  };

  const probarEnlace = (url: string) => {
    const limpio = url.trim();
    if (!limpio) {
      toast.info("Ingresa un enlace primero para poder probarlo.");
      return;
    }
    const href = /^https?:\/\//i.test(limpio) ? limpio : `https://${limpio}`;
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const resetModal = () => {
    setForm(initialForm);
    removePrincipal();
    previewsSecundarias.forEach((url) => URL.revokeObjectURL(url));
    setImagenesSecundarias([]);
    setPreviewsSecundarias([]);
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!imagenPrincipal) {
      toast.error("La imagen principal es obligatoria.");
      return;
    }

    if (!form.tematica_id || !form.categoria_id || !form.formato_id) {
      toast.error("Selecciona categoría, formato y temática en Organización.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("tematica_id", form.tematica_id);
      formData.append("categoria_id", form.categoria_id);
      formData.append("formato_id", form.formato_id);
      formData.append("nombre_producto", form.nombre_producto.trim());
      formData.append("descripcion_corta", form.descripcion_corta.trim());
      formData.append(
        "descripcion_detallada",
        form.descripcion_detallada.trim(),
      );
      formData.append(
        "archivo_digital_drive",
        form.archivo_digital_drive.trim(),
      );
      formData.append("video_referencia", form.video_referencia.trim());
      formData.append("precio_soles", form.precio_soles);
      formData.append("precio_dolares", form.precio_dolares);
      formData.append(
        "importante_antes_comprar",
        form.importante_antes_comprar.trim(),
      );
      formData.append("status", form.status);
      formData.append("mostrar_inicio", String(form.mostrar_inicio));
      formData.append("producto_destacado", String(form.producto_destacado));

      formData.append("imagen_principal", imagenPrincipal);
      imagenesSecundarias.forEach((file) => {
        formData.append("imagenes_secundarias", file);
      });

      await createProducto(formData);
      toast.success("Producto creado correctamente");
      gfindProductos();
      handleClose();
    } catch (err) {
      handleAxiosError(err);
    } finally {
      setLoading(false);
    }
  };

  const formatoSeleccionado = formatos.find(
    (f) => String(f.id) === form.formato_id,
  );

  return (
    <Modal
      isOpen={open}
      onOpenChange={(isOpen) => !isOpen && handleClose()}
      size="5xl"
      scrollBehavior="inside"
      backdrop="blur"
      classNames={{
        base: "rounded-3xl border border-pink-100 bg-[#fdfbfc] font-['Quicksand'] max-h-[92vh]",
        header: "bg-white border-b border-pink-100/80 py-4 px-6",
        body: "p-4 sm:p-6 bg-[#fdf7f9]/60",
        footer: "bg-white border-t border-pink-100/80 py-3.5 px-6",
      }}
    >
      {loading && <Loading />}
      <ModalContent>
        <ModalHeader className="flex flex-col gap-0.5">
          <h2 className="text-xl font-extrabold text-slate-800">
            Nuevo Producto
          </h2>
          <p className="text-xs font-medium text-slate-500">
            Completa la ficha del producto digital y sube sus imágenes.
          </p>
        </ModalHeader>

        {/* El scroll ocurre únicamente aquí adentro sin desbordar el modal */}
        <ModalBody>
          <form
            id="form-nuevo-producto"
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
          >
            {/* ==================== COLUMNA IZQUIERDA (7 cols) ==================== */}
            <div className="lg:col-span-7 space-y-5">
              {/* Tarjeta 1: Información del producto */}
              <section className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
                <div className="bg-pink-50/90 px-4 py-2.5 border-b border-pink-100 flex items-center gap-2 text-[#b31454] font-extrabold text-sm">
                  <LuFileText size={16} />
                  Información del producto
                </div>

                <div className="p-4 space-y-4">
                  <Input
                    label="Nombre del producto"
                    labelPlacement="outside"
                    placeholder="Ej: CakeTopper Shaker – Hadas"
                    isRequired
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      label: "font-bold text-slate-700 text-xs",
                      inputWrapper:
                        "border-slate-200 focus-within:border-[#e6206b]",
                    }}
                    value={form.nombre_producto}
                    onValueChange={(val) =>
                      setForm({ ...form, nombre_producto: val })
                    }
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <Input
                      label="Precio en S/ (PEN)"
                      labelPlacement="outside"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="15.00"
                      variant="bordered"
                      radius="lg"
                      classNames={{
                        label: "font-bold text-slate-700 text-xs",
                        inputWrapper:
                          "border-slate-200 focus-within:border-[#e6206b]",
                      }}
                      startContent={
                        <span className="text-xs font-bold text-slate-400">
                          S/
                        </span>
                      }
                      value={form.precio_soles}
                      onValueChange={(val) =>
                        setForm({ ...form, precio_soles: val })
                      }
                    />

                    <Input
                      label="Precio en USD (opcional)"
                      labelPlacement="outside"
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="4.00"
                      variant="bordered"
                      radius="lg"
                      classNames={{
                        label: "font-bold text-slate-700 text-xs",
                        inputWrapper:
                          "border-slate-200 focus-within:border-[#e6206b]",
                      }}
                      startContent={
                        <span className="text-xs font-bold text-slate-400">
                          $
                        </span>
                      }
                      value={form.precio_dolares}
                      onValueChange={(val) =>
                        setForm({ ...form, precio_dolares: val })
                      }
                    />
                  </div>

                  <Textarea
                    label="Descripción corta (vista en listado)"
                    labelPlacement="outside"
                    placeholder="Diseño digital para elaborar un cake topper..."
                    isRequired
                    minRows={2}
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      label: "font-bold text-slate-700 text-xs",
                      inputWrapper:
                        "border-slate-200 focus-within:border-[#e6206b]",
                    }}
                    value={form.descripcion_corta}
                    onValueChange={(val) =>
                      setForm({ ...form, descripcion_corta: val })
                    }
                  />

                  <Textarea
                    label="Descripción detallada (vista en la ficha)"
                    labelPlacement="outside"
                    placeholder="Detalles completos, medidas, materiales recomendados..."
                    isRequired
                    minRows={4}
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      label: "font-bold text-slate-700 text-xs",
                      inputWrapper:
                        "border-slate-200 focus-within:border-[#e6206b]",
                    }}
                    value={form.descripcion_detallada}
                    onValueChange={(val) =>
                      setForm({ ...form, descripcion_detallada: val })
                    }
                  />
                </div>
              </section>

              {/* Tarjeta 2: Archivos y enlaces */}
              <section className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
                <div className="bg-pink-50/90 px-4 py-2.5 border-b border-pink-100 flex items-center gap-2 text-[#b31454] font-extrabold text-sm">
                  <LuFolderOpen size={16} />
                  Archivos y enlaces
                </div>

                <div className="p-4 space-y-4">
                  <div>
                    <div className="flex items-end gap-2">
                      <Input
                        label="Archivo digital (para descarga del cliente)"
                        labelPlacement="outside"
                        placeholder="https://drive.google.com/file/d/..."
                        isRequired
                        variant="bordered"
                        radius="lg"
                        className="flex-1"
                        classNames={{
                          label: "font-bold text-slate-700 text-xs",
                          inputWrapper:
                            "border-slate-200 focus-within:border-[#e6206b]",
                        }}
                        value={form.archivo_digital_drive}
                        onValueChange={(val) =>
                          setForm({ ...form, archivo_digital_drive: val })
                        }
                      />
                      <Button
                        type="button"
                        variant="bordered"
                        size="md"
                        radius="lg"
                        className="border-pink-200 text-[#e6206b] font-bold text-xs shrink-0 hover:bg-pink-50"
                        startContent={<LuExternalLink size={14} />}
                        onPress={() => probarEnlace(form.archivo_digital_drive)}
                      >
                        Probar enlace
                      </Button>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Enlace directo al archivo digital (Drive, Dropbox u otro).
                      Se entregará tras la compra.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-end gap-2">
                      <Input
                        label="Video de referencia (opcional)"
                        labelPlacement="outside"
                        placeholder="https://youtube.com/..."
                        variant="bordered"
                        radius="lg"
                        className="flex-1"
                        startContent={
                          <LuVideo
                            size={16}
                            className="text-red-500 shrink-0"
                          />
                        }
                        classNames={{
                          label: "font-bold text-slate-700 text-xs",
                          inputWrapper:
                            "border-slate-200 focus-within:border-[#e6206b]",
                        }}
                        value={form.video_referencia}
                        onValueChange={(val) =>
                          setForm({ ...form, video_referencia: val })
                        }
                      />
                      <Button
                        type="button"
                        variant="bordered"
                        size="md"
                        radius="lg"
                        className="border-pink-200 text-[#e6206b] font-bold text-xs shrink-0 hover:bg-pink-50"
                        startContent={<LuExternalLink size={14} />}
                        onPress={() => probarEnlace(form.video_referencia)}
                      >
                        Probar enlace
                      </Button>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Enlace a un video corto con referencia de armado. No es
                      obligatorio.
                    </p>
                  </div>
                </div>
              </section>

              {/* Tarjeta 3: Importante antes de comprar */}
              <section className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
                <div className="bg-pink-50/90 px-4 py-2.5 border-b border-pink-100 flex items-center gap-2 text-[#b31454] font-extrabold text-sm">
                  <LuInfo size={16} />
                  Importante antes de comprar (opcional)
                </div>

                <div className="p-4">
                  <Textarea
                    placeholder="Ej: Producto 100% digital. Dispondrás de 60 días desde la confirmación del pago para descargar tus archivos..."
                    minRows={3}
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      inputWrapper:
                        "border-slate-200 focus-within:border-[#e6206b]",
                    }}
                    value={form.importante_antes_comprar}
                    onValueChange={(val) =>
                      setForm({ ...form, importante_antes_comprar: val })
                    }
                  />
                </div>
              </section>
            </div>

            {/* ==================== COLUMNA DERECHA (5 cols) ==================== */}
            <div className="lg:col-span-5 space-y-5">
              {/* Tarjeta 4: Imágenes del producto */}
              <section className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
                <div className="bg-pink-50/90 px-4 py-2.5 border-b border-pink-100 flex items-center justify-between text-[#b31454] font-extrabold text-sm">
                  <span className="flex items-center gap-2">
                    <LuImage size={16} />
                    Imágenes del producto
                  </span>
                  <span className="text-[11px] font-bold text-pink-500">
                    {imagenesSecundarias.length}/10 extras
                  </span>
                </div>

                <div className="p-4">
                  <input
                    ref={inputPrincipalRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePrincipalChange}
                    className="hidden"
                  />
                  <input
                    ref={inputSecundariasRef}
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleSecundariasChange}
                    className="hidden"
                  />

                  <div className="grid grid-cols-12 gap-2.5">
                    {/* Imagen principal grande (7 cols) */}
                    <div className="col-span-7">
                      {previewPrincipal ? (
                        <div className="relative w-full aspect-square rounded-xl overflow-hidden border-2 border-pink-200 group">
                          <span className="absolute top-2 left-2 z-10 bg-[#e6206b] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                            Portada
                          </span>
                          <img
                            src={previewPrincipal}
                            alt="Portada"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={removePrincipal}
                            className="absolute top-2 right-2 bg-black/70 hover:bg-red-500 text-white p-1 rounded-full transition-colors"
                            aria-label="Quitar portada"
                          >
                            <LuX size={13} />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => inputPrincipalRef.current?.click()}
                          className="w-full aspect-square rounded-xl border-2 border-dashed border-pink-200 bg-pink-50/40 hover:bg-pink-50 hover:border-[#e6206b] flex flex-col items-center justify-center gap-1.5 text-slate-500 transition-all cursor-pointer p-3 text-center"
                        >
                          <div className="p-2.5 rounded-full bg-white text-[#e6206b] shadow-xs">
                            <LuUpload size={18} />
                          </div>
                          <span className="text-xs font-bold text-slate-700">
                            Imagen principal *
                          </span>
                          <span className="text-[10px] text-slate-400">
                            JPG, PNG o WEBP
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Cuadrícula de imágenes secundarias (5 cols) */}
                    <div className="col-span-5 grid grid-cols-2 gap-2 content-start">
                      {previewsSecundarias.map((url, idx) => (
                        <div
                          key={url}
                          className="relative aspect-square rounded-lg overflow-hidden border border-slate-200"
                        >
                          <img
                            src={url}
                            alt={`Extra ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeSecundaria(idx)}
                            className="absolute top-1 right-1 bg-black/70 hover:bg-red-500 text-white p-0.5 rounded-full transition-colors"
                            aria-label="Quitar imagen"
                          >
                            <LuX size={10} />
                          </button>
                        </div>
                      ))}

                      {imagenesSecundarias.length < 10 && (
                        <button
                          type="button"
                          onClick={() => inputSecundariasRef.current?.click()}
                          className="aspect-square rounded-lg border-2 border-dashed border-slate-200 hover:border-[#e6206b] bg-slate-50/70 hover:bg-pink-50/40 flex flex-col items-center justify-center gap-0.5 text-slate-500 hover:text-[#e6206b] transition-colors cursor-pointer p-1 text-center"
                        >
                          <LuPlus size={16} />
                          <span className="text-[9px] font-bold leading-tight">
                            Agregar
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 mt-2.5">
                    Puedes subir 1 portada y hasta 10 imágenes secundarias (JPG,
                    PNG o WEBP).
                  </p>
                </div>
              </section>

              {/* Tarjeta 5: Vista previa (ficha del cliente) */}
              <section className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
                <div className="bg-pink-50/90 px-4 py-2.5 border-b border-pink-100 flex items-center gap-2 text-[#b31454] font-extrabold text-sm">
                  <LuEye size={16} />
                  Vista previa (ficha del cliente)
                </div>

                <div className="p-4 flex gap-3.5 items-start">
                  <div className="w-24 h-24 rounded-xl bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                    {previewPrincipal ? (
                      <img
                        src={previewPrincipal}
                        alt="Vista previa"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <LuImage size={24} className="text-slate-300" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-extrabold text-slate-800 truncate">
                      {form.nombre_producto || "Nombre del producto"}
                    </h4>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-sm font-extrabold text-[#e6206b]">
                        S/{" "}
                        {form.precio_soles
                          ? Number(form.precio_soles).toFixed(2)
                          : "0.00"}
                      </span>
                      {form.precio_dolares && (
                        <span className="text-[11px] font-bold text-slate-400">
                          $ {Number(form.precio_dolares).toFixed(2)}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                      {form.descripcion_corta ||
                        "Aquí se mostrará la descripción corta del producto en la tienda."}
                    </p>
                    {formatoSeleccionado && (
                      <span className="inline-block mt-2 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-extrabold uppercase">
                        {formatoSeleccionado.nombre}
                      </span>
                    )}
                  </div>
                </div>
              </section>

              {/* Tarjeta 6: Organización */}
              <section className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
                <div className="bg-pink-50/90 px-4 py-2.5 border-b border-pink-100 flex items-center gap-2 text-[#b31454] font-extrabold text-sm">
                  <LuLayers size={16} />
                  Organización
                </div>

                <div className="p-4 space-y-7">
                  <Select
                    label="Categoría principal"
                    labelPlacement="outside"
                    placeholder="Selecciona una categoría"
                    isRequired
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      label: "font-bold text-slate-700 text-xs",
                      trigger: "border-slate-200",
                    }}
                    selectedKeys={form.categoria_id ? [form.categoria_id] : []}
                    onSelectionChange={(keys) =>
                      setForm({
                        ...form,
                        categoria_id: Array.from(keys)[0]?.toString() || "",
                      })
                    }
                  >
                    {categorias.map((c) => (
                      <SelectItem key={String(c.id)}>{c.nombre}</SelectItem>
                    ))}
                  </Select>

                  <Select
                    label="Formato del archivo"
                    labelPlacement="outside"
                    placeholder="Selecciona un formato"
                    isRequired
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      label: "font-bold text-slate-700 text-xs",
                      trigger: "border-slate-200",
                    }}
                    selectedKeys={form.formato_id ? [form.formato_id] : []}
                    onSelectionChange={(keys) =>
                      setForm({
                        ...form,
                        formato_id: Array.from(keys)[0]?.toString() || "",
                      })
                    }
                  >
                    {formatos.map((f) => (
                      <SelectItem key={String(f.id)}>{f.nombre}</SelectItem>
                    ))}
                  </Select>

                  <Select
                    label="Temática"
                    labelPlacement="outside"
                    placeholder="Selecciona una temática"
                    isRequired
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      label: "font-bold text-slate-700 text-xs",
                      trigger: "border-slate-200",
                    }}
                    selectedKeys={form.tematica_id ? [form.tematica_id] : []}
                    onSelectionChange={(keys) =>
                      setForm({
                        ...form,
                        tematica_id: Array.from(keys)[0]?.toString() || "",
                      })
                    }
                  >
                    {tematicas.map((t) => (
                      <SelectItem key={String(t.id)}>
                        {t.nombre_tematica}
                      </SelectItem>
                    ))}
                  </Select>
                </div>
              </section>

              {/* Tarjeta 7: Publicación */}
              <section className="bg-white rounded-2xl border border-pink-100 shadow-xs overflow-hidden">
                <div className="bg-pink-50/90 px-4 py-2.5 border-b border-pink-100 flex items-center gap-2 text-[#b31454] font-extrabold text-sm">
                  <LuCalendarCheck size={16} />
                  Publicación
                </div>

                <div className="p-4 space-y-4">
                  <Select
                    label="Estado"
                    labelPlacement="outside"
                    variant="bordered"
                    radius="lg"
                    classNames={{
                      label: "font-bold text-slate-700 text-xs",
                      trigger: "border-slate-200",
                    }}
                    selectedKeys={[form.status]}
                    onSelectionChange={(keys) =>
                      setForm({
                        ...form,
                        status: Array.from(keys)[0]?.toString() || "ACTIVO",
                      })
                    }
                  >
                    <SelectItem key="ACTIVO">Activo (Publicado)</SelectItem>
                    <SelectItem key="INACTIVO">Inactivo (Borrador)</SelectItem>
                  </Select>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-bold text-slate-700">
                      Mostrar en página de inicio
                    </span>
                    <Switch
                      isSelected={form.mostrar_inicio}
                      onValueChange={(val) =>
                        setForm({ ...form, mostrar_inicio: val })
                      }
                      color="secondary"
                      size="sm"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-bold text-slate-700">
                      Producto Destacado
                    </span>
                    <Switch
                      isSelected={form.producto_destacado}
                      onValueChange={(val) =>
                        setForm({ ...form, producto_destacado: val })
                      }
                      color="secondary"
                      size="sm"
                    />
                  </div>
                </div>
              </section>
            </div>
          </form>
        </ModalBody>

        <ModalFooter>
          <Button
            variant="light"
            onPress={handleClose}
            isDisabled={loading}
            className="font-bold text-slate-600"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            form="form-nuevo-producto"
            isLoading={loading}
            className="bg-gradient-to-r from-[#e6206b] to-[#ff4b8b] text-white font-bold shadow-md shadow-pink-200 rounded-xl px-6"
          >
            Guardar Producto
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

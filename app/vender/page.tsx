"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { UploadCloud, X, CheckCircle2, Video as VideoIcon } from "lucide-react";
import QuoteEstimator from "@/components/QuoteEstimator";
import SellSteps from "@/components/SellSteps";
import SellFlipCards from "@/components/SellFlipCards";
import Testimonials from "@/components/Testimonials";

const publicarSchema = z.object({
  marca: z.string().min(2, "Ingresá la marca"),
  modelo: z.string().min(1, "Ingresá el modelo"),
  version: z.string().optional(),
  motor: z.string().optional(),
  km: z.coerce.number().min(0, "Ingresá los kilómetros"),
  precio: z.coerce.number().min(1, "Ingresá un precio"),
  descripcion: z.string().min(20, "Contanos más sobre el vehículo (mín. 20 caracteres)"),
});
type PublicarForm = z.infer<typeof publicarSchema>;

type Archivo = { url: string; tipo: "imagen" | "video" };

export default function VenderPage() {
  const [archivos, setArchivos] = useState<Archivo[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [publicado, setPublicado] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PublicarForm>({ resolver: zodResolver(publicarSchema) });

  const agregarArchivos = useCallback((files: FileList | null) => {
    if (!files) return;
    const nuevos: Archivo[] = Array.from(files)
      .slice(0, 8 - archivos.length)
      .map((f) => ({
        url: URL.createObjectURL(f),
        tipo: f.type.startsWith("video") ? "video" : "imagen",
      }));
    setArchivos((prev) => [...prev, ...nuevos]);
  }, [archivos.length]);

  async function onSubmit() {
    // TODO(backend): subir imágenes/video a Supabase Storage e insertar el registro
    // en la tabla `vehicles`, o hacer POST a tu API de Laravel.
    await new Promise((r) => setTimeout(r, 900));
    setPublicado(true);
  }

  const fieldClass =
    "w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--color-ignition)]";

  return (
    <div>
      <section className="border-b border-app bg-surface py-16">
        <div className="mx-auto max-w-2xl px-5 lg:px-8">
          <h1 className="text-center font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl">
            Vendé tu auto sin vueltas
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-center text-muted-app">
            Cotizalo gratis y descubrí en segundos cuánto podés obtener por tu vehículo.
          </p>
          <div className="mt-8">
            <QuoteEstimator />
          </div>
        </div>
      </section>

      <SellSteps />
      <SellFlipCards />
      <Testimonials />

      {publicado ? (
        <div className="mx-auto max-w-lg px-5 py-24 text-center">
          <CheckCircle2 className="mx-auto text-[var(--color-approve)]" size={44} />
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold">
            ¡Tu publicación fue enviada!
          </h2>
          <p className="mt-2 text-sm text-muted-app">
            La estamos revisando para verificarla. Te avisamos por email cuando esté activa.
          </p>
        </div>
      ) : (
        <div className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
            Publicá tu vehículo
          </h2>
          <p className="mt-2 text-muted-app">
            Completá los datos y subí fotos claras (y, si querés, un video) — las
            publicaciones con más de 4 fotos reciben el triple de contactos.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
            <div>
              <label
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  agregarArchivos(e.dataTransfer.files);
                }}
                className={`flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-6 text-center transition-colors ${
                  dragOver ? "border-[var(--color-ignition)] bg-[var(--color-ignition-dim)]" : "border-app bg-surface"
                }`}
              >
                <UploadCloud size={26} className="text-muted-app" />
                <p className="text-sm font-medium">Arrastrá tus fotos o un video acá, o hacé clic para subir</p>
                <p className="text-xs text-muted-app">JPG, PNG o video (MP4), hasta 8 archivos</p>
                <input
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  className="hidden"
                  onChange={(e) => agregarArchivos(e.target.files)}
                />
              </label>

              {archivos.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                  {archivos.map((archivo, i) => (
                    <motion.div
                      key={archivo.url}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="relative aspect-square overflow-hidden rounded-lg bg-surface-2"
                    >
                      {archivo.tipo === "video" ? (
                        <>
                          <video src={archivo.url} className="h-full w-full object-cover" muted />
                          <span className="absolute bottom-1 left-1 flex items-center gap-1 rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                            <VideoIcon size={10} /> Video
                          </span>
                        </>
                      ) : (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={archivo.url} alt="" className="h-full w-full object-cover" />
                      )}
                      <button
                        type="button"
                        onClick={() => setArchivos((prev) => prev.filter((_, idx) => idx !== i))}
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white"
                      >
                        <X size={11} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input {...register("marca")} placeholder="Marca" className={fieldClass} />
                {errors.marca && <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.marca.message}</p>}
              </div>
              <div>
                <input {...register("modelo")} placeholder="Modelo" className={fieldClass} />
                {errors.modelo && <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.modelo.message}</p>}
              </div>
              <input {...register("version")} placeholder="Versión" className={fieldClass} />
              <input {...register("motor")} placeholder="Motor" className={fieldClass} />
              <div>
                <input {...register("km")} type="number" placeholder="Kilómetros" className={fieldClass} />
                {errors.km && <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.km.message}</p>}
              </div>
              <div>
                <input {...register("precio")} type="number" placeholder="Precio (ARS)" className={fieldClass} />
                {errors.precio && <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.precio.message}</p>}
              </div>
            </div>

            <div>
              <textarea
                {...register("descripcion")}
                placeholder="Descripción del vehículo: estado, service, detalles a destacar"
                rows={5}
                className={`${fieldClass} resize-none`}
              />
              {errors.descripcion && (
                <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.descripcion.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[var(--color-ignition)] py-3.5 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 sm:w-auto sm:px-10"
            >
              {isSubmitting ? "Publicando..." : "Publicar"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

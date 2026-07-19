"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";

const contactSchema = z.object({
  nombreCompleto: z.string().min(3, "Ingresá tu nombre completo"),
  email: z.string().email("Ingresá un email válido"),
  telefono: z.string().min(6, "Ingresá un teléfono válido"),
  mensaje: z.string().min(10, "Contanos un poco más (mín. 10 caracteres)"),
});
type ContactForm = z.infer<typeof contactSchema>;

const DESTINO = "hola.autolink@gmail.com";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactForm>({ resolver: zodResolver(contactSchema) });

  function onSubmit(values: ContactForm) {
    const asunto = encodeURIComponent(`Consulta de ${values.nombreCompleto} desde AutoLink`);
    const cuerpo = encodeURIComponent(
      `Nombre completo: ${values.nombreCompleto}\nEmail: ${values.email}\nTeléfono: ${values.telefono}\n\nMensaje:\n${values.mensaje}`
    );
    window.location.href = `mailto:${DESTINO}?subject=${asunto}&body=${cuerpo}`;
  }

  const fieldClass =
    "w-full rounded-xl border border-app bg-app px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--color-ignition)]";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border border-app bg-surface p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <input
            {...register("nombreCompleto")}
            placeholder="Nombre completo"
            className={fieldClass}
          />
          {errors.nombreCompleto && (
            <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.nombreCompleto.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            className={fieldClass}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.email.message}</p>
          )}
        </div>

        <div>
          <input
            {...register("telefono")}
            placeholder="Teléfono"
            className={fieldClass}
          />
          {errors.telefono && (
            <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.telefono.message}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <textarea
            {...register("mensaje")}
            placeholder="Contanos en qué podemos ayudarte"
            rows={5}
            className={`${fieldClass} resize-none`}
          />
          {errors.mensaje && (
            <p className="mt-1 text-xs text-[var(--color-ignition)]">{errors.mensaje.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-ignition)] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.01] active:scale-[0.99] sm:w-auto sm:px-8"
      >
        <Send size={15} />
        Enviar mensaje
      </button>
    </form>
  );
}

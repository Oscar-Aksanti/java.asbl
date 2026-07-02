"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const contactSchema = z.object({
  name: z.string().min(2, "Merci d'indiquer votre nom."),
  email: z.string().email("Adresse e-mail invalide."),
  subject: z.string().min(2, "Merci d'indiquer un sujet."),
  message: z.string().min(10, "Votre message doit contenir au moins 10 caractères."),
});

type ContactValues = z.infer<typeof contactSchema>;

type Status = "idle" | "submitting" | "success" | "error";

// Configure NEXT_PUBLIC_FORMSPREE_ID in .env.local (see .env.local.example)
// to route submissions to Formspree. Without it, the form falls back to a
// mailto: link so it always remains functional.
const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactValues) {
    if (!formspreeId) {
      const mailto = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        values.subject
      )}&body=${encodeURIComponent(
        `${values.message}\n\n— ${values.name} (${values.email})`
      )}`;
      window.location.assign(mailto);
      setStatus("success");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(document.getElementById("contact-form") as HTMLFormElement),
      });
      if (response.ok) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-neutral-700">
            Nom complet
          </label>
          <Input
            id="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" role="alert" className="mt-1.5 text-sm text-danger">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-neutral-700">
            Adresse e-mail
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-sm text-danger">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-neutral-700">
          Sujet
        </label>
        <Input
          id="subject"
          aria-invalid={!!errors.subject}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          {...register("subject")}
        />
        {errors.subject && (
          <p id="subject-error" role="alert" className="mt-1.5 text-sm text-danger">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-neutral-700">
          Message
        </label>
        <Textarea
          id="message"
          rows={6}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 text-sm text-danger">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        Envoyer le message
      </Button>

      <div aria-live="polite">
        {status === "success" && (
          <p className="flex items-center gap-2 rounded-xl bg-secondary-50 px-4 py-3 text-sm text-secondary-700">
            <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            Merci, votre message a bien été envoyé. Nous vous répondrons rapidement.
          </p>
        )}
        {status === "error" && (
          <p className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-danger">
            <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            Une erreur est survenue. Merci de réessayer ou de nous écrire directement à{" "}
            {siteConfig.email}.
          </p>
        )}
      </div>
    </form>
  );
}

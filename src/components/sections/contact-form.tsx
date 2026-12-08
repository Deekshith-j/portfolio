"use client";

import { useReducedPreference } from "@/components/motion/use-reduced-preference";

import { useState } from "react";
import { AnimatePresence, m as motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { contactSchema, type Contact } from "@/lib/contact";
import { Button } from "@/components/ui/button";

type Status = { kind: "idle" | "success" | "error"; message?: string };

export function ContactForm() {
  const reduced = useReducedPreference();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Contact>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  async function submit(values: Contact) {
    setStatus({ kind: "idle" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values),
      });
      const data = await response.json() as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setStatus({ kind: "error", message: data.error || "The message could not be sent. Please try again." });
        return;
      }
      reset();
      setStatus({ kind: "success", message: "Message sent." });
    } catch {
      setStatus({ kind: "error", message: "The connection failed. Please try again." });
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit(submit)} noValidate>
    {(["name", "email", "message"] as const).map(field => {
      const id = `contact-${field}`;
      const inputProps = { id, "aria-invalid": !!errors[field], "aria-describedby": errors[field] ? `${id}-error` : undefined, ...register(field) };
      return <div className="form-field" key={field}>
        <label htmlFor={id}>{field[0].toUpperCase()}{field.slice(1)}</label>
        {field === "message" ? <textarea {...inputProps} rows={5} maxLength={3000} required /> : <input {...inputProps} type={field === "email" ? "email" : "text"} autoComplete={field} maxLength={field === "name" ? 100 : 254} required />}
        {errors[field] && <p id={`${id}-error`} className="field-error">{errors[field].message}</p>}
      </div>;
    })}
    <div hidden><label htmlFor="contact-website">Website</label><input id="contact-website" {...register("website")} tabIndex={-1} autoComplete="off" /></div>
    <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"} <ArrowUpRight size={17} /></Button>
    <div className="form-status" role="status" aria-live="polite">
      <AnimatePresence initial={false} mode="wait">{status.message && <motion.p key={status.kind}
        initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .35 }}>
        {status.kind === "success" && <CircleCheck aria-hidden size={18} />} {status.message}
      </motion.p>}</AnimatePresence>
    </div>
  </form>;
}

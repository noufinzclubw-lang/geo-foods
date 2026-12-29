"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type Contact } from "@/lib/schema";
import { submitEnquiry } from "@/lib/submit";
import { track } from "@/lib/track";
import { contactMessage, waLink } from "@/lib/whatsapp";
import { Consent, Honeypot } from "./EnquiryForm";
import { Field } from "./Field";
import { SuccessPanel } from "./SuccessPanel";

export function ContactForm() {
  const [done, setDone] = useState<{ delivered: boolean; href: string } | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Contact>({ resolver: zodResolver(contactSchema), mode: "onTouched", defaultValues: { kind: "contact", name: "", code: "+91", phone: "", message: "", consent: false, website: "" } });
  const submit = handleSubmit(async (d) => {
    const delivered = await submitEnquiry(d);
    track("enquiry_submit", { delivered: String(delivered), form: "contact" });
    setDone({ delivered, href: waLink(contactMessage(d)) });
  });
  return (
    <div data-enquiry-form className="rounded-[1.75rem] bg-white p-5 text-geo-char shadow-[0_30px_80px_-40px_#84060799] sm:p-8">
      {done ? <SuccessPanel {...done} onEdit={() => setDone(null)} /> : (
        <form onSubmit={submit} noValidate aria-label="Contact" className="grid gap-4">
          <Field label="Full name" reg={register("name")} error={errors.name} autoComplete="name" />
          <div className="grid grid-cols-[6rem_1fr] gap-2">
            <Field label="Code" reg={register("code")} error={errors.code} type="tel" autoComplete="tel-country-code" />
            <Field label="WhatsApp number" reg={register("phone")} error={errors.phone} type="tel" autoComplete="tel-national" />
          </div>
          <Field label="Message" reg={register("message")} error={errors.message} area />
          <Consent reg={register("consent")} error={errors.consent?.message} />
          <Honeypot reg={register("website")} />
          <button type="submit" disabled={isSubmitting} data-fill={isSubmitting ? "on" : undefined} className="btn btn-red disabled:!text-ink">{isSubmitting ? "Sending" : "Send message"}</button>
        </form>
      )}
    </div>
  );
}

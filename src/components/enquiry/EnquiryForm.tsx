"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, useWatch, type FieldPath } from "react-hook-form";
import { products } from "@/content/products";
import { ProductImage } from "@/components/products/ProductImage";
import { businessTypes, enquirySchema, timelines, units, type Enquiry, type Item } from "@/lib/schema";
import { submitEnquiry } from "@/lib/submit";
import { track } from "@/lib/track";
import { enquiryMessage, waLink } from "@/lib/whatsapp";
import { addItem, readSession, removeItem, updateItem, useEnquiryItems, writeSession } from "./EnquiryProvider";
import { Field } from "./Field";
import { SuccessPanel } from "./SuccessPanel";

const KEY = "geo-enquiry-form";
const steps: { title: string; fields: FieldPath<Enquiry>[] }[] = [
  { title: "What you need", fields: ["items", "timeline"] },
  { title: "About you", fields: ["name", "business", "type", "code", "phone", "email"] },
  { title: "Delivery", fields: ["city", "country", "message", "consent"] },
];
const blank = { kind: "bulk", name: "", business: "", type: "", code: "+91", phone: "", email: "", items: [], city: "", country: "India", timeline: "", message: "", consent: false, website: "" } as unknown as Enquiry;

export function EnquiryForm() {
  const items = useEnquiryItems();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState<{ delivered: boolean; href: string } | null>(null);
  const { register, handleSubmit, setValue, reset, trigger, control, formState: { errors, dirtyFields, isSubmitting, isSubmitted } } =
    useForm<Enquiry>({ resolver: zodResolver(enquirySchema), defaultValues: blank, mode: "onTouched" });
  const values = useWatch({ control });

  useEffect(() => {
    const saved = readSession<Partial<Enquiry>>(KEY);
    if (saved) reset({ ...blank, ...saved, consent: false, website: "" }, { keepDefaultValues: true });
  }, [reset]);
  useEffect(() => { setValue("items", items, { shouldValidate: isSubmitted }); }, [items, setValue, isSubmitted]);
  useEffect(() => { if (values.name || values.business || values.phone || values.city || values.message || values.type || values.timeline) writeSession(KEY, { ...values, items: [], consent: false }); }, [values]);

  const ok = (n: keyof Enquiry) => Boolean((dirtyFields as Record<string, unknown>)[n]) && Boolean(values[n as keyof typeof values]) && !errors[n];
  const go = (n: number) => { setStep(n); requestAnimationFrame(() => document.getElementById("enquiry-top")?.scrollIntoView({ block: "start" })); };
  const next = async () => { if (await trigger(steps[step].fields, { shouldFocus: true })) go(step + 1); };

  const submit = handleSubmit(async (data) => {
    const delivered = await submitEnquiry(data);
    track("enquiry_submit", { delivered: String(delivered), products: data.items.map((i) => i.slug).join(",") });
    setDone({ delivered, href: waLink(enquiryMessage(data)) });
  }, (errs) => {
    const first = steps.findIndex((s) => s.fields.some((f) => f in errs));
    if (first >= 0) setStep(first);
  });

  const cls = (n: number) => `grid gap-4 ${step === n ? "" : "max-md:hidden"}`;
  const itemsError = errors.items?.message ?? errors.items?.root?.message;
  return (
    <div id="enquiry-top" data-enquiry-form className="scroll-mt-24 rounded-[1.75rem] bg-white p-5 text-geo-char shadow-[0_30px_80px_-40px_#84060799] sm:p-8">
      {done ? <SuccessPanel {...done} onEdit={() => setDone(null)} /> : (
        <form onSubmit={submit} noValidate aria-label="Bulk enquiry" className="grid gap-8">
          <div className="md:hidden">
            <p className="font-bold" aria-live="polite">Step {step + 1} of 3: {steps[step].title}</p>
            <div aria-hidden className="mt-2 h-3 overflow-hidden rounded-full bg-black/10"><div className="h-full origin-left rounded-full bg-gradient-to-r from-pineapple to-mango transition-transform duration-500" style={{ transform: `scaleX(${(step + 1) / 3})` }} /></div>
          </div>

          <div className={cls(0)}>
            <fieldset aria-describedby="items-e">
              <legend className="mb-3 font-bold text-ink">Products</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {products.map((p) => {
                  const on = items.some((i) => i.slug === p.slug);
                  return (
                    <label key={p.slug} style={{ "--tint": `${p.color}2e` } as React.CSSProperties} className={`relative flex min-h-16 items-center gap-2 rounded-2xl border-2 p-2 text-base leading-tight transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-geo-red-deep ${on ? "border-geo-red-deep bg-[var(--tint)]" : "border-black/15"}`}>
                      <input type="checkbox" className="sr-only" checked={on} onChange={() => (on ? removeItem(p.slug) : addItem(p.slug))} />
                      <ProductImage product={p} decorative className="h-12 w-10 shrink-0" /><span className="font-semibold">{p.short}</span>
                      {on && <Check aria-hidden size={18} className="tick absolute right-1.5 top-1.5 text-geo-red-deep" />}
                    </label>
                  );
                })}
              </div>
              <p id="items-e" aria-live="polite" className={itemsError ? "err" : ""}>{itemsError}</p>
            </fieldset>
            {items.map((it, i) => {
              const p = products.find((x) => x.slug === it.slug), e = errors.items?.[i]?.qty;
              return p && (
                <div key={it.slug} className="grid grid-cols-[1fr_1fr] items-start gap-2 sm:grid-cols-[1.2fr_1fr_1fr]">
                  <span className="self-center font-semibold max-sm:col-span-2">{p.short}</span>
                  <div><div className="field">
                    <input id={`q-${it.slug}`} inputMode="decimal" placeholder=" " value={it.qty} disabled={it.unit === "not sure yet"} aria-invalid={Boolean(e)} aria-describedby={`qe-${it.slug}`} onChange={(ev) => updateItem(it.slug, { qty: ev.target.value })} className="disabled:opacity-50" />
                    <label htmlFor={`q-${it.slug}`}>Quantity<span className="sr-only"> of {p.short}</span></label></div>
                    <p id={`qe-${it.slug}`} aria-live="polite" className={e ? "err" : ""}>{e?.message}</p></div>
                  <div className="field"><select id={`u-${it.slug}`} value={it.unit} onChange={(ev) => { const unit = ev.target.value as Item["unit"]; updateItem(it.slug, unit === "not sure yet" ? { unit, qty: "" } : { unit }); }}>{units.map((u) => <option key={u}>{u}</option>)}</select><label htmlFor={`u-${it.slug}`}>Unit<span className="sr-only"> for {p.short}</span></label></div>
                </div>
              );
            })}
            <Field label="When needed" reg={register("timeline")} error={errors.timeline} options={timelines} />
          </div>

          <div className={`${cls(1)} md:grid-cols-2`}>
            <Field label="Full name" reg={register("name")} error={errors.name} valid={ok("name")} autoComplete="name" />
            <Field label="Business name" reg={register("business")} error={errors.business} valid={ok("business")} autoComplete="organization" />
            <Field label="Business type" reg={register("type")} error={errors.type} options={businessTypes} className="md:col-span-2" />
            <div className="grid grid-cols-[6rem_1fr] gap-2">
              <Field label="Code" reg={register("code")} error={errors.code} type="tel" autoComplete="tel-country-code" />
              <Field label="WhatsApp number" reg={register("phone")} error={errors.phone} valid={ok("phone")} type="tel" autoComplete="tel-national" />
            </div>
            <Field label="Email" reg={register("email")} error={errors.email} valid={ok("email")} type="email" autoComplete="email" optional />
          </div>

          <div className={`${cls(2)} md:grid-cols-2`}>
            <Field label="Delivery city" reg={register("city")} error={errors.city} valid={ok("city")} autoComplete="address-level2" />
            <Field label="Country" reg={register("country")} error={errors.country} valid={ok("country")} autoComplete="country-name" />
            <Field label="Message" reg={register("message")} error={errors.message} area optional className="md:col-span-2" />
            <Consent reg={register("consent")} error={errors.consent?.message} />
          </div>
          <Honeypot reg={register("website")} />

          <div className="flex gap-3">
            {step > 0 && <button type="button" onClick={() => go(step - 1)} className="btn btn-line md:!hidden">Back</button>}
            {step < 2 && <button type="button" onClick={next} className="btn btn-red flex-1 md:!hidden">Continue</button>}
            <button type="submit" disabled={isSubmitting} data-fill={isSubmitting ? "on" : undefined} data-magnetic className={`btn btn-red flex-1 text-lg disabled:!text-ink ${step < 2 ? "max-md:!hidden" : ""}`}>{isSubmitting ? "Sending" : "Send enquiry"}</button>
          </div>
          {isSubmitted && Object.keys(errors).length > 0 && <p role="alert" className="err !mt-0">Some details need another look: {Object.keys(getErrLabels(errors)).join(", ")}.</p>}
        </form>
      )}
    </div>
  );
}
const names: Record<string, string> = { items: "products", timeline: "when needed", name: "full name", business: "business name", type: "business type", code: "country code", phone: "WhatsApp number", email: "email", city: "delivery city", country: "country", message: "message", consent: "permission to contact you" };
const getErrLabels = (e: object) => Object.fromEntries(Object.keys(e).map((k) => [names[k] ?? k, 1]));

type Reg = React.ComponentProps<typeof Field>["reg"];
export function Consent({ reg, error }: { reg: Reg; error?: string }) {
  return (
    <div className="col-span-full">
      <label className="flex min-h-11 items-center gap-3"><input type="checkbox" {...reg} aria-invalid={Boolean(error)} aria-describedby="consent-e" className="size-6 shrink-0 accent-geo-red-deep" />Geo Foods may contact me about this enquiry</label>
      <p id="consent-e" aria-live="polite" className={error ? "err" : ""}>{error}</p>
    </div>
  );
}
export function Honeypot({ reg }: { reg: Reg }) {
  return <div aria-hidden="true" className="absolute left-[-9999px] size-px overflow-hidden"><label>Leave this empty<input tabIndex={-1} autoComplete="off" {...reg} /></label></div>;
}

"use client";
import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { WaLink } from "@/components/layout/TrackedLink";
/** `delivered` is true only when the webhook accepted the enquiry. */
export function SuccessPanel({ delivered, href, onEdit }: { delivered: boolean; href: string; onEdit: () => void }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <div role="status" className="grid justify-items-start gap-5 py-6">
      <h3 ref={ref} tabIndex={-1} className="text-4xl text-ink outline-none">{delivered ? "We have your enquiry." : "One more tap."}</h3>
      <p className="lede">{delivered ? "Send it on WhatsApp too, and you can carry on the conversation there with our sales team." : "Tap below to send your enquiry on WhatsApp. Your details are filled in and ready to send."}</p>
      <WaLink href={href} className="btn btn-wa text-lg"><MessageCircle aria-hidden size={22} />Send on WhatsApp</WaLink>
      <button type="button" onClick={onEdit} className="link link-on min-h-11">Edit the details</button>
    </div>
  );
}

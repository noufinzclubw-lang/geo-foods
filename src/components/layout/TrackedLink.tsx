"use client";
import { track } from "@/lib/track";
export function CallLink({ tel, className, children }: { tel: string; className?: string; children: React.ReactNode }) {
  return <a href={`tel:${tel}`} className={className} onClick={() => track("call_click", { number: tel })}>{children}</a>;
}
export function WaLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={() => track("whatsapp_click", { page: location.pathname })}>{children}</a>;
}

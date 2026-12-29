"use client";
import { Check, Plus } from "lucide-react";
import { addItem, flyToEnquiry, removeItem, useEnquiryItems } from "./EnquiryProvider";
export function AddButton({ slug, className = "btn-ink" }: { slug: string; className?: string }) {
  const added = useEnquiryItems().some((i) => i.slug === slug);
  return (
    <button type="button" aria-pressed={added} data-magnetic className={`btn ${className}`}
      onClick={(e) => { if (added) return removeItem(slug); addItem(slug); flyToEnquiry(slug, e.currentTarget); }}>
      {added ? <Check size={20} aria-hidden /> : <Plus size={20} aria-hidden />}{added ? "Added to enquiry" : "Add to bulk enquiry"}
    </button>
  );
}

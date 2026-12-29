"use client";
import Link from "next/link";
import { addItem } from "./EnquiryProvider";
/** Opens the bulk form with this product already selected. */
export function EnquireLink({ slug, className }: { slug: string; className: string }) {
  return <Link href="/bulk-order" data-magnetic onClick={() => addItem(slug)} className={`btn ${className}`}>Get a bulk quote</Link>;
}

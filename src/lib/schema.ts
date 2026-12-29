import { z } from "zod";

export const businessTypes = ["Distributor", "Retailer or supermarket", "Hotel, restaurant or caterer", "Food manufacturer", "Exporter or importer", "Other"] as const;
export const units = ["cases", "kg", "tonnes", "not sure yet"] as const;
export const timelines = ["Immediately", "Within a month", "1-3 months", "Just exploring"] as const;

const text = (max: number, msg: string) => z.string().trim().min(2, msg).max(max, "This is too long");
const optional = (max: number) => z.string().trim().max(max, "This is too long");
const phone = {
  code: z.string().trim().regex(/^\+\d{1,4}$/, "Use a code like +91"),
  phone: z.string().trim().regex(/^[\d\s-]{6,18}$/, "Enter a valid number"),
};
const checkPhone = (v: { code: string; phone: string }, ctx: z.RefinementCtx) => {
  const d = v.phone.replace(/\D/g, "");
  const ok = v.code === "+91" ? /^[6-9]\d{9}$/.test(d) : d.length >= 6 && d.length <= 14;
  if (!ok) ctx.addIssue({ code: "custom", path: ["phone"], message: v.code === "+91" ? "Enter a 10-digit mobile number" : "Enter a valid number" });
};
const consent = z.boolean().refine((v) => v, "Please tick this so that we can reply");

export const itemSchema = z.object({
  slug: z.string().max(60),
  qty: z.string().trim().regex(/^(\d{1,7}(\.\d{1,2})?)?$/, "Use numbers only"),
  unit: z.enum(units),
}).superRefine((v, ctx) => {
  if (v.unit !== "not sure yet" && !(Number(v.qty) > 0)) ctx.addIssue({ code: "custom", path: ["qty"], message: "Add a quantity, or choose \"not sure yet\"" });
});
export type Item = z.infer<typeof itemSchema>;

export const enquirySchema = z.object({
  kind: z.literal("bulk"),
  name: text(80, "Enter your name"),
  business: text(120, "Enter your business name"),
  type: z.enum(businessTypes, "Choose a business type"),
  ...phone,
  email: z.union([z.literal(""), z.email("Enter a valid email")]),
  items: z.array(itemSchema).min(1, "Choose at least one product").max(20),
  city: text(80, "Enter the delivery city"),
  country: text(60, "Enter the country"),
  timeline: z.enum(timelines, "Choose a time"),
  message: optional(1000),
  consent,
  website: z.string().max(200),
}).superRefine(checkPhone);
export type Enquiry = z.infer<typeof enquirySchema>;

export const contactSchema = z.object({
  kind: z.literal("contact"),
  name: text(80, "Enter your name"),
  ...phone,
  message: text(1000, "Write a short message"),
  consent,
  website: z.string().max(200),
}).superRefine(checkPhone);
export type Contact = z.infer<typeof contactSchema>;

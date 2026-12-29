import { Check } from "lucide-react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";
type Props = { label: string; reg: UseFormRegisterReturn; error?: FieldError; valid?: boolean; options?: readonly string[]; area?: boolean; optional?: boolean } & Pick<React.InputHTMLAttributes<HTMLInputElement>, "type" | "autoComplete" | "inputMode" | "className">;
/** Floating-label input, select or textarea with error text and a drawn tick when valid. */
export function Field({ label, reg, error, valid, options, area, optional, className = "", ...input }: Props) {
  const id = `f-${reg.name}`;
  const a11y = { id, "aria-invalid": Boolean(error), "aria-describedby": error ? `${id}-e` : undefined, "aria-required": !optional };
  return (
    <div className={className}>
      <div className={`field ${error ? "shake" : ""}`}>
        {options ? <select {...reg} {...a11y}><option value="">Choose</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
          : area ? <textarea {...reg} {...a11y} rows={4} placeholder=" " />
          : <input {...reg} {...a11y} {...input} placeholder=" " />}
        <label htmlFor={id}>{label}{optional && " (optional)"}</label>
        {valid && !error && !options && <Check aria-hidden size={20} className="tick absolute right-3 top-4 text-leaf" />}
      </div>
      <p id={`${id}-e`} aria-live="polite" className={error ? "err" : ""}>{error?.message}</p>
    </div>
  );
}

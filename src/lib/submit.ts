import type { Contact, Enquiry } from "./schema";
/** Resolves to true only if the server confirms that the webhook accepted the enquiry. */
export async function submitEnquiry(data: Enquiry | Contact): Promise<boolean> {
  try {
    const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(12000) });
    return res.ok && (await res.json()).delivered === true;
  } catch { return false; }
}

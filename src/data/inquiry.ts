import { email } from "./site";
import { sendRequest } from "./delivery.mjs";

// A public HTTPS endpoint only. Never put a provider secret in PUBLIC_*.
export const endpoint = import.meta.env.PUBLIC_INQUIRY_URL || "https://formsubmit.co/ajax/" + email;
export const usesFormSubmit = new URL(endpoint).hostname === "formsubmit.co";
export const deliver = (url: string, payload: Record<string, string>) =>
  sendRequest(url, payload, location.origin + import.meta.env.BASE_URL.replace(/\/?$/, "/"));

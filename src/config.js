const DEFAULT_WHATSAPP_NUMBER = "923198284640";
const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Threadmind Labs, I'd like to discuss a project.";
const DEFAULT_CONTACT_PHONE = "+92-3198284640";
const DEFAULT_CONTACT_EMAIL = "threadmindlabs@gmail.com";

/**
 * Build a validated, immutable WhatsApp wa.me URL so only digits and
 * an HTTPS wa.me origin can ever be used.
 */
function buildWhatsAppUrl(rawNumber, rawMessage) {
  const digits = String(rawNumber || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, "");
  const safeNumber =
    digits.length >= 7 && digits.length <= 15 ? digits : DEFAULT_WHATSAPP_NUMBER;
  const message = String(rawMessage || DEFAULT_WHATSAPP_MESSAGE).slice(0, 500);

  const url = new URL(`https://wa.me/${safeNumber}`);
  if (message) {
    url.searchParams.set("text", message);
  }
  return url.toString();
}

export const CONTACT_CONFIG = Object.freeze({
  whatsappUrl: buildWhatsAppUrl(
    import.meta.env.VITE_WHATSAPP_NUMBER,
    import.meta.env.VITE_WHATSAPP_MESSAGE,
  ),
  phone: String(
    import.meta.env.VITE_CONTACT_PHONE || DEFAULT_CONTACT_PHONE,
  ).trim(),
  email: String(
    import.meta.env.VITE_CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL,
  ).trim(),
  web3formsKey: String(import.meta.env.VITE_WEB3FORMS_KEY || "").trim(),
});

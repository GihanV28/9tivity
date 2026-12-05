export const site = {
  name: "9tivity",
  url: "https://www.9tivity.com",
  email: "info@9tivity.com",
  location: "Colombo, Sri Lanka",
  // Digits only with country code, e.g. 94771234567. WhatsApp links stay hidden until set.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
};

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi 9tivity, I'd like a growth check for my business.")}`
  : "";

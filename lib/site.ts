export const site = {
  name: "9tivity",
  url: "https://www.9tivity.com",
  email: "info@9tivity.com",
  location: "Colombo, Sri Lanka",
  // Digits only with country code, e.g. 94771234567. WhatsApp links stay hidden until set.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
};

// Official profiles. Used for footer/contact links and JSON-LD `sameAs`.
// Instagram is left out on purpose: the account is unavailable.
export const socials = [
  { name: "YouTube", url: "https://www.youtube.com/@9tivity" },
  { name: "Facebook", url: "https://www.facebook.com/share/1A4S6vs3xX/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/company/9tivity/" },
  { name: "X", url: "https://x.com/9tivity" },
  { name: "TikTok", url: "https://www.tiktok.com/@9tivity" },
] as const;

export const whatsappHref = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi 9tivity, I'd like a growth check for my business.")}`
  : "";

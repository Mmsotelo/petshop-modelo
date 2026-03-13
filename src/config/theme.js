export const theme = {
  brandName: "PetCare",
  whatsappNumber: "5511999999999",
  whatsappText: "Olá! Quero saber mais sobre os serviços do pet shop.",
  instagram: "@petcare.exemplo",
  address: "Rua Exemplo, 123 — Centro — Sua Cidade",
  hours: "Segunda a sábado, das 9h às 18h",

  colors: {
    pageBg: "bg-[#fcfcfa]",
    text: "text-slate-900",
    primary: "bg-emerald-600",
    primaryHover: "hover:bg-emerald-700",
    primarySoft: "bg-emerald-50",
    primaryText: "text-emerald-600",
    dark: "bg-slate-950",
    darkTextSoft: "text-white/70",
  },
};

export const whatsappLink = `https://wa.me/${theme.whatsappNumber}?text=${encodeURIComponent(
  theme.whatsappText
)}`;
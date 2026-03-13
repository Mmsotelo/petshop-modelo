import {
  Bath,
  Scissors,
  HeartPulse,
  Bone,
  Package,
} from "lucide-react";

export const variants = {
  classicPetShop: {
    theme: {
      brandName: "PetCare",
      whatsappText: "Olá! Quero saber mais sobre os serviços do pet shop.",
      instagram: "@petcare.exemplo",
      address: "Rua Exemplo, 123 — Centro — Sua Cidade",
      hours: "Segunda a sábado, das 9h às 18h",
    },

    topBar: {
      text: "Banho, tosa e atendimento com cuidado para o seu pet.",      
    },
    
    hero: {
      badge: "Atendimento com cuidado, segurança e organização",
      title: "Um site bonito já faz o cliente confiar antes mesmo do WhatsApp.",
      description:
        "Estrutura pensada para pet shops que querem mostrar serviços, passar credibilidade e facilitar o agendamento de forma simples.",
      image:
        "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1400&q=80",
      imageTitle:
        "Estrutura visual que transmite cuidado logo na primeira impressão.",
      imageText:
        "O objetivo aqui não é só beleza. É ajudar o cliente a confiar e clicar.",
    },

    stats: [
      { value: "500+", label: "pets atendidos" },
      { value: "4.9/5", label: "avaliação média" },
      { value: "Seg–Sáb", label: "atendimento local" },
    ],

    services: [
      {
        icon: Bath,
        title: "Banho e secagem",
        text: "Higiene cuidadosa com produtos adequados e atenção ao conforto do pet.",
      },
      {
        icon: Scissors,
        title: "Tosa higiênica e completa",
        text: "Acabamento limpo, seguro e adaptado ao perfil de cada animal.",
      },
      {
        icon: Bone,
        title: "Loja pet",
        text: "Rações, acessórios e itens de higiene para a rotina do tutor.",
      },
      {
        icon: HeartPulse,
        title: "Cuidado e confiança",
        text: "Atendimento pensado para gerar tranquilidade desde a primeira visita.",
      },
    ],

    structure: {
      title: "O cliente não compra só o serviço. Compra confiança.",
      text: "Quando o site parece organizado, bonito e profissional, a chance de contato sobe. Isso é percepção. E percepção vende.",
      highlights: [
        "Horário marcado",
        "Equipe preparada",
        "Ambiente limpo",
        "Contato rápido no WhatsApp",
      ],
      cards: [
        {
          title: "Ambiente agradável",
          text: "Design limpo melhora a percepção de higiene, organização e cuidado.",
        },
        {
          title: "Contato direto",
          text: "O cliente precisa chegar rápido no WhatsApp, sem fricção.",
        },
        {
          title: "Agendamento simples",
          text: "Menos barreira para contato significa mais chance de fechamento.",
        },
        {
          title: "Mais credibilidade",
          text: "Visual forte ajuda o negócio a parecer sério antes da conversa.",
        },
      ],
    },

    gallery: [
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=1200&q=80",
    ],

    testimonials: [
      {
        name: "Mariana S.",
        text: "Meu cachorro saiu calmo, cheiroso e muito bem cuidado. Passa confiança.",
      },
      {
        name: "Carlos R.",
        text: "Agendamento fácil, atendimento organizado e resultado muito bom.",
      },
      {
        name: "Patrícia L.",
        text: "Foi a primeira vez e gostei bastante. Estrutura bonita e atendimento atencioso.",
      },
    ],

    cta: {
      badge: "Agendamento rápido",
      title: "Um site bonito só funciona se fizer o cliente agir.",
      text: "Estrutura boa, visual forte e botão de WhatsApp fácil de encontrar.",
    },

    contact: {
      title: "Informações da unidade",
      text: "Esse bloco precisa passar sensação de negócio real, local e acessível.",
      mapTitle: "Mapa e localização",
      mapText:
        "Para a demo, esse bloco já funciona visualmente. Depois você troca por mapa real ou embed do Google Maps.",
    },
  },

  racaoBanho: {
    theme: {
      brandName: "Casa de Ração Modelo",
      whatsappText:
        "Olá! Quero saber mais sobre rações, acessórios e banho e tosa.",
      instagram: "@casaderacao.exemplo",
      address: "Rua Exemplo, 123 — Centro — Sua Cidade",
      hours: "Segunda a sábado, das 8h às 18h30",
    },

    topBar: {
      text: "Rações, acessórios e banho e tosa com atendimento rápido no WhatsApp.",
      button: "Pedir informações",
    },

    hero: {
      badge: "Rações, acessórios e banho e tosa no mesmo lugar",
      title: "Sua loja pet de bairro com praticidade, variedade e atendimento rápido.",
      description:
        "Um modelo ideal para casas de ração e lojas pet que querem mostrar produtos, serviços e facilitar o contato pelo WhatsApp.",
      image:
        "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1400&q=80",
      imageTitle:
        "Estrutura simples e profissional para vender mais no atendimento local.",
      imageText:
        "O foco aqui é mostrar confiança, conveniência e facilitar o contato rápido.",
    },

    stats: [
      { value: "Ração e acessórios", label: "para o dia a dia do pet" },
      { value: "Banho e tosa", label: "com agendamento fácil" },
      { value: "Atendimento rápido", label: "direto no WhatsApp" },
    ],

    services: [
      {
        icon: Bone,
        title: "Rações e petiscos",
        text: "Opções para diferentes portes, idades e rotinas do pet.",
      },
      {
        icon: Package,
        title: "Acessórios e higiene",
        text: "Itens úteis para o dia a dia do tutor em um só lugar.",
      },
      {
        icon: Bath,
        title: "Banho e secagem",
        text: "Atendimento com cuidado, organização e praticidade.",
      },
      {
        icon: Scissors,
        title: "Tosa higiênica",
        text: "Serviço pensado para manter o pet limpo e bem cuidado.",
      },
    ],

    structure: {
      title: "Quem compra aqui quer praticidade, confiança e atendimento fácil.",
      text: "Esse tipo de negócio vende conveniência local. O site precisa mostrar variedade, serviço e um caminho curto até o WhatsApp.",
      highlights: [
        "Loja pet de bairro",
        "Atendimento rápido no WhatsApp",
        "Rações, acessórios e higiene",
        "Banho e tosa com agendamento",
      ],
      cards: [
        {
          title: "Variedade de produtos",
          text: "A loja precisa mostrar que resolve o básico do dia a dia do tutor.",
        },
        {
          title: "Contato rápido",
          text: "O cliente quer perguntar preço, disponibilidade e horário sem complicação.",
        },
        {
          title: "Serviço agregado",
          text: "Banho e tosa aumentam valor percebido e frequência de retorno.",
        },
        {
          title: "Presença local forte",
          text: "Um site organizado faz a loja parecer mais séria e fácil de escolher.",
        },
      ],
    },

    gallery: [
      "https://images.unsplash.com/photo-1583512603806-077998240c7a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516750105099-4b8a83e217ee?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1200&q=80",
    ],

    testimonials: [
      {
        name: "Fernanda M.",
        text: "Consigo comprar ração e já deixar o banho agendado. Muito prático.",
      },
      {
        name: "Ricardo P.",
        text: "Atendimento rápido e loja organizada. Resolve tudo pelo WhatsApp.",
      },
      {
        name: "Juliana T.",
        text: "Boa variedade e serviço confiável. Ficou muito mais fácil pedir e agendar.",
      },
    ],

    cta: {
      badge: "Contato rápido",
      title: "Mostre o que sua loja vende e facilite o contato no WhatsApp.",
      text: "Rações, acessórios, higiene e banho e tosa apresentados de forma simples, clara e comercial.",
    },

    contact: {
      title: "Informações da loja",
      text: "Esse bloco precisa passar sensação de negócio real, acessível e fácil de encontrar.",
      mapTitle: "Localização da loja",
      mapText:
        "Depois você troca esse bloco por mapa real ou embed do Google Maps.",
    },
  },
};
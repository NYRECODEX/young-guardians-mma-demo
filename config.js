/* ==========================================================
   EDITE AQUI: nome, telefone, endereço, horários e preços.
   Troque só o que está entre aspas e salve o arquivo.
   ========================================================== */
window.SITE = {

  /* ---------- 1. NOME ---------- */
  nameTop: "Young Guardians",
  nameBottom: "MMA",
  city: "Lima, OH",

  /* ---------- 2. TELEFONE E CONTATO ---------- */
  phone: "15675102017",               // só números, com o 1 dos EUA na frente
  phoneDisplay: "567-510-2017",       // como aparece escrito no site
  facebook: "youngguardiansmma",      // final do link do Facebook
  trialMessage: "Hi! I'd like to book a first class at Young Guardians MMA.",

  /* ---------- 3. ENDEREÇO (botão Get Directions) ---------- */
  address: "914 Mackenzie Dr, Lima, OH 45805",
  mapsDestination: "Young Guardians MMA, 914 Mackenzie Dr, Lima, OH 45805",

  /* ---------- 4. HORÁRIOS ----------
     Real (Facebook): segunda a sexta, 5:30 às 7:30 PM.
     Exemplo: a divisão em turmas abaixo.
     Cada linha: ["hora", "aula", "para quem"] */
  hours: "Monday to Friday, 5:30 to 7:30 PM",
  scheduleNote: "The class split below is a sample. Text us to confirm.",
  schedule: {
    Monday: [
      ["5:30 PM", "Kids boxing", "Ages 5 to 12"],
      ["6:30 PM", "Boxing", "Teens and adults"]
    ],
    Tuesday: [
      ["5:30 PM", "Kids MMA", "Ages 5 to 12"],
      ["6:30 PM", "MMA", "Teens and adults"]
    ],
    Wednesday: [
      ["5:30 PM", "Kids boxing", "Ages 5 to 12"],
      ["6:30 PM", "Boxing", "Teens and adults"]
    ],
    Thursday: [
      ["5:30 PM", "Kids MMA", "Ages 5 to 12"],
      ["6:30 PM", "MMA", "Teens and adults"]
    ],
    Friday: [
      ["5:30 PM", "Open gym", "Every age, with a coach"]
    ]
  },

  /* ---------- 5. PLANOS E PREÇOS (exemplos) ----------
     highlight: true  =  plano em destaque */
  plansNote: "Sample prices for this demo.",
  plans: [
    {
      name: "Kids",
      price: "$59",
      period: "a month",
      summary: "Boxing and MMA basics for ages 5 to 12.",
      features: ["All kids classes", "Friday open gym", "Month to month"]
    },
    {
      name: "Family",
      price: "$129",
      period: "a month",
      summary: "Parents and kids train on the same membership.",
      features: ["Up to 4 people at one address", "Every class on the schedule", "Month to month"],
      highlight: true,
      badge: "Best for families"
    },
    {
      name: "Teens and adults",
      price: "$79",
      period: "a month",
      summary: "Train for a fight, or just for the workout.",
      features: ["All teen and adult classes", "Friday open gym", "Month to month"]
    }
  ]
};

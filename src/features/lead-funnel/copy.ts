import type { Locale } from "@/lib/i18n";
import type { AfterHours, Budget, Industry, ReplySpeed, Role, Timeline, WebsiteState } from "./funnel.config";
import type { LeakKey } from "./calculator";

/**
 * All copy for the leak calculator funnel. Spanish is written first (default locale);
 * keep en identical in shape (the FunnelCopy type enforces it).
 * Rules: sell the outcome, short sentences, specific about the pain, honest about the upside.
 */
type Opt<K extends string> = Record<K, string>;

export type FunnelCopy = {
  meta: { title: string; description: string };
  crumb: string;
  eyebrow: string;
  sub: string;
  /** 3-part CTA, BEFORE the tool. */
  pre: { command: string; next: string; why: string };
  start: string;
  timeNote: string;
  learn: { title: string; items: string[] };
  steps: string[];
  stepOf: string;
  back: string;
  next: string;
  seeResult: string;
  required: string;
  q: {
    industry: string;
    industries: Opt<Industry>;
    inquiries: string;
    inquiriesHelp: string;
    ticket: string;
    ticketHelp: string;
    close: string;
    closeHelp: string;
    replySpeed: string;
    replySpeeds: Opt<ReplySpeed>;
    afterHours: string;
    afterHoursOpts: Opt<AfterHours>;
    website: string;
    websiteOpts: Opt<WebsiteState>;
    manual: string;
    manualHelp: string;
  };
  /** Shown free, right after step 3, before the gate. */
  teaser: { eyebrow: string; perMonth: string; perYear: string; locked: string };
  /** Qualification gate: 3-part CTA INSIDE the tool. */
  gate: {
    title: string;
    command: string;
    next: string;
    why: string;
    name: string;
    namePh: string;
    business: string;
    businessPh: string;
    phone: string;
    phonePh: string;
    role: string;
    roles: Opt<Role>;
    timeline: string;
    timelines: Opt<Timeline>;
    budget: string;
    budgets: Opt<Budget>;
    choose: string;
    submit: string;
    sending: string;
    privacy: string;
  };
  result: {
    eyebrow: string;
    title: string;
    score: string;
    scoreHelp: string;
    today: string;
    solved: string;
    delta: string;
    perMonth: string;
    perDay: string;
    perYear: string;
    leaksTitle: string;
    biggest: string;
    leaks: Record<LeakKey, { name: string; what: string; worse: string; service: string }>;
    lostInquiries: string;
    hours: string;
    fixLocked: string;
    howTitle: string;
    how: string[];
    restart: string;
  };
  /** Qualified: priority bridge. 3-part CTA AFTER the tool. */
  priority: {
    eyebrow: string;
    title: string;
    body: string;
    includes: string[];
    command: string;
    cta: string;
    next: string;
    why: string;
    whatsappIntro: string;
    whatsappLeaks: string;
    whatsappClose: string;
  };
  /** Unqualified: self-serve fixes + soft path back. */
  selfServe: {
    eyebrow: string;
    title: string;
    body: string;
    tips: { title: string; body: string }[];
    nurture: string;
    command: string;
    cta: string;
    next: string;
    why: string;
    browse: string;
  };
  /** Site-wide entry points. */
  trigger: {
    eyebrow: string;
    title: string;
    body: string;
    command: string;
    cta: string;
    next: string;
    why: string;
    sample: string;
    sampleRows: [string, string][];
    sampleTotal: string;
    heroLink: string;
    inlineLead: string;
    inlineLink: string;
    nav: string;
    navMobile: string;
    footer: string;
    popupTitle: string;
    popupBody: string;
    popupCta: string;
    popupDismiss: string;
  };
  faq: { q: string; a: string }[];
  faqTitle: string;
};

const es: FunnelCopy = {
  meta: {
    title: "Calculadora gratis: ¿cuánta plata pierde tu negocio cada mes? | Elevated Tech",
    description:
      "Responde 3 preguntas y mira en 60 segundos cuánto te cuestan las respuestas lentas en WhatsApp, una web lenta y el trabajo manual. Gratis, sin llamada.",
  },
  crumb: "Diagnóstico gratis",
  eyebrow: "Calculadora gratis · 60 segundos",
  sub: "Respuestas lentas en WhatsApp, una web que no aparece y horas de trabajo repetido. Cada una te cuesta plata todos los meses. Mira cuánto, con tus propios números.",
  pre: {
    command: "Toca el botón de abajo para empezar tu diagnóstico.",
    next: "Respondes 3 preguntas cortas. Al final ves cuánta plata se te escapa al mes y por dónde.",
    why: "Cada día que no lo sabes, la fuga sigue abierta.",
  },
  start: "Calcular mi fuga gratis",
  timeNote: "Sin registro para empezar · 60 segundos",
  learn: {
    title: "Lo que vas a descubrir",
    items: [
      "Cuántos clientes pierdes por responder tarde o de noche",
      "Cuánto te cuesta no tener web, o tener una lenta",
      "Cuántas horas al mes se come el trabajo repetido",
    ],
  },
  steps: ["Tu negocio", "Cómo atiendes", "Tu equipo"],
  stepOf: "Paso {n} de {total}",
  back: "Atrás",
  next: "Siguiente",
  seeResult: "Ver cuánto pierdo",
  required: "Completa este dato",
  q: {
    industry: "¿Qué tipo de negocio tienes?",
    industries: {
      restaurant: "Restaurante o café",
      school: "Colegio o instituto",
      clinic: "Clínica o consultorio",
      store: "Tienda o comercio",
      services: "Servicios profesionales",
      other: "Otro",
    },
    inquiries: "¿Cuántas personas te escriben o llaman por semana?",
    inquiriesHelp: "WhatsApp, Instagram, Facebook y llamadas. Un cálculo aproximado basta.",
    ticket: "¿Cuánto te deja una venta promedio? (Bs)",
    ticketHelp: "Lo que paga un cliente nuevo en su primera compra o mes.",
    close: "De cada 10 que te escriben, ¿cuántos compran?",
    closeHelp: "Si no sabes, deja 3.",
    replySpeed: "¿Cuánto tardas en responder un mensaje nuevo?",
    replySpeeds: {
      instant: "Menos de 5 minutos",
      hour: "Menos de 1 hora",
      hours: "Unas horas",
      nextDay: "Al día siguiente o más",
    },
    afterHours: "¿Respondes de noche y los fines de semana?",
    afterHoursOpts: { always: "Sí, siempre", sometimes: "A veces", never: "No, al día siguiente" },
    website: "¿Cómo está tu página web?",
    websiteOpts: { good: "Tengo una web rápida y moderna", slow: "Tengo una, pero es lenta o vieja", none: "No tengo web" },
    manual: "¿Cuántas horas por semana se van en tareas repetidas?",
    manualHelp: "Copiar pedidos, mandar recordatorios, responder lo mismo, armar reportes. Suma a todo tu equipo.",
  },
  teaser: {
    eyebrow: "Tu negocio está perdiendo aprox.",
    perMonth: "al mes",
    perYear: "Eso es {x} al año.",
    locked: "Desbloquea tu desglose: de dónde sale cada boliviano y cuál fuga cerrar primero.",
  },
  gate: {
    title: "¿A nombre de quién preparamos tu desglose?",
    command: "Completa estos datos para ver tu desglose completo.",
    next: "Lo ves en esta misma pantalla, al instante. No te llamamos sin avisar.",
    why: "Te toma 20 segundos. La fuga te cuesta más que eso cada hora.",
    name: "Tu nombre",
    namePh: "Ej. Ana Gutiérrez",
    business: "Nombre de tu negocio",
    businessPh: "Ej. Café Los Tajibos",
    phone: "Tu WhatsApp",
    phonePh: "Ej. 77123456",
    role: "¿Cuál es tu rol?",
    roles: {
      owner: "Soy dueño o socio",
      manager: "Soy gerente y decido",
      employee: "Trabajo ahí, otro decide",
      other: "Solo estoy investigando",
    },
    timeline: "¿Cuándo quieres cerrar esta fuga?",
    timelines: { now: "Este mes", soon: "En 1 a 3 meses", later: "Más adelante", browsing: "Solo tenía curiosidad" },
    budget: "Si la solución se paga sola, ¿cuánto podrías invertir?",
    budgets: {
      lt3k: "Menos de Bs 3.000",
      "3to10k": "Bs 3.000 a 10.000",
      "10to30k": "Bs 10.000 a 30.000",
      gt30k: "Más de Bs 30.000",
      unsure: "Todavía no sé",
    },
    choose: "Elige una opción",
    submit: "Ver mi desglose completo",
    sending: "Preparando tu desglose…",
    privacy: "Sin spam. Tus números son privados y solo los usamos para tu diagnóstico.",
  },
  result: {
    eyebrow: "Tu diagnóstico",
    title: "{name}, esto es lo que se le escapa a {business} cada mes.",
    score: "Salud digital",
    scoreHelp: "100 = no se te escapa nada",
    today: "Lo que te dejan tus consultas hoy",
    solved: "Con las fugas cerradas",
    delta: "Diferencia",
    perMonth: "/mes",
    perDay: "Cada día que pasa: {x}",
    perYear: "En un año: {x}",
    leaksTitle: "Por dónde se va tu plata",
    biggest: "Fuga #1",
    leaks: {
      reply: {
        name: "Mensajes que responden tarde",
        what: "Quien escribe a un negocio y no recibe respuesta rápido, le escribe al siguiente. Y casi siempre le compra al primero que contesta.",
        worse: "Empeora cada mes: mientras más creces, más mensajes esperan.",
        service: "agentes-ia",
      },
      web: {
        name: "Clientes que no te encuentran",
        what: "Hoy la gente busca en Google antes de escribir. Si no apareces, o tu web tarda en abrir en el celular, se van con otro sin que lo sepas.",
        worse: "Empeora cada mes: tu competencia sí está apareciendo.",
        service: "paginas-web",
      },
      manual: {
        name: "Horas en trabajo repetido",
        what: "Son horas pagadas copiando pedidos, mandando recordatorios y respondiendo lo mismo. Horas que no van a vender ni a atender mejor.",
        worse: "Empeora cada mes: más clientes significa más trabajo a mano.",
        service: "automatizacion",
      },
    },
    lostInquiries: "≈ {x} consultas perdidas al mes",
    hours: "≈ {x} horas al mes que puedes recuperar",
    fixLocked: "Cómo cerrarla: lo vemos en tu revisión gratis",
    howTitle: "¿Cómo lo calculamos?",
    how: [
      "Consultas al mes = tus consultas por semana × 4,3.",
      "Respuesta lenta: asumimos que pierdes entre 10% y 40% de las consultas según cuánto tardas, más hasta 12% si no respondes de noche (máximo 45%). Los estudios de respuesta a clientes muestran pérdidas mucho mayores; usamos números bajos a propósito.",
      "Web: asumimos 7% menos consultas con una web lenta y 12% menos sin web.",
      "Trabajo repetido: el 60% de esas horas se puede automatizar, a Bs 25 la hora (salario mínimo 2026 de Bs 3.300 más cargas sociales).",
      "Es una estimación con tus propios números, no una promesa. En la revisión la afinamos con tus datos reales.",
    ],
    restart: "Volver a calcular",
  },
  priority: {
    eyebrow: "Calificas para una revisión prioritaria",
    title: "Reclama tu Revisión de Fugas gratis (20 minutos).",
    body: "Ya sabes cuánto pierdes y por dónde. En la revisión te mostramos, con tu negocio en pantalla, el orden exacto para cerrar cada fuga y cuánto recuperas con cada paso.",
    includes: [
      "Tu desglose afinado con tus números reales",
      "Qué fuga cerrar primero y por qué",
      "Cómo se vería la solución para tu negocio, antes de pagar nada",
    ],
    command: "Toca el botón para reclamar tu revisión.",
    cta: "Reclamar mi revisión gratis",
    next: "Se abre WhatsApp con tu diagnóstico ya escrito. Lo envías y te respondemos hoy para agendar 20 minutos.",
    why: "Cada semana que esta fuga sigue abierta te cuesta aprox. {x}.",
    whatsappIntro: "¡Hola, Elevated Tech! 👋 Soy {name} de {business}. Hice el diagnóstico de fugas:",
    whatsappLeaks: "Pierdo aprox. {total} al mes. Fuga #1: {top}.",
    whatsappClose: "Quiero reclamar mi Revisión de Fugas gratis de 20 minutos.",
  },
  selfServe: {
    eyebrow: "Tu plan para empezar hoy",
    title: "3 arreglos gratis que puedes hacer esta semana.",
    body: "Todavía no es momento para un proyecto, y está bien. Empieza por aquí: no cuestan nada y te ayudan a frenar parte de la fuga.",
    tips: [
      {
        title: "Activa el mensaje de ausencia en WhatsApp Business",
        body: "Configuración → Herramientas para la empresa → Mensaje de ausencia. Que nadie que escribe de noche se quede sin respuesta.",
      },
      {
        title: "Mide cuánto tardas en responder",
        body: "Esta semana anota la hora de cada mensaje nuevo y la hora de tu respuesta. Si pasa de 1 hora, ahí está tu fuga más grande.",
      },
      {
        title: "Abre tu web en el celular, con datos móviles",
        body: "Si tarda más de 3 segundos en verse, mucha gente se va antes de verla. Si no tienes web, crea tu perfil gratis de Google Business.",
      },
    ],
    nurture: "Te enviaremos de vez en cuando un consejo corto por WhatsApp para seguir cerrando la fuga. Puedes pedir que paremos cuando quieras.",
    command: "Cuando quieras cerrar la fuga completa, escríbenos.",
    cta: "Escribir por WhatsApp",
    next: "Te respondemos personalmente, sin presión.",
    why: "Mientras tanto, la fuga sigue costándote aprox. {x} por semana.",
    browse: "Mira proyectos reales",
  },
  trigger: {
    eyebrow: "Calculadora gratis · 60 segundos",
    title: "¿Cuánta plata pierde tu negocio cada mes?",
    body: "Respuestas lentas en WhatsApp, una web que no aparece y horas de trabajo repetido. Pon tus números y mira cuánto se te escapa y por dónde.",
    command: "Toca el botón para calcular tu fuga.",
    cta: "Calcular mi fuga gratis",
    next: "Respondes 3 preguntas cortas y ves tu resultado al instante.",
    why: "Cada semana que no lo sabes, la fuga sigue abierta.",
    sample: "Ejemplo · restaurante con 60 consultas por semana que responde al día siguiente",
    sampleRows: [
      ["Mensajes que responden tarde", "Bs 5.225"],
      ["Clientes que no te encuentran", "Bs 813"],
      ["Horas en trabajo repetido", "Bs 774"],
    ],
    sampleTotal: "Bs 6.812 al mes",
    heroLink: "¿Cuánta plata pierdes al mes? Calcúlalo en 60 s",
    inlineLead: "¿Todavía no estás listo para hablar?",
    inlineLink: "Calcula gratis cuánto te cuesta esperar",
    nav: "Diagnóstico gratis",
    navMobile: "¿Cuánta plata pierdes al mes? Calcúlalo gratis",
    footer: "Calculadora de fugas",
    popupTitle: "Antes de irte: ¿cuánta plata pierdes al mes?",
    popupBody: "3 preguntas, 60 segundos y ves tu número. Gratis.",
    popupCta: "Calcular mi fuga",
    popupDismiss: "Ahora no",
  },
  faqTitle: "Preguntas rápidas",
  faq: [
    { q: "¿Es gratis de verdad?", a: "Sí. La calculadora y el resultado son gratis. No te pedimos tarjeta ni te cobramos nada." },
    { q: "¿Tengo que hablar con alguien?", a: "No. Ves tu resultado en esta misma pantalla. Si calificas, puedes reclamar una revisión gratis de 20 minutos, pero es tu decisión." },
    { q: "¿Qué hacen con mis datos?", a: "Los usamos solo para tu diagnóstico y para escribirte por WhatsApp si tú lo pides. No los vendemos ni los compartimos." },
    { q: "¿Qué tan exacto es el número?", a: "Es una estimación con tus propios números y supuestos bajos a propósito. Abajo del resultado puedes ver exactamente cómo lo calculamos." },
  ],
};

const en: FunnelCopy = {
  meta: {
    title: "Free calculator: how much money is your business losing every month? | Elevated Tech",
    description:
      "Answer 3 questions and see in 60 seconds what slow WhatsApp replies, a slow website and manual work cost you. Free, no call needed.",
  },
  crumb: "Free check",
  eyebrow: "Free calculator · 60 seconds",
  sub: "Slow WhatsApp replies, a website nobody finds and hours of repeated work. Each one costs you money every month. See how much, with your own numbers.",
  pre: {
    command: "Tap the button below to start your free check.",
    next: "Answer 3 short questions. At the end you see how much money slips away each month, and where.",
    why: "Every day you don't know, the leak stays open.",
  },
  start: "Calculate my leak for free",
  timeNote: "No sign-up to start · 60 seconds",
  learn: {
    title: "What you'll find out",
    items: [
      "How many customers you lose by replying late or at night",
      "What having no website, or a slow one, costs you",
      "How many hours a month repeated work eats up",
    ],
  },
  steps: ["Your business", "How you reply", "Your team"],
  stepOf: "Step {n} of {total}",
  back: "Back",
  next: "Next",
  seeResult: "Show me what I'm losing",
  required: "Please fill this in",
  q: {
    industry: "What kind of business do you have?",
    industries: {
      restaurant: "Restaurant or café",
      school: "School or institute",
      clinic: "Clinic or practice",
      store: "Shop or store",
      services: "Professional services",
      other: "Other",
    },
    inquiries: "How many people message or call you per week?",
    inquiriesHelp: "WhatsApp, Instagram, Facebook and calls. A rough number is fine.",
    ticket: "How much is an average sale worth? (Bs)",
    ticketHelp: "What a new customer pays on their first purchase or month.",
    close: "Out of 10 people who message you, how many buy?",
    closeHelp: "If you're not sure, leave it at 3.",
    replySpeed: "How long do you take to answer a new message?",
    replySpeeds: {
      instant: "Under 5 minutes",
      hour: "Under 1 hour",
      hours: "A few hours",
      nextDay: "The next day or later",
    },
    afterHours: "Do you reply at night and on weekends?",
    afterHoursOpts: { always: "Yes, always", sometimes: "Sometimes", never: "No, the next day" },
    website: "What's your website like?",
    websiteOpts: { good: "I have a fast, modern website", slow: "I have one, but it's slow or old", none: "I don't have a website" },
    manual: "How many hours a week go into repeated tasks?",
    manualHelp: "Copying orders, sending reminders, answering the same questions, building reports. Add up your whole team.",
  },
  teaser: {
    eyebrow: "Your business is losing about",
    perMonth: "a month",
    perYear: "That's {x} a year.",
    locked: "Unlock your breakdown: where every boliviano goes and which leak to close first.",
  },
  gate: {
    title: "Who should we prepare your breakdown for?",
    command: "Fill this in to see your full breakdown.",
    next: "You'll see it right here, instantly. We won't call you out of the blue.",
    why: "It takes 20 seconds. The leak costs you more than that every hour.",
    name: "Your name",
    namePh: "e.g. Ana Gutiérrez",
    business: "Business name",
    businessPh: "e.g. Café Los Tajibos",
    phone: "Your WhatsApp",
    phonePh: "e.g. 77123456",
    role: "What's your role?",
    roles: {
      owner: "I'm the owner or a partner",
      manager: "I'm a manager and I decide",
      employee: "I work there, someone else decides",
      other: "I'm just researching",
    },
    timeline: "When do you want to close this leak?",
    timelines: { now: "This month", soon: "In 1 to 3 months", later: "Later on", browsing: "I was just curious" },
    budget: "If the fix pays for itself, how much could you invest?",
    budgets: {
      lt3k: "Under Bs 3,000",
      "3to10k": "Bs 3,000 to 10,000",
      "10to30k": "Bs 10,000 to 30,000",
      gt30k: "Over Bs 30,000",
      unsure: "Not sure yet",
    },
    choose: "Choose one",
    submit: "Show my full breakdown",
    sending: "Preparing your breakdown…",
    privacy: "No spam. Your numbers are private and only used for your check.",
  },
  result: {
    eyebrow: "Your diagnosis",
    title: "{name}, here's what {business} loses every month.",
    score: "Digital health",
    scoreHelp: "100 = nothing is leaking",
    today: "What your inquiries bring in today",
    solved: "With the leaks closed",
    delta: "Difference",
    perMonth: "/mo",
    perDay: "Every day that passes: {x}",
    perYear: "In one year: {x}",
    leaksTitle: "Where your money goes",
    biggest: "Leak #1",
    leaks: {
      reply: {
        name: "Messages answered late",
        what: "People who message a business and don't hear back fast message the next one. And they usually buy from whoever answers first.",
        worse: "Gets worse every month: the more you grow, the more messages wait.",
        service: "agentes-ia",
      },
      web: {
        name: "Customers who can't find you",
        what: "People search Google before they message. If you don't show up, or your site is slow on a phone, they go elsewhere and you never know.",
        worse: "Gets worse every month: your competitors are showing up.",
        service: "paginas-web",
      },
      manual: {
        name: "Hours of repeated work",
        what: "Paid hours spent copying orders, sending reminders and answering the same thing. Hours that don't go into selling or serving better.",
        worse: "Gets worse every month: more customers means more work by hand.",
        service: "automatizacion",
      },
    },
    lostInquiries: "≈ {x} lost inquiries a month",
    hours: "≈ {x} hours a month you can win back",
    fixLocked: "How to close it: we cover it in your free review",
    howTitle: "How we calculate this",
    how: [
      "Inquiries per month = your weekly inquiries × 4.3.",
      "Slow replies: we assume you lose 10% to 40% of inquiries depending on how long you take, plus up to 12% if you don't reply at night (45% max). Lead-response studies show much bigger losses; we use low numbers on purpose.",
      "Website: we assume 7% fewer inquiries with a slow site and 12% fewer with none.",
      "Repeated work: 60% of those hours can be automated, at Bs 25 an hour (Bolivia's 2026 minimum wage of Bs 3,300 plus employer costs).",
      "It's an estimate built on your own numbers, not a promise. In the review we refine it with your real data.",
    ],
    restart: "Calculate again",
  },
  priority: {
    eyebrow: "You qualify for a priority review",
    title: "Claim your free Leak Review (20 minutes).",
    body: "You now know how much you lose and where. In the review we put your business on screen and show you the exact order to close each leak, and what you win back with each step.",
    includes: [
      "Your breakdown refined with your real numbers",
      "Which leak to close first, and why",
      "What the fix would look like for your business, before you pay anything",
    ],
    command: "Tap the button to claim your review.",
    cta: "Claim my free review",
    next: "WhatsApp opens with your diagnosis already written. Send it and we'll reply today to book 20 minutes.",
    why: "Every week this leak stays open costs you about {x}.",
    whatsappIntro: "Hi, Elevated Tech! 👋 I'm {name} from {business}. I did the leak check:",
    whatsappLeaks: "I'm losing about {total} a month. Leak #1: {top}.",
    whatsappClose: "I'd like to claim my free 20-minute Leak Review.",
  },
  selfServe: {
    eyebrow: "Your plan to start today",
    title: "3 free fixes you can make this week.",
    body: "It's not time for a project yet, and that's fine. Start here: these cost nothing and slow part of the leak.",
    tips: [
      {
        title: "Turn on the away message in WhatsApp Business",
        body: "Settings → Business tools → Away message. Nobody who messages at night should be left without an answer.",
      },
      {
        title: "Measure how long you take to reply",
        body: "This week, write down when each new message arrives and when you answer. If it's over 1 hour, that's your biggest leak.",
      },
      {
        title: "Open your website on your phone, on mobile data",
        body: "If it takes more than 3 seconds to show up, many people leave before they see it. No website? Set up a free Google Business profile.",
      },
    ],
    nurture: "We'll send you a short tip on WhatsApp now and then to keep closing the leak. Ask us to stop any time.",
    command: "When you want to close the whole leak, message us.",
    cta: "Message us on WhatsApp",
    next: "We reply personally, no pressure.",
    why: "Meanwhile, the leak keeps costing you about {x} a week.",
    browse: "See real projects",
  },
  trigger: {
    eyebrow: "Free calculator · 60 seconds",
    title: "How much money is your business losing every month?",
    body: "Slow WhatsApp replies, a website nobody finds and hours of repeated work. Put in your numbers and see how much slips away, and where.",
    command: "Tap the button to calculate your leak.",
    cta: "Calculate my leak for free",
    next: "Answer 3 short questions and see your result instantly.",
    why: "Every week you don't know, the leak stays open.",
    sample: "Example · restaurant with 60 inquiries a week that replies the next day",
    sampleRows: [
      ["Messages answered late", "Bs 5,225"],
      ["Customers who can't find you", "Bs 813"],
      ["Hours of repeated work", "Bs 774"],
    ],
    sampleTotal: "Bs 6,812 a month",
    heroLink: "How much money do you lose a month? Find out in 60 s",
    inlineLead: "Not ready to talk yet?",
    inlineLink: "Calculate for free what waiting costs you",
    nav: "Free check",
    navMobile: "How much money do you lose a month? Find out free",
    footer: "Leak calculator",
    popupTitle: "Before you go: how much money do you lose a month?",
    popupBody: "3 questions, 60 seconds, and you see your number. Free.",
    popupCta: "Calculate my leak",
    popupDismiss: "Not now",
  },
  faqTitle: "Quick questions",
  faq: [
    { q: "Is it really free?", a: "Yes. The calculator and the result are free. No card, no charge." },
    { q: "Do I have to talk to someone?", a: "No. You see your result right here. If you qualify, you can claim a free 20-minute review, but that's up to you." },
    { q: "What do you do with my data?", a: "We only use it for your check, and to message you on WhatsApp if you ask us to. We don't sell or share it." },
    { q: "How exact is the number?", a: "It's an estimate built on your own numbers, with low assumptions on purpose. Under the result you can see exactly how we calculate it." },
  ],
};

export const funnelCopy: Record<Locale, FunnelCopy> = { es, en };

/** "{x}" style template fill. */
export function fill(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
}

export function formatBs(locale: Locale, n: number) {
  return `Bs ${new Intl.NumberFormat(locale === "es" ? "es-BO" : "en-US", { maximumFractionDigits: 0 }).format(Math.round(n))}`;
}

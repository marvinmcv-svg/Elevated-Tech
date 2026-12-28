import type { Dictionary } from "./es";
import { aiProjects, liveCount } from "./portfolio";
import type { Locale } from "@/lib/i18n";

/**
 * Home page copy (offer-led), in ES and EN. Only the home page reads this file; every inner
 * page keeps its copy in es.ts / en.ts / pages.ts.
 * Copy rules: outcome first, "we" voice, no jargon, no invented numbers.
 */

type Case = { key: string; problem: string; fix: string; steps: string[]; result: string };
type Pkg = { name: string; promise: string; price: string; weeks: string; for: string; highlights: string[]; bonus: string; badge?: string };

export type Landing = {
  meta: { title: string; description: string };
  hero: Dictionary["hero"];
  stats: Dictionary["stats"];
  marquee: string[];
  pains: { eyebrow: string; title: string; items: { n: string; t: string; d: string }[]; footer: string };
  deal: { eyebrow: string; text: string };
  services: Dictionary["services"];
  servicesCta: string;
  cases: {
    eyebrow: string;
    title: string;
    body: string;
    problem: string;
    fix: string;
    how: string;
    result: string;
    caseLink: string;
    all: string;
    items: Case[];
  };
  ai: { eyebrow: string; title: string; body: string; cta: string; items: { name: string; business: string; url: string; does: string }[] };
  offer: {
    eyebrow: string;
    title: string;
    body: string;
    guarantees: { t: string; d: string }[];
    packagesTitle: string;
    packages: Pkg[];
    custom: { name: string; promise: string; price: string; weeks: string };
    cta: string;
    fine: string;
  };
  compare: { eyebrow: string; title: string; cols: string[]; rows: string[][]; note: string };
  process: Dictionary["process"];
  faq: Dictionary["faq"];
  closing: { title: string; body: string; cta: string };
};

const es: Landing = {
  meta: {
    title: "Elevated Tech | Webs, tiendas, apps e IA que se pagan solas",
    description:
      `Webs, tiendas online, recepcionistas con IA, apps y sistemas que responden a tus clientes en segundos, los agendan y les cobran. ${liveCount} proyectos en vivo. Agenda una llamada gratis de 20 minutos.`,
  },
  hero: {
    tablist: "Lo que hacemos",
    pause: "Pausar presentación",
    play: "Reanudar presentación",
    slides: [
      {
        tab: "Más clientes",
        eyebrow: "Santa Cruz de la Sierra → clientes en todo el mundo",
        title: "Tu web debería pagarse sola.",
        body: "La mayoría de las webs cuestan plata: páginas lentas, mensajes sin responder, carritos que nadie termina. Construimos de las otras: responden en segundos, agendan y cobran, incluso a las 3 a.m.",
        primary: "Agenda tu llamada gratis de 20 min",
        secondary: { label: "Mira el trabajo", href: "#casos" },
        chips: ["Nuevo pedido · Hattori", "Reserva confirmada ✓", "La IA respondió en 3 s"],
      },
      {
        tab: "Recepcionista IA",
        eyebrow: "Recepcionistas con IA y automatizaciones",
        title: "Tu mejor empleado nunca duerme.",
        body: "Cada mensaje sin responder es un cliente que le compró a otro. Una recepcionista con IA responde en segundos, en el idioma del cliente, con tus precios y tu stock reales, toma el pedido y te pasa a los interesados.",
        primary: "Quiero mi recepcionista IA",
        secondary: { label: "Ver las IA en vivo", href: "#ia" },
        chips: ["24/7", "WhatsApp", "Pedidos y reservas", "Cualquier idioma"],
      },
      {
        tab: "Webs y tiendas",
        eyebrow: "Webs y tiendas online",
        title: "Quédate con el 100% de cada venta.",
        body: "Las apps de delivery y los marketplaces se quedan hasta con el 30% de cada venta y con tu cliente. Tu propia tienda te deja toda la plata y el número de cada cliente. Sin comisiones. Nunca.",
        primary: "Quiero mi web o tienda",
        secondary: { label: "Ver precios", href: "#oferta" },
        chips: ["Rápida en cualquier celular", "Google y Maps", "Pagos con tarjeta o QR", "Pedidos a WhatsApp"],
      },
      {
        tab: "Colegios",
        eyebrow: "Sistemas y apps para colegios",
        title: "Menos papeleo. Más enseñanza.",
        body: "Un reporte de conducta en menos de un minuto, alertas tempranas que explican el porqué y uniformes vendidos en línea. Lo construimos para un colegio entero y funciona hoy.",
        primary: "Modernizar mi colegio",
        secondary: { label: "Ver el caso del colegio", href: "/colegios" },
        chips: ["SIS", "Student OS", "Admisiones", "Tienda de uniformes"],
      },
      {
        tab: "Restaurantes",
        eyebrow: "Web + POS + IA para restaurantes",
        title: "Maneja tu restaurante desde tu celular.",
        body: "Pedidos desde el celular del mesero, cada comanda a su estación con reloj y el cierre del día en tu WhatsApp. Y una IA que toma pedidos mientras tu equipo cocina.",
        primary: "Cotizar mi restaurante",
        secondary: { label: "Ver el paquete", href: "/restaurantes" },
        chips: ["Web", "Menú QR", "POS", "Pedidos con IA"],
      },
    ],
  },
  stats: [
    { value: liveCount, suffix: "", label: "proyectos en vivo que puedes visitar hoy" },
    { value: aiProjects.length, suffix: "", label: "asistentes con IA respondiendo ahora mismo" },
    { value: 5, prefix: "2–", suffix: " sem", label: "para lanzar una web o tienda" },
    { value: 0, suffix: "%", label: "de comisión sobre tus ventas" },
  ],
  marquee: ["Webs", "Tiendas online", "Recepcionistas IA", "Chatbots", "Apps móviles", "CRM", "ERP", "Sistemas de reservas", "Automatizaciones"],
  pains: {
    eyebrow: "Tres fugas, casi en cada negocio",
    title: "Por aquí se te escapa la plata.",
    items: [
      { n: "75%", t: "te juzga por tu web", d: "Tres de cada cuatro personas juzgan la seriedad de un negocio por su web. Una web vieja los manda, en silencio, a la competencia." },
      { n: "53%", t: "abandona una web lenta", d: "Más de la mitad de las visitas desde el celular se van si la página tarda más de tres segundos en cargar." },
      { n: "15–30%", t: "se lo llevan los intermediarios", d: "Apps de delivery, webs de reservas y marketplaces se quedan entre 15% y 30% de cada pedido o reserva." },
    ],
    footer: "Nosotros las tapamos. No necesitas un equipo más grande: necesitas una web hecha para vender.",
  },
  deal: {
    eyebrow: "El trato",
    text: "No necesitas una web más bonita. Necesitas *más clientes.* Cada *página lenta,* cada *mensaje sin responder* y cada pago confuso es plata que se va con tu competencia. Encontramos por dónde se escapa y *la recuperamos.*",
  },
  services: {
    eyebrow: "Lo que construimos",
    title: "Ocho formas de ganar más plata.",
    body: "Webs que cierran ventas, tiendas sin comisiones, recepcionistas con IA que nunca duermen, apps que la gente usa y sistemas hechos a la medida de tu equipo. Elige por dónde empezar.",
  },
  servicesCta: "Ver todos los servicios",
  cases: {
    eyebrow: "Pruebas, no promesas",
    title: "Mira lo que acabamos de lanzar.",
    body: "Seis de nuestros proyectos más nuevos: el problema, lo que construimos y qué cambia. Todos están en línea. Ábrelos y juzga tú.",
    problem: "El problema",
    fix: "Lo que construimos",
    how: "Cómo lo hicimos",
    result: "Qué cambia",
    caseLink: "Ver el caso completo",
    all: "Ver los {n} proyectos",
    items: [
      {
        key: "pollos-kiky",
        problem: "Doce “mansiones”, una promo distinta cada día y las mismas preguntas en WhatsApp antes de cada pedido.",
        fix: "Una web con toda la actitud de la marca. La promo del día aparece sola, el pedido se arma en la página y el Tío Kiky, su asistente con IA, responde lo demás.",
        steps: ["Promo del día automática", "Pedido listo a WhatsApp", "Tío Kiky, asistente con IA", "Buscador de sucursales"],
        result: "El pedido llega completo y sale de la sucursal correcta.",
      },
      {
        key: "bubble-tea-house",
        problem: "76 opciones en la carta y muchos clientes que nunca probaron un bubble tea. Elegir en el mostrador tomaba demasiado.",
        fix: "Cada sabor cambia el color de toda la página. Armas tu vaso, lo ves llenarse y pides o reservas en un solo mensaje.",
        steps: ["Arma tu vaso", "76 opciones en 6 categorías", "Pedidos, mesas y eventos", "Perla, asistente en la web"],
        result: "Llegas al mostrador sabiendo qué quieres. O ya lo pediste.",
      },
      {
        key: "flow",
        problem: "Una bebida nueva que tenía que verse desde la otra punta de la piscina y contar quién es en segundos.",
        fix: "Hicimos todo: la marca, las latas y la web. Un color por sabor, control de edad al entrar y dónde comprar.",
        steps: ["Marca y latas diseñadas", "Un color por sabor", "Control de mayoría de edad", "Español e inglés"],
        result: "Una sola identidad, de la lata a la pantalla.",
      },
      {
        key: "burger-match",
        problem: "Cuatro sucursales con horarios distintos, y pedidos que caían en el chat equivocado.",
        fix: "Una web amarilla imposible de ignorar. Eliges sucursal, armas el pedido en una pantalla y listo. O se lo pides a Match·IA.",
        steps: ["Pedido en una sola pantalla", "WhatsApp de cada sucursal", "Match·IA, asistente con IA", "Horarios en vivo"],
        result: "Cada pedido va directo al chat de la sucursal que lo prepara.",
      },
      {
        key: "aviator",
        problem: "Un resto bar de aviación con una experiencia única en el local, y un menú más en internet.",
        fix: "La web sigue el vuelo: los platos salen en un tablero de partidas, tu pedido es un pase de abordaje y AvIA, el copiloto con IA, te ayuda a elegir.",
        steps: ["Menú como tablero de salidas", "Pase de abordaje", "AvIA, copiloto con IA", "Estado de cada sucursal"],
        result: "El viaje empieza antes de llegar a la mesa.",
      },
      {
        key: "novafit",
        problem: "Siete sucursales, siete disciplinas y un horario distinto en cada una. Saber qué clase hay y dónde era un ida y vuelta de mensajes.",
        fix: "Una web que muestra la próxima clase, los horarios por sucursal y los planes, y reserva tu lugar por WhatsApp.",
        steps: ["Próxima clase en vivo", "Horarios por sucursal", "Una página por disciplina", "Reserva por WhatsApp"],
        result: "De “¿a qué hora hay clase?” a la reserva, en la misma página.",
      },
    ],
  },
  ai: {
    eyebrow: "La parte de IA",
    title: "Son las 3 a.m. Tu negocio sigue vendiendo.",
    body: "Estás durmiendo. Tu recepcionista con IA acaba de responder una pregunta de precio, reservar una mesa y mandar un cliente listo a tu WhatsApp. Conoce tus precios, tu stock y tus horarios, habla el idioma del cliente y te pasa la conversación cuando corresponde.",
    cta: "Quiero una IA para mi negocio",
    items: [
      { name: "Tío Kiky", business: "Pollos Kiky", url: "https://pollos-kiky.marvinmcv.workers.dev/", does: "Sabe la promo de hoy, resuelve dudas y ayuda a pedir en 12 sucursales." },
      { name: "Akira", business: "Varric Ads", url: "https://varric-ads.marvinmcv.workers.dev/", does: "La recepcionista de una agencia: atiende cada lead mientras el equipo duerme." },
      { name: "Sol", business: "Pollos El Solar", url: "https://pollos-el-solar.marvinmcv.workers.dev/", does: "Toma pedidos para una cadena de 14 sucursales, sin comisión de apps." },
      { name: "Rosar-IA", business: "Hoteles Rosario", url: "https://rosario-hotels.marvinmcv.workers.dev/", does: "Un conserje 24/7 para cuatro hoteles: habitaciones, precios y traslados." },
      { name: "Kleber", business: "Bencar", url: "https://bencar-store.marvinmcv.workers.dev/", does: "Responde “¿es original?” y “¿lo tienes en azul?” con el catálogo en vivo." },
      { name: "Spirit", business: "Haras La Alhambra", url: "https://haras-la-alhambra.marvinmcv.workers.dev/", does: "Responde sobre líneas de sangre, clases y visitas a cualquier hora." },
    ],
  },
  offer: {
    eyebrow: "El riesgo es nuestro",
    title: "Si no funciona, lo arreglamos gratis.",
    body: "Un precio fijo, una fecha de lanzamiento y cuatro garantías por escrito. Tú solo decides si te gusta.",
    guarantees: [
      {
        t: "Garantía “Te encanta”",
        d: "Ves y apruebas el diseño de tu página principal antes de construir el resto. Si después de dos rondas de cambios no te encanta, empezamos un diseño nuevo desde cero sin costo, y te sumamos una mejora gratis: una página extra o un mes de soporte.",
      },
      {
        t: "Garantía de puntualidad",
        d: "Acordamos la fecha de lanzamiento antes de empezar. Si nos atrasamos por nuestra culpa, te damos un mes de soporte gratis por cada semana de atraso.",
      },
      {
        t: "Promesa “Casa llena”",
        d: "En Casa llena y Insignia: si 90 días después del lanzamiento la web no te trae más reservas, pedidos o consultas directas que antes, seguimos trabajando gratis hasta 90 días más, hasta que lo haga.",
      },
      {
        t: "Tuyo, para siempre",
        d: "Sin contratos que te amarren y sin comisión sobre tus ventas. La web, el dominio, el código y tu lista de clientes son tuyos, aunque dejemos de trabajar juntos.",
      },
    ],
    packagesTitle: "Elige tu paquete",
    packages: [
      {
        name: "Presencia",
        promise: "Que te encuentren. Que te elijan.",
        price: "US$2,900",
        weeks: "2–3 semanas",
        for: "Negocios nuevos y cualquiera cuya web esté vieja, sea un PDF o una página de redes.",
        highlights: ["Una web rápida que se ve increíble en cualquier celular", "Precios, menús o productos que cambias tú mismo", "Aparecer en Google y Google Maps", "Consultas y reservas directo a tu celular"],
        bonus: "1 mes de soporte + kit de QR para reseñas en Google",
      },
      {
        name: "Casa llena",
        promise: "Siempre lleno. Te quedas con el 100% de cada venta.",
        price: "US$5,900",
        weeks: "4–5 semanas",
        badge: "El más elegido · Mejor valor",
        for: "Hoteles, restaurantes, agencias de viaje, colegios y clínicas que toman reservas, pedidos o inscripciones.",
        highlights: ["Todo lo de Presencia", "Reservas, pedidos o inscripciones con pago en línea", "Depósitos y recordatorios que frenan las ausencias", "Textos escritos para ti, listos para Google", "Un segundo idioma y 3 páginas extra"],
        bonus: "3 meses de soporte Pro + plan de lanzamiento + migración gratis",
      },
      {
        name: "Insignia",
        promise: "Conviértete en el nombre del que todos hablan.",
        price: "US$11,900",
        weeks: "7–9 semanas",
        for: "Hoteles, destinos, colegios, grupos y marcas que quieren liderar su categoría.",
        highlights: ["Todo lo de Casa llena", "Una web cinematográfica que cuenta tu historia", "Un asistente con IA que atiende 24/7", "Gift cards, eventos y consultas de grupos", "Identidad de marca completa, 3 idiomas y app instalable"],
        bonus: "6 meses de soporte Pro + 3 meses de uso de IA + llamadas de estrategia",
      },
    ],
    custom: { name: "Apps, CRM y ERP", promise: "Hechos a la medida de tu equipo y tus clientes.", price: "Precio fijo", weeks: "Después de una llamada de 20 min" },
    cta: "Elegir este paquete",
    fine: "Puedes pagar en partes: 50% al aprobar el diseño y 50% en el lanzamiento. Por transferencia, QR o tarjeta.",
  },
  compare: {
    eyebrow: "Haz las cuentas",
    title: "Lo que pagas en cada opción.",
    cols: ["Hacerlo tú", "Plataforma todo-en-uno", "Agencia típica", "Elevated Tech Casa llena"],
    rows: [
      ["Al inicio", "Tus noches y fines de semana", "US$0–1,000 de configuración", "US$8,000–25,000", "US$5,900"],
      ["Cada mes", "US$16–60", "US$159–499", "US$100–500", "3 meses incluidos"],
      ["Comisión por venta", "Comisión de tarjeta", "Comisión por venta + tarjeta", "Ninguna", "Ninguna. Solo la de tarjeta."],
      ["De quién es", "Del creador de webs", "De la plataforma", "Tuyo", "Tuyo, 100%"],
      ["Lista en", "Cuando termines", "1–2 semanas", "2–4 meses", "4–5 semanas"],
    ],
    note: "Precios típicos publicados en 2026, en US$, redondeados.",
  },
  process: {
    eyebrow: "Cómo funciona",
    title: "De la primera llamada al día del lanzamiento.",
    body: "Ves el diseño antes de pagar el resto. Sin sorpresas por hora.",
    steps: [
      { title: "Llamada gratis de 20 minutos", body: "Hablamos de tu negocio, tus clientes y dónde estás perdiendo plata hoy. Sales con un plan, aunque nunca trabajemos juntos." },
      { title: "Plan y precio fijo en 48 h", body: "Un plan por escrito: qué construimos, cuánto cuesta y cuándo sale. Un solo precio. Nada de sorpresas." },
      { title: "Diseño que puedes tocar", body: "Un diseño clicable en tu celular antes de escribir código. Lo cambiamos hasta que a tus clientes les parezca obvio." },
      { title: "Construimos, lanzamos y crecemos", body: "Código rápido, pagos, WhatsApp y una IA entrenada con tu negocio. Lanzamos, conectamos Google y seguimos mejorando lo que te hace ganar plata." },
    ],
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Respuestas claras, antes de la llamada.",
    items: [
      { q: "¿Cuánto cuesta una web?", a: "Presencia desde US$2,900, Casa llena (tienda o reservas con pagos) US$5,900 e Insignia US$11,900. Las apps, CRM y ERP tienen precio fijo después de una llamada de 20 minutos." },
      { q: "¿Cuánto tarda?", a: "Una web sale en 2–3 semanas. Una tienda o web de reservas en 4–5. Una Insignia en 7–9. Una recepcionista con IA sobre tu web actual en 1–2 semanas." },
      { q: "¿Qué hace exactamente la recepcionista con IA?", a: "Responde a tus clientes en tu web o WhatsApp en segundos, en su idioma, con tus precios, stock y horarios reales. Toma pedidos y reservas y te pasa la conversación cuando corresponde." },
      { q: "¿De quién es la web?", a: "Tuya. El código, el dominio, el contenido y los datos de tus clientes." },
      { q: "¿Puedo pagar en partes?", a: "Sí. 50% al aprobar el diseño y 50% en el lanzamiento, por transferencia, QR o tarjeta." },
      { q: "¿Trabajan fuera de Santa Cruz?", a: "Sí. Con clientes en Santa Cruz, La Paz y Cochabamba, y de forma remota con clientes de otros países, por Google Meet, Zoom o WhatsApp, en español o en inglés." },
    ],
  },
  closing: {
    title: "Agenda tu llamada gratis de 20 minutos.",
    body: "Sales con un plan para conseguir más clientes desde tu web, aunque nunca trabajemos juntos.",
    cta: "Agendar mi llamada gratis",
  },
};

const en: Landing = {
  meta: {
    title: "Elevated Tech | Websites, stores, apps and AI that pay for themselves",
    description:
      `Websites, online stores, AI receptionists, apps and systems that answer customers in seconds, book them and take their money. ${liveCount} live projects. Book a free 20-minute call.`,
  },
  hero: {
    tablist: "What we do",
    pause: "Pause slideshow",
    play: "Resume slideshow",
    slides: [
      {
        tab: "More customers",
        eyebrow: "Santa Cruz, Bolivia → clients worldwide",
        title: "Your website should pay for itself.",
        body: "Most websites cost you money: slow pages, unanswered messages, carts nobody finishes. We build the other kind. It answers customers in seconds, books them and takes their money, even at 3 a.m.",
        primary: "Book a free 20-min call",
        secondary: { label: "See the work", href: "#casos" },
        chips: ["New order · Hattori", "Booking confirmed ✓", "AI replied in 3 s"],
      },
      {
        tab: "AI receptionist",
        eyebrow: "AI receptionists and automations",
        title: "Your best employee never sleeps.",
        body: "Every unanswered message is a customer who bought from someone else. An AI receptionist answers in seconds, in the customer's language, with your real prices and stock, takes the order and hands you the warm ones.",
        primary: "I want an AI receptionist",
        secondary: { label: "See the AIs live", href: "#ia" },
        chips: ["24/7", "WhatsApp", "Orders and bookings", "Any language"],
      },
      {
        tab: "Sites & stores",
        eyebrow: "Websites and online stores",
        title: "Keep 100% of every sale.",
        body: "Delivery apps and marketplaces take up to 30% of every sale and own your customer. Your own store keeps all the money and every customer's number. No commission. Ever.",
        primary: "I want my site or store",
        secondary: { label: "See pricing", href: "#oferta" },
        chips: ["Fast on every phone", "Google and Maps", "Card or QR payments", "Orders to WhatsApp"],
      },
      {
        tab: "Schools",
        eyebrow: "Systems and apps for schools",
        title: "Less paperwork. More teaching.",
        body: "A behavior referral in under a minute, early warnings that explain themselves and uniforms sold online. We built it for a whole school, and it runs today.",
        primary: "Modernize my school",
        secondary: { label: "See the school case", href: "/colegios" },
        chips: ["SIS", "Student OS", "Admissions", "Uniform store"],
      },
      {
        tab: "Restaurants",
        eyebrow: "Website + POS + AI for restaurants",
        title: "Run your restaurant from your phone.",
        body: "Orders from the waiter's own phone, every ticket to its station with a timer and the day's close on your WhatsApp. Plus an AI that takes orders while your team cooks.",
        primary: "Quote my restaurant",
        secondary: { label: "See the package", href: "/restaurantes" },
        chips: ["Website", "QR menu", "POS", "AI ordering"],
      },
    ],
  },
  stats: [
    { value: liveCount, suffix: "", label: "live projects you can visit today" },
    { value: aiProjects.length, suffix: "", label: "AI assistants answering right now" },
    { value: 5, prefix: "2–", suffix: " wk", label: "to launch a site or store" },
    { value: 0, suffix: "%", label: "commission on your sales" },
  ],
  marquee: ["Websites", "Online stores", "AI receptionists", "Chatbots", "Mobile apps", "CRMs", "ERPs", "Booking systems", "Automations"],
  pains: {
    eyebrow: "Three leaks, in almost every business",
    title: "Where the money leaks.",
    items: [
      { n: "75%", t: "judge you by your website", d: "Three in four people judge a business's credibility by its website. A dated one quietly sends them to a competitor." },
      { n: "53%", t: "leave a slow site", d: "More than half of mobile visitors leave a page that takes over three seconds to load." },
      { n: "15–30%", t: "goes to the middlemen", d: "Delivery apps, booking sites and marketplaces keep 15–30% of every order or booking." },
    ],
    footer: "We plug them. You don't need a bigger team: you need a website built to sell.",
  },
  deal: {
    eyebrow: "Here's the deal",
    text: "You don't need a prettier website. You need *more customers.* Every *slow page,* every *unanswered message* and every confusing checkout is money walking to your competitor. We find where it leaks and *win it back.*",
  },
  services: {
    eyebrow: "What we build",
    title: "Eight ways to make more money.",
    body: "Websites that close, stores with no commission, AI receptionists that never sleep, apps people keep and systems built around your team. Pick where to start.",
  },
  servicesCta: "See every service",
  cases: {
    eyebrow: "Proof, not promises",
    title: "See what we just launched.",
    body: "Six of our newest projects: the problem, what we built and what changes. They're all online. Open them and judge for yourself.",
    problem: "The problem",
    fix: "What we built",
    how: "How we did it",
    result: "What changes",
    caseLink: "See the full case",
    all: "See all {n} projects",
    items: [
      {
        key: "pollos-kiky",
        problem: "Twelve “mansions”, a different deal every day, and the same questions on WhatsApp before every order.",
        fix: "A site with all the brand's attitude. The deal of the day shows itself, orders are built on the page, and Tío Kiky, its AI assistant, answers the rest.",
        steps: ["Automatic deal of the day", "Orders ready for WhatsApp", "Tío Kiky, AI assistant", "Branch finder"],
        result: "Orders arrive complete, at the right branch.",
      },
      {
        key: "bubble-tea-house",
        problem: "76 options on the menu and plenty of people who had never tried bubble tea. Choosing at the counter took too long.",
        fix: "Every flavor recolors the whole page. You build your cup, watch it fill up, and order or book in one message.",
        steps: ["Build your cup", "76 options in 6 categories", "Orders, tables and events", "Perla, on-site assistant"],
        result: "You reach the counter knowing what you want. Or you've already ordered it.",
      },
      {
        key: "flow",
        problem: "A new drink that had to be seen from across the pool and say who it is in seconds.",
        fix: "We made all of it: the brand, the cans and the site. One color per flavor, an age check at the door and where to buy.",
        steps: ["Brand and cans designed", "One color per flavor", "Legal-age check", "Spanish and English"],
        result: "One identity, from the can to the screen.",
      },
      {
        key: "burger-match",
        problem: "Four branches with different hours, and orders landing in the wrong chat.",
        fix: "A yellow site you can't ignore. Pick a branch, build the order on one screen, done. Or just ask Match·IA.",
        steps: ["One-screen order", "Each branch's WhatsApp", "Match·IA, AI assistant", "Live opening hours"],
        result: "Every order goes straight to the branch that cooks it.",
      },
      {
        key: "aviator",
        problem: "An aviation-themed resto bar with a one-of-a-kind room, and just another menu online.",
        fix: "The site keeps flying: dishes leave from a departures board, your order is a boarding pass, and AvIA, the AI copilot, helps you choose.",
        steps: ["Departures-board menu", "Boarding-pass order", "AvIA, AI copilot", "Live branch status"],
        result: "The trip starts before you reach the table.",
      },
      {
        key: "novafit",
        problem: "Seven branches, seven disciplines and a different schedule in each. Finding a class took a string of messages.",
        fix: "A site that shows the next class, every branch's schedule and the plans, and books your spot on WhatsApp.",
        steps: ["Next class, live", "Schedules per branch", "A page per discipline", "Booking on WhatsApp"],
        result: "From “what time is class?” to booked, on the same page.",
      },
    ],
  },
  ai: {
    eyebrow: "The AI part",
    title: "It's 3 a.m. Your business is still selling.",
    body: "You're asleep. Your AI receptionist just answered a price question, booked a table and sent a warm lead to your WhatsApp. It knows your prices, stock and hours, speaks your customer's language, and hands the conversation to you the moment it should.",
    cta: "I want an AI for my business",
    items: [
      { name: "Tío Kiky", business: "Pollos Kiky", url: "https://pollos-kiky.marvinmcv.workers.dev/", does: "Knows today's deal, answers questions and helps people order across 12 branches." },
      { name: "Akira", business: "Varric Ads", url: "https://varric-ads.marvinmcv.workers.dev/", does: "An agency's receptionist: she looks after every lead while the team sleeps." },
      { name: "Sol", business: "Pollos El Solar", url: "https://pollos-el-solar.marvinmcv.workers.dev/", does: "Takes orders for a 14-branch chain, with no app commission." },
      { name: "Rosar-IA", business: "Hoteles Rosario", url: "https://rosario-hotels.marvinmcv.workers.dev/", does: "A 24/7 concierge for four hotels: rooms, prices and transfers." },
      { name: "Kleber", business: "Bencar", url: "https://bencar-store.marvinmcv.workers.dev/", does: "Answers “is it original?” and “do you have it in blue?” from the live catalog." },
      { name: "Spirit", business: "Haras La Alhambra", url: "https://haras-la-alhambra.marvinmcv.workers.dev/", does: "Answers questions about bloodlines, lessons and visits at any hour." },
    ],
  },
  offer: {
    eyebrow: "The risk is on us",
    title: "If it doesn't work, we fix it free.",
    body: "One fixed price, one launch date and four guarantees in writing. All you decide is whether you love it.",
    guarantees: [
      {
        t: "The Love-It Guarantee",
        d: "You see and approve your homepage design before we build the rest. If you don't love it after two rounds of changes, we start a fresh design from scratch at no cost, and add a free upgrade on top: an extra page or a month of care.",
      },
      {
        t: "The On-Time Guarantee",
        d: "We agree on a launch date before we start. If we miss it for reasons on our side, you get a month of care free for every week we're late.",
      },
      {
        t: "The Full-House Promise",
        d: "On Full House and Flagship: if, 90 days after launch, the site isn't bringing you more direct bookings, orders or enquiries than before, we keep working on it for free, for up to 90 more days, until it is.",
      },
      {
        t: "Yours, forever",
        d: "No lock-in and no cut of your sales. The site, the domain, the code and your customer list belong to you, even if we stop working together.",
      },
    ],
    packagesTitle: "Pick your package",
    packages: [
      {
        name: "Presence",
        promise: "Get found. Get chosen.",
        price: "US$2,900",
        weeks: "2–3 weeks",
        for: "New businesses, and anyone whose website is out of date, a PDF or a social media page.",
        highlights: ["A fast site that looks great on every phone", "Prices, menus or listings you update yourself", "Show up on Google Search and Google Maps", "Enquiries and bookings straight to your phone"],
        bonus: "1 month of care + QR kit for Google reviews",
      },
      {
        name: "Full House",
        promise: "Fully booked. Keep 100% of every sale.",
        price: "US$5,900",
        weeks: "4–5 weeks",
        badge: "Most popular · Best value",
        for: "Hotels, restaurants, travel agencies, schools and clinics that take bookings, orders or enrolments.",
        highlights: ["Everything in Presence", "Online bookings, orders or enrolments with payments", "Deposits and reminders that stop no-shows", "Copy written for you, ready for Google", "A second language and 3 extra pages"],
        bonus: "3 months of Pro care + launch plan + free switch-over",
      },
      {
        name: "Flagship",
        promise: "Become the name everyone talks about.",
        price: "US$11,900",
        weeks: "7–9 weeks",
        for: "Hotels, destination venues, schools, groups and brands that want to lead their category.",
        highlights: ["Everything in Full House", "A cinematic site that tells your story", "An AI assistant that answers customers 24/7", "Gift cards, events and group enquiries", "A full brand identity, 3 languages and an installable app"],
        bonus: "6 months of Pro care + 3 months of AI usage + strategy calls",
      },
    ],
    custom: { name: "Apps, CRMs & ERPs", promise: "Built around your team and your customers.", price: "Fixed quote", weeks: "After a 20-min call" },
    cta: "Pick this package",
    fine: "Pay in two parts: 50% when you approve the design and 50% at launch. By bank transfer, QR or card.",
  },
  compare: {
    eyebrow: "Do the math",
    title: "What each option really costs.",
    cols: ["Do it yourself", "All-in-one platform", "Typical agency", "Elevated Tech Full House"],
    rows: [
      ["Upfront", "Your nights and weekends", "$0–$1,000 setup", "$8,000–$25,000", "US$5,900"],
      ["Every month", "$16–$60", "$159–$499", "$100–$500", "3 months included"],
      ["Cut of each sale", "Card fees", "Per-sale fees + card fees", "None", "None. Just card fees."],
      ["Who owns it", "The site builder", "The platform", "You", "You, 100%"],
      ["Live in", "Whenever you finish", "1–2 weeks", "2–4 months", "4–5 weeks"],
    ],
    note: "Typical published 2026 prices in US$, rounded.",
  },
  process: {
    eyebrow: "How it works",
    title: "From first call to launch day.",
    body: "You see the design before you pay the rest. No hourly surprises.",
    steps: [
      { title: "Free 20-minute call", body: "We talk about your business, your customers and where you're losing money today. You leave with a plan, even if we never work together." },
      { title: "Plan and fixed price in 48 h", body: "A written plan: what we build, what it costs, when it launches. One fixed price. No surprises." },
      { title: "A design you can click", body: "A clickable design on your phone before any code. We change it until it feels obvious to your customers." },
      { title: "Build, launch and grow", body: "Fast code, payments, WhatsApp and an AI trained on your business. We launch, connect Google and keep fixing what makes you money." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Straight answers, before the call.",
    items: [
      { q: "How much does a website cost?", a: "Presence starts at US$2,900, Full House (store or bookings with payments) is US$5,900, Flagship is US$11,900. Apps, CRMs and ERPs get a fixed quote after a 20-minute call." },
      { q: "How long does it take?", a: "A website is live in 2–3 weeks. A store or booking site in 4–5. A Flagship in 7–9. An AI receptionist on an existing site in 1–2 weeks." },
      { q: "What does the AI receptionist actually do?", a: "It answers your customers on your website or WhatsApp in seconds, in their language, using your real prices, stock and hours. It takes orders and bookings and hands the conversation to you when it should." },
      { q: "Who owns the site?", a: "You do. Code, domain, content and customer data." },
      { q: "Can I pay in installments?", a: "Yes. 50% when you approve the design and 50% at launch, by bank transfer, QR or card." },
      { q: "Do you work outside Bolivia?", a: "Yes. Clients in Santa Cruz, La Paz and Cochabamba, and remotely with clients in other countries, on Google Meet, Zoom or WhatsApp, in English or Spanish." },
    ],
  },
  closing: {
    title: "Book your free 20-minute call.",
    body: "You'll leave with a plan to get more customers from your website, even if we never work together.",
    cta: "Book my free call",
  },
};

export const landing: Record<Locale, Landing> = { es, en };

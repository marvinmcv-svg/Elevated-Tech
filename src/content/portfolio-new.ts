/**
 * The newest launches (December 2026), ES + EN. They come first everywhere projects are listed.
 * Same shape as portfolio.ts. Facts come from each live site; no results or metrics are claimed.
 */
import type { Project } from "./portfolio";

export const newProjects: Project[] = [
  {
    key: "pollos-kiky",
    name: "Pollos Kiky",
    url: "https://pollos-kiky.marvinmcv.workers.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + asistente IA", en: "Website + ordering + AI assistant" },
    city: "Santa Cruz",
    problem: {
      es: "Doce “mansiones”, una promo distinta cada día y clientes que preguntan lo mismo por WhatsApp antes de pedir.",
      en: "Twelve “mansions”, a different deal every day and customers asking the same questions on WhatsApp before ordering.",
    },
    solution: {
      es: "Una web con toda la actitud de la marca: la promo del día se muestra sola, el pedido se arma en la página y sale listo a WhatsApp, y el Tío Kiky responde con IA.",
      en: "A site with all the brand's attitude: the deal of the day shows itself, orders are built on the page and sent to WhatsApp, and Tío Kiky answers with AI.",
    },
    highlights: {
      es: ["Promo del día automática", "Pedido listo a WhatsApp", "Tío Kiky, asistente con IA", "Buscador de sucursales"],
      en: ["Automatic deal of the day", "Orders ready for WhatsApp", "Tío Kiky, an AI assistant", "Branch finder"],
    },
    cover: { device: "browser", bg: "#4a1259", fg: "#fff4e0", accent: "#ffc21a", face: "display", kicker: { es: "Leña o broaster", en: "Wood-fired or broasted" }, headline: { es: "Dame llopo.", en: "Dame llopo." } },
  },
  {
    key: "bubble-tea-house",
    name: "Bubble Tea House",
    url: "https://bubble-tea-house.marvinmcv.workers.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + arma tu bebida + IA", en: "Website + drink builder + AI" },
    city: "Santa Cruz",
    problem: {
      es: "76 opciones en la carta y muchos clientes que nunca probaron un bubble tea: elegir en el mostrador tomaba demasiado.",
      en: "76 menu options and plenty of customers who had never tried bubble tea: choosing at the counter took too long.",
    },
    solution: {
      es: "Una web donde cada sabor cambia el color de toda la página, un armador que muestra tu vaso llenándose y pedidos o reservas en un solo mensaje.",
      en: "A site where every flavour recolours the whole page, a builder that shows your cup filling up, and orders or bookings in one message.",
    },
    highlights: {
      es: ["Armá tu vaso y miralo llenarse", "76 opciones en 6 categorías", "Pedidos, mesas y eventos por WhatsApp", "Perla, asistente en la web"],
      en: ["Build your cup and watch it fill", "76 options in 6 categories", "Orders, tables and events on WhatsApp", "Perla, the on-site assistant"],
    },
    cover: { device: "browser", bg: "#ff8fab", fg: "#ffffff", accent: "#37e07a", face: "display", kicker: { es: "La casa del bubble tea", en: "The home of bubble tea" }, headline: { es: "Sandía & Coco.", en: "Watermelon & Coconut." } },
  },
  {
    key: "chao-arquitectura",
    name: "CHĀO Arquitectura",
    url: "https://chao-arquitectura.marvinmcv.workers.dev/",
    embed: false,
    category: "brands",
    type: { es: "Web de estudio de arquitectura", en: "Architecture studio website" },
    city: "Santa Cruz",
    problem: {
      es: "Un estudio que cuida cada junta necesitaba una web a la altura de sus casas, no una galería de fotos más.",
      en: "A studio that obsesses over every joint needed a site worthy of its houses, not one more photo gallery.",
    },
    solution: {
      es: "Una web que baja de escala mientras avanzas, de 1:1000 a 1:1: del croquis a la obra terminada, con un día entero en Playa Turquesa de la mañana a la noche.",
      en: "A site that zooms in scale as you scroll, from 1:1000 to 1:1: from sketch to finished house, with a full day at Playa Turquesa from dawn to night.",
    },
    highlights: {
      es: ["Recorrido de escala 1:1000 a 1:1", "Un día en la casa, hora por hora", "Siete proyectos documentados", "Método en cuatro capas"],
      en: ["A 1:1000 to 1:1 scale journey", "A day in the house, hour by hour", "Seven documented projects", "The method in four layers"],
    },
    cover: { device: "browser", bg: "#4b4c4d", fg: "#efece6", accent: "#d9d2c3", face: "serif", kicker: { es: "Arquitectura · Interiorismo", en: "Architecture · Interiors" }, headline: { es: "Arquitectura esencial.", en: "Essential architecture." } },
  },
  {
    key: "clinica-rengel",
    name: "Clínica Rengel",
    url: "https://clinica-rengel.marvinmcv.workers.dev/",
    embed: false,
    category: "brands",
    type: { es: "Web odontológica + citas", en: "Dental website + appointments" },
    city: "Santa Cruz",
    problem: {
      es: "Coronas, pernos e implantes suenan a dolor y a misterio: el paciente llega con miedo y sin saber qué le van a hacer.",
      en: "Crowns, posts and implants sound painful and mysterious: patients arrive nervous and unsure what will happen.",
    },
    solution: {
      es: "Una web bilingüe que arma un diente pieza por pieza, muestra casos con antes y después, y explica la primera visita paso a paso hasta la cita por WhatsApp.",
      en: "A bilingual site that assembles a tooth piece by piece, shows before-and-after cases and walks through the first visit up to a WhatsApp appointment.",
    },
    highlights: {
      es: ["Diente animado pieza por pieza", "Casos con antes y después", "Cita por WhatsApp ya redactada", "Español e inglés"],
      en: ["Tooth animated piece by piece", "Before-and-after cases", "Pre-written WhatsApp booking", "Spanish and English"],
    },
    cover: { device: "browser", bg: "#eef2f0", fg: "#14211c", accent: "#0e8a4f", face: "sans", kicker: { es: "Odontología", en: "Dentistry" }, headline: { es: "Cada sonrisa merece una segunda oportunidad.", en: "Every smile deserves a second chance." } },
  },
  {
    key: "biguer",
    name: "BIGUER",
    url: "https://biguer.marvinmcv.workers.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos en 4 pasos + IA", en: "Website + 4-step ordering + AI" },
    city: "Santa Cruz",
    problem: {
      es: "Dos casas, noches llenas y pedidos que llegaban a medias por chat: sin tamaño, sin combo, sin sucursal.",
      en: "Two locations, packed nights and half-finished chat orders: no size, no combo, no branch.",
    },
    solution: {
      es: "Una web que grita BIGUER: cada burger entra en escena con su precio, el pedido se arma en 4 pasos y BigIA ayuda a elegir.",
      en: "A site that shouts BIGUER: each burger takes the stage with its price, orders are built in 4 steps and BigIA helps you choose.",
    },
    highlights: {
      es: ["Pedido en 4 pasos a WhatsApp", "Simple, doble o en combo", "BigIA, asistente con IA", "Abierto o cerrado en vivo"],
      en: ["4-step order to WhatsApp", "Single, double or combo", "BigIA, an AI assistant", "Live open or closed status"],
    },
    cover: { device: "browser", bg: "#f58a1f", fg: "#1c120a", accent: "#ffd34d", face: "display", kicker: { es: "The Biguer Way", en: "The Biguer Way" }, headline: { es: "No vendemos hamburguesas, hacemos BIGUERS.", en: "We don't sell burgers, we make BIGUERS." } },
  },
  {
    key: "novafit",
    name: "NovaFit",
    url: "https://novafit.marvinmcv.workers.dev/",
    embed: true,
    category: "brands",
    type: { es: "Web de gimnasios + reservas", en: "Gym chain website + bookings" },
    city: "Santa Cruz",
    problem: {
      es: "Siete sucursales, siete disciplinas y horarios distintos en cada una: saber qué clase hay y dónde era un ida y vuelta de mensajes.",
      en: "Seven branches, seven disciplines and different schedules in each: finding out which class runs where took a string of messages.",
    },
    solution: {
      es: "Una web que muestra la próxima clase, los horarios por sucursal y los planes, y reserva la clase por WhatsApp.",
      en: "A site that shows the next class, schedules per branch and plans, and books the class on WhatsApp.",
    },
    highlights: {
      es: ["Próxima clase en vivo", "Horarios por sucursal", "Siete disciplinas con su página", "Reserva por WhatsApp"],
      en: ["Next class, live", "Schedules per branch", "A page for each of seven disciplines", "Booking on WhatsApp"],
    },
    cover: { device: "browser", bg: "#0d0d0d", fg: "#ffffff", accent: "#ffb400", face: "display", kicker: { es: "Siete sucursales", en: "Seven branches" }, headline: { es: "Entrená con clase.", en: "Train with class." } },
  },
  {
    key: "varric-ads",
    name: "Varric Ads",
    url: "https://varric-ads.marvinmcv.workers.dev/",
    embed: false,
    category: "brands",
    type: { es: "Web de agencia + recepcionista IA", en: "Agency website + AI receptionist" },
    city: "Santa Cruz",
    problem: {
      es: "Una agencia que vende resultados necesitaba una web que los demuestre, y alguien que atienda cada lead cuando el equipo duerme.",
      en: "An agency that sells results needed a site that proves them, and someone to answer every lead while the team sleeps.",
    },
    solution: {
      es: "Una web cinematográfica con casos reales y números contados por sus clientes, una auditoría gratis como primer paso y Akira, la recepcionista con IA.",
      en: "A cinematic site with real cases and numbers told by their clients, a free audit as the first step and Akira, the AI receptionist.",
    },
    highlights: {
      es: ["Cinco casos con sus números", "Akira, recepcionista con IA", "Películas con sonido", "Auditoría gratis como primer paso"],
      en: ["Five cases with their numbers", "Akira, an AI receptionist", "Films with sound", "Free audit as the first step"],
    },
    cover: { device: "browser", bg: "#f3eee3", fg: "#141210", accent: "#b8902f", face: "display", kicker: { es: "Meta Ads · TikTok Ads", en: "Meta Ads · TikTok Ads" }, headline: { es: "No somos una agencia decoradora. Somos una agencia de ventas.", en: "We're not a decorating agency. We're a sales agency." } },
  },
  {
    key: "pollos-pampeno",
    name: "Pollos Pampeño",
    url: "https://pollos-pampeno.marvinmcv.workers.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + asistente IA", en: "Website + ordering + AI assistant" },
    city: "Santa Cruz · Cochabamba",
    problem: {
      es: "Una marca querida en TikTok, con locales en dos ciudades, pero sin un lugar propio donde ver el menú y pedir.",
      en: "A brand people love on TikTok, with locations in two cities, but no place of its own to see the menu and order.",
    },
    solution: {
      es: "Una web con sus videos, las promos según el día, el menú con carrito y Pampe AI para pedir conversando.",
      en: "A site with their videos, deals by day of the week, a menu with a cart and Pampe AI for ordering by chat.",
    },
    highlights: {
      es: ["Promos según el día", "Pampe AI toma el pedido", "Videos de la marca", "Sucursales en dos ciudades"],
      en: ["Deals by day of the week", "Pampe AI takes the order", "The brand's own videos", "Branches in two cities"],
    },
    cover: { device: "browser", bg: "#c8100f", fg: "#ffffff", accent: "#ffcc12", face: "display", kicker: { es: "Pollo broaster", en: "Broasted chicken" }, headline: { es: "Rico hasta el codo.", en: "Good to the elbow." } },
  },
  {
    key: "papu-smash",
    name: "Papu Smash",
    url: "https://papu-smash.marvinmcv.workers.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + arma tu burger", en: "Website + burger builder" },
    city: "Santa Cruz",
    problem: {
      es: "Una smash burger de verdad en Equipetrol, difícil de distinguir de las demás en una foto de Instagram.",
      en: "A true smash burger in Equipetrol, hard to tell apart from the rest in an Instagram photo.",
    },
    solution: {
      es: "Una web que explica el smash en tres golpes, muestra el menú como tickets de cocina, deja armar la tuya y manda el pedido a WhatsApp.",
      en: "A site that explains the smash in three hits, shows the menu as kitchen tickets, lets you build your own and sends the order to WhatsApp.",
    },
    highlights: {
      es: ["Armá la tuya", "Menú como tickets de cocina", "Pedido por WhatsApp", "Español e inglés"],
      en: ["Build your own", "Menu as kitchen tickets", "Order on WhatsApp", "Spanish and English"],
    },
    cover: { device: "browser", bg: "#1a1009", fg: "#fff1d6", accent: "#ffb52b", face: "display", kicker: { es: "Equipetrol", en: "Equipetrol" }, headline: { es: "Smash sin piedad.", en: "Smash, no mercy." } },
  },
  {
    key: "pollos-el-solar",
    name: "Pollos El Solar",
    url: "https://pollos-el-solar.marvinmcv.workers.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + panel del dueño", en: "Website + ordering + owner panel" },
    city: "Santa Cruz",
    problem: {
      es: "Una marca de 1983 con 14 sucursales que dependía de apps de delivery para recibir pedidos en línea.",
      en: "A 1983 brand with 14 branches that depended on delivery apps to take orders online.",
    },
    solution: {
      es: "Una web propia para pedir sin comisión de apps, que manda cada pedido a la sucursal más cercana, con panel para el dueño y Sol, la asistente con IA.",
      en: "Its own ordering site with no app commission, sending each order to the nearest branch, with an owner panel and Sol, the AI assistant.",
    },
    highlights: {
      es: ["Pedido sin comisión de apps", "Asigna la sucursal más cercana", "Panel para el dueño", "Sol, asistente con IA"],
      en: ["Orders with no app commission", "Routes to the nearest branch", "Owner panel", "Sol, an AI assistant"],
    },
    cover: { device: "browser", bg: "#ffc91f", fg: "#2a1206", accent: "#e0211b", face: "display", kicker: { es: "Desde 1983", en: "Since 1983" }, headline: { es: "Sabroso hasta los huesos.", en: "Tasty to the bone." } },
  },
  {
    key: "flow",
    name: "FLOW",
    url: "https://flow-bolivia.marvinmcv.workers.dev/",
    embed: true,
    category: "brands",
    type: { es: "Marca y web de bebida", en: "Drink brand and website" },
    city: "Santa Cruz",
    problem: {
      es: "Una bebida nueva para adultos que tenía que verse desde la otra punta de la piscina y contar quién es en segundos.",
      en: "A new drink for adults that had to be seen from across the pool and say who it is in seconds.",
    },
    solution: {
      es: "Marca, latas y web con un color por sabor, control de edad al entrar, mensajes de consumo responsable y dónde comprar.",
      en: "Brand, cans and a site with one colour per flavour, an age check at the door, responsible-drinking messages and where to buy.",
    },
    highlights: {
      es: ["Un color por sabor", "Control de mayoría de edad", "Latas y packs diseñados", "Español e inglés"],
      en: ["One colour per flavour", "Legal-age check", "Designed cans and packs", "Spanish and English"],
    },
    cover: { device: "browser", bg: "#07140c", fg: "#ffffff", accent: "#22e55c", face: "display", kicker: { es: "Solo para mayores de 18", en: "Adults 18+ only" }, headline: { es: "Se festeja. Se brinda. Se fluye.", en: "Celebrate. Toast. Flow." } },
  },
  {
    key: "aviator",
    name: "Aviator Resto Bar",
    url: "https://aviator-resto-bar.pages.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + copiloto IA", en: "Website + ordering + AI copilot" },
    city: "Santa Cruz",
    problem: {
      es: "Un resto bar con temática de aviación cuya experiencia terminaba en la puerta: en línea era un menú más.",
      en: "An aviation-themed resto bar whose experience ended at the door: online it was just another menu.",
    },
    solution: {
      es: "La web sigue el vuelo: los platos salen en un tablero de partidas, el pedido es un pase de abordaje y AvIA, tu copiloto con IA, ayuda a elegir.",
      en: "The site keeps flying: dishes leave from a departures board, your order is a boarding pass and AvIA, the AI copilot, helps you choose.",
    },
    highlights: {
      es: ["Menú como tablero de salidas", "Pedido como pase de abordaje", "AvIA, copiloto con IA", "Estado de cada sucursal en vivo"],
      en: ["Menu as a departures board", "Order as a boarding pass", "AvIA, an AI copilot", "Live status for each branch"],
    },
    cover: { device: "browser", bg: "#1c2413", fg: "#fff5dc", accent: "#f2c230", face: "display", kicker: { es: "Torre Aviator", en: "Aviator Tower" }, headline: { es: "Burgers de alto vuelo.", en: "High-flying burgers." } },
  },
  {
    key: "pollo-brasil",
    name: "Pollo Brasil",
    url: "https://pollo-brasil.marvinmcv.workers.dev/",
    embed: false,
    category: "restaurants",
    type: { es: "Web + pedidos + asistente IA", en: "Website + ordering + AI assistant" },
    city: "Santa Cruz",
    problem: {
      es: "Cuatro sucursales con promos que cambian por día, y clientes que llegaban preguntando por la de ayer.",
      en: "Four branches with deals that change by day, and customers turning up asking for yesterday's.",
    },
    solution: {
      es: "Una web que muestra la promo que toca, arma el pedido por sucursal, deja seguir el pollo en vivo y suma a BrasIA, la asistente con IA.",
      en: "A site that shows today's deal, builds the order per branch, lets you follow your chicken live and adds BrasIA, the AI assistant.",
    },
    highlights: {
      es: ["Promos según el día", "Seguimiento del pedido", "BrasIA, asistente con IA", "Cuatro sucursales en vivo"],
      en: ["Deals by day of the week", "Order tracking", "BrasIA, an AI assistant", "Four branches, live status"],
    },
    cover: { device: "browser", bg: "#fff8e6", fg: "#0f3d22", accent: "#118a43", face: "display", kicker: { es: "Hecho al carbón", en: "Charcoal-grilled" }, headline: { es: "Tu cuarto de pollo.", en: "Your quarter chicken." } },
  },
  {
    key: "burger-match",
    name: "Burger Match",
    url: "https://burger-match-new-2.pages.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + Match·IA", en: "Website + ordering + Match·IA" },
    city: "Santa Cruz",
    problem: {
      es: "Cuatro sucursales con horarios distintos y pedidos que llegaban al chat equivocado.",
      en: "Four branches with different hours, and orders landing in the wrong chat.",
    },
    solution: {
      es: "Una web amarilla imposible de ignorar: eliges sucursal, armas el pedido en una sola pantalla y sale al WhatsApp correcto, o se lo pides a Match·IA.",
      en: "A yellow site you can't ignore: pick a branch, build the order on one screen and it goes to the right WhatsApp, or just ask Match·IA.",
    },
    highlights: {
      es: ["Pedido en una sola pantalla", "WhatsApp de la sucursal correcta", "Match·IA, asistente con IA", "Horarios en vivo"],
      en: ["One-screen checkout", "The right branch's WhatsApp", "Match·IA, an AI assistant", "Live opening hours"],
    },
    cover: { device: "browser", bg: "#ffe600", fg: "#111111", accent: "#111111", face: "display", kicker: { es: "Since 2020", en: "Since 2020" }, headline: { es: "Real good burgers.", en: "Real good burgers." } },
  },
  {
    key: "el-arriero",
    name: "El Arriero",
    url: "https://el-arriero.pages.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + reservas + asistente IA", en: "Website + bookings + AI assistant" },
    city: "Santa Cruz",
    problem: {
      es: "Una parrilla de 1989, premiada, cuya web tenía que transmitir oficio sin perder lo práctico: reservar, pedir, llegar.",
      en: "An award-winning grill from 1989 whose site had to convey craft without losing the practical side: book, order, arrive.",
    },
    solution: {
      es: "Una web sobria con la carta, la bodega y los premios, reservas y pedidos en pocos pasos, y ArrierIA para resolver dudas.",
      en: "A restrained site with the menu, the wine cellar and the awards, bookings and orders in a few steps, and ArrierIA for questions.",
    },
    highlights: {
      es: ["Reserva, para llevar o delivery", "Bodega de vinos", "Premios SUMMUM 2026", "ArrierIA, asistente con IA"],
      en: ["Booking, takeaway or delivery", "Wine cellar", "SUMMUM 2026 awards", "ArrierIA, an AI assistant"],
    },
    cover: { device: "browser", bg: "#14110f", fg: "#f7efe4", accent: "#c98a4b", face: "serif", kicker: { es: "Desde 1989", en: "Since 1989" }, headline: { es: "La carne, siempre igual de buena.", en: "The meat, always this good." } },
  },
  {
    key: "hot-burger",
    name: "Hot Burger",
    url: "https://hot-burguer-franchise.pages.dev/",
    embed: true,
    category: "restaurants",
    type: { es: "Web de franquicia + Hot-IA", en: "Franchise website + Hot-IA" },
    city: "Santa Cruz · Montero",
    problem: {
      es: "25 años, cuatro sucursales y pedidos repartidos entre WhatsApp y dos apps, sin un lugar que los junte.",
      en: "25 years, four branches and orders split between WhatsApp and two apps, with no single place to start.",
    },
    solution: {
      es: "Una web con combos y precios de referencia, pickup o delivery por el canal que prefieras, y Hot-IA para armar el pedido en segundos.",
      en: "A site with combos and reference prices, pickup or delivery through whichever channel you prefer, and Hot-IA to build the order in seconds.",
    },
    highlights: {
      es: ["Pickup o delivery", "WhatsApp, PedidosYa o Yango", "Hot-IA, asistente con IA", "QR para pedir desde la compu"],
      en: ["Pickup or delivery", "WhatsApp, PedidosYa or Yango", "Hot-IA, an AI assistant", "QR to order from a computer"],
    },
    cover: { device: "browser", bg: "#e01f2d", fg: "#ffffff", accent: "#ffe100", face: "display", kicker: { es: "25 años de sabor", en: "25 years of flavour" }, headline: { es: "Combo Lomito Clásico.", en: "The Classic Lomito Combo." } },
  },
  {
    key: "money-skills",
    name: "Money Skills for Everyone",
    url: "https://nico-s-project.pages.dev/",
    embed: true,
    category: "portfolios",
    type: { es: "Proyecto estudiantil · Presentación web", en: "Student project · Web presentation" },
    city: "Bolivia",
    problem: {
      es: "Un proyecto Changemakers sobre educación financiera que merecía algo mejor que otra presentación de diapositivas.",
      en: "A Changemakers project on financial education that deserved better than one more slide deck.",
    },
    solution: {
      es: "Una web que se presenta como una charla: capítulos, evidencia y un plan de clases gratis y sin juicios para quien más lo necesita.",
      en: "A site that presents like a talk: chapters, evidence and a plan for free, judgment-free classes for those who need them most.",
    },
    highlights: {
      es: ["Nueve capítulos navegables", "Pensada para presentar en vivo", "Evidencia y plan de lanzamiento", "Funciona en el celular"],
      en: ["Nine chapters to navigate", "Made for presenting live", "Evidence and launch plan", "Works on a phone"],
    },
    cover: { device: "browser", bg: "#fbf6ea", fg: "#15233b", accent: "#1f8a83", face: "serif", kicker: { es: "Proyecto Changemakers", en: "Changemakers project" }, headline: { es: "Money skills shouldn't depend on your income.", en: "Money skills shouldn't depend on your income." } },
  },
];

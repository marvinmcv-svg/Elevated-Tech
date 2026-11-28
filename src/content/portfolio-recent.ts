/**
 * Projects launched since the last portfolio update (Nov 2026), ES + EN.
 * Same shape as portfolio.ts; spliced into `projects` there, right after RestoBar OS.
 * TODO(launch): confirm each one with Marvin (live URL, real client vs. concept, wording).
 */
import type { Project } from "./portfolio";

export const recentProjects: Project[] = [
  {
    key: "caudilla",
    name: "Caudilla",
    url: "https://caudilla-parrilla.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + reservas + asistente IA", en: "Website + bookings + AI assistant" },
    city: "Santa Cruz",
    problem: {
      es: "El nuevo concepto de El Arriero necesitaba llenar mesas desde el primer día, sin depender de llamadas que nadie contesta en pleno servicio.",
      en: "El Arriero's new concept had to fill tables from day one, without relying on calls nobody can answer mid-service.",
    },
    solution: {
      es: "Una web con la carta completa, reservas y pickup en 4 pasos que terminan en WhatsApp, y Caudil·IA, una asistente que responde y reserva por voz o texto.",
      en: "A site with the full menu, 4-step bookings and pickup that end in WhatsApp, and Caudil·IA, an assistant that answers and books by voice or text.",
    },
    highlights: {
      es: ["Reserva o pickup en 4 pasos", "Carta con 71 platos y carrito", "Asistente IA con voz", "Estado abierto/cerrado en vivo"],
      en: ["Booking or pickup in 4 steps", "71-dish menu with a cart", "AI assistant with voice", "Live open/closed status"],
    },
    cover: { device: "browser", bg: "#01271c", fg: "#f3ead8", accent: "#e0a526", face: "serif", kicker: { es: "Nuevo concepto de El Arriero", en: "El Arriero's new concept" }, headline: { es: "Una parrilla contemporánea.", en: "A contemporary grill." } },
  },
  {
    key: "tinto",
    name: "TINTO · carnes & vinos",
    url: "https://tinto-carnes-vinos.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + reservas + sommelier IA", en: "Website + bookings + AI sommelier" },
    city: "Santa Cruz",
    problem: {
      es: "Un Top 3 de Bolivia con una cava de 1.500 vinos y dos sucursales, pero sin forma fácil de reservar ni de explorar los vinos antes de llegar.",
      en: "A Top 3 restaurant in Bolivia with a 1,500-bottle cellar and two branches, but no easy way to book or browse the wines before arriving.",
    },
    solution: {
      es: "Reservas por sucursal en 4 pasos, ambientes privados, una carta de vinos con buscador y Tint·IA, un sommelier virtual que recomienda maridajes.",
      en: "4-step bookings per branch, private rooms, a searchable wine list and Tint·IA, a virtual sommelier that suggests pairings.",
    },
    highlights: {
      es: ["Reserva por sucursal en 4 pasos", "Cava con buscador por país", "Sommelier IA con voz", "Ambientes privados"],
      en: ["4-step booking per branch", "Wine cellar search by country", "AI sommelier with voice", "Private rooms"],
    },
    cover: { device: "browser", bg: "#540c30", fg: "#f6eadf", accent: "#e8b04b", face: "serif", kicker: { es: "Top 3 · SUMMUM 2026", en: "Top 3 · SUMMUM 2026" }, headline: { es: "Carnes al fuego. Vinos seleccionados.", en: "Fire-grilled meat. Hand-picked wine." } },
  },
  {
    key: "jardin-de-asia",
    name: "Jardín de Asia",
    url: "https://jardin-de-asia.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + reservas + concierge IA", en: "Website + bookings + AI concierge" },
    city: "Santa Cruz",
    problem: {
      es: "18 años de historia y una mudanza al piso 28: salón, teppanyaki y brunch con reglas distintas que el cliente no entendía por teléfono.",
      en: "18 years of history and a move to the 28th floor: dining room, teppanyaki and brunch with different rules guests couldn't follow by phone.",
    },
    solution: {
      es: "Reservas por ambiente que ya saben los horarios de cada uno, un ticket de reserva en vivo y AsIA, la concierge que responde dudas al instante.",
      en: "Bookings per experience that already know each one's hours, a live booking ticket and AsIA, a concierge that answers questions instantly.",
    },
    highlights: {
      es: ["Reserva por ambiente y horario", "Ticket de reserva en vivo", "Concierge IA", "Mis reservas guardadas"],
      en: ["Booking by experience and time", "Live booking ticket", "AI concierge", "Saved \"my bookings\""],
    },
    cover: { device: "browser", bg: "#120e0c", fg: "#f4ece0", accent: "#c9a24a", face: "serif", kicker: { es: "Piso 28 · Green Tower", en: "28th floor · Green Tower" }, headline: { es: "Asia, a otra altura.", en: "Asia, at another height." } },
  },
  {
    key: "chalet-la-suisse",
    name: "Chalet La Suisse",
    url: "https://chalet-la-suisse.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + reservas + asistente IA", en: "Website + bookings + AI assistant" },
    city: "Santa Cruz",
    problem: {
      es: "Un clásico desde 1998, con 4,5 en Tripadvisor, que recibía reservas solo por teléfono y no mostraba su carta en línea.",
      en: "A classic since 1998, rated 4.5 on Tripadvisor, that only took bookings by phone and didn't show its menu online.",
    },
    solution: {
      es: "Carta con precios, galería de clásicos, reservas y celebraciones en 4 pasos por WhatsApp, y Suiz·IA para responder a cualquier hora.",
      en: "Menu with prices, a gallery of house classics, 4-step bookings and celebrations via WhatsApp, and Suiz·IA to answer at any hour.",
    },
    highlights: {
      es: ["Reservas y celebraciones en 4 pasos", "Platos pre-seleccionados con la reserva", "Asistente IA con voz", "Reseñas de Tripadvisor"],
      en: ["Bookings and celebrations in 4 steps", "Pre-order dishes with the booking", "AI assistant with voice", "Tripadvisor reviews"],
    },
    cover: { device: "browser", bg: "#14110f", fg: "#f5efe4", accent: "#d52b1e", face: "serif", kicker: { es: "Desde 1998 · Barrio Sirari", en: "Since 1998 · Sirari" }, headline: { es: "Cocina de altura.", en: "High-altitude cuisine." } },
  },
  {
    key: "ugos-pizza",
    name: "Ugo's Pizza",
    url: "https://ugos-pizza-2.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos por WhatsApp", en: "Website + WhatsApp ordering" },
    city: "Santa Cruz",
    problem: {
      es: "9 sucursales y más de 20 sabores, pero los pedidos llegaban desordenados a un solo número y se perdían en hora pico.",
      en: "9 branches and 20+ flavors, but orders piled into one number and got lost at rush hour.",
    },
    solution: {
      es: "Menú con carrito y combos, elección de delivery, recojo o mesa, y el pedido llega armado al WhatsApp de la sucursal correcta.",
      en: "Menu with a cart and combos, delivery, pickup or table, and the order arrives ready-made on the right branch's WhatsApp.",
    },
    highlights: {
      es: ["Carrito con combos familiares", "Delivery, recojo o mesa", "Pedido a la sucursal correcta", "Promos de la semana"],
      en: ["Cart with family combos", "Delivery, pickup or table", "Order routed to the right branch", "Weekly promos"],
    },
    cover: { device: "phone", bg: "#ff4200", fg: "#ffffff", accent: "#ffd400", face: "display", kicker: { es: "9 sucursales", en: "9 branches" }, headline: { es: "Sólo para hermosos.", en: "Only for the gorgeous." } },
  },
  {
    key: "pollos-campeon",
    name: "Pollos Campeón",
    url: "https://pollos-campeon.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + asistente IA", en: "Website + ordering + AI assistant" },
    city: "Santa Cruz",
    problem: {
      es: "45 años y 16 sucursales, con combos que cambian cada mes y clientes que preguntaban lo mismo por WhatsApp todo el día.",
      en: "45 years and 16 branches, with combos that change monthly and customers asking the same questions on WhatsApp all day.",
    },
    solution: {
      es: "Combos del día siempre actualizados, pedidos por WhatsApp a tu sucursal y Campe-IA, que responde y arma el pedido por ti.",
      en: "Always-current daily combos, WhatsApp orders to your branch and Campe-IA, which answers and builds the order for you.",
    },
    highlights: {
      es: ["Combos del día actualizados", "Pedido a tu sucursal", "Asistente IA que arma el pedido", "Packs para fiestas"],
      en: ["Up-to-date daily combos", "Orders to your branch", "AI assistant builds the order", "Party packs"],
    },
    cover: { device: "phone", bg: "#e00217", fg: "#ffffff", accent: "#ffd100", face: "display", kicker: { es: "Desde 1981", en: "Since 1981" }, headline: { es: "El pollo #1 de Bolivia.", en: "Bolivia's #1 chicken." } },
  },
  {
    key: "zapi-piza",
    name: "Zapi Piza",
    url: "https://zapi-piza.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos por WhatsApp", en: "Website + WhatsApp ordering" },
    city: "Santa Cruz",
    problem: {
      es: "9 sucursales, promos semanales y una \"yapa\" del mes que solo se veían en historias de Instagram que desaparecen.",
      en: "9 branches, weekly promos and a monthly freebie that only lived in Instagram stories that disappear.",
    },
    solution: {
      es: "Menú completo y promos siempre visibles, y pedidos a domicilio, recojo o mesa que llegan a la Zapi más cercana.",
      en: "Full menu and promos always visible, and delivery, pickup or table orders that reach the nearest Zapi.",
    },
    highlights: {
      es: ["Menú completo con promos", "Pedido a la sucursal más cercana", "Delivery, recojo o evento", "La yapa del mes"],
      en: ["Full menu with promos", "Order to the nearest branch", "Delivery, pickup or event", "Monthly freebie"],
    },
    cover: { device: "phone", bg: "#df2f38", fg: "#ffffff", accent: "#ffe27a", face: "display", kicker: { es: "9 sucursales en Santa Cruz", en: "9 branches in Santa Cruz" }, headline: { es: "Hecha para compartir.", en: "Made for sharing." } },
  },
  {
    key: "wistupiku",
    name: "Wistʼupiku",
    url: "https://wistupiku.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + asistente IA", en: "Website + ordering + AI assistant" },
    city: "Cochabamba · Santa Cruz · La Paz · Sucre",
    problem: {
      es: "Una marca de 1939 en 4 ciudades, con cada sucursal recibiendo pedidos a su manera y sin una carta común en línea.",
      en: "A brand from 1939 in 4 cities, with each branch taking orders its own way and no shared menu online.",
    },
    solution: {
      es: "Una sola web con la carta, combos y pedidos por WhatsApp a la sucursal de cada ciudad, más Caser-IA para responder dudas.",
      en: "One site with the menu, combos and WhatsApp orders to each city's branch, plus Caser-IA to answer questions.",
    },
    highlights: {
      es: ["Pedido a la sucursal de tu ciudad", "Carta y combos en línea", "Asistente IA", "Historia desde 1939"],
      en: ["Order to your city's branch", "Menu and combos online", "AI assistant", "A story since 1939"],
    },
    cover: { device: "browser", bg: "#4a1d18", fg: "#fbefe0", accent: "#f2b33d", face: "serif", kicker: { es: "Desde 1939", en: "Since 1939" }, headline: { es: "El sabor de la tradición.", en: "The taste of tradition." } },
  },
  {
    key: "dyes-grill",
    name: "D'Yes Grill",
    url: "https://dyes-grill.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web + pedidos + asistente IA", en: "Website + ordering + AI assistant" },
    city: "Santa Cruz",
    problem: {
      es: "Hamburguesas y costillas que se venden solas en persona, pero sin forma de armar un pedido en línea.",
      en: "Burgers and ribs that sell themselves in person, but no way to build an order online.",
    },
    solution: {
      es: "Un armador de pedidos para delivery, para llevar o en mesa, y Jordy, el asistente que responde dudas del menú.",
      en: "An order builder for delivery, takeaway or dine-in, and Jordy, the assistant who answers menu questions.",
    },
    highlights: {
      es: ["Arma tu pedido en línea", "Delivery, para llevar o mesa", "Asistente IA \"Jordy\"", "Fotos reales del menú"],
      en: ["Build your order online", "Delivery, takeaway or table", "\"Jordy\" AI assistant", "Real menu photos"],
    },
    cover: { device: "browser", bg: "#0d0a08", fg: "#ffffff", accent: "#ff7a1a", face: "display", kicker: { es: "Grill americano con alma cruceña", en: "American grill, Santa Cruz soul" }, headline: { es: "Fuego de verdad.", en: "Real fire." } },
  },
  {
    key: "ame-coffee",
    name: "AMÉ Specialty Coffee",
    url: "https://ame-coffee-2.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Web para café y bar", en: "Café & bar website" },
    city: "Santa Cruz",
    problem: {
      es: "Café de especialidad, coctelería y música en vivo en dos sucursales, contado solo por Instagram.",
      en: "Specialty coffee, cocktails and live music in two branches, told only through Instagram.",
    },
    solution: {
      es: "Una web que cuenta el proceso del grano a la taza, con carta, horarios y cómo llegar a cada sucursal.",
      en: "A site that tells the bean-to-cup story, with the menu, hours and directions to each branch.",
    },
    highlights: {
      es: ["Del grano a la taza", "Carta de café y bar", "Dos sucursales con horarios", "Música en vivo"],
      en: ["Bean to cup story", "Coffee and bar menu", "Two branches with hours", "Live music"],
    },
    cover: { device: "browser", bg: "#1e1713", fg: "#f5ebdc", accent: "#d6a26b", face: "serif", kicker: { es: "Equipetrol · Banzer", en: "Equipetrol · Banzer" }, headline: { es: "Ama, ríe y vive.", en: "Love, laugh and live." } },
  },
  {
    key: "iri-cookies",
    name: "IriCookies",
    url: "https://iri-cookies.vercel.app/",
    embed: true,
    category: "restaurants",
    type: { es: "Tienda online", en: "Online shop" },
    city: "Santa Cruz",
    problem: {
      es: "Pedidos por mensaje directo, uno por uno, preguntando sabores, cantidad, día y dirección cada vez.",
      en: "Orders by direct message, one by one, asking flavors, quantity, day and address every time.",
    },
    solution: {
      es: "Una tienda donde armas tu caja de 6 o 12, eliges día, hora, pickup o delivery, y el pedido llega listo por WhatsApp.",
      en: "A shop where you build a box of 6 or 12, pick the day, time, pickup or delivery, and the order arrives ready on WhatsApp.",
    },
    highlights: {
      es: ["Arma tu caja de 6 o 12", "Eliges día y hora", "Pickup o delivery", "Confirmación por WhatsApp"],
      en: ["Build a box of 6 or 12", "Pick the day and time", "Pickup or delivery", "Confirmed on WhatsApp"],
    },
    cover: { device: "phone", bg: "#110c0e", fg: "#f7c8da", accent: "#ff5c9d", face: "display", kicker: { es: "Horneadas a mano", en: "Hand-baked" }, headline: { es: "Cookies with good fillings.", en: "Cookies with good fillings." } },
  },
  {
    key: "bolivia-fitness",
    name: "Bolivia Fitness",
    url: "https://bolivia-fitness.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "E-commerce + coach IA", en: "E-commerce + AI coach" },
    city: "7 ciudades de Bolivia",
    problem: {
      es: "Suplementos originales en 7 ciudades, pero los clientes no sabían qué comprar ni si el producto era auténtico.",
      en: "Original supplements in 7 cities, but customers didn't know what to buy or whether the product was genuine.",
    },
    solution: {
      es: "Una tienda online con registro SENASAG visible, promos y LeonIA, un coach con IA que recomienda según tu objetivo.",
      en: "An online store with the SENASAG registration visible, promos and LeonIA, an AI coach that recommends by goal.",
    },
    highlights: {
      es: ["Tienda online con carrito", "Coach IA que recomienda", "Envíos a toda Bolivia", "Retiro en 7 ciudades"],
      en: ["Online store with cart", "AI coach that recommends", "Shipping across Bolivia", "Pickup in 7 cities"],
    },
    cover: { device: "browser", bg: "#080606", fg: "#ffffff", accent: "#e11d2a", face: "display", kicker: { es: "Dragon Pharma · ProSupps", en: "Dragon Pharma · ProSupps" }, headline: { es: "Suplementos americanos originales.", en: "Genuine American supplements." } },
  },
  {
    key: "sarumadi",
    name: "Sarumadi SRL",
    url: "https://sarumadi-srl.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "E-commerce de ferretería", en: "Hardware e-commerce" },
    city: "Santa Cruz",
    problem: {
      es: "Un importador con miles de productos de Truper, Foset y más, que solo vendía en su showroom y por teléfono.",
      en: "An importer with thousands of Truper, Foset and other products, selling only in its showroom and by phone.",
    },
    solution: {
      es: "Una tienda online con catálogo por categoría y marca, compra en línea o por WhatsApp, y el showroom en la web.",
      en: "An online store with a catalog by category and brand, buy online or on WhatsApp, and the showroom on the web.",
    },
    highlights: {
      es: ["Catálogo por categoría y marca", "Compra en línea", "Pedido por WhatsApp", "Showroom virtual"],
      en: ["Catalog by category and brand", "Buy online", "Order on WhatsApp", "Virtual showroom"],
    },
    cover: { device: "browser", bg: "#14171a", fg: "#ffffff", accent: "#f97316", face: "sans", kicker: { es: "Truper · Pretul · Foset", en: "Truper · Pretul · Foset" }, headline: { es: "Un mundo de soluciones.", en: "A world of solutions." } },
  },
  {
    key: "bencar",
    name: "Bencar",
    url: "https://bencar-store.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "Tienda de tecnología", en: "Tech store" },
    city: "Santa Cruz",
    problem: {
      es: "Una tienda Apple que competía solo por precio en Marketplace, sin mostrar sus ventajas: parte de pago, seminuevos y servicio técnico.",
      en: "An Apple store competing only on price on Marketplace, hiding its edge: trade-ins, refurbished devices and repairs.",
    },
    solution: {
      es: "Una web con estética de Apple, catálogo por línea de producto y las tres ventajas al frente, cada una con su llamada a WhatsApp.",
      en: "An Apple-style site with the catalog by product line and the three advantages up front, each with its own WhatsApp call to action.",
    },
    highlights: {
      es: ["Catálogo por línea de producto", "Tu equipo como parte de pago", "Seminuevos certificados", "Servicio técnico a domicilio"],
      en: ["Catalog by product line", "Trade in your device", "Certified refurbished", "Door-to-door repairs"],
    },
    cover: { device: "browser", bg: "#000000", fg: "#f5f5f7", accent: "#2997ff", face: "sans", kicker: { es: "Productos Apple y más", en: "Apple products and more" }, headline: { es: "iPhone 18. Ya en Bencar.", en: "iPhone 18. Now at Bencar." } },
  },
  {
    key: "ventura-mall",
    name: "Ventura Mall",
    url: "https://ventura-mall.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "Web corporativa", en: "Corporate website" },
    city: "Santa Cruz",
    problem: {
      es: "El mall más grande de Santa Cruz, con tiendas, cines y eventos, pero sin un lugar claro donde ver qué hay hoy.",
      en: "Santa Cruz's biggest mall, with shops, cinemas and events, but no clear place to see what's on today.",
    },
    solution: {
      es: "Una web con directorio de tiendas, cartelera, Ruta Boulevard y eventos, pensada para decidir la salida desde el celular.",
      en: "A site with a store directory, cinema listings, Ruta Boulevard and events, built to plan the outing from a phone.",
    },
    highlights: {
      es: ["Directorio de tiendas", "13 salas de cine", "Ruta Boulevard y eventos", "Ventura Sur"],
      en: ["Store directory", "13 cinema screens", "Ruta Boulevard and events", "Ventura Sur"],
    },
    cover: { device: "browser", bg: "#0d0b0a", fg: "#ffffff", accent: "#c8a463", face: "display", kicker: { es: "#VivíloEnGrande", en: "#LiveItBig" }, headline: { es: "El mall que Bolivia prefiere.", en: "Bolivia's favorite mall." } },
  },
  {
    key: "macororo",
    name: "Macororó 16 | 17",
    url: "https://macororo-16-17.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "Explorador inmobiliario 3D", en: "3D real estate explorer" },
    city: "Santa Cruz",
    problem: {
      es: "Dos torres de 37 pisos que se vendían con planos en PDF: el comprador no podía imaginar su piso ni su vista.",
      en: "Two 37-floor towers sold with PDF floor plans: buyers couldn't picture their floor or their view.",
    },
    solution: {
      es: "Un gemelo digital 3D para explorar piso por piso: disponibilidad, interiores, vistas y amenidades sobre fotos reales.",
      en: "A 3D digital twin to explore floor by floor: availability, interiors, views and amenities over real photos.",
    },
    highlights: {
      es: ["Gemelo digital 3D", "Disponibilidad por piso", "Departamentos de 1 a 4 dormitorios", "Vistas reales"],
      en: ["3D digital twin", "Availability by floor", "1 to 4-bedroom units", "Real views"],
    },
    cover: { device: "browser", bg: "#0b0d0c", fg: "#ffffff", accent: "#2be35a", face: "display", kicker: { es: "City Park · 37 pisos", en: "City Park · 37 floors" }, headline: { es: "El ícono de las alturas.", en: "The icon of the skyline." } },
  },
  {
    key: "haciendas-urucu",
    name: "Haciendas Urucú",
    url: "https://haciendas-urucu.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "Web corporativa ganadera", en: "Cattle ranch website" },
    city: "Santa Cruz",
    problem: {
      es: "Genética Nelore de primer nivel, presentada con fotos sueltas por WhatsApp a compradores de todo el país.",
      en: "Top-tier Nelore genetics, shown to buyers across the country with loose photos on WhatsApp.",
    },
    solution: {
      es: "Una web que presenta las razas, los reproductores y el método de selección, con contacto directo para compradores.",
      en: "A site that presents the breeds, the breeding stock and the selection method, with direct contact for buyers.",
    },
    highlights: {
      es: ["Nelore, Nelore Mocho y Sindi", "Catálogo de reproductores", "Método de selección a campo", "Contacto para compradores"],
      en: ["Nelore, Polled Nelore and Sindhi", "Breeding stock catalog", "Field selection method", "Contact for buyers"],
    },
    cover: { device: "browser", bg: "#1d2316", fg: "#f3eedf", accent: "#c8a14a", face: "serif", kicker: { es: "El Cebú Productivo de Bolivia", en: "Bolivia's Productive Zebu" }, headline: { es: "Genética con propósito.", en: "Genetics with a purpose." } },
  },
  {
    key: "rosario-hotels",
    name: "Hoteles Rosario",
    url: "https://rosario-hotels.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "Web hotelera, reserva directa", en: "Hotel website, direct booking" },
    city: "Copacabana · Uyuni · La Paz",
    problem: {
      es: "Cuatro hoteles en el Altiplano que pagaban comisión a las agencias por casi cada reserva.",
      en: "Four hotels on the Altiplano paying agency commission on almost every booking.",
    },
    solution: {
      es: "Una web en inglés pensada para el viajero extranjero, que cuenta cada hotel y empuja a reservar directo.",
      en: "An English-first site for international travelers that tells each hotel's story and pushes direct booking.",
    },
    highlights: {
      es: ["Cuatro hoteles, una marca", "Reserva directa", "Para viajeros extranjeros", "Historia de cada casa"],
      en: ["Four hotels, one brand", "Direct booking", "Built for international travelers", "Each house's story"],
    },
    cover: { device: "browser", bg: "#0e1116", fg: "#f4efe6", accent: "#c79a52", face: "serif", kicker: { es: "Titicaca · Uyuni · La Paz", en: "Titicaca · Uyuni · La Paz" }, headline: { es: "Cuatro casas en el techo de los Andes.", en: "Four houses on the roof of the Andes." } },
  },
  {
    key: "rosario-travel",
    name: "Rosario Travels",
    url: "https://rosario-travel.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "Web de agencia + IA de viajes", en: "Travel agency site + AI" },
    city: "La Paz",
    problem: {
      es: "Viajes privados por los Andes vendidos con PDFs genéricos que no se diferenciaban de las grandes agencias.",
      en: "Private Andean journeys sold with generic PDFs that looked like every big agency.",
    },
    solution: {
      es: "Un buscador de viajes, Rosario AI para armar el itinerario y una ruleta \"Spin the Andes\" que engancha al visitante.",
      en: "A journey finder, Rosario AI to plan the itinerary and a \"Spin the Andes\" wheel that hooks visitors.",
    },
    highlights: {
      es: ["Buscador de viajes", "Asistente IA de itinerarios", "Ruleta \"Spin the Andes\"", "6 idiomas"],
      en: ["Journey finder", "AI itinerary assistant", "\"Spin the Andes\" wheel", "6 languages"],
    },
    cover: { device: "browser", bg: "#0a0b0c", fg: "#ffffff", accent: "#9fd3e6", face: "serif", kicker: { es: "Uyuni · Titicaca · Machu Picchu", en: "Uyuni · Titicaca · Machu Picchu" }, headline: { es: "Viajes por los Andes.", en: "Journeys through the Andes." } },
  },
  {
    key: "isotek",
    name: "Isotek",
    url: "https://isotek.vercel.app/",
    embed: true,
    category: "brands",
    type: { es: "Web corporativa industrial", en: "Industrial corporate site" },
    city: "Santiago · Concepción (Chile)",
    problem: {
      es: "Una empresa de poliurea industrial que perdía licitaciones porque su web no transmitía la seriedad del trabajo.",
      en: "An industrial polyurea company losing bids because its website didn't convey how serious its work is.",
    },
    solution: {
      es: "Una web técnica y sobria con aplicaciones, beneficios y proyectos, pensada para el jefe de obra que compara proveedores.",
      en: "A sober, technical site with applications, benefits and projects, built for the site manager comparing suppliers.",
    },
    highlights: {
      es: ["Aplicaciones por industria", "Beneficios técnicos claros", "Proyectos realizados", "Cotización directa"],
      en: ["Applications by industry", "Clear technical benefits", "Completed projects", "Direct quote"],
    },
    cover: { device: "browser", bg: "#0f1418", fg: "#ffffff", accent: "#f5c400", face: "sans", kicker: { es: "Poliurea · Poliuretano", en: "Polyurea · Polyurethane" }, headline: { es: "Para proyectos que no pueden fallar.", en: "For projects that can't fail." } },
  },
];

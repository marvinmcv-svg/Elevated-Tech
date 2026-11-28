"use client";

import type { Locale } from "@/lib/i18n";
import type { Service } from "@/content/services";
import { cn } from "@/lib/ui";
import { A, Browser, Bubble, ChatHead, Count, Phone, Tag, Type, Typing, useT, type FilmScript, type L } from "./film-kit";

/**
 * One film per service. Each follows the same arc:
 *   1. the pain, specific and visible   2–3. the procedure, shown in one of our real products   4. the result.
 * Data on screen is example data (the caption says so); product names are real projects.
 */

const tr = (locale: Locale, l: L) => l[locale];
const bs = (n: number, locale: Locale) => `Bs ${Math.round(n).toLocaleString(locale === "es" ? "es-BO" : "en-US")}`;

/* ───────────────────────── 1 · Websites ───────────────────────── */

const web: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · Así funcionan hoy Caudilla, Ugo's Pizza e IriCookies.", en: "Demo with example data · How Caudilla, Ugo's Pizza and IriCookies work today." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "3 segundos. Eso espera un cliente antes de irse.", en: "3 seconds. That's how long a customer waits before leaving." },
      sub: { es: "Tu web lenta no avisa. Simplemente pierde la venta.", en: "A slow site doesn't warn you. It just loses the sale." },
      tone: "warm",
      dur: 5,
      Visual: function V({ locale }) {
        const t = useT();
        return (
          <>
            <Phone className="left-[165px] top-[30px]">
              <div className="grid h-full place-items-center bg-[#f2f4f3]">
                <div className="text-center">
                  <div className={cn("mx-auto size-14 rounded-full border-[5px] border-[#d5dcd8] border-t-[#7c8a83]", t < 3.2 && "film-spin")} />
                  <p className="mt-4 font-mono text-[15px] text-[#7c8a83]">{locale === "es" ? "cargando…" : "loading…"}</p>
                </div>
              </div>
            </Phone>
            <Tag className="left-[10px] top-[110px] font-mono text-[34px]" tone="dark">
              <Count to={3.4} dur={3.2} format={(n) => `${n.toFixed(1)} s`} />
            </Tag>
            <A at={3.3} fx="pop" className="absolute left-[330px] top-[330px]">
              <Tag className="relative w-[240px]" tone="red">✕ {tr(locale, { es: "Cerró y le escribió a otro", en: "Closed it, messaged someone else" })}</Tag>
            </A>
          </>
        );
      },
    },
    {
      chapter: { es: "Carga al instante", en: "Instant load" },
      eyebrow: { es: "Caudilla · web a medida", en: "Caudilla · custom site" },
      title: { es: "Una web que abre al instante, incluso con datos móviles.", en: "A site that opens instantly, even on mobile data." },
      dur: 5.5,
      Visual: function V({ locale }) {
        return (
          <>
            <Browser url="caudilla.bo" className="left-[10px] top-[70px] w-[520px]">
              <div className="h-[330px] bg-[#01271c] p-7">
                <A at={0.3} fx="up"><p className="font-mono text-[13px] uppercase tracking-[0.2em] text-[#e0a526]">{locale === "es" ? "Parrilla contemporánea" : "Contemporary grill"}</p></A>
                <A at={0.5} fx="up"><p className="mt-3 font-serif text-[46px] leading-[1] text-[#f3ead8]">{locale === "es" ? "El fuego de El Arriero" : "The fire of El Arriero"}</p></A>
                <A at={0.8} fx="up" className="mt-6 flex gap-3">
                  <span className="rounded-full bg-[#e0a526] px-5 py-2.5 text-[15px] font-bold text-[#01271c]">{locale === "es" ? "Reservar mesa" : "Book a table"}</span>
                  <span className="rounded-full border border-white/25 px-5 py-2.5 text-[15px] text-white">{locale === "es" ? "Ver la carta" : "See the menu"}</span>
                </A>
                <A at={1.1} fx="up" className="mt-7 grid grid-cols-3 gap-3">
                  {["#7a3b1d", "#a2552a", "#5e2c14"].map((c) => <div key={c} className="h-[70px] rounded-xl" style={{ background: c }} />)}
                </A>
              </div>
            </Browser>
            <A at={1.6} fx="pop" className="absolute right-[10px] top-[330px]">
              <div className="flex items-center gap-4 rounded-2xl bg-[#0b130e] px-5 py-4 ring-1 ring-white/10">
                <svg viewBox="0 0 36 36" className="size-16 -rotate-90"><circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255/.1)" strokeWidth="4" /><circle cx="18" cy="18" r="15" fill="none" stroke="#19e36b" strokeWidth="4" strokeLinecap="round" strokeDasharray="94.2" style={{ strokeDashoffset: 0, transition: "stroke-dashoffset 1.2s" }} /></svg>
                <div><p className="text-[34px] font-bold leading-none"><Count to={99} at={1.6} dur={1.4} /></p><p className="mt-1 text-[14px] text-white/55">{locale === "es" ? "Velocidad (Google)" : "Speed (Google)"}</p></div>
              </div>
            </A>
          </>
        );
      },
    },
    {
      chapter: { es: "Arma el pedido", en: "Build the order" },
      eyebrow: { es: "Ugo's Pizza · carrito", en: "Ugo's Pizza · cart" },
      title: { es: "Del menú al carrito en 3 toques.", en: "From menu to cart in 3 taps." },
      sub: { es: "Sin preguntar precios. Sin esperar respuesta.", en: "No asking for prices. No waiting for a reply." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const t = useT();
        const items = [
          { n: locale === "es" ? "Pizza Pepperoni" : "Pepperoni pizza", p: 85, at: 0.9 },
          { n: locale === "es" ? "Combo familiar" : "Family combo", p: 120, at: 1.9 },
          { n: locale === "es" ? "Gaseosa 2 L" : "2 L soda", p: 18, at: 2.9 },
        ];
        const added = items.filter((i) => t >= i.at);
        return (
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-[#fff7f2] px-4 pt-12">
              <p className="text-[22px] font-extrabold tracking-tight text-[#ff4200]">Ugo&apos;s Pizza</p>
              <div className="mt-4 grid gap-2.5">
                {items.map((i) => (
                  <div key={i.n} className="flex items-center justify-between rounded-2xl bg-white px-3.5 py-3 shadow-sm">
                    <div><p className="text-[15px] font-bold">{i.n}</p><p className="text-[13px] text-[#8a7568]">{bs(i.p, locale)}</p></div>
                    <span className={cn("grid size-9 place-items-center rounded-full text-[20px] font-bold transition-all duration-300", t >= i.at ? "scale-110 bg-[#19e36b] text-[#0a0f0c]" : "bg-[#ff4200] text-white")}>{t >= i.at ? "✓" : "+"}</span>
                  </div>
                ))}
              </div>
              <div className="absolute inset-x-4 bottom-6 flex items-center justify-between rounded-2xl bg-[#0a0f0c] px-5 py-4 text-white">
                <span className="text-[15px]">{added.length} {locale === "es" ? "productos" : "items"}</span>
                <span className="text-[18px] font-bold">{bs(added.reduce((s, i) => s + i.p, 0), locale)}</span>
              </div>
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "El pedido llega armado a tu WhatsApp.", en: "The order lands ready-made in your WhatsApp." },
      sub: { es: "Tú solo confirmas. La web vendió por ti.", en: "You just confirm. The website did the selling." },
      dur: 6,
      Visual: function V({ locale }) {
        return (
          <>
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-[#efe7de]">
              <ChatHead name="Ugo's Pizza · Equipetrol" sub={locale === "es" ? "en línea" : "online"} avatar="U" />
              <div className="space-y-2.5 p-3.5">
                <A at={0.4} fx="up"><Bubble>
                  <p className="font-bold">{locale === "es" ? "Pedido #148 · Delivery" : "Order #148 · Delivery"}</p>
                  <p className="mt-1">1× Pepperoni · 1× {locale === "es" ? "Combo familiar" : "Family combo"} · 1× {locale === "es" ? "Gaseosa" : "Soda"}</p>
                  <p className="mt-1 font-bold">Total: {bs(223, locale)}</p>
                  <p className="mt-1 text-[12px] text-[#667]">📍 Av. San Martín, calle 7</p>
                </Bubble></A>
                <A at={1.6} fx="up"><Bubble out>{locale === "es" ? "¡Confirmado! Llega en 35 min 🍕" : "Confirmed! Arriving in 35 min 🍕"}</Bubble></A>
              </div>
            </div>
          </Phone>
            <A at={2.4} fx="pop" className="absolute left-[385px] top-[400px]"><Tag className="relative w-[200px]" tone="green">{locale === "es" ? "Venta cerrada sin una sola llamada" : "Sale closed without a single call"}</Tag></A>
          </>
        );
      },
    },
  ],
};

/* ───────────────────────── 2 · AI agents ───────────────────────── */

const ai: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · Así trabajan hoy Tint·IA (TINTO), Caudil·IA y Campe-IA.", en: "Demo with example data · How Tint·IA (TINTO), Caudil·IA and Campe-IA work today." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "02:47. Un cliente escribe. Nadie contesta.", en: "2:47 am. A customer writes. Nobody answers." },
      sub: { es: "A la mañana ya reservó en otro lado.", en: "By morning they've booked somewhere else." },
      tone: "warm",
      dur: 5,
      Visual: function V({ locale }) {
        return (
          <>
          <Phone dark className="left-[165px] top-[30px]">
            <div className="h-full bg-[linear-gradient(180deg,#0c1a2b,#05080d)] px-5 pt-16 text-center">
              <p className="text-[64px] font-light tracking-tight">02:47</p>
              <p className="text-[14px] text-white/60">{locale === "es" ? "sábado" : "Saturday"}</p>
              <A at={0.8} fx="down" className="mt-8 rounded-2xl bg-white/15 p-3.5 text-left backdrop-blur">
                <p className="text-[12px] text-white/60">WhatsApp · {locale === "es" ? "ahora" : "now"}</p>
                <p className="mt-1 text-[15px] font-semibold">{locale === "es" ? "¿Tienen mesa para 2 mañana a la noche?" : "Any table for 2 tomorrow night?"}</p>
              </A>
              <A at={2.2} fx="fade" className="mt-5 text-[14px] text-white/50">{locale === "es" ? "Sin respuesta…" : "No reply…"}</A>
            </div>
          </Phone>
            <A at={3} fx="pop" className="absolute left-[20px] top-[430px]"><Tag className="relative font-mono" tone="red"><Count to={6} at={3} dur={1.5} format={(n) => `${Math.round(n)} h`} /> {locale === "es" ? "esperando" : "waiting"}</Tag></A>
          </>
        );
      },
    },
    {
      chapter: { es: "Responde en 2 s", en: "Replies in 2 s" },
      eyebrow: { es: "Tint·IA · agente de IA", en: "Tint·IA · AI agent" },
      title: { es: "Tu agente de IA responde en 2 segundos. A cualquier hora.", en: "Your AI agent answers in 2 seconds. Any hour." },
      dur: 5.5,
      Visual: function V({ locale }) {
        return (
          <>
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-[#f4ece4]">
              <ChatHead name="Tint·IA" sub={locale === "es" ? "sommelier virtual · en línea" : "virtual sommelier · online"} color="#540c30" avatar="T" />
              <div className="space-y-2.5 p-3.5">
                <A at={0.2}><Bubble out>{locale === "es" ? "¿Tienen mesa para 2 mañana a la noche?" : "Any table for 2 tomorrow night?"}</Bubble></A>
                <Typing at={0.9} until={2.2} />
                <A at={2.2}><Bubble>{locale === "es" ? "¡Hola! 🍷 Sí: tengo 20:00 o 21:30 en M40. ¿Cuál prefieres?" : "Hi! 🍷 Yes: 8:00 pm or 9:30 pm at M40. Which one?"}</Bubble></A>
                <A at={3.4} fx="up" className="flex gap-2">
                  {["20:00", "21:30"].map((h, i) => <span key={h} className={cn("rounded-full border px-4 py-2 text-[14px] font-semibold", i === 1 ? "border-[#540c30] bg-[#540c30] text-white" : "border-[#540c30]/30 text-[#540c30]")}>{h}</span>)}
                </A>
              </div>
            </div>
          </Phone>
            <A at={2.3} fx="pop" className="absolute left-[445px] top-[160px]"><Tag className="relative font-mono" tone="green">⚡ 2 s</Tag></A>
          </>
        );
      },
    },
    {
      chapter: { es: "Recomienda y reserva", en: "Recommends and books" },
      eyebrow: { es: "Tint·IA · venta", en: "Tint·IA · selling" },
      title: { es: "Recomienda, vende y reserva como tu mejor mesero.", en: "Recommends, sells and books like your best waiter." },
      dur: 6,
      Visual: function V({ locale }) {
        return (
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-[#f4ece4]">
              <ChatHead name="Tint·IA" sub={locale === "es" ? "en línea" : "online"} color="#540c30" avatar="T" />
              <div className="space-y-2.5 p-3.5">
                <A at={0.2}><Bubble out>{locale === "es" ? "21:30. ¿Qué vino va con bife de chorizo?" : "9:30. Which wine goes with a sirloin?"}</Bubble></A>
                <Typing at={0.8} until={1.8} />
                <A at={1.8}><Bubble>{locale === "es" ? "Un Malbec de altura de Mendoza 🍷 ¿Te lo dejo reservado en la mesa?" : "A high-altitude Malbec from Mendoza 🍷 Shall I have it waiting at your table?"}</Bubble></A>
                <A at={3}><Bubble out>{locale === "es" ? "¡Dale!" : "Yes please!"}</Bubble></A>
                <A at={3.8} fx="pop">
                  <div className="rounded-2xl border-2 border-[#19e36b] bg-white p-3.5">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-[#067a37]">✓ {locale === "es" ? "Reserva confirmada" : "Booking confirmed"}</p>
                    <p className="mt-1 text-[15px] font-bold">{locale === "es" ? "Mesa para 2 · Dom 21:30" : "Table for 2 · Sun 9:30 pm"}</p>
                    <p className="text-[13px] text-[#667]">+ Malbec · TINTO M40</p>
                  </div>
                </A>
              </div>
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "Despiertas con las reservas hechas.", en: "You wake up to bookings already made." },
      sub: { es: "Y si algo es complicado, la IA se lo pasa a tu equipo con el resumen.", en: "And if it's tricky, the AI hands it to your team with a summary." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const rows = [
          ["02:47", locale === "es" ? "Mesa 2 · Dom 21:30 · + Malbec" : "Table 2 · Sun 9:30 · + Malbec"],
          ["03:15", locale === "es" ? "Cumpleaños · 8 personas" : "Birthday · 8 people"],
          ["05:02", locale === "es" ? "Ambiente privado · consulta" : "Private room · enquiry"],
          ["06:40", locale === "es" ? "Mesa 4 · Lun 13:00" : "Table 4 · Mon 1:00 pm"],
        ];
        return (
          <div className="absolute left-[40px] top-[60px] w-[520px] rounded-3xl bg-white p-6 text-[#0a0f0c] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8)]">
            <div className="flex items-center justify-between">
              <p className="text-[20px] font-bold">{locale === "es" ? "Mientras dormías" : "While you slept"}</p>
              <span className="rounded-full bg-[#dcfce8] px-3 py-1 font-mono text-[14px] font-bold text-[#067a37]"><Count to={rows.length} at={0.3} dur={2.4} /> {locale === "es" ? "nuevas" : "new"}</span>
            </div>
            <div className="mt-5 grid gap-2.5">
              {rows.map(([h, x], i) => (
                <A key={h} at={0.4 + i * 0.6} fx="left" className="flex items-center gap-4 rounded-2xl bg-[#f5f8f6] px-4 py-3">
                  <span className="font-mono text-[14px] text-[#5c6862]">{h}</span>
                  <span className="flex-1 text-[15px] font-semibold">{x}</span>
                  <span className={cn("rounded-full px-2.5 py-1 text-[12px] font-bold", i === 2 ? "bg-[#fff3cd] text-[#8a5a00]" : "bg-[#19e36b] text-[#0a0f0c]")}>{i === 2 ? (locale === "es" ? "Para el equipo" : "To the team") : "✓ IA"}</span>
                </A>
              ))}
            </div>
          </div>
        );
      },
    },
  ],
};

/* ───────────────────────── 3 · Automation ───────────────────────── */

const automation: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · Así cierra el día RestoBar OS, nuestro sistema para restaurantes.", en: "Demo with example data · How RestoBar OS, our restaurant system, closes the day." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "Medianoche. Todavía cuadrando la caja a mano.", en: "Midnight. Still balancing the register by hand." },
      sub: { es: "Y mañana, otra vez. Y pasado también.", en: "And again tomorrow. And the day after." },
      tone: "warm",
      dur: 5,
      Visual: function V({ locale }) {
        const rows = [["Efectivo", "4.230", false], ["QR", "3.980", false], ["Tarjeta", "1.120", false], [locale === "es" ? "Diferencia" : "Difference", "−120 ?", true]] as const;
        return (
          <>
            <div className="absolute left-[30px] top-[90px] w-[440px] rotate-[-2deg] rounded-xl bg-[#fffdf6] p-6 font-mono text-[#0a0f0c] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8)]">
              <p className="border-b-2 border-dashed border-[#cfc6b0] pb-3 text-[18px] font-bold">{locale === "es" ? "Cierre de caja" : "Register close"}</p>
              {rows.map(([a, b, bad], i) => (
                <A key={a} at={0.3 + i * 0.5} fx="fade" className={cn("flex justify-between py-2 text-[18px]", bad && "mt-2 border-t-2 border-dashed border-[#ccc] pt-3 font-bold text-[#b42318]")}><span>{a}</span><span>{b}</span></A>
              ))}
            </div>
            <A at={2.4} fx="pop" className="absolute right-[20px] top-[60px]"><Tag className="relative font-mono text-[30px]" tone="dark">23:58</Tag></A>
            <A at={3} fx="pop" className="absolute left-[200px] top-[440px]"><Tag className="relative" tone="red">{locale === "es" ? "2 horas, todas las noches" : "2 hours, every night"}</Tag></A>
          </>
        );
      },
    },
    {
      chapter: { es: "Lo conectamos", en: "We connect it" },
      eyebrow: { es: "RestoBar OS · automatización", en: "RestoBar OS · automation" },
      title: { es: "Conectamos tus pedidos, tu caja y tu WhatsApp.", en: "We connect your orders, your register and your WhatsApp." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const t = useT();
        const nodes = [
          { x: 40, y: 80, l: locale === "es" ? "Pedidos" : "Orders", i: "🧾" },
          { x: 330, y: 80, l: locale === "es" ? "Cocina" : "Kitchen", i: "🔥" },
          { x: 330, y: 330, l: locale === "es" ? "Caja" : "Register", i: "💳" },
          { x: 40, y: 330, l: "WhatsApp", i: "💬" },
        ];
        return (
          <>
            <svg className="absolute inset-0" viewBox="0 0 600 600" fill="none">
              {[[0, 1], [1, 2], [2, 3]].map(([a, b], i) => {
                const p = Math.min(1, Math.max(0, (t - 0.6 - i * 0.7) / 0.7));
                const A1 = nodes[a], B = nodes[b];
                return <line key={i} x1={A1.x + 115} y1={A1.y + 70} x2={B.x + 115} y2={B.y + 70} stroke="#19e36b" strokeWidth="4" strokeDasharray="400" strokeDashoffset={400 - 400 * p} strokeLinecap="round" />;
              })}
            </svg>
            {nodes.map((n, i) => (
              <A key={n.l} at={0.2 + i * 0.7} fx="pop" className="absolute w-[230px] rounded-3xl bg-[#0b130e] p-5 ring-1 ring-white/10" style={{ left: n.x, top: n.y }}>
                <span className="text-[34px]">{n.i}</span>
                <p className="mt-2 text-[20px] font-bold">{n.l}</p>
                <p className="mt-1 font-mono text-[12px] text-[#19e36b]">● {locale === "es" ? "sincronizado" : "synced"}</p>
              </A>
            ))}
          </>
        );
      },
    },
    {
      chapter: { es: "Se hace solo", en: "It runs itself" },
      eyebrow: { es: "RestoBar OS · cada pedido", en: "RestoBar OS · every order" },
      title: { es: "Cada tarea repetida, hecha sola.", en: "Every repeated task, done by itself." },
      sub: { es: "Tu equipo atiende clientes, no planillas.", en: "Your team serves customers, not spreadsheets." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const tasks = locale === "es"
          ? ["Pedido registrado desde el celular", "Comanda enviada a parrilla y barra", "Anulación con PIN del encargado", "Venta sumada a la caja", "Stock descontado"]
          : ["Order logged from the waiter's phone", "Ticket sent to grill and bar", "Void approved with manager PIN", "Sale added to the register", "Stock deducted"];
        const t = useT();
        return (
          <div className="absolute left-[40px] top-[70px] w-[520px] rounded-3xl bg-white p-6 text-[#0a0f0c] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8)]">
            <p className="text-[20px] font-bold">{locale === "es" ? "Mesa 4 · Pedido #318" : "Table 4 · Order #318"}</p>
            <ul className="mt-4 grid gap-2.5">
              {tasks.map((x, i) => {
                const done = t >= 0.5 + i * 0.75;
                return (
                  <li key={x} className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 text-[16px] transition-colors duration-500", done ? "bg-[#dcfce8]" : "bg-[#f5f8f6] text-[#9aa5a0]")}>
                    <span className={cn("grid size-7 place-items-center rounded-full text-[14px] font-bold transition-all duration-500", done ? "scale-100 bg-[#19e36b] text-[#0a0f0c]" : "scale-75 bg-[#e3e9e5] text-transparent")}>✓</span>
                    {x}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "A las 23:58, el cierre llega a tu WhatsApp.", en: "At 11:58 pm, the close lands in your WhatsApp." },
      sub: { es: "Cuadrado, firmado y sin estar en el local.", en: "Balanced, signed off, and you're not even there." },
      dur: 6,
      Visual: function V({ locale }) {
        return (
          <>
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-[#efe7de]">
              <ChatHead name="RestoBar OS" sub="23:58" avatar="R" />
              <A at={0.4} fx="up" className="m-3.5">
                <Bubble className="max-w-full">
                  <p className="font-bold">📊 {locale === "es" ? "Cierre del sábado" : "Saturday close"}</p>
                  <div className="mt-2 space-y-1">
                    <p className="flex justify-between"><span>{locale === "es" ? "Ventas" : "Sales"}</span><b><Count to={9330} at={0.6} dur={1.6} format={(n) => bs(n, locale)} /></b></p>
                    <p className="flex justify-between"><span>{locale === "es" ? "Mesas" : "Tables"}</span><b><Count to={41} at={0.6} dur={1.6} /></b></p>
                    <p className="flex justify-between"><span>{locale === "es" ? "Anulaciones (con PIN)" : "Voids (with PIN)"}</span><b>2</b></p>
                    <p className="flex justify-between"><span>{locale === "es" ? "Caja" : "Register"}</span><b className="text-[#067a37]">✓ {locale === "es" ? "cuadrada" : "balanced"}</b></p>
                  </div>
                </Bubble>
              </A>
            </div>
          </Phone>
            <A at={2.2} fx="pop" className="absolute left-[385px] top-[400px]"><Tag className="relative w-[200px]" tone="green">{locale === "es" ? "2 horas de vuelta, cada noche" : "2 hours back, every night"}</Tag></A>
          </>
        );
      },
    },
  ],
};

/* ───────────────────────── 4 · Mobile apps ───────────────────────── */

const apps: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · Así funcionan hoy FiruWalk y SCCS Store.", en: "Demo with example data · How FiruWalk and SCCS Store work today." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "Tu cliente tiene 80 apps en el celular. La tuya no está.", en: "Your customer has 80 apps on their phone. Yours isn't one." },
      tone: "warm",
      dur: 5,
      Visual: function V() {
        const colors = ["#25D366", "#E1306C", "#1877F2", "#FF0000", "#000", "#FFFC00", "#0088cc", "#ff6f00", "#7b61ff", "#00a8e8", "#ff4f5a", "#2ecc71", "#9b59b6", "#f1c40f", "#1abc9c"];
        return (
          <Phone dark className="left-[165px] top-[30px]">
            <div className="grid h-full grid-cols-4 content-start gap-4 bg-[linear-gradient(180deg,#22314a,#0c121d)] px-5 pt-16">
              {colors.map((c, i) => <A key={i} at={i * 0.06} fx="pop" className="aspect-square rounded-[14px]" style={{ background: c }} />)}
              <A at={1.6} fx="pop" className="film-blink aspect-square rounded-[14px] border-2 border-dashed border-white/50" />
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "Un toque", en: "One tap" },
      eyebrow: { es: "FiruWalk · app con tu marca", en: "FiruWalk · your branded app" },
      title: { es: "Tu app, instalada en un toque. Sin tiendas de apps.", en: "Your app, installed in one tap. No app store needed." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const t = useT();
        return (
          <Phone dark className="left-[165px] top-[30px]">
            <div className="h-full bg-[linear-gradient(180deg,#22314a,#0c121d)] px-5 pt-16">
              <div className="grid grid-cols-4 gap-4 opacity-60">{Array.from({ length: 8 }, (_, i) => <div key={i} className="aspect-square rounded-[14px] bg-white/20" />)}</div>
              <A at={2.6} fx="pop" className="mt-4 w-[52px]">
                <div className="grid aspect-square place-items-center rounded-[14px] bg-[#ff8a3d] text-[26px]">🐾</div>
                <p className="mt-1 text-center text-[10px]">FiruWalk</p>
              </A>
              <div className={cn("absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5 text-[#0a0f0c] transition-transform duration-700", t > 0.4 && t < 2.4 ? "translate-y-0" : "translate-y-full")}>
                <p className="text-[16px] font-bold">{locale === "es" ? "Agregar FiruWalk a inicio" : "Add FiruWalk to Home Screen"}</p>
                <div className="mt-3 flex items-center gap-3"><span className="grid size-12 place-items-center rounded-xl bg-[#ff8a3d] text-[22px]">🐾</span><p className="text-[14px] text-[#5c6862]">firuwalk.app</p></div>
                <span className={cn("mt-4 block rounded-xl py-3 text-center text-[15px] font-bold transition-colors", t > 1.6 ? "bg-[#19e36b]" : "bg-[#0a0f0c] text-white")}>{locale === "es" ? "Agregar" : "Add"}</span>
              </div>
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "Los trae de vuelta", en: "Brings them back" },
      eyebrow: { es: "FiruWalk · notificaciones", en: "FiruWalk · notifications" },
      title: { es: "Avisos que traen al cliente de vuelta, solos.", en: "Alerts that bring customers back on their own." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const t = useT();
        const k = Math.min(1, Math.max(0, (t - 1.4) / 3.2));
        return (
          <Phone className="left-[165px] top-[30px]">
            <div className="relative h-full bg-[#e9efe9]">
              <svg className="absolute inset-0" viewBox="0 0 250 520" fill="none">
                <path d="M20 470 C 80 380, 40 300, 130 260 S 210 140, 200 60" stroke="#c9d3cc" strokeWidth="14" strokeLinecap="round" />
                <path d="M20 470 C 80 380, 40 300, 130 260 S 210 140, 200 60" stroke="#ff8a3d" strokeWidth="6" strokeLinecap="round" strokeDasharray="560" strokeDashoffset={560 - 560 * k} />
              </svg>
              <A at={0.3} fx="down" className="absolute inset-x-3 top-11 rounded-2xl bg-white/95 p-3 shadow-lg">
                <p className="text-[11px] text-[#5c6862]">FiruWalk · {locale === "es" ? "ahora" : "now"}</p>
                <p className="text-[14px] font-bold">🐾 {locale === "es" ? "Luna salió a pasear con Carlos" : "Luna is out walking with Carlos"}</p>
              </A>
              <A at={4.6} fx="pop" className="absolute inset-x-3 bottom-6 rounded-2xl bg-[#0a0f0c] p-3 text-white">
                <p className="text-[14px] font-bold">✓ {locale === "es" ? "Paseo terminado · 2,1 km" : "Walk finished · 2.1 km"}</p>
                <p className="text-[12px] text-white/60">{locale === "es" ? "¿Reservar el de mañana?" : "Book tomorrow's?"}</p>
              </A>
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "Clientes que vuelven sin que tengas que perseguirlos.", en: "Customers who come back without you chasing them." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const days = locale === "es" ? ["L", "M", "M", "J", "V", "S", "D"] : ["M", "T", "W", "T", "F", "S", "S"];
        const vals = [38, 52, 47, 61, 74, 88, 70];
        return (
          <div className="absolute left-[40px] top-[90px] w-[520px] rounded-3xl bg-white p-6 text-[#0a0f0c] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.8)]">
            <p className="text-[20px] font-bold">{locale === "es" ? "Pedidos desde la app" : "Orders from the app"}</p>
            <p className="text-[14px] text-[#5c6862]">{locale === "es" ? "Esta semana · ejemplo" : "This week · example"}</p>
            <div className="mt-6 flex h-[240px] items-end gap-3">
              {vals.map((v, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <A at={0.3 + i * 0.25} fx="up" className="w-full rounded-t-xl bg-[#19e36b]" style={{ height: v * 2.4 }} />
                  <span className="font-mono text-[13px] text-[#5c6862]">{days[i]}</span>
                </div>
              ))}
            </div>
          </div>
        );
      },
    },
  ],
};

/* ───────────────────────── 5 · Custom systems ───────────────────────── */

const systems: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · Así trabajan hoy SCCS SIS y SCCS Student OS.", en: "Demo with example data · How SCCS SIS and SCCS Student OS work today." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "12 pestañas para registrar un solo atraso.", en: "12 tabs to log a single late arrival." },
      sub: { es: "Y al final nadie lo registra.", en: "So in the end, nobody logs it." },
      tone: "warm",
      dur: 5,
      Visual: function V() {
        return (
          <>
            {Array.from({ length: 7 }, (_, i) => (
              <A key={i} at={i * 0.35} fx="up" className="absolute w-[400px]" style={{ left: 40 + i * 22, top: 60 + i * 52 }}>
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141c18] shadow-2xl">
                  <div className="flex gap-1 border-b border-white/10 px-3 py-2">{Array.from({ length: 9 }, (_, j) => <span key={j} className="h-4 flex-1 rounded bg-white/10" />)}</div>
                  <div className="space-y-2 p-4"><div className="h-3 w-2/3 rounded bg-white/15" /><div className="h-3 w-1/2 rounded bg-white/10" /><div className="h-8 rounded bg-white/5" /></div>
                </div>
              </A>
            ))}
          </>
        );
      },
    },
    {
      chapter: { es: "A tu medida", en: "Built for you" },
      eyebrow: { es: "SCCS Student OS · sistema a medida", en: "SCCS Student OS · custom system" },
      title: { es: "Todo el alumno en una sola pantalla.", en: "The whole student on one screen." },
      dur: 5.5,
      Visual: function V({ locale }) {
        return (
          <Browser url="studentos.sccs.edu.bo" className="left-[10px] top-[80px] w-[580px]">
            <div className="flex h-[360px] bg-[#f4f1ea] text-[#111827]">
              <div className="w-[120px] space-y-3 border-r border-black/10 p-4">{["●", "○", "○", "○"].map((x, i) => <div key={i} className={cn("h-3 rounded", i === 0 ? "bg-[#b91c1c]" : "bg-black/10")} />)}</div>
              <div className="flex-1 p-5">
                <A at={0.3} fx="up" className="flex items-center gap-4">
                  <span className="grid size-14 place-items-center rounded-full bg-[#b91c1c] text-[20px] font-bold text-white">VM</span>
                  <div><p className="text-[20px] font-bold">Valentina M.</p><p className="text-[14px] text-black/50">{locale === "es" ? "8vo B · Tutora: Sra. Ríos" : "8th B · Advisor: Ms. Ríos"}</p></div>
                </A>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[[locale === "es" ? "Asistencia" : "Attendance", "96%"], [locale === "es" ? "Promedio" : "GPA", "3.7"], [locale === "es" ? "Reconoc." : "Praise", "12"]].map(([a, b], i) => (
                    <A key={a} at={0.7 + i * 0.3} fx="up" className="rounded-xl bg-white p-3"><p className="text-[12px] text-black/50">{a}</p><p className="text-[24px] font-bold">{b}</p></A>
                  ))}
                </div>
                <A at={1.8} fx="up" className="mt-3 rounded-xl bg-white p-3 text-[14px]">{locale === "es" ? "Mismos códigos que el SIS · sincronizado" : "Same codes as the SIS · synced"} <span className="text-[#067a37]">●</span></A>
              </div>
            </div>
          </Browser>
        );
      },
    },
    {
      chapter: { es: "Dos toques", en: "Two taps" },
      eyebrow: { es: "SCCS Student OS · registro", en: "SCCS Student OS · logging" },
      title: { es: "Dos toques y queda registrado. Los padres ya lo saben.", en: "Two taps and it's logged. Parents already know." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const t = useT();
        const chips = locale === "es" ? ["Atraso", "Uniforme", "Tarea", "Reconocimiento"] : ["Late", "Uniform", "Homework", "Praise"];
        return (
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-[#f4f1ea] px-4 pt-12 text-[#111827]">
              <p className="text-[18px] font-bold">Valentina M. · 8vo B</p>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {chips.map((c, i) => (
                  <span key={c} className={cn("rounded-2xl px-3 py-4 text-center text-[15px] font-bold transition-all duration-300", i === 0 && t > 0.9 ? "scale-105 bg-[#b91c1c] text-white" : "bg-white")}>{c}</span>
                ))}
              </div>
              <span className={cn("mt-4 block rounded-2xl py-3.5 text-center text-[15px] font-bold transition-colors duration-300", t > 1.8 ? "bg-[#19e36b]" : "bg-[#111827] text-white")}>{t > 1.8 ? "✓ " : ""}{locale === "es" ? "Registrar" : "Log it"}</span>
              <A at={2.4} fx="up" className="mt-4 rounded-2xl bg-white p-3 text-[13px]">
                <p className="font-bold">✓ {locale === "es" ? "Registrado en el SIS" : "Logged in the SIS"}</p>
                <p className="mt-1 text-black/60">📩 {locale === "es" ? "Aviso enviado a los padres" : "Notice sent to parents"}</p>
              </A>
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "Alertas que te dicen el porqué, antes de que sea tarde.", en: "Alerts that tell you why, before it's too late." },
      dur: 6,
      Visual: function V({ locale }) {
        return (
          <div className="absolute left-[40px] top-[110px] w-[520px] space-y-3">
            {[
              { c: "#b91c1c", h: locale === "es" ? "3 atrasos esta semana" : "3 late arrivals this week", s: locale === "es" ? "Valentina M. · lunes, miércoles y jueves" : "Valentina M. · Mon, Wed and Thu", a: locale === "es" ? "Sugerido: hablar con la familia" : "Suggested: talk to the family" },
              { c: "#d97706", h: locale === "es" ? "Bajó 2 notas en Matemática" : "Dropped 2 grades in Math", s: "Tomás R. · 10mo A", a: locale === "es" ? "Sugerido: tutoría" : "Suggested: tutoring" },
            ].map((x, i) => (
              <A key={x.h} at={0.4 + i * 1.1} fx="left" className="rounded-3xl bg-white p-5 text-[#0a0f0c] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]" style={{ borderLeft: `8px solid ${x.c}` }}>
                <p className="text-[19px] font-bold">{x.h}</p>
                <p className="mt-1 text-[14px] text-[#5c6862]">{x.s}</p>
                <p className="mt-3 inline-block rounded-full bg-[#f5f8f6] px-3 py-1 text-[13px] font-semibold">→ {x.a}</p>
              </A>
            ))}
          </div>
        );
      },
    },
  ],
};

/* ───────────────────────── 6 · UX/UI design ───────────────────────── */

const ux: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · El mismo proceso con el que diseñamos RestoBar OS y SCCS Student OS.", en: "Demo with example data · The same process we used to design RestoBar OS and SCCS Student OS." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "Si confunde, no se usa. Y si no se usa, no vende.", en: "If it confuses, nobody uses it. If nobody uses it, it doesn't sell." },
      tone: "warm",
      dur: 5,
      Visual: function V() {
        return (
          <div className="absolute left-[40px] top-[90px] h-[420px] w-[520px] rounded-2xl bg-[#e6e6e6] p-5 text-[#333]">
            <div className="flex gap-2">{Array.from({ length: 8 }, (_, i) => <span key={i} className="h-6 flex-1 rounded bg-[#bbb]" />)}</div>
            <div className="mt-4 grid grid-cols-3 gap-2">{Array.from({ length: 9 }, (_, i) => <span key={i} className="h-16 rounded bg-[#cfcfcf]" />)}</div>
            <div className="mt-4 flex gap-2">{["#999", "#888", "#aaa"].map((c) => <span key={c} className="h-10 flex-1 rounded" style={{ background: c }} />)}</div>
            {[[60, 60], [300, 150], [180, 280], [420, 320]].map(([x, y], i) => (
              <A key={i} at={0.6 + i * 0.5} fx="pop" className="absolute grid size-12 place-items-center rounded-full bg-[#ff5b4d] text-[24px] font-bold text-white" style={{ left: x, top: y }}>?</A>
            ))}
          </div>
        );
      },
    },
    {
      chapter: { es: "Entendemos", en: "We understand" },
      eyebrow: { es: "Paso 1 · estructura", en: "Step 1 · structure" },
      title: { es: "Primero entendemos cómo trabaja tu cliente.", en: "First we learn how your customer actually works." },
      dur: 5.5,
      Visual: function V({ locale }) {
        return (
          <div className="absolute left-[40px] top-[90px] h-[420px] w-[520px] rounded-2xl border-2 border-dashed border-white/25 p-6">
            <A at={0.3} fx="fade" className="h-8 w-2/3 rounded-lg border-2 border-white/40" />
            <A at={0.6} fx="fade" className="mt-3 h-4 w-1/2 rounded border-2 border-white/25" />
            <A at={0.9} fx="fade" className="mt-6 h-12 w-48 rounded-full border-2 border-[#19e36b]" />
            <div className="mt-6 grid grid-cols-3 gap-3">{[1.2, 1.5, 1.8].map((a) => <A key={a} at={a} fx="fade" className="h-28 rounded-xl border-2 border-white/25" />)}</div>
            <A at={2.4} fx="pop" className="absolute -right-6 top-[160px] rounded-xl bg-[#ffd84d] px-3 py-2 text-[14px] font-bold text-[#0a0f0c] shadow-xl">{locale === "es" ? "1 acción principal" : "1 main action"}</A>
          </div>
        );
      },
    },
    {
      chapter: { es: "Diseñamos y probamos", en: "Design and test" },
      eyebrow: { es: "Paso 2 · diseño", en: "Step 2 · design" },
      title: { es: "Diseñamos y lo probamos con personas reales.", en: "We design it and test it with real people." },
      dur: 5.5,
      Visual: function V({ locale }) {
        return (
          <div className="absolute left-[40px] top-[90px] h-[420px] w-[520px] overflow-hidden rounded-2xl bg-white p-6 text-[#0a0f0c]">
            <p className="text-[30px] font-bold leading-tight tracking-tight">{locale === "es" ? "Tu pedido, listo en 2 toques." : "Your order, ready in 2 taps."}</p>
            <p className="mt-2 text-[15px] text-[#5c6862]">{locale === "es" ? "Elige, confirma y listo." : "Pick, confirm, done."}</p>
            <span className="mt-5 inline-block rounded-full bg-[#19e36b] px-6 py-3 text-[16px] font-bold">{locale === "es" ? "Empezar pedido" : "Start order"}</span>
            <div className="mt-6 grid grid-cols-3 gap-3">{["#ffe4d4", "#dcfce8", "#e0e7ff"].map((c) => <div key={c} className="h-24 rounded-xl" style={{ background: c }} />)}</div>
            {[[70, 130], [110, 140], [90, 120], [140, 135], [60, 145]].map(([x, y], i) => (
              <A key={i} at={1 + i * 0.35} fx="pop" className="absolute size-10 rounded-full bg-[radial-gradient(circle,rgb(255_60_60/0.7),transparent_70%)]" style={{ left: x, top: y }} />
            ))}
            <A at={3} fx="pop" className="absolute right-4 top-4 rounded-xl bg-[#0a0f0c] px-3 py-2 font-mono text-[13px] text-white">5/5 {locale === "es" ? "lo encontraron" : "found it"}</A>
          </div>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "Ves y apruebas el diseño antes de pagar el desarrollo.", en: "You see and approve the design before paying for development." },
      dur: 6,
      Visual: function V({ locale }) {
        return (
          <>
            <div className="absolute left-[40px] top-[90px] h-[420px] w-[520px] rounded-2xl bg-white p-6 text-[#0a0f0c] opacity-90">
              <p className="text-[30px] font-bold leading-tight tracking-tight">{locale === "es" ? "Tu pedido, listo en 2 toques." : "Your order, ready in 2 taps."}</p>
              <span className="mt-5 inline-block rounded-full bg-[#19e36b] px-6 py-3 text-[16px] font-bold">{locale === "es" ? "Empezar pedido" : "Start order"}</span>
            </div>
            <A at={0.6} fx="pop" className="absolute left-[170px] top-[230px] rotate-[-8deg] rounded-2xl border-[6px] border-[#19e36b] px-8 py-4 text-[42px] font-black uppercase tracking-wider text-[#19e36b]">
              {locale === "es" ? "Aprobado" : "Approved"}
            </A>
            <A at={1.6} fx="up" className="absolute left-[120px] top-[420px]"><Tag className="relative" tone="light">✓ {locale === "es" ? "Recién ahí pagas el 50% y construimos" : "Only then you pay 50% and we build"}</Tag></A>
          </>
        );
      },
    },
  ],
};

/* ───────────────────────── 7 · AI content ───────────────────────── */

const content: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · Contenido como el que hacemos para Fogo de Chão y Haras La Alhambra.", en: "Demo with example data · Content like we make for Fogo de Chão and Haras La Alhambra." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "Otra semana sin publicar nada.", en: "Another week without posting anything." },
      sub: { es: "No es falta de ganas. Es falta de tiempo.", en: "It's not lack of will. It's lack of time." },
      tone: "warm",
      dur: 5,
      Visual: function V({ locale }) {
        const d = locale === "es" ? ["L", "M", "M", "J", "V", "S", "D"] : ["M", "T", "W", "T", "F", "S", "S"];
        return (
          <div className="absolute left-[40px] top-[120px] grid w-[520px] grid-cols-7 gap-2">
            {d.map((x, i) => <p key={i} className="text-center font-mono text-[14px] text-white/40">{x}</p>)}
            {Array.from({ length: 21 }, (_, i) => (
              <div key={i} className="relative grid aspect-square place-items-center rounded-xl bg-white/[0.05] ring-1 ring-white/10">
                <A at={0.2 + i * 0.1} fx="pop" className="text-[22px] font-bold text-[#ff5b4d]">✕</A>
              </div>
            ))}
          </div>
        );
      },
    },
    {
      chapter: { es: "Le das el tema", en: "Give it a topic" },
      eyebrow: { es: "Contenido con IA", en: "AI content" },
      title: { es: "Le das el tema. La IA arma los borradores.", en: "You give the topic. AI drafts the posts." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const prompt = locale === "es" ? "Promo de rodizio para el Día del Padre" : "Father's Day rodizio promo";
        return (
          <>
            <div className="absolute left-[20px] top-[40px] w-[560px] rounded-2xl bg-white p-4 text-[18px] text-[#0a0f0c]">
              ✦ <Type text={prompt} at={0.2} dur={1.4} />
            </div>
            <div className="absolute left-[20px] top-[140px] grid w-[560px] grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <A key={i} at={1.9 + i * 0.35} fx="up" className="overflow-hidden rounded-2xl bg-white text-[#0a0f0c]">
                  <div className="aspect-square" style={{ background: ["linear-gradient(135deg,#7a2a12,#e3762b)", "linear-gradient(135deg,#1c2b22,#5e8b6d)", "linear-gradient(135deg,#3b1d0f,#b5532a)"][i] }} />
                  <div className="space-y-1.5 p-3"><div className="h-2.5 w-4/5 rounded bg-black/70" /><div className="h-2 w-3/5 rounded bg-black/20" /></div>
                </A>
              ))}
            </div>
            <A at={3.2} fx="pop" className="absolute left-[150px] top-[460px]"><Tag className="relative" tone="green">3 {locale === "es" ? "borradores en segundos" : "drafts in seconds"}</Tag></A>
          </>
        );
      },
    },
    {
      chapter: { es: "Con tu marca", en: "On brand" },
      eyebrow: { es: "Revisión humana", en: "Human review" },
      title: { es: "Con tu marca, tu tono y tus fotos reales.", en: "In your brand, your voice and your real photos." },
      sub: { es: "Una persona del equipo revisa cada pieza.", en: "A person on our team reviews every piece." },
      dur: 5.5,
      Visual: function V({ locale }) {
        const checks = locale === "es" ? ["Colores de la marca", "Logo y tipografía", "Tono: cercano", "Fotos reales del local"] : ["Brand colors", "Logo and typeface", "Voice: friendly", "Real photos of the venue"];
        return (
          <div className="absolute left-[40px] top-[100px] w-[520px] rounded-3xl bg-white p-6 text-[#0a0f0c]">
            <div className="flex gap-2">{["#7a2a12", "#e3762b", "#f6e7d2", "#1c1c1c"].map((c, i) => <A key={c} at={0.2 + i * 0.15} fx="pop" className="size-12 rounded-xl" style={{ background: c }} />)}</div>
            <ul className="mt-5 grid gap-2">
              {checks.map((x, i) => <A key={x} at={0.9 + i * 0.5} fx="left" className="flex items-center gap-3 rounded-xl bg-[#f5f8f6] px-4 py-3 text-[16px] font-semibold"><span className="grid size-6 place-items-center rounded-full bg-[#19e36b] text-[12px]">✓</span>{x}</A>)}
            </ul>
          </div>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "Un mes de contenido, listo y programado.", en: "A month of content, ready and scheduled." },
      dur: 6,
      Visual: function V({ locale }) {
        const d = locale === "es" ? ["L", "M", "M", "J", "V", "S", "D"] : ["M", "T", "W", "T", "F", "S", "S"];
        const cols = ["#e3762b", "#5e8b6d", "#b5532a", "#f2b33d"];
        return (
          <div className="absolute left-[40px] top-[120px] grid w-[520px] grid-cols-7 gap-2">
            {d.map((x, i) => <p key={i} className="text-center font-mono text-[14px] text-white/40">{x}</p>)}
            {Array.from({ length: 21 }, (_, i) => (
              <div key={i} className="relative aspect-square rounded-xl bg-white/[0.05] ring-1 ring-white/10">
                {i % 7 !== 6 && <A at={0.2 + i * 0.1} fx="pop" className="absolute inset-1.5 rounded-lg" style={{ background: cols[i % 4] }} />}
              </div>
            ))}
          </div>
        );
      },
    },
  ],
};

/* ───────────────────────── 8 · Social media ───────────────────────── */

const social: FilmScript = {
  caption: { es: "Demo con datos de ejemplo · Redes que manejamos para marcas y personas como Iker Torrico y Fabrizio Saunero.", en: "Demo with example data · Social we run for brands and people like Iker Torrico and Fabrizio Saunero." },
  scenes: [
    {
      chapter: { es: "El problema", en: "The problem" },
      eyebrow: { es: "Lo que pasa hoy", en: "What happens today" },
      title: { es: "Publicar no es lo mismo que vender.", en: "Posting isn't the same as selling." },
      sub: { es: "Mucho esfuerzo, 3 me gusta, cero mensajes.", en: "Lots of effort, 3 likes, zero messages." },
      tone: "warm",
      dur: 5,
      Visual: function V({ locale }) {
        return (
          <>
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-white px-0 pt-11">
              <div className="flex items-center gap-2 px-3 pb-2"><span className="size-8 rounded-full bg-[#ddd]" /><span className="text-[14px] font-bold">tunegocio</span></div>
              <div className="aspect-square bg-[#d6d6d6]" />
              <div className="p-3 text-[14px]"><p className="font-bold">♡ 3 {locale === "es" ? "me gusta" : "likes"}</p><p className="mt-1 text-[#888]">{locale === "es" ? "Promo del día!!! Escríbenos" : "Today's promo!!! Message us"}</p></div>
            </div>
          </Phone>
            <A at={2} fx="pop" className="absolute left-[15px] top-[440px]"><Tag className="relative font-mono" tone="red">0 {locale === "es" ? "mensajes" : "messages"}</Tag></A>
          </>
        );
      },
    },
    {
      chapter: { es: "Estrategia", en: "Strategy" },
      eyebrow: { es: "Redes sociales", en: "Social media" },
      title: { es: "Una estrategia y un feed que se ve profesional.", en: "A strategy and a feed that looks professional." },
      dur: 5.5,
      Visual: function V() {
        const c = ["#0f2a1d", "#19e36b", "#f3ead8", "#e0a526", "#0f2a1d", "#c94f2c", "#f3ead8", "#0f2a1d", "#19e36b"];
        return (
          <Phone className="left-[165px] top-[30px]">
            <div className="h-full bg-white pt-11">
              <div className="flex items-center gap-3 px-4 pb-3"><span className="size-14 rounded-full bg-[#0f2a1d] ring-2 ring-[#19e36b] ring-offset-2" /><div className="flex gap-4 text-center text-[12px]">{["120", "8,4K", "310"].map((x) => <p key={x}><b className="block text-[15px]">{x}</b></p>)}</div></div>
              <div className="grid grid-cols-3 gap-0.5">{c.map((x, i) => <A key={i} at={0.2 + i * 0.2} fx="scale" className="aspect-square" style={{ background: x }} />)}</div>
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "Engancha", en: "It hooks" },
      eyebrow: { es: "Contenido que engancha", en: "Content that hooks" },
      title: { es: "Reels que la gente mira hasta el final.", en: "Reels people watch to the end." },
      dur: 5.5,
      Visual: function V({ locale }) {
        return (
          <Phone dark className="left-[165px] top-[30px]">
            <div className="relative h-full bg-[linear-gradient(160deg,#c94f2c,#0f2a1d)]">
              <div className="absolute bottom-6 left-4 right-14">
                <p className="text-[14px] font-bold">@tunegocio</p>
                <p className="mt-1 text-[13px] text-white/80">{locale === "es" ? "El secreto de nuestro asado 🔥" : "The secret to our barbecue 🔥"}</p>
              </div>
              <div className="absolute bottom-8 right-3 flex flex-col items-center gap-4 text-[13px] font-bold">
                <p className="text-center">♥<br /><Count to={2400} at={0.4} dur={3.6} format={(n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(Math.round(n)))} /></p>
                <p className="text-center">💬<br /><Count to={186} at={0.6} dur={3.6} /></p>
              </div>
              {[1, 1.8, 2.6].map((a, i) => (
                <A key={a} at={a} fx="up" className="absolute left-3 rounded-full bg-black/40 px-3 py-1.5 text-[12px] backdrop-blur" style={{ top: 120 + i * 46 }}>
                  {[locale === "es" ? "¿Precio? 😍" : "Price? 😍", locale === "es" ? "¿Hacen delivery?" : "Do you deliver?", locale === "es" ? "Quiero reservar" : "I want to book"][i]}
                </A>
              ))}
            </div>
          </Phone>
        );
      },
    },
    {
      chapter: { es: "El resultado", en: "The result" },
      eyebrow: { es: "El resultado", en: "The result" },
      title: { es: "Los mensajes llegan a tu WhatsApp, listos para vender.", en: "The messages land in your WhatsApp, ready to sell." },
      dur: 6,
      Visual: function V({ locale }) {
        const dms = locale === "es" ? ["¿Precio del combo?", "¿Hacen delivery a Urbarí?", "Quiero reservar para 6"] : ["How much is the combo?", "Do you deliver to Urbarí?", "I'd like to book for 6"];
        return (
          <>
            <div className="absolute left-[10px] top-[110px] w-[250px] space-y-2.5">
              {dms.map((x, i) => <A key={x} at={0.3 + i * 0.5} fx="right" className="rounded-2xl bg-[linear-gradient(90deg,#833ab4,#e1306c)] px-4 py-3 text-[14px] font-semibold">{x}</A>)}
            </div>
            <A at={1.9} fx="fade" className="absolute left-[275px] top-[215px] text-[44px] text-[#19e36b]">→</A>
            <Phone className="left-[330px] top-[30px] scale-[0.92]">
              <div className="h-full bg-[#efe7de]">
                <ChatHead name={locale === "es" ? "Leads de Instagram" : "Instagram leads"} sub="WhatsApp Business" avatar="✓" />
                <div className="space-y-2 p-3">{dms.map((x, i) => <A key={x} at={2.2 + i * 0.4} fx="up"><Bubble>{x}</Bubble></A>)}</div>
              </div>
            </Phone>
          </>
        );
      },
    },
  ],
};

export const serviceFilms: Record<Service["key"], FilmScript> = { web, ai, automation, apps, systems, ux, content, social };

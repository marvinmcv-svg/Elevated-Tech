import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import { projects } from "@/content/portfolio";
import { cn } from "@/lib/ui";
import { Burst, Glyph, type IconName } from "@/components/motion/Shapes";

/**
 * The motion graphics around El Camba: each hero slide has its own set of pieces (client sites, chats,
 * tickets, little logos). `back` pieces sit behind the mascot, `front` ones overlap it. Positions are
 * percentages of the square stage and type is sized in cqw, so the picture is the same at every width.
 */

const T = {
  es: { order: "Pedido nuevo", orderB: "Combo familiar, para hoy", built: "proyectos", ask: "¿Tienen mesa para 4?", yes: "Sí, a las 20:30. ¿Te la reservo?", pt: "Vocês abrem hoje?", en: "Do you deliver?", secs: "responde en", fee: "de comisión", paid: "Pago recibido", paidB: "Directo a tu cuenta", report: "Reporte de Mateo", rows: ["Notas", "Asistencia", "Apoyo"], alert: "Aviso a la familia", alertB: "Enviado", table: "Mesa 12", items: ["2× Hamburguesa", "1× Papas grandes", "3× Limonada"], ready: "¡Listo!", close: "Cierre del día", closeB: "En tu WhatsApp" },
  en: { order: "New order", orderB: "Family combo, for today", built: "projects", ask: "Got a table for 4?", yes: "Yes, at 8:30. Shall I book it?", pt: "Vocês abrem hoje?", en: "¿Hacen delivery?", secs: "replies in", fee: "commission", paid: "Payment received", paidB: "Straight to your account", report: "Mateo's report", rows: ["Grades", "Attendance", "Support"], alert: "Family notified", alertB: "Sent", table: "Table 12", items: ["2× Burger", "1× Large fries", "3× Lemonade"], ready: "Ready!", close: "Today's close", closeB: "On your WhatsApp" },
} as const;

/** x, y, w in % of the stage; r = tilt; z = parallax depth; i = order of arrival. */
type At = { x: number; y: number; w: number; r?: number; z?: number; i?: number; f?: number };
const Piece = ({ x, y, w, r = 0, z = 10, i = 0, f = 5, children }: At & { children: React.ReactNode }) => (
  <div className="hp absolute" style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, "--i": i, "--z": z, "--f": `${f}s` } as React.CSSProperties}>
    <div style={{ rotate: `${r}deg` }}>
      <div className="mg-float">{children}</div>
    </div>
  </div>
);

const shadow = "shadow-[0_2.500cqw_5cqw_-1.500cqw_rgb(7_16_11/0.45)]";
const Tile = ({ name, bg, fg = "#fff" }: { name: IconName; bg: string; fg?: string }) => (
  <div className={cn("grid aspect-square place-items-center rounded-[28%]", shadow)} style={{ background: bg, color: fg }}>
    <Glyph name={name} className="w-[58%]" />
  </div>
);
const Site = ({ k, priority }: { k: string; priority?: boolean }) => (
  <div className={cn("overflow-hidden rounded-[1.8cqw] bg-white", shadow)}>
    <div className="flex h-[3cqw] items-center gap-[0.7cqw] px-[1.4cqw]">
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="size-[1cqw] rounded-full" style={{ background: c }} />)}
    </div>
    <div className="relative aspect-[16/10]"><Image src={`/projects/${k}.webp`} alt="" fill priority={priority} sizes="(min-width: 1024px) 24rem, 60vw" className="object-cover object-top" /></div>
  </div>
);
const Phone = ({ k }: { k: string }) => (
  <div className={cn("rounded-[3cqw] bg-ink p-[0.8cqw]", shadow)}>
    <div className="relative aspect-[390/800] overflow-hidden rounded-[2.300cqw]"><Image src={`/projects/${k}-m.webp`} alt="" fill sizes="180px" className="object-cover object-top" /></div>
  </div>
);
const Note = ({ name, bg, fg, a, b }: { name: IconName; bg: string; fg?: string; a: string; b: string }) => (
  <div className={cn("flex items-center gap-[1.800cqw] rounded-[2.600cqw] bg-white p-[1.600cqw] pr-[3cqw] text-ink", shadow)}>
    <span className="grid size-[7.500cqw] shrink-0 place-items-center rounded-[2.200cqw]" style={{ background: bg, color: fg ?? "#fff" }}><Glyph name={name} className="w-[60%]" /></span>
    <span className="min-w-0 whitespace-nowrap leading-tight">
      <span className="block text-[2.900cqw] font-semibold tracking-tight">{a}</span>
      <span className="block text-[2.300cqw] text-ink-soft">{b}</span>
    </span>
  </div>
);
const Bubble = ({ children, me, bg = "#fff", fg = "#07100b" }: { children: React.ReactNode; me?: boolean; bg?: string; fg?: string }) => (
  <p className={cn("w-fit whitespace-nowrap rounded-[2.800cqw] px-[3cqw] py-[2cqw] text-[3cqw] font-medium leading-tight tracking-tight", me ? "rounded-br-[0.6cqw]" : "rounded-bl-[0.6cqw]", shadow)} style={{ background: bg, color: fg }}>{children}</p>
);
const Seal = ({ color, fg = "#07100b", top, big, bottom }: { color: string; fg?: string; top?: string; big: string; bottom?: string }) => (
  <Burst color={color}>
    <span className="font-semibold leading-[0.95] tracking-tight" style={{ color: fg }}>
      {top && <span className="block text-[2.200cqw]">{top}</span>}
      <span className="block text-[6.500cqw] tracking-[-0.05em]">{big}</span>
      {bottom && <span className="block text-[2.200cqw]">{bottom}</span>}
    </span>
  </Burst>
);
const Coin = () => (
  <div className={cn("grid aspect-square place-items-center rounded-full bg-[#ffd21f] text-[5cqw] font-bold text-[#a86f00] ring-[0.9cqw] ring-inset ring-[#f0ae00]", shadow)}>$</div>
);

export function HeroArt({ locale, active, layer, className }: { locale: Locale; active: number; layer: "back" | "front"; className?: string }) {
  const t = T[locale];
  const n = projects.length;
  const back = [
    <>
      <Piece x={-4} y={12} w={47} r={-9} z={-12} i={0} f={6}><Site k="pollos-kiky" priority /></Piece>
      <Piece x={76} y={20} w={23} r={9} z={-16} i={1} f={7}><Phone k="bubble-tea-house" /></Piece>
      <Piece x={2} y={62} w={34} r={6} z={-8} i={2} f={5.5}><Site k="flow" /></Piece>
    </>,
    <>
      <Piece x={0} y={8} w={30} r={-8} z={-14} i={0} f={6}>
        <div className={cn("grid aspect-square place-items-center rounded-full bg-[#5b3df5] text-white ring-[1.400cqw] ring-inset ring-white/25", shadow)}><span className="text-[8.500cqw] font-semibold tracking-[-0.06em] tabular-nums">3:07</span></div>
      </Piece>
      <Piece x={74} y={52} w={24} r={8} z={-10} i={2} f={7}><Phone k="aviator" /></Piece>
    </>,
    <>
      <Piece x={-5} y={10} w={48} r={-7} z={-12} i={0} f={6}><Site k="burger-match" /></Piece>
      <Piece x={64} y={16} w={39} r={8} z={-16} i={1} f={7}><Site k="bubble-tea-house" /></Piece>
      <Piece x={78} y={50} w={21} r={-6} z={-8} i={2} f={5.5}><Phone k="papu-smash" /></Piece>
    </>,
    <>
      <Piece x={-3} y={12} w={37} r={-8} z={-12} i={0} f={6}>
        <div className={cn("rounded-[2.400cqw] bg-white p-[3cqw] text-ink", shadow)}>
          <p className="text-[3cqw] font-semibold tracking-tight">{t.report}</p>
          {t.rows.map((r, i) => (
            <div key={r} className="mt-[2.200cqw]">
              <p className="text-[2.200cqw] text-ink-soft">{r}</p>
              <span className="mt-[0.8cqw] block h-[1.800cqw] overflow-hidden rounded-full bg-mist"><span className="block h-full rounded-full" style={{ width: ["88%", "96%", "72%"][i], background: ["#1557ff", "#19e36b", "#ffd21f"][i] }} /></span>
            </div>
          ))}
        </div>
      </Piece>
      <Piece x={66} y={14} w={38} r={7} z={-16} i={1} f={7}><Site k="sccs-store" /></Piece>
    </>,
    <>
      <Piece x={-2} y={14} w={31} r={-9} z={-12} i={0} f={6}>
        <div className={cn("bg-white px-[3cqw] pb-[5cqw] pt-[3cqw] text-ink [clip-path:polygon(0_0,100%_0,100%_95%,90%_100%,80%_95%,70%_100%,60%_95%,50%_100%,40%_95%,30%_100%,20%_95%,10%_100%,0_95%)]")}>
          <p className="text-[4.200cqw] font-semibold tracking-tight">{t.table}</p>
          {t.items.map((r) => <p key={r} className="mt-[1.600cqw] border-t border-dashed border-ink/20 pt-[1.600cqw] text-[2.500cqw] font-medium">{r}</p>)}
        </div>
      </Piece>
      <Piece x={74} y={18} w={24} r={8} z={-16} i={1} f={7}><Phone k="pollos-kiky" /></Piece>
      <Piece x={0} y={64} w={34} r={6} z={-8} i={2} f={5.500}><Site k="hot-burger" /></Piece>
    </>,
  ];
  const front = [
    <>
      <Piece x={58} y={74} w={42} r={-4} z={26} i={4} f={5}><Note name="wa" bg="#19e36b" fg="#07100b" a={t.order} b={t.orderB} /></Piece>
      <Piece x={70} y={2} w={21} r={10} z={20} i={3} f={6}><Seal color="#ff4f9a" big={String(n)} bottom={t.built} /></Piece>
      <Piece x={35} y={4} w={11} r={-10} z={30} i={5} f={4}><Tile name="cart" bg="#5b3df5" /></Piece>
      <Piece x={36} y={86} w={10} r={12} z={34} i={6} f={4.500}><Coin /></Piece>
      <Piece x={93} y={60} w={9} r={12} z={34} i={7} f={4.500}><Tile name="heart" bg="#d81f30" /></Piece>
    </>,
    <>
      <Piece x={58} y={6} w={40} r={3} z={18} i={3} f={5}><Bubble>{t.ask}</Bubble></Piece>
      <Piece x={62} y={18} w={44} r={-3} z={24} i={5} f={5.500}><Bubble me bg="#5b3df5" fg="#fff">{t.yes}</Bubble></Piece>
      <Piece x={-4} y={48} w={30} r={-5} z={22} i={6} f={6}><Bubble bg="#ffd21f">{t.pt}</Bubble></Piece>
      <Piece x={0} y={61} w={30} r={4} z={16} i={7} f={5}><Bubble bg="#ff4f9a" fg="#07100b">{t.en}</Bubble></Piece>
      <Piece x={6} y={74} w={22} r={-8} z={30} i={4} f={6}><Seal color="#ffd21f" top={t.secs} big="3 s" /></Piece>
      <Piece x={62} y={84} w={11} r={10} z={34} i={8} f={4}><Tile name="wa" bg="#19e36b" fg="#07100b" /></Piece>
      <Piece x={36} y={3} w={10} r={-10} z={30} i={8} f={4.500}><Tile name="globe" bg="#ff7a1a" fg="#07100b" /></Piece>
    </>,
    <>
      <Piece x={-1} y={56} w={24} r={-8} z={28} i={3} f={6}><Seal color="#ffd21f" big="0%" bottom={t.fee} /></Piece>
      <Piece x={52} y={82} w={42} r={-3} z={24} i={4} f={5}><Note name="card" bg="#5b3df5" a={t.paid} b={t.paidB} /></Piece>
      <Piece x={47} y={1} w={11} r={9} z={32} i={5} f={4}><Tile name="cart" bg="#ff4f9a" fg="#07100b" /></Piece>
      <Piece x={24} y={86} w={11} r={-10} z={34} i={6} f={4.500}><Tile name="qr" bg="#07100b" /></Piece>
    </>,
    <>
      <Piece x={0} y={64} w={23} r={-9} z={28} i={3} f={6}><Seal color="#ffd21f" big="A+" /></Piece>
      <Piece x={56} y={78} w={42} r={-3} z={24} i={4} f={5}><Note name="bell" bg="#1557ff" a={t.alert} b={t.alertB} /></Piece>
      <Piece x={38} y={2} w={11} r={-10} z={32} i={5} f={4}><Tile name="pencil" bg="#1557ff" /></Piece>
      <Piece x={84} y={50} w={12} r={10} z={30} i={6} f={4.500}><Tile name="shirt" bg="#d81f30" /></Piece>
      <Piece x={26} y={88} w={10} r={8} z={34} i={7} f={5}><Tile name="cal" bg="#19e36b" fg="#07100b" /></Piece>
    </>,
    <>
      <Piece x={55} y={82} w={42} r={-3} z={24} i={4} f={5}><Note name="wa" bg="#19e36b" fg="#07100b" a={t.close} b={t.closeB} /></Piece>
      <Piece x={62} y={2} w={21} r={10} z={22} i={3} f={6}><Seal color="#ffd21f" big={t.ready} /></Piece>
      <Piece x={32} y={3} w={11} r={-10} z={32} i={5} f={4}><Tile name="burger" bg="#d81f30" /></Piece>
      <Piece x={92} y={66} w={10} r={10} z={32} i={6} f={4.500}><Tile name="fire" bg="#5b3df5" /></Piece>
      <Piece x={35} y={88} w={10} r={8} z={34} i={7} f={5}><Tile name="cup" bg="#ff6aa9" fg="#07100b" /></Piece>
    </>,
  ];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 select-none [container-type:size]", className)}>
      {(layer === "back" ? back : front).map((set, i) => (
        <div key={i} data-active={i === active} className="absolute inset-0">{set}</div>
      ))}
    </div>
  );
}

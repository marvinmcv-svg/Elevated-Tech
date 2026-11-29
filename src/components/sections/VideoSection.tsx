import { existsSync } from "node:fs";
import path from "node:path";
import type { Locale } from "@/lib/i18n";
import { pages } from "@/content/pages";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VoicedVideo } from "@/components/media/VoicedVideo";
import { cn } from "@/lib/ui";

/**
 * A narrated video in its own section: the home promo (`video="promo"`) or a service explainer
 * (`video` = the service key). Files come from videos/make.py: public/media/videos/<video>-<locale>.{mp4,jpg}.
 * Renders nothing while that file is missing.
 */
export function VideoSection({ locale, video, className }: { locale: Locale; video: string; className?: string }) {
  const v = pages[locale].videos;
  const copy = video === "promo" ? v.promo : v.explainer;
  const base = `/media/videos/${video}-${locale}`;
  // Pages are generated at build time: skip the section until the video has been rendered and added.
  if (!existsSync(path.join(process.cwd(), "public", `${base}.mp4`))) return null;
  return (
    <section className={cn("relative isolate overflow-hidden bg-mist py-20 sm:py-28", className)}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent_75%)]" />
      <div aria-hidden="true" className="absolute -left-40 top-10 -z-10 size-[32rem] rounded-full bg-brand/15 blur-[110px]" />
      <div aria-hidden="true" className="absolute -right-40 bottom-0 -z-10 size-[30rem] rounded-full bg-[rgb(45_212_191/0.12)] blur-[110px]" />
      <div className="container-x">
        <SectionHeader eyebrow={copy.eyebrow} title={copy.title} body={copy.body} align="center" />
        <div data-reveal className="mx-auto mt-12 max-w-5xl">
          <VoicedVideo
            id={`video-${video}`}
            src={`${base}.mp4`}
            poster={`${base}.jpg`}
            labels={{ soundOn: v.soundOn, soundOff: v.soundOff, play: v.play, pause: v.pause, label: copy.label }}
          />
        </div>
      </div>
    </section>
  );
}

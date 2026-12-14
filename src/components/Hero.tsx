import Image from "next/image";
import { Calendar, Check, MessageCircle } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";

/**
 * 2. Hero Section
 * Introduces the clinic value proposition with immediate Book & WhatsApp CTAs
 * and an SVG dental illustration placeholder.
 */
export function Hero() {
  const whatsappUrl = getDefaultWhatsAppUrl();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-primary/[0.10] via-secondary/[0.06] to-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Copy Column */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-primary shadow-xs sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            <span>{clinicConfig.hero.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.85rem] lg:leading-[1.15]"
          >
            {clinicConfig.hero.headline}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {clinicConfig.hero.subheading}
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-base"
            >
              <Calendar className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              <span>{clinicConfig.hero.primaryCta}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50/70 px-6 py-3.5 text-sm font-semibold text-emerald-800 transition-colors hover:bg-emerald-100/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base"
            >
              <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
              <span>{clinicConfig.hero.secondaryCta}</span>
            </a>
          </div>

          {/* Quick Reassurance Pills */}
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-sm text-slate-700">
            {clinicConfig.hero.highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Visual Placeholder Column */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-2 shadow-xl shadow-slate-200/60 lg:max-w-none">
            <Image
              src={clinicConfig.hero.image.src}
              alt={clinicConfig.hero.image.alt}
              width={640}
              height={520}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

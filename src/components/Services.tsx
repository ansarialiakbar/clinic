import { Clock } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";
import { Reveal } from "@/components/Reveal";

/**
 * 4. Services Grid
 * Responsive 6-card grid displaying treatments and icons from clinicConfig.
 */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            {clinicConfig.servicesSection.eyebrow}
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {clinicConfig.servicesSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {clinicConfig.servicesSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clinicConfig.services.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 50}>
              <article className="flex h-full flex-col rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.06] via-white to-secondary/[0.07] p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                    <ClinicIcon name={service.icon} className="h-6 w-6" />
                  </div>
                  {service.duration && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-secondary/20 bg-secondary/10 px-2.5 py-1 text-xs font-semibold text-secondary">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {service.duration}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

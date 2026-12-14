import { clinicConfig } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";
import { Reveal } from "@/components/Reveal";

/**
 * 6. Why Choose Us
 * Highlights 4 key patient-first differentiators from clinicConfig.
 */
export function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="border-b border-slate-200/70 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            {clinicConfig.whyChooseUsSection.eyebrow}
          </p>
          <h2
            id="why-choose-us-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {clinicConfig.whyChooseUsSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {clinicConfig.whyChooseUsSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {clinicConfig.whyChooseUs.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 60}>
              <div className="flex h-full flex-col rounded-2xl border border-secondary/20 bg-gradient-to-br from-secondary/[0.08] via-white to-primary/[0.06] p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary/40 hover:shadow-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-white shadow-xs">
                  <ClinicIcon name={item.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900 sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/Reveal";

/**
 * 7. How It Works
 * 3-step appointment & care journey pulled from clinicConfig.
 */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-primary/15 bg-primary/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            {clinicConfig.howItWorksSection.eyebrow}
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {clinicConfig.howItWorksSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {clinicConfig.howItWorksSection.subtitle}
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {clinicConfig.howItWorks.map((item, idx) => (
            <Reveal key={item.step} delayMs={idx * 70}>
              <li className="relative flex h-full flex-col rounded-2xl border border-primary/20 bg-gradient-to-b from-white to-primary/[0.04] p-6 shadow-sm sm:p-7">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white shadow-xs">
                  {item.step}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

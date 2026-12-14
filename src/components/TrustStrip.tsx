import { clinicConfig } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";
import { Reveal } from "@/components/Reveal";

/**
 * 3. Trust Strip
 * Displays 4 clinic credibility stats pulled directly from clinicConfig.
 */
export function TrustStrip() {
  return (
    <section
      aria-label="Clinic highlights"
      className="border-b border-slate-200/80 bg-slate-100 py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {clinicConfig.trustStats.map((stat, idx) => (
            <Reveal key={stat.label} delayMs={idx * 60}>
              <div className="flex items-center gap-3.5 rounded-2xl border border-primary/20 bg-gradient-to-br from-white via-white to-primary/[0.07] p-4 shadow-sm sm:p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
                  <ClinicIcon name={stat.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="truncate text-xs font-medium text-slate-600 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

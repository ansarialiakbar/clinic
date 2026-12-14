import Image from "next/image";
import { Award, CheckCircle2 } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/Reveal";

/**
 * 5. About the Doctor
 * Showcases lead dentist portrait placeholder, qualifications, bio, and credentials.
 */
export function AboutDoctor() {
  return (
    <section
      id="doctor"
      aria-labelledby="doctor-heading"
      className="border-b border-secondary/15 bg-secondary/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Doctor Portrait */}
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-secondary/25 bg-white p-2.5 shadow-lg lg:max-w-none">
            <Image
              src={clinicConfig.doctorImage.src}
              alt={clinicConfig.doctorImage.alt}
              width={480}
              height={540}
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="h-auto w-full rounded-2xl object-cover"
            />
            <div className="mt-3 flex items-center justify-between rounded-xl border border-primary/15 bg-primary/[0.08] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                  {clinicConfig.aboutDoctorSection.experienceBadgeLabel}
                </span>
              </div>
              <span className="text-sm font-bold text-primary">
                {clinicConfig.yearsOfExperience}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Doctor Details */}
        <Reveal delayMs={80} className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            {clinicConfig.aboutDoctorSection.eyebrow}
          </p>
          <h2
            id="doctor-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {clinicConfig.aboutDoctorSection.title}
          </h2>

          <div className="mt-5 rounded-2xl border border-secondary/25 bg-gradient-to-br from-white via-white to-primary/[0.06] p-6 shadow-sm sm:p-7">
            <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
              {clinicConfig.doctorName}
            </h3>
            <p className="mt-1 text-sm font-semibold text-primary">
              {clinicConfig.doctorQualifications}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {clinicConfig.doctorRole}
            </p>

            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {clinicConfig.doctorBio}
            </p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {clinicConfig.doctorHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

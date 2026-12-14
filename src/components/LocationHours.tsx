import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { Reveal } from "@/components/Reveal";

/**
 * 11. Location and Hours
 * Embeds Google Maps iframe from clinicConfig alongside address,
 * opening hours, phone/email, and Get Directions CTA.
 */
export function LocationHours() {
  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-slate-100 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
            {clinicConfig.locationSection.eyebrow}
          </p>
          <h2
            id="location-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl"
          >
            {clinicConfig.locationSection.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {clinicConfig.locationSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Info Card */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-primary/20 bg-gradient-to-br from-white via-white to-primary/[0.07] p-6 shadow-sm sm:p-8">
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                    <h3>{clinicConfig.locationSection.addressHeading}</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {clinicConfig.address}, {clinicConfig.city}, {clinicConfig.state}{" "}
                    {clinicConfig.postalCode}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                    <h3>{clinicConfig.locationSection.hoursHeading}</h3>
                  </div>
                  <dl className="mt-2 space-y-2 text-sm">
                    {clinicConfig.workingHours.map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-col justify-between gap-0.5 border-b border-slate-100 pb-2 last:border-b-0 last:pb-0 sm:flex-row sm:gap-2"
                      >
                        <dt className="font-medium text-slate-700">{row.days}</dt>
                        <dd className="text-slate-600">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {clinicConfig.locationSection.contactHeading}
                  </h3>
                  <div className="mt-2 space-y-2 text-sm">
                    <a
                      href={`tel:${clinicConfig.phone}`}
                      className="flex items-center gap-2 font-medium text-primary hover:underline"
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      <span>{clinicConfig.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${clinicConfig.email}`}
                      className="flex items-center gap-2 text-slate-600 hover:text-primary hover:underline"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{clinicConfig.email}</span>
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={clinicConfig.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>{clinicConfig.ctas.directionsLabel}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Google Maps Embed */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="h-80 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-sm sm:h-96 lg:h-full lg:min-h-[380px]">
              <iframe
                src={clinicConfig.googleMapsEmbedUrl}
                title={clinicConfig.locationSection.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

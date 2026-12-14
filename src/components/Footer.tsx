import { Mail, MapPin, Phone } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { ClinicIcon } from "@/lib/icons";

/**
 * 12. Footer
 * Displays clinic contact info, quick links, social links, copyright, and demo note.
 * Includes extra bottom padding on mobile to clear the sticky mobile CTA bar.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 pb-24 pt-12 text-slate-300 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <p className="text-lg font-bold text-white">
              {clinicConfig.clinicName}
            </p>
            <p className="mt-1 text-xs font-medium text-teal-300">
              {clinicConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {clinicConfig.footer.description}
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-3">
              {clinicConfig.socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-300 transition-colors hover:border-teal-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
                >
                  <ClinicIcon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              {clinicConfig.footer.quickLinksHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {clinicConfig.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#appointment"
                  className="text-slate-400 transition-colors hover:text-white"
                >
                  {clinicConfig.ctas.bookLabel}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              {clinicConfig.footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                  aria-hidden="true"
                />
                <span>
                  {clinicConfig.address}, {clinicConfig.city},{" "}
                  {clinicConfig.state} {clinicConfig.postalCode}
                </span>
              </li>
              <li>
                <a
                  href={`tel:${clinicConfig.phone}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-teal-400"
                    aria-hidden="true"
                  />
                  <span>{clinicConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clinicConfig.email}`}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-teal-400"
                    aria-hidden="true"
                  />
                  <span>{clinicConfig.email}</span>
                </a>
              </li>
              <li className="pt-1 text-xs text-slate-400">
                {clinicConfig.footer.hoursSummary}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {clinicConfig.footer.copyrightText}
          </p>
          <p>{clinicConfig.footer.demoDisclaimer}</p>
        </div>
      </div>
    </footer>
  );
}

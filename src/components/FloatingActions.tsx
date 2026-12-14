import { Calendar, MessageCircle, Phone } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";

/**
 * 13. Floating WhatsApp Button (all screen sizes) + Sticky Mobile Bottom Bar (Call & Book)
 * Positioned so the floating WhatsApp button sits neatly above the mobile bar on small screens.
 */
export function FloatingActions() {
  const whatsappUrl = getDefaultWhatsAppUrl();

  return (
    <>
      {/* Floating WhatsApp Button — all screen sizes */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={clinicConfig.ctas.floatingWhatsappAriaLabel}
        className="fixed bottom-20 right-4 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-emerald-700 text-white shadow-lg shadow-emerald-950/25 transition-transform hover:scale-105 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 md:bottom-6 md:right-6 md:h-14 md:w-14"
      >
        <MessageCircle className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
      </a>

      {/* Sticky Mobile Bottom Bar — mobile viewports only */}
      <div
        role="region"
        aria-label="Quick mobile actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={`tel:${clinicConfig.phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>{clinicConfig.ctas.callLabel}</span>
          </a>

          <a
            href="#appointment"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>{clinicConfig.ctas.bookLabel}</span>
          </a>
        </div>
      </div>
    </>
  );
}

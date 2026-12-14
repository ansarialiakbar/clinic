"use client";

import { useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { getDefaultWhatsAppUrl } from "@/lib/whatsapp";

/**
 * 1. Sticky Header
 * Displays clinic brand, desktop navigation, always-visible Call & WhatsApp CTAs,
 * and an accessible slide-down mobile menu.
 */
export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const whatsappUrl = getDefaultWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo / Clinic Name */}
        <a
          href="#"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label={clinicConfig.clinicName}
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 4C4.8 4 3 5.8 3 8.5C3 12.2 5.2 15.2 6.8 18.6C7.5 20.1 9.2 19.9 9.7 18.2C10.3 16.1 11.1 14.5 12 14.5C12.9 14.5 13.7 16.1 14.3 18.2C14.8 19.9 16.5 20.1 17.2 18.6C18.8 15.2 21 12.2 21 8.5C21 5.8 19.2 4 17 4C15.2 4 13.8 5 12 5C10.2 5 8.8 4 7 4Z" />
            </svg>
          </span>
          <div className="min-w-0">
            <span className="block truncate text-sm font-bold tracking-tight text-slate-900 sm:text-base">
              {clinicConfig.clinicName}
            </span>
            <span className="hidden truncate text-xs text-slate-500 sm:block">
              {clinicConfig.city}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {clinicConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Always-Visible Call & WhatsApp Actions + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <a
            href={`tel:${clinicConfig.phone}`}
            aria-label={`${clinicConfig.ctas.callLabel}: ${clinicConfig.phoneDisplay}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 shadow-xs transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-3.5 sm:text-sm"
          >
            <Phone className="h-3.5 w-3.5 text-primary sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="hidden xs:inline sm:inline">{clinicConfig.ctas.callLabel}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={clinicConfig.ctas.floatingWhatsappAriaLabel}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-2.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:px-3.5 sm:text-sm"
          >
            <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{clinicConfig.ctas.whatsappLabel}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 pb-4 pt-2 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {clinicConfig.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-primary-soft hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#appointment"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full rounded-xl bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                {clinicConfig.ctas.bookLabel}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

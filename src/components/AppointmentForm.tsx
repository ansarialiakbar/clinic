"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, MessageCircle, RotateCcw } from "lucide-react";
import { clinicConfig } from "@/config/clinic";
import { buildAppointmentWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface FormValues {
  name: string;
  phone: string;
  preferredDate: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  preferredDate?: string;
  service?: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  preferredDate: "",
  service: "",
  message: "",
};

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * 10. Appointment Form
 * Validates fields client-side, formats a WhatsApp message,
 * opens wa.me in a new tab, and presents a clear success state.
 */
export function AppointmentForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [minDate, setMinDate] = useState<string>("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const now = new Date();
      const yyyy = now.getFullYear();
      const mm = String(now.getMonth() + 1).padStart(2, "0");
      const dd = String(now.getDate()).padStart(2, "0");
      setMinDate(`${yyyy}-${mm}-${dd}`);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const { validationMessages } = clinicConfig.appointmentSection;

    if (values.name.trim().length < 2) {
      nextErrors.name = validationMessages.nameRequired;
    }

    const cleanedPhone = normalizeIndianPhone(values.phone);
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      nextErrors.phone = validationMessages.phoneInvalid;
    }

    if (!values.preferredDate) {
      nextErrors.preferredDate = validationMessages.dateRequired;
    }

    if (!values.service) {
      nextErrors.service = validationMessages.serviceRequired;
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const whatsappUrl = buildAppointmentWhatsAppUrl({
      name: values.name,
      phone: values.phone,
      preferredDate: values.preferredDate,
      service: values.service,
      message: values.message,
    });

    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedUrl(null);
  };

  const { formLabels, successState } = clinicConfig.appointmentSection;

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="border-b border-secondary/15 bg-secondary/[0.08] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/[0.12] via-white to-secondary/[0.12] p-6 shadow-lg sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Copy Column */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-primary sm:text-sm">
              {clinicConfig.appointmentSection.eyebrow}
            </p>
            <h2
              id="appointment-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {clinicConfig.appointmentSection.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {clinicConfig.appointmentSection.subtitle}
            </p>

            <ul className="mt-6 space-y-3">
              {clinicConfig.appointmentSection.reassurancePoints.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Right Form / Success Card */}
          <Reveal delayMs={80} className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8">
              {submittedUrl ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6 text-center sm:py-8"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {successState.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    {successState.description}
                  </p>

                  <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{successState.reopenButton}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>{successState.resetButton}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {formLabels.name}
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => {
                          setValues({ ...values, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder={formLabels.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {formLabels.phone}
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => {
                          setValues({ ...values, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder={formLabels.phonePlaceholder}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "phone-error" : undefined}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {formLabels.preferredDate}
                      </label>
                      <input
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        min={minDate || undefined}
                        required
                        value={values.preferredDate}
                        onChange={(e) => {
                          setValues({ ...values, preferredDate: e.target.value });
                          if (errors.preferredDate) {
                            setErrors({ ...errors, preferredDate: undefined });
                          }
                        }}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? "date-error" : undefined}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                      {errors.preferredDate && (
                        <p id="date-error" className="mt-1 text-xs font-medium text-red-600">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        {formLabels.service}
                      </label>
                      <select
                        id="booking-service"
                        name="service"
                        required
                        value={values.service}
                        onChange={(e) => {
                          setValues({ ...values, service: e.target.value });
                          if (errors.service) setErrors({ ...errors, service: undefined });
                        }}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? "service-error" : undefined}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="">{formLabels.servicePlaceholder}</option>
                        {clinicConfig.services.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="service-error" className="mt-1 text-xs font-medium text-red-600">
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      {formLabels.message}
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={3}
                      value={values.message}
                      onChange={(e) =>
                        setValues({ ...values, message: e.target.value })
                      }
                      placeholder={formLabels.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:text-base"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    <span>{formLabels.submitButton}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

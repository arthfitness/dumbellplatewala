"use client";

import { useId, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { productCategories } from "@/lib/content/nav";
import { cn } from "@/lib/utils";
import { analytics } from "@/lib/analytics";

type FormState = {
  name: string;
  email: string;
  phone: string;
  product: string;
  message: string;
  /** Honeypot — real users never see or fill this; bots that fill every field will. */
  company: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

function initialState(product = ""): FormState {
  return { name: "", email: "", phone: "", product, message: "", company: "" };
}

function validate(values: FormState): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  if (!values.product) errors.product = "Please select a product.";
  if (!values.message.trim()) errors.message = "Please add a short message.";
  return errors;
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const productParam = productCategories.find((p) => p.slug === searchParams.get("product"))?.label ?? "";

  const [values, setValues] = useState<FormState>(() => initialState(productParam));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const formId = useId();

  const onChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Honeypot tripped — silently drop, no error shown to whatever filled it.
    if (values.company.trim()) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    window.setTimeout(() => {
      analytics.contactFormSubmit();
      setStatus("success");
      setValues(initialState());
    }, 1000);
  };

  const fieldClass = (hasError?: string) =>
    cn(
      "w-full rounded-lg border bg-surface px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted/70 sm:text-sm",
      hasError ? "border-ember-500 focus:border-ember-500" : "border-border focus:border-flame-500",
    );

  const fieldIds = {
    name: `${formId}-name`,
    phone: `${formId}-phone`,
    email: `${formId}-email`,
    product: `${formId}-product`,
    message: `${formId}-message`,
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <span className="section-heading-eyebrow text-xs font-semibold uppercase text-flame-600">
        Get In Touch
      </span>
      <h2 className="mt-2 font-heading text-2xl font-semibold uppercase tracking-tight text-ink">
        Send Us a Message
      </h2>

      <div aria-live="polite" className="sr-only">
        {status === "success" && "Message sent successfully."}
        {status === "submitting" && "Sending your message."}
      </div>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 flex flex-col items-center gap-3 rounded-xl bg-flame-50 py-14 text-center"
          >
            <CheckCircle2 size={40} className="text-flame-600" />
            <p className="font-heading text-lg font-semibold uppercase tracking-wide text-ink">
              Message Sent
            </p>
            <p className="max-w-xs text-sm text-muted">
              Thanks for reaching out. Our team will get back to you shortly.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="mt-2 text-sm font-semibold uppercase tracking-wide text-flame-600 hover:text-flame-700"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            noValidate
            className="mt-8 space-y-5"
          >
            {/* Honeypot field — hidden from sighted and screen-reader users, visible to bots. */}
            <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor={`${formId}-company`}>Company</label>
              <input
                id={`${formId}-company`}
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={onChange("company")}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={fieldIds.name} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Full Name
                </label>
                <input
                  id={fieldIds.name}
                  value={values.name}
                  onChange={onChange("name")}
                  className={fieldClass(errors.name)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? `${fieldIds.name}-error` : undefined}
                />
                {errors.name && (
                  <p id={`${fieldIds.name}-error`} role="alert" className="mt-1.5 text-xs text-ember-500">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor={fieldIds.phone} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Phone
                </label>
                <input
                  id={fieldIds.phone}
                  value={values.phone}
                  onChange={onChange("phone")}
                  className={fieldClass(errors.phone)}
                  placeholder="+91 00000 00000"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `${fieldIds.phone}-error` : undefined}
                />
                {errors.phone && (
                  <p id={`${fieldIds.phone}-error`} role="alert" className="mt-1.5 text-xs text-ember-500">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor={fieldIds.email} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                Email
              </label>
              <input
                id={fieldIds.email}
                type="email"
                value={values.email}
                onChange={onChange("email")}
                className={fieldClass(errors.email)}
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? `${fieldIds.email}-error` : undefined}
              />
              {errors.email && (
                <p id={`${fieldIds.email}-error`} role="alert" className="mt-1.5 text-xs text-ember-500">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={fieldIds.product} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                Select Product
              </label>
              <select
                id={fieldIds.product}
                value={values.product}
                onChange={onChange("product")}
                className={fieldClass(errors.product)}
                aria-invalid={Boolean(errors.product)}
                aria-describedby={errors.product ? `${fieldIds.product}-error` : undefined}
              >
                <option value="">Choose a product category</option>
                {productCategories.map((p) => (
                  <option key={p.slug} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
              {errors.product && (
                <p id={`${fieldIds.product}-error`} role="alert" className="mt-1.5 text-xs text-ember-500">
                  {errors.product}
                </p>
              )}
            </div>

            <div>
              <label htmlFor={fieldIds.message} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                Message
              </label>
              <textarea
                id={fieldIds.message}
                rows={4}
                value={values.message}
                onChange={onChange("message")}
                className={fieldClass(errors.message)}
                placeholder="Tell us about your requirement..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${fieldIds.message}-error` : undefined}
              />
              {errors.message && (
                <p id={`${fieldIds.message}-error`} role="alert" className="mt-1.5 text-xs text-ember-500">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-flame-500 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-flame-600 hover:shadow-lg hover:shadow-flame-500/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

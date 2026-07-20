"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { productCategories } from "@/lib/content/nav";
import { cn } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  phone: string;
  product: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = { name: "", email: "", phone: "", product: "", message: "" };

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
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const onChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    setErrors((err) => ({ ...err, [field]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("success");
      setValues(initialState);
    }, 1000);
  };

  const fieldClass = (hasError?: string) =>
    cn(
      "w-full rounded-lg border bg-surface px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-muted/70 sm:text-sm",
      hasError ? "border-ember-500 focus:border-ember-500" : "border-border focus:border-flame-500",
    );

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <span className="section-heading-eyebrow text-xs font-semibold uppercase text-flame-600">
        Get In Touch
      </span>
      <h2 className="mt-2 font-heading text-2xl font-semibold uppercase tracking-tight text-ink">
        Send Us a Message
      </h2>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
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
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Full Name
                </label>
                <input
                  value={values.name}
                  onChange={onChange("name")}
                  className={fieldClass(errors.name)}
                  placeholder="Your name"
                />
                {errors.name && <p className="mt-1.5 text-xs text-ember-500">{errors.name}</p>}
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                  Phone
                </label>
                <input
                  value={values.phone}
                  onChange={onChange("phone")}
                  className={fieldClass(errors.phone)}
                  placeholder="+91 00000 00000"
                />
                {errors.phone && <p className="mt-1.5 text-xs text-ember-500">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                Email
              </label>
              <input
                type="email"
                value={values.email}
                onChange={onChange("email")}
                className={fieldClass(errors.email)}
                placeholder="you@company.com"
              />
              {errors.email && <p className="mt-1.5 text-xs text-ember-500">{errors.email}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                Select Product
              </label>
              <select value={values.product} onChange={onChange("product")} className={fieldClass(errors.product)}>
                <option value="">Choose a product category</option>
                {productCategories.map((p) => (
                  <option key={p.slug} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
              {errors.product && <p className="mt-1.5 text-xs text-ember-500">{errors.product}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted">
                Message
              </label>
              <textarea
                rows={4}
                value={values.message}
                onChange={onChange("message")}
                className={fieldClass(errors.message)}
                placeholder="Tell us about your requirement..."
              />
              {errors.message && <p className="mt-1.5 text-xs text-ember-500">{errors.message}</p>}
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

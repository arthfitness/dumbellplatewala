import { sendGAEvent } from "@next/third-parties/google";

/**
 * Thin wrapper around @next/third-parties' sendGAEvent so call sites don't
 * need to know the underlying gtag event shape, and so tracking is a no-op
 * (never throws) when GA hasn't loaded — e.g. NEXT_PUBLIC_GA_ID unset, an ad
 * blocker, or the script hasn't finished loading yet.
 */
function track(eventName: string, params: Record<string, string> = {}) {
  try {
    sendGAEvent("event", eventName, params);
  } catch {
    // GA not available — never let analytics break the UI it's attached to.
  }
}

export const analytics = {
  contactFormSubmit: () => track("contact_form_submit"),
  whatsappClick: (context: string) => track("whatsapp_click", { context }),
  phoneClick: (context: string) => track("phone_click", { context }),
  /** Scaffolded for when a catalogue-download CTA exists; no such feature is in this codebase yet. */
  catalogueDownload: () => track("catalogue_download"),
  productPageView: (category: string) => track("product_page_view", { category }),
};

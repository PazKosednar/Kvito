import { useEffect } from "react";

export const APP_TITLE = "Kvito";

/** "Prijava – Kvito"; without a title just "Kvito". */
export const formatTitle = (title?: string | null) => (title ? `${title} – ${APP_TITLE}` : APP_TITLE);

/** Sets the browser tab title while the component is shown (`enabled: false` leaves it to someone else). */
export function useDocumentTitle(title: string | null | undefined, enabled = true) {
  useEffect(() => {
    if (enabled) document.title = formatTitle(title);
  }, [title, enabled]);
}

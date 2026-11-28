/** Opens the Mekou AI panel from anywhere, optionally asking a question right away. */
export const MEKOU_OPEN_EVENT = "mekou:open";

export type MekouOpenDetail = { question?: string };

export function openMekou(question?: string) {
  window.dispatchEvent(
    new CustomEvent<MekouOpenDetail>(MEKOU_OPEN_EVENT, { detail: { question } }),
  );
}

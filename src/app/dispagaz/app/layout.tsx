import type { Metadata } from "next";
import { ToastProvider } from "@/components/app/Toast";
import { MekouChat } from "@/components/mekou/MekouChat";

export const metadata: Metadata = {
  title: { default: "Dispagaz", template: "%s · Dispagaz" },
  description: "Commandez votre GPL simplement, où que vous soyez.",
  // Demo application: kept out of search engines.
  robots: { index: false, follow: false },
};

/**
 * Dispagaz customer web app (demo). Mekou AI is available without its
 * floating button (the mobile bottom navigation sits there): the profile
 * page opens it.
 */
export default function DispagazAppLayout({ children }: LayoutProps<"/dispagaz/app">) {
  return (
    <ToastProvider>
      {children}
      <MekouChat launcher={false} />
    </ToastProvider>
  );
}

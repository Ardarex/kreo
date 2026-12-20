import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CookieConsent } from "@/components/cookie-consent";
import { LocaleProvider } from "@/components/locale-provider";

export const metadata: Metadata = {
  title: "KREO — priestor pre nové príležitosti",
  description: "Platforma, ktorá prepája tvorcov, organizátorov, gastrotrucky a komunity."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sk"><body><LocaleProvider><SiteHeader />{children}<SiteFooter /><CookieConsent /></LocaleProvider></body></html>;
}

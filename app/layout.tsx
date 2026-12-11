import type { Metadata } from "next";
import { LanguageProvider } from "@/components/shared/LanguageProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "TAXI 4 YOU — Private Chauffeur & Transfers in Sri Lanka",
  description:
    "Fixed-rate private cars, vans, airport transfers, and tours across Sri Lanka.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#050811] text-white antialiased" suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
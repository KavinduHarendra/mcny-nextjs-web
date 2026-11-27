import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "@fontsource/playfair-display/600.css";
import "@fontsource/playfair-display/400-italic.css";
import "@fontsource/playfair-display/500-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Medical Concierge NY (MCNY) | Healthcare That Works Around You",
  description:
    "Premium concierge medicine designed around your life — direct provider access, home and office visits, telehealth, and proactive care across NY, NJ, and FL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased selection:bg-[#CDAF4E]/30 selection:text-[#F4F2ED]">
        {children}
      </body>
    </html>
  );
}

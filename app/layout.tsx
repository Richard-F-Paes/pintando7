import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WhatsAppWidget } from "./components/WhatsAppWidget";
import { PageWrapper } from "./components/PageWrapper";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pintando 7 - Aluguel de Brinquedos",
  description: "Aluguel de brinquedos infláveis para festas e eventos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${fredoka.variable} antialiased bg-stone-50`}
      >
        <Navbar />
        <PageWrapper>
          {children}
        </PageWrapper>
        <WhatsAppWidget />
        <Footer />
      </body>
    </html>
  );
}

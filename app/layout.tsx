import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NovaCare Clinic — La nueva experiencia médica digital",
  description:
    "Agenda citas, recibe atención rápida y comunícate fácilmente con nuestros especialistas desde cualquier lugar.",
  keywords: "clínica digital, telemedicina, citas médicas online, Costa Rica, salud",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${poppins.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#1B1B1B] antialiased">{children}</body>
    </html>
  );
}

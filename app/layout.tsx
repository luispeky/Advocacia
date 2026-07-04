import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nome do Escritório | Advocacia",
    template: "%s | Nome do Escritório",
  },
  description:
    "Escritório de advocacia especializado em oferecer soluções jurídicas com ética, estratégia e atendimento personalizado.",

  keywords: [
    "advogado",
    "advocacia",
    "escritório de advocacia",
    "direito civil",
    "direito de família",
    "direito trabalhista",
    "direito empresarial",
    "consultoria jurídica",
  ],

  authors: [{ name: "Nome do Advogado" }],

  creator: "Nome do Escritório",

  applicationName: "Nome do Escritório",

  metadataBase: new URL("https://www.seusite.com.br"),

  openGraph: {
    title: "Nome do Escritório | Advocacia",
    description:
      "Soluções jurídicas com atendimento personalizado, ética e excelência.",
    url: "https://www.seusite.com.br",
    siteName: "Nome do Escritório",
    locale: "pt_BR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nome do Escritório | Advocacia",
    description:
      "Soluções jurídicas com atendimento personalizado e excelência.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-screen bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import "../styles/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE_URL = "https://genz-gremio.vercel.app"; // troque pela URL final após o deploy

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GenZ — Grêmio Estudantil",
    template: "%s | GenZ — Grêmio Estudantil",
  },
  description: "Um espaço para ouvir, informar, representar e construir junto. Plataforma do Grêmio Estudantil GenZ — EEEP Irmã Ana Zélia da Fonseca.",
  openGraph: {
    title: "GenZ — Grêmio Estudantil",
    description: "Um espaço para ouvir, informar, representar e construir junto.",
    url: SITE_URL,
    siteName: "GenZ — Grêmio Estudantil",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GenZ — Grêmio Estudantil",
    description: "Um espaço para ouvir, informar, representar e construir junto.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-lg focus:bg-genz-600 focus:px-4 focus:py-2 focus:text-white">
          Pular para o conteúdo
        </a>
        <Header />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Header from "@/components/header/index";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meu site - Aprendendo Next.js",
  description: "Site completo para aprender Next.js, com rotas, layouts, loading, error e not-found",
  keywords: ["Next.js", "React", "JavaScript", "Web Development"],
  openGraph: {
    title: "Meu site - Aprendendo Next.js",
    description: "Site completo para aprender Next.js, com rotas, layouts, loading, error e not-found",
    url: "https://meusite-nextjs.com",
    siteName: "Meu site - Aprendendo Next.js",
    images: [
      {
        url: "https://meusite-nextjs.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Imagem de pré-visualização do Meu site - Aprendendo Next.js",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />

        {children}
      </body>
    </html>
  );
}

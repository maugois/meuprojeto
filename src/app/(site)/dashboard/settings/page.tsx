import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Painel - Configurações",
  description: "Configurações do painel do site, onde é possível ajustar preferências e personalizar a experiência do usuário.",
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

export default function Settings() {
  return (
    <div>
        <h1>Página settings</h1>

        <p>Essa página contém as configurações do painel do site.</p>
    </div>
  );
}
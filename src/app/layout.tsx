import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kauê Corrêa | Engenheiro de Software & Suporte de TI",
  description: "Portfólio de Kauê Corrêa, Engenheiro de Software e Analista de Suporte de TI. Projetos em React, Next.js, TypeScript e experiência em suporte e infraestrutura.",
  openGraph: {
    title: "Kauê Corrêa | Engenheiro de Software",
    description: "Portfólio profissional de Kauê Corrêa.",
    url: "https://kauecorrea.vercel.app", // Altere quando for publicar
    siteName: "Kauê Corrêa",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={true}
          disableTransitionOnChange
        >
          <ScrollToTop />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

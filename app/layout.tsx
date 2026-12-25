import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { portfolio } from "@/config/portfolio";

// Figtree variable font, self-hosted (from @fontsource-variable/figtree) so
// builds never depend on reaching Google Fonts.
const figtree = localFont({
  src: "./fonts/figtree.woff2",
  variable: "--font-figtree",
  weight: "300 900",
  display: "swap",
});

const description =
  "Alan Wan is a Computer Science & Engineering student at UCLA who builds across software and hardware, from a multiplayer web game and self-playing game AI to autonomous robots, and is currently starting research on AI agent guardrails.";

export const metadata: Metadata = {
  title: `${portfolio.name} | Computer Science & Engineering`,
  description,
  authors: [{ name: portfolio.name, url: portfolio.social.github }],
  openGraph: {
    title: `${portfolio.name} | Computer Science & Engineering`,
    description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${portfolio.name} | Computer Science & Engineering`,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111010" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${figtree.variable}`}>
      <head>
        {/* Runs before first paint — removes dark class if user previously chose light */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('theme')==='light'){document.documentElement.classList.remove('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen bg-white text-black antialiased dark:bg-[#111010] dark:text-white">
        {children}
      </body>
    </html>
  );
}

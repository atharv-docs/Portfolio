import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { TerminalDrawer } from "@/components/terminal/TerminalDrawer";
import { TerminalProvider } from "@/components/terminal/TerminalProvider";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-face",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${portfolio.identity.name} — CS & AI · Builder`,
    template: `%s · ${portfolio.identity.name}`,
  },
  description: portfolio.identity.intro,
  keywords: [
    "Atharv Gupta",
    "Computer Science",
    "Artificial Intelligence",
    "AI/ML",
    "Embedded Systems",
    "Robotics",
    "Newton School of Technology",
    "Portfolio",
  ],
  openGraph: {
    title: `${portfolio.identity.name} — CS & AI · Builder`,
    description: portfolio.identity.tagline,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.identity.name} — CS & AI · Builder`,
    description: portfolio.identity.tagline,
  },
};

const INTRO_PREPAINT_SCRIPT = `(function(){try{var r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;var s=window.sessionStorage.getItem('portfolio_intro_seen')==='1';if(!r&&!s){document.documentElement.dataset.intro='pending';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#0B0B0D] text-[#F4F4F6] antialiased">
        <TerminalProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <TerminalDrawer />
        </TerminalProvider>
      </body>
    </html>
  );
}

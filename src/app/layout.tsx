import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { TerminalDrawer } from "@/components/terminal/TerminalDrawer";
import { TerminalProvider } from "@/components/terminal/TerminalProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { CrtShaderCanvas } from "@/components/webgl/CrtShaderCanvas";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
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
    default: `${portfolio.identity.name} — AI, Engineering & Imagination`,
    template: `%s · ${portfolio.identity.name}`,
  },
  description:
    "Personal portfolio of Atharv Gupta — Computer Science & Artificial Intelligence student building at the intersection of AI, engineering and imagination.",
  openGraph: {
    title: `${portfolio.identity.name} — AI, Engineering & Imagination`,
    description:
      "Experimental retro-futuristic developer portfolio of Atharv Gupta.",
    type: "website",
    locale: "en_US",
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
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#070709] text-[#F5F5F7] antialiased">
        <TerminalProvider>
          <SmoothScrollProvider>
            <CrtShaderCanvas />
            <CustomCursor />
            <Navbar />
            <main className="relative z-10">{children}</main>
            <TerminalDrawer />
          </SmoothScrollProvider>
        </TerminalProvider>
      </body>
    </html>
  );
}

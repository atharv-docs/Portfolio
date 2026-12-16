import type { Metadata, Viewport } from "next";
import { Anton, Archivo_Black, IBM_Plex_Mono, Inter, JetBrains_Mono, Oswald, Silkscreen, Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectNavigationProvider } from "@/components/projects/ProjectNavigation";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { TerminalProvider } from "@/components/terminal/TerminalProvider";
import { CrtRouteWipe } from "@/components/ui/TransitionLink";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display-face",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-face",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-face",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-pixel-face",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-condensed-face",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-oswald-face",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter-face",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains-face",
  display: "swap",
});

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#070709",
};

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
      className={`${archivoBlack.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} ${silkscreen.variable} ${anton.variable} ${oswald.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#070709] text-[#F5F5F7] antialiased">
        <TerminalProvider>
          <SmoothScrollProvider>
            <CrtRouteWipe />
            <Navbar />
            <main className="relative">
              <ProjectNavigationProvider>{children}</ProjectNavigationProvider>
            </main>
          </SmoothScrollProvider>
        </TerminalProvider>
      </body>
    </html>
  );
}

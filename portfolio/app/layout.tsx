import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { Navbar } from "@/components/layout/navbar";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { Preloader } from "@/components/layout/preloader";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { GradientBackground } from "@/components/layout/gradient-background";
import { RouteTransition } from "@/components/layout/route-transition";

export const metadata: Metadata = {
  title: "Aniket Murlidhar Barapatre | Full-Stack Developer",
  description:
    "Full-stack web developer specializing in React, Next.js, Node.js, and building production-grade business applications.",
  keywords: [
    "Full-stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Tailwind CSS",
    "Pune",
  ],
  authors: [
    {
      name: "Aniket Murlidhar Barapatre",
      url: "https://github.com/aniketb2808",
    },
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aniket.dev",
    title: "Aniket Murlidhar Barapatre | Full-Stack Developer",
    description:
      "Full-stack web developer specializing in React, Next.js, Node.js, and building production-grade business applications.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full scroll-smooth"
      suppressHydrationWarning
    >
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#0a0e1a" />
      </head>
      <body className="relative h-full overflow-x-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <LenisProvider>
            {/* Gradient animated background */}
            <GradientBackground />

            {/* Preloader */}
            <Preloader />

            {/* Scroll progress bar */}
            <ScrollProgress />

            {/* Custom cursor */}
            <CustomCursor />

            {/* Navbar */}
            <Navbar />

            {/* Main content */}
            <main className="relative z-10">
              <RouteTransition>{children}</RouteTransition>
            </main>

            {/* Footer placeholder */}
            <footer className="relative z-10 border-t border-electric-400/10 py-8 px-4 text-center text-sm text-gray-500">
              <p>
                © 2026 Aniket Murlidhar Barapatre. All rights reserved.
              </p>
            </footer>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

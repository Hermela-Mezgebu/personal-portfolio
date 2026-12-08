import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollToTop } from "@/components/scroll-to-top";
import { LoadingScreen } from "@/components/loading-screen";

export const metadata: Metadata = {
  title: "Hermela Mezgebu | Full Stack Developer & UI/UX Designer",
  description:
    "Crafting modern web experiences through clean code, thoughtful design, and user-centered solutions. Portfolio of Hermela Mezgebu - Full Stack Developer & UI/UX Designer.",
  keywords: [
    "Full Stack Developer",
    "React Developer",
    "UI UX Designer",
    "Next.js Developer",
    "Portfolio",
    "Hermela Mezgebu",
  ],
  authors: [{ name: "Hermela Mezgebu" }],
  openGraph: {
    title: "Hermela Mezgebu | Full Stack Developer & UI/UX Designer",
    description:
      "Building Digital Experiences That Matter. Portfolio showcasing web development and design projects.",
    type: "website",
    locale: "en_US",
    siteName: "Hermela Mezgebu Portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="relative min-h-screen">
        <ThemeProvider>
          <LoadingScreen />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}

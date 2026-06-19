import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { BackToTop } from "@/components/ui/back-to-top";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { FloatingBackground } from "@/components/ui/floating-background";
import { CinematicScroll } from "@/components/ui/cinematic-scroll";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DHARANEESH | IT Support & System Administrator Portfolio",
  description:
    "Professional portfolio showcasing networking, system administration, cloud security, cybersecurity, AI-based security projects, and Cisco Networking Academy certifications.",
  keywords: [
    "IT Support",
    "System Administrator",
    "Network Administrator",
    "Cybersecurity",
    "Cloud Security",
    "Cisco",
    "Portfolio",
  ],
  authors: [{ name: "DHARANEESH" }],
  openGraph: {
    title: "DHARANEESH | IT Support & System Administrator Portfolio",
    description:
      "Professional portfolio showcasing networking, system administration, cloud security, cybersecurity, AI-based security projects, and Cisco Networking Academy certifications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <CustomCursor />
          <FloatingBackground />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 z-10 relative">
            <CinematicScroll>{children}</CinematicScroll>
          </main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}

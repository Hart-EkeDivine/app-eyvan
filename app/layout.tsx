import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EduBoard",
    template: "%s | EduBoard",
  },
  description:
    "A modern educational dashboard built with Next.js, HeroUI, and Tailwind CSS.",
  keywords: [
    "dashboard",
    "education dashboard",
    "moodle dashboard",
    "nextjs dashboard",
    "heroui dashboard",
    "admin panel",
  ],
  applicationName: "EduBoard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} animated-bg min-h-screen text-foreground antialiased`}>
        <AppProvider>
          <div className="relative min-h-screen">
            {children}
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
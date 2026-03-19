import type { Metadata, Viewport } from "next";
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
    "A premium educational dashboard built with Next.js, HeroUI, Tailwind CSS, and smooth modern interactions.",
  applicationName: "EduBoard",
  keywords: [
    "EduBoard",
    "dashboard",
    "education dashboard",
    "moodle dashboard",
    "nextjs dashboard",
    "heroui dashboard",
    "admin panel",
    "analytics dashboard",
    "inventory dashboard",
    "user management",
  ],
  authors: [{ name: "Divine Hart" }],
  creator: "Divine Hart",
  publisher: "EduBoard",
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1220",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} animated-bg min-h-screen font-sans text-foreground antialiased`}
      >
        <AppProvider>
          <div className="relative isolate min-h-screen overflow-x-hidden">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.10),transparent_22%)]" />
            {children}
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
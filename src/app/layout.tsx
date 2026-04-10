import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Meeto Electric Solution | Powering Smart Electrical Solutions",
  description: "Innovative, reliable, and energy-efficient electrical services for modern businesses and homes. Meeto Electric Solution Private Limited provides top-tier industrial and domestic electrical projects.",
  keywords: ["electrical solutions", "smart electrical systems", "energy efficient", "industrial electrical projects", "Meeto Electric"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans bg-background text-foreground antialiased selection:bg-primary selection:text-background`}
      >
        {children}
      </body>
    </html>
  );
}

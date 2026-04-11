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
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Meeto Electric Solution Pvt. Ltd. | BLDC Appliances & Solar Products",
  description:
    "Meeto Electric Solution Pvt. Ltd. (CIN: U27501PN2026PTC251189) — Your trusted partner for BLDC fans, coolers, mixer grinders, solar air conditioners, solar fans, IoT smart automation, and professional electrical services in Nanded, Maharashtra.",
  keywords: [
    "BLDC fans", "BLDC cooler", "solar air conditioner", "solar fan", "BLDC mixer grinder",
    "solar inverter", "IoT smart home", "electrical installation Nanded",
    "Meeto Electric", "energy efficient appliances India", "smart electrical solutions Maharashtra",
  ],
  openGraph: {
    title: "Meeto Electric Solution Pvt. Ltd. | Smart & Energy-Efficient Solutions",
    description:
      "Powering the future with BLDC appliances, solar products, and intelligent IoT systems. Serving homeowners, commercial and industrial clients across India.",
    siteName: "Meeto Electric Solution",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased`}
        style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}
      >
        {children}
      </body>
    </html>
  );
}

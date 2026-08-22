import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kat Shakti | The kinder way to a body you feel good in",
  description:
    "EFT tapping and supportive movement to help women release shame, calm the nervous system, and build lasting body-love habits. Book a free discovery call with Kat Shakti.",
  keywords: [
    "EFT tapping",
    "body love",
    "self acceptance",
    "Kat Shakti",
    "yoga",
    "weight loss mindset",
  ],
  openGraph: {
    title: "Kat Shakti | The kinder way to a body you feel good in",
    description:
      "Stop fighting your body. EFT + supportive movement for lasting change.",
    url: "https://www.katshakti.com",
    siteName: "Kat Shakti",
    type: "website",
  },
  metadataBase: new URL("https://katshakti.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${fraunces.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

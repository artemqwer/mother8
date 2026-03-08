import type { Metadata } from "next";
import { Montserrat, Caveat } from "next/font/google";
import "./globals.css";

const sans = Montserrat({
  variable: "--font-sans",
  subsets: ["cyrillic", "latin"],
});

const cursive = Caveat({
  variable: "--font-cursive",
  subsets: ["cyrillic", "latin"],
});

export const metadata: Metadata = {
  title: "З 8 Березня, Матусю! 🌸",
  description: "Найкращій мамі у світі",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" suppressHydrationWarning>
      <body className={`${sans.variable} ${cursive.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono, Jomolhari } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jomolhari = Jomolhari({
  variable: "--font-jomolhari",
  weight: "400",
  subsets: ["tibetan"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dzongkha Dictionary",
  description: "A simple dictionary for the Dzongkha language",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${jomolhari.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header >Dzongkha Dictionary (རྫོང་ཁ་དབྱིན་ཚིག་མཛོད།)</header>
        {children}
        <footer>© 2026 Dzongkha Dictionary
        </footer>
      </body>
    </html>
  );
}

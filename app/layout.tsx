import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.masotechgroup.com"),
  title: {
    default: "MASOTECH GROUP",
    template: "%s | MASOTECH GROUP",
  },
  description:
    "Entreprise d’ingénierie, construction, gestion de projets, énergies renouvelables et QHSE.",
  icons: {
    icon: "/masotechgroup.ico",
    shortcut: "/masotechgroup.ico",
    apple: "/masotechgroup.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
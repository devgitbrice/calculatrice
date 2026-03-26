import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calculatrice",
  description: "Calculatrice scientifique",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

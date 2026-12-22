import type { Metadata } from "next";
import type { ReactNode } from "react";
import BottomNav from "./components/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocTranslate",
  description: "I tuoi documenti sanitari, tutti in un unico posto",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <body>
        <main className="page">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}
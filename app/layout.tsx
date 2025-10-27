import "./globals.css";
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { AppStateProvider } from "@/context/app-state";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "PaySure | Trusted B2B Payments + Smart Accounting",
  description:
    "PaySure delivers an end-to-end B2B accounting, payments, and legal escalation platform with AI-powered automation and compliance-ready workflows."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}

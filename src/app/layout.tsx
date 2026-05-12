import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "User Operations", template: "%s | User Operations" },
  description: "Mampu Inovasi Digital – User Operations Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen bg-slate-100">
            <header className="bg-slate-800 px-6 py-4 sticky top-0 z-10 shadow-md">
              <span className="text-xl font-bold text-slate-100 tracking-wide">
                User Operations
              </span>
            </header>
            <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
          </div>
        </Providers>
      </body>
    </html>
  );
}

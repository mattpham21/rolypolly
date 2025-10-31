import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/layout/navigation";
import { Providers } from "@/components/providers/session-provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RolyPolly - Curiosity Crowdsourced",
  description: "A data-driven polling and discussion platform that combines the engagement of Reddit with structured, explorable data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Navigation />
          <main className="pb-20 md:pb-0 md:pt-16">{children}</main>
        </Providers>
      </body>
    </html>
  );
}


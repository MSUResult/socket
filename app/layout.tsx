import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import { ClerkProvider } from "@clerk/nextjs";

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Video Calling",
  description: "Video Calling Application with Basic",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className} antialiased`}>
          <main className="flex flex-col min-h-screen bg-secondary">
            <Navbar />
            <Container>{children}</Container>
          </main>
        </body>
      </html>
    </ClerkProvider>
  );
}

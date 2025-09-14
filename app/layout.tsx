import type { Metadata } from "next";
import { Roboto, Poppins } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";

const geistSans = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "IntegoGuard-Pirate-Proof Your Content",
  description: "Building a secure digital future with IntegoGuard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.className} ${geistMono.className} antialiased scroll-smooth`}
      > <main className="min-h-screen  bg-black text-white">
           <NavBar />
           {children}
      </main>
        
      </body>
    </html>
  );
}

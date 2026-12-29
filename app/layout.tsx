import type { Metadata } from "next";
import Link from "next/link";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/auth";
import AuthButtons from "@/components/auth-buttons";
import { HomeIcon } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Fire Homes - Real Estate Property Listings",
  description: "Created by James Judge to showcase my nextJS skills",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en" 
      className={`${poppins.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <nav className="bg-sky-950 text-white p-5 h-24 flex items-center justify-between">
            <div><Link href="/" className="text-3xl tracking-widest flex gap-2 items-center uppercase">
              <HomeIcon/>
              <span>Fire Homes</span>
            </Link></div>
            <div className="space-x-4 flex gap-6 items-center">
              <Link href="/property-search" className="uppercase tracking-widest hover:text-sky-300">Property Search</Link>
              <AuthButtons />
              
            </div>
          </nav>
          {children}
          <Toaster richColors closeButton/>
        </AuthProvider>
      </body>
    </html>
  );
}

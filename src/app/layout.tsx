import type { Metadata } from "next";
import { Comic_Relief } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { Toaster } from "sonner";
import StoreProvider from "@/providers/store.provider";
import UserAuthProvider from "@/providers/user-auth.provider";

export const metadata: Metadata = {
  title: "NovaSphere Messenger",
  description: "A messaging app.",
};

const comicRelief = Comic_Relief({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-comic-relief",
  display: "swap",
  fallback: ["comic sans ms", "cursive", "sans-serif"],
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={comicRelief.className}>
        <StoreProvider>
          <UserAuthProvider>
            <Header />
            <Toaster richColors />
            {children}
          </UserAuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}

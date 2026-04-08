import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers/providers";
import AuthRedirector from "@/components/providers/auth-redirector";
import { Toaster } from "react-hot-toast";
import { buildRootMetadata } from "@/lib/seo/build-metadata";
import { toasterConfig } from "@/config/toast.config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="">
        <Providers>
          <AuthRedirector />
          {children}
        </Providers>
        <Toaster {...toasterConfig} />
      </body>
    </html>
  );
}

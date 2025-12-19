import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Product Dashboard",
    template: "%s | Product Dashboard",
  },
  description:
    "Product management dashboard with search, pagination, and views",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div
          style={{
            minHeight: "100vh",
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "24px",
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}

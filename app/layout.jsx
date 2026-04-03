import { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata = {
  title: "Financial Dashboard",
  description:
    "Personal wealth management dashboard with transaction tracking and financial insights",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/zorvynfulllogolight.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/zorvynfulllogolight.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/zorvynfulllogolight.png",
        type: "image/svg+xml",
      },
    ],
    apple: "/zorvynfulllogolight.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}

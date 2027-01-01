import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { site } from "@/constants/site";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Web Design, Branding & UI/UX Studio`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: `${site.name} — Web Design, Branding & UI/UX Studio`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Web Design, Branding & UI/UX Studio`,
    description: site.description,
  },
  icons: {
    // Replace with the final Studio8 Creatives mark once delivered.
    icon: "/images/designs7.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistMono.variable} h-full`}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col bg-[#0b0b0c] text-[#f2efe9]">
        {children}
      </body>
    </html>
  );
}

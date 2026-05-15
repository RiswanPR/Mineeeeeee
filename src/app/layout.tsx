import type { Metadata } from "next";

import "./globals.css";

import SmoothScroll from "@/components/providers/smooth-scroll";

import CustomCursor from "@/components/effects/custom-cursor";
import ScrollProgress from "@/components/effects/scroll-progress";
import Spotlight from "@/components/effects/spotlight";

export const metadata: Metadata = {
  title: "RISWAN PR",

  description:
    "Creative Developer building futuristic cinematic digital experiences.",

  keywords: [
    "Riswan",
    "Developer",
    "Portfolio",
    "Next.js",
    "Frontend Developer",
    "Creative Developer",
  ],

  authors: [
    {
      name: "Riswan PR",
    },
  ],

  openGraph: {
    title: "RISWAN PR",

    description:
      "Premium futuristic developer portfolio.",

    url: "https://yourdomain.com",

    siteName: "RISWAN PR",

    images: [
      {
        url: "/preview.png",
        width: 1200,
        height: 630,
      },
    ],

    locale: "en_US",

    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

      <body>

        <ScrollProgress />

        <Spotlight />

        <SmoothScroll>

          <CustomCursor />

          {children}

        </SmoothScroll>

      </body>

    </html>
  );
}
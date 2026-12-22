import type { Metadata } from "next";
import localFont from "next/font/local";
import StyledComponentsRegistry from "@/lib/StyledComponentsRegistry";
import SmoothScroll from "@/lib/SmoothScroll";
import "./globals.css";

const satoshi = localFont({
  src: "../public/fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "Rift",
  title: {
    default: "Rift — Your screen. Your dimension.",
    template: "%s | Rift",
  },
  description:
    "Rift transforms your desktop into a personal digital space, with immersive visuals and tools shaped around you.",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    siteName: "Rift",
    title: "Rift — Your screen. Your dimension.",
    description:
      "Rift transforms your desktop into a personal digital space, with immersive visuals and tools shaped around you.",
    images: ["/logo.png"],
  },
  twitter: {
    card: "summary",
    title: "Rift — Your screen. Your dimension.",
    description:
      "Rift transforms your desktop into a personal digital space, with immersive visuals and tools shaped around you.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${satoshi.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col font-sans" suppressHydrationWarning>
        <StyledComponentsRegistry>
          <SmoothScroll />
          {children}
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

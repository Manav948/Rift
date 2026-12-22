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
  title: "Rift — Your screen. Your dimension.",
  description: "Step into a digital space shaped around you.",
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

import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Outfit } from "next/font/google";
import { motionScript } from "@/components/motion";
import { baseUrl, readyForGoogle, site } from "@/lib/site";
import "./globals.css";
import "./effects.css";
import "./blog.css";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const hanken = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-hanken" });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  applicationName: site.name,
  robots: readyForGoogle
    ? { index: true, follow: true, "max-image-preview": "large" }
    : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0d0f16" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${hanken.variable} antialiased`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {children}
      </body>
    </html>
  );
}

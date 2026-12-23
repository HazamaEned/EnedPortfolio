import type { Metadata } from "next";
import { Libre_Franklin, Young_Serif } from "next/font/google";
import { Contact } from "@/components/layout/contact";
import { Header } from "@/components/layout/header";
import { site } from "@/content/site";
import "./globals.css";

const franklin = Libre_Franklin({ variable: "--font-franklin", subsets: ["latin"] });
const youngSerif = Young_Serif({ variable: "--font-young-serif", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${site.name}, full-stack developer`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}, full-stack developer`,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${franklin.variable} ${youngSerif.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="font-sans text-lg leading-relaxed">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Header />
        <main id="content">{children}</main>
        <Contact />
      </body>
    </html>
  );
}

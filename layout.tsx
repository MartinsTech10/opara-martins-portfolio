import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Opara C. Martins | Websites, Funnels & Automation",
  description:
    "I help coaches, course creators and growing businesses turn digital experiences into a clearer path to more enquiries, clients and sales.",
  openGraph: {
    title: "Opara C. Martins | Websites, Funnels & Automation",
    description:
      "Strategic websites, conversion-focused funnels and intelligent automation.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

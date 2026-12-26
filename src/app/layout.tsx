import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

const description = "Portfolio of Abhishek Kumar, Senior Frontend Engineer working with React.js and Next.js.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Abhishek Kumar | Senior Frontend Engineer",
  description,
  openGraph: { title: "Abhishek Kumar", description, images: ["/images/abhishek.jpg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" className={GeistSans.className} suppressHydrationWarning><body>{children}</body></html>;
}

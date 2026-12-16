import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono, Syne } from "next/font/google";
import { AdminShell } from "@/components/admin/AdminShell";
import "../globals.css";

const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-dm-sans" });
const syne = Syne({ subsets: ["latin", "latin-ext"], display: "swap", variable: "--font-syne" });
const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "Admin | XCLER",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080c",
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${dmSans.variable} ${syne.variable} ${ibmPlexMono.variable}`}>
      <body className="font-body antialiased text-cream bg-richblack">
        <div className="site-atmosphere" aria-hidden="true" />
        <div className="site-grid" aria-hidden="true" />
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}

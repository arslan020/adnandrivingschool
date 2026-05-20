import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Adnan Driving School | DVSA Approved Instructor High Wycombe",
  description:
    "Adnan Driving School in High Wycombe. Fully qualified driving instructor, approved by DVSA. Covering all of Buckinghamshire County including Beaconsfield, Amersham, Chalfont St Peter, Gerrards Cross, Marlow and surrounding areas. Call 07861 704577.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const headingFont = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Medisuite Pharmacy Makindye | Your Trusted Pharmacy in Kampala",
  description:
    "Medisuite Pharmacy Makindye - Your trusted pharmacy at 81 Mobutu Road, Makindye, Kampala. Prescription medicines, baby care, body care products and free delivery in Kampala. Open daily 7AM-10PM.",
  keywords: [
    "pharmacy Kampala",
    "Makindye pharmacy",
    "Medisuite Pharmacy",
    "baby care products Uganda",
    "prescription medicines Kampala",
    "body care products",
    "pharmacy delivery Kampala",
    "Mobutu Road pharmacy",
    "Uganda healthcare",
  ],
  openGraph: {
    title: "Medisuite Pharmacy Makindye | Your Trusted Pharmacy in Kampala",
    description:
      "Quality healthcare products and professional pharmacy services at 81 Mobutu Road, Makindye.",
    type: "website",
    locale: "en_UG",
    siteName: "Medisuite Pharmacy Makindye",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}

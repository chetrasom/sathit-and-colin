import type { Metadata } from "next";
import { 
  Geist, 
  Geist_Mono, 
  Inter, 
  Kantumruy_Pro,
  Noto_Sans_Khmer,
  Moul 
} from "next/font/google";
import localFont from "next/font/local";

import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

// local khmer font
const khmerUnicode = localFont({
  src: "../public/fonts/Khmer_Unicode_F1_Regular.woff2",
  variable: "--font-khmer-unicode-local",
  weight: "400",
  display: "swap",
});

const interKhmerLooped = localFont({
  src: "../public/fonts/InterKhmerLooped_Bold.woff2",
  variable: "--font-inter-khmer-looped",
  weight: "700",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-kantumruy",
});

const notoKhmer = Noto_Sans_Khmer({
  subsets: ["khmer", "latin"],
  variable: "--font-noto-khmer",
});

const heading = Moul({
  subsets: ["khmer", "latin"],
  weight: "400",
  variable: "--font-heading-khmer",
});

const moul = Moul({
  subsets: ["khmer", "latin"],
  weight: "400",
  variable: "--font-moul",
});

// export const metadata: Metadata = {
//   title: "InviteFlow",
//   description: "Digital Invitation templates",
// };

export const metadata: Metadata = {
  metadataBase: new URL("https://dolphin-printing-invitation.vercel.app"),
  title: "Sathit & Colin Engagement Invitation",
  description:
    "សូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ អ្នកឧកញ៉ា ឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីសួស្តីជ័យមង្គលក្នុងពិធីភ្ជាប់ពាក្យរបស់យើងខ្ញុំ",
  keywords: [
    "E-Invitation Cambodia",
    "Cambodia Engagement Invitation",
    "Event Planning Services Phnom Penh",
    "Interactive Invitations Phnom Penh",
    "Digital Event Management Cambodia",
    "Khmer Engagement Planner",
    "Online Engagement Invitations Cambodia",
  ],
  icons: {
    icon: [
      {
        url: "/assets/favicon.webp",
        type: "image/png",
        sizes: "32x32",
      },
    ],
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noimageindex: true,
  },
  openGraph: {
    title: "Sathit & Colin Engagement Invitation",
    description:
      "សូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ អ្នកឧកញ៉ា ឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីសួស្តីជ័យមង្គលក្នុងពិធីភ្ជាប់ពាក្យរបស់យើងខ្ញុំ",
    url: "https://dolphin-printing-invitation.vercel.app/dolphin_printing/168",
    siteName: "Dolphin_Printing",
    images: [
      {
        url: "/assets/thumbnail.webp", // must exist at public/assets/thumbnail1.png
        width: 1200,
        height: 630,
        alt: "Sathit & Colin Engagement Invitation",
      },
    ],
    locale: "km_KH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sathit & Colin Engagement Invitation",
    description:
      "សូមគោរពអញ្ជើញ ឯកឧត្តម លោកជំទាវ អ្នកឧកញ៉ា ឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា អញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស ដើម្បីប្រសិទ្ធពរជ័យ សិរីសួស្តីជ័យមង្គលក្នុងពិធីភ្ជាប់ពាក្យរបស់យើងខ្ញុំ",
    images: ["/assets/thumbnail.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", 
        geistSans.variable, 
        geistMono.variable, 
        kantumruyPro.variable, "font-sans", 
        inter.variable,
        notoKhmer.variable,
        heading.variable,
        khmerUnicode.variable,
        interKhmerLooped.variable,
        moul.variable
      )}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

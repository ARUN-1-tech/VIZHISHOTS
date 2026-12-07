import type { Metadata } from "next";
import { Bebas_Neue, Great_Vibes, Poppins } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  weight: "400",
  variable: "--font-great-vibes",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "VIZHISHOTS PHOTOGRAPHY | Cinematic Wedding & Editorial Studio",
  description:
    "VIZHISHOTS PHOTOGRAPHY — Premium wedding, pre-wedding, portrait, and cinematic film studio. Sample portfolio showcase.",
  keywords: [
    "Vizhishots Photography",
    "Wedding Photography",
    "Cinematic Wedding Films",
    "Pre-Wedding",
    "Portrait Studio",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${greatVibes.variable} ${poppins.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#071D16] text-[#D6F7E8] font-sans overflow-x-hidden selection:bg-[#2E7D5B] selection:text-[#D6F7E8]">
        {children}
      </body>
    </html>
  );
}

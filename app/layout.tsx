import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
});
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const nastaliq = Noto_Nastaliq_Urdu({ variable: "--font-nastaliq", subsets: ["arabic"], weight: ["400", "600"] });

export const metadata: Metadata = {
  title: "Nailtastic | Sir jee, ye dila do",
  description:
    "Jhumkas, churiyan, rings, necklaces, bridal accessories and nails by Nailtastic.pk. Build your Dila-Do list and send the hint.",
};

export const viewport: Viewport = { themeColor: "#211a16" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable} ${nastaliq.variable}`}>
      <body>{children}</body>
    </html>
  );
}

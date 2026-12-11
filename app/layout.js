import { DM_Sans, DM_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Forklift Labs — Let me do the heavy lifting",
  description: "Software, systems and applied intelligence.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-intro="playing"
      className={`${dmSans.variable} ${dmMono.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Decide before first paint whether the intro plays: once per session,
            never for reduced-motion users. Prevents a flash of the cover panel. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("fl-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.setAttribute("data-intro","seen")}catch(e){document.documentElement.setAttribute("data-intro","seen")}})()`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

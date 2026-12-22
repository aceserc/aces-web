import type { Metadata } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { MotionProvider } from "@/components/motion/motion-provider";
import { NextjsTopLoader } from "@/components/ui/nextjs-top-loader";
import { DEVS_CONTACT_LINKS } from "@/constants/contact-links";
import {
  Bricolage_Grotesque,
  Lexend,
  JetBrains_Mono,
} from "next/font/google";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${lexend.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className={`overflow-x-hidden`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>{children}</MotionProvider>
          <NextjsTopLoader />
          <GoogleAnalytics
            gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID as string}
          />
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}

// web metadata for SEO
export const metadata: Metadata = {
  title: "ACES - Association of Computer Engineering Students",
  description:
    "ACES is a Community of Computer Engineering Students established in 2070 B.S with an aim of all round development of students and build a better foundation for their carrier.",
  icons: [
    {
      url: "/logo.png",
    },
  ],
  keywords: [
    "ACES",
    "Association of Computer Engineering Students",
    "Computer Engineering",
    "Engineering",
    "Computer",
    "ACES Nepal",
    "ACES Dharan",
    "ACES Dharan Nepal",
    "ACES IOE",
    "IOE",
    "Institute of Engineering",
    "IOE Purwanchal Campus",
    "Purwanchal Campus",
    "ACES Purwanchal Campus",
    "Computer Engineering Students",
    "Engineering Students",
    "Computer Students",
    "ACES Community",
    "ACES Community Nepal",
    "ACES Community Dharan",
    "ACES Community Dharan Nepal",
    "ACES Community IOE",
    "ACES Community IOE Purwanchal Campus",
    "ACES Community Purwanchal Campus",
  ],

  // developers contact links
  authors: Object.keys(DEVS_CONTACT_LINKS).map((key) => {
    return {
      name: key,
      url: DEVS_CONTACT_LINKS[key as keyof typeof DEVS_CONTACT_LINKS],
    };
  }),
  category: "Engineering",

  // social media preview
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aceserc.org",
    images: "/preview.png",
    countryName: "Nepal",
    title: "ACES - Association of Computer Engineering Students",
    emails: ["aces@ioepc.edu.np"],
    description:
      "ACES is a Community of Computer Engineering Students established in 2070 B.S with an aim of all round development of students and build a better foundation for their carrier.",
  },

  // robots.txt
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "standard",
      "max-snippet": -1,
    },
  },

  metadataBase: new URL("https://aceserc.org"),
};

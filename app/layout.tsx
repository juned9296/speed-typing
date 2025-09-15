import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://typingtest.webxlearner.com/"),
  title: {
    default: "Online Typing Speed Test - Free WPM Test | TypingMaster",
    template: "%s | TypingMaster - Online Typing Speed Test",
  },
  description:
    "Take our free online typing speed test to measure your WPM and accuracy. Professional typing test with real-time feedback, multiple difficulty levels, and detailed analytics. Improve your typing skills today!",
  keywords:
    "online typing speed test, typing test, WPM test, words per minute, typing speed, keyboard test, typing practice, free typing test, typing skills, typing accuracy, online typing test, typing speed checker",
  authors: [{ name: "TypingMaster Team" }],
  creator: "TypingMaster",
  publisher: "TypingMaster",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://typingtest.webxlearner.com/",
    siteName: "TypingMaster - Online Typing Speed Test",
    title: "Online Typing Speed Test - Free WPM Test | TypingMaster",
    description:
      "Take our free online typing speed test to measure your WPM and accuracy. Professional typing test with real-time feedback and detailed analytics.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TypingMaster - Online Typing Speed Test",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Typing Speed Test - Free WPM Test",
    description: "Measure your typing speed and accuracy with our professional online typing test.",
    creator: "@typingmaster",
    images: ["/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://typingtest.webxlearner.com/",
  },
 
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0891b2" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      {/*  { Google AdSense - Replace with your AdSense code }
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXX"
          crossOrigin="anonymous"
        >
        </script>
        */}
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

import type { Metadata } from "next"
import HomePage from "@/components/HomePage"

export const metadata: Metadata = {
  title: "Online Typing Speed Test - Free WPM Test | TypingMaster",
  description:
    "Take our free online typing speed test to measure your WPM (words per minute) and accuracy. Professional typing test with real-time feedback, multiple difficulty levels, and detailed analytics. Perfect for students, professionals, and anyone looking to improve their typing skills.",
  keywords:
    "online typing speed test, typing test, WPM test, words per minute, typing speed, keyboard test, typing practice, free typing test, typing skills, typing accuracy, online typing test, typing speed checker, typing assessment, typing evaluation, typing performance",
  openGraph: {
    title: "Online Typing Speed Test - Free WPM Test | TypingMaster",
    description:
      "Take our free online typing speed test to measure your WPM and accuracy. Professional typing test with real-time feedback and detailed analytics.",
    url: "https://typingtest.webxlearner.com/",
    type: "website",
  },
  alternates: {
    canonical: "https://typingtest.webxlearner.com/",
  },
}

export default function Page() {
  return <HomePage />
}

import type { Metadata } from "next"
import AboutPage from "@/components/AboutPage"

export const metadata: Metadata = {
  title: "About Us - TypingMaster Online Typing Speed Test",
  description:
    "Learn about TypingMaster, the leading online typing speed test platform. Discover our mission to help millions improve their typing skills, meet our expert team, and understand our commitment to providing the best free typing test experience.",
  keywords:
    "about typingmaster, typing test team, online typing speed test company, typing skills education, WPM test creators, typing practice platform",
  openGraph: {
    title: "About TypingMaster - Online Typing Speed Test Platform",
    description:
      "Discover the story behind TypingMaster, the premier online typing speed test platform trusted by millions worldwide.",
    url: "https://typingtest.webxlearner.com/about/",
    type: "website",
  },
  alternates: {
    canonical: "https://typingtest.webxlearner.com/about/",
  },
}

export default function About() {
  return <AboutPage />
}

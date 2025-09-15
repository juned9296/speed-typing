import type { Metadata } from "next"
import TermsPage from "../../components/terms-page"

export const metadata: Metadata = {
  title: "Terms of Service - TypingMaster Online Typing Speed Test",
  description:
    "Read TypingMaster's terms of service and user agreement. Understand the rules, guidelines, and conditions for using our online typing speed test platform responsibly and effectively.",
  keywords:
    "terms of service, user agreement, typing test terms, website terms, user guidelines, service conditions, legal terms",
  openGraph: {
    title: "Terms of Service - TypingMaster Online Typing Speed Test",
    description: "Review the terms and conditions for using TypingMaster's online typing speed test platform.",
    url: "https://typingtest.webxlearner.com/terms/",
    type: "website",
  },
  alternates: {
    canonical: "https://typingtest.webxlearner.com/terms/",
  },
}

export default function Terms() {
  return <TermsPage />
}

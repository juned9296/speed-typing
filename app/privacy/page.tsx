import type { Metadata } from "next"
import PrivacyPage from "../../components/privacy-page"

export const metadata: Metadata = {
  title: "Privacy Policy - TypingMaster Online Typing Speed Test",
  description:
    "Read TypingMaster's comprehensive privacy policy. Learn how we collect, use, and protect your personal information when you use our online typing speed test platform. Your privacy is our priority.",
  keywords:
    "privacy policy, data protection, user privacy, typing test privacy, personal information, data security, GDPR compliance",
  openGraph: {
    title: "Privacy Policy - TypingMaster Online Typing Speed Test",
    description:
      "Learn about TypingMaster's commitment to protecting your privacy and personal information on our typing speed test platform.",
    url: "https://typingtest.webxlearner.com/privacy/",
    type: "website",
  },
  alternates: {
    canonical: "https://typingtest.webxlearner.com/privacy/",
  },
}

export default function Privacy() {
  return <PrivacyPage />
}

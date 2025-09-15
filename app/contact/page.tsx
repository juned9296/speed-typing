import type { Metadata } from "next"
import ContactPage from "@/components/ContactPage"

export const metadata: Metadata = {
  title: "Contact Us - TypingMaster Online Typing Speed Test",
  description:
    "Get in touch with the TypingMaster team. Contact us for support, feedback, partnerships, or any questions about our online typing speed test platform.",
  keywords: "contact typingmaster, typing test support, customer service, feedback, typing speed test help",
  openGraph: {
    title: "Contact TypingMaster - Online Typing Speed Test Support",
    description: "Need help with our typing speed test? Have feedback or questions? Contact the TypingMaster team.",
    url: "https://typingtest.webxlearner.com/contact/",
    type: "website",
  },
  alternates: {
    canonical: "https://typingtest.webxlearner.com/contact/",
  },
}

export default function Contact() {
  return <ContactPage />
}

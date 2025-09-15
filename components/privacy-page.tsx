"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Lock, Eye, Database, UserCheck, Globe, Mail, Calendar } from "lucide-react"
import Link from "next/link"

export default function PrivacyPage() {
  const sections = [
    {
      id: "information-collection",
      title: "Information We Collect",
      icon: Database,
      content: [
        {
          subtitle: "Information You Provide",
          details: [
            "Contact information when you reach out to us (name, email address)",
            "Feedback and messages you send through our contact forms",
            "Account information if you choose to create an account (optional)",
          ],
        },
        {
          subtitle: "Automatically Collected Information",
          details: [
            "Typing test results and performance metrics (WPM, accuracy, time)",
            "Device and browser information for compatibility purposes",
            "Usage patterns to improve our service (anonymized)",
            "IP address for security and analytics purposes",
          ],
        },
        {
          subtitle: "Information We Don't Collect",
          details: [
            "We do not collect personal identification without your consent",
            "We do not track your typing content or what you type",
            "We do not require registration to use our basic typing test",
            "We do not collect sensitive personal information",
          ],
        },
      ],
    },
    {
      id: "information-use",
      title: "How We Use Your Information",
      icon: UserCheck,
      content: [
        {
          subtitle: "Service Provision",
          details: [
            "Provide and maintain our online typing speed test platform",
            "Calculate and display your typing performance metrics",
            "Improve the accuracy and reliability of our testing algorithms",
            "Ensure the security and proper functioning of our website",
          ],
        },
        {
          subtitle: "Communication",
          details: [
            "Respond to your inquiries and support requests",
            "Send important updates about our service (if you've contacted us)",
            "Provide customer support and technical assistance",
          ],
        },
        {
          subtitle: "Service Improvement",
          details: [
            "Analyze usage patterns to enhance user experience",
            "Develop new features and improve existing functionality",
            "Conduct research to advance typing education methods",
            "Ensure our platform works well across different devices and browsers",
          ],
        },
      ],
    },
    {
      id: "information-sharing",
      title: "Information Sharing and Disclosure",
      icon: Shield,
      content: [
        {
          subtitle: "We Do Not Sell Your Information",
          details: [
            "We never sell, rent, or trade your personal information to third parties",
            "We do not share your typing performance data with external companies",
            "Your privacy is not a commodity to us",
          ],
        },
        {
          subtitle: "Limited Sharing Scenarios",
          details: [
            "With service providers who help us operate our platform (under strict confidentiality)",
            "When required by law or to protect our legal rights",
            "In case of a business transfer (with continued privacy protection)",
            "With your explicit consent for specific purposes",
          ],
        },
        {
          subtitle: "Anonymous Data",
          details: [
            "We may share aggregated, anonymized statistics about typing speeds",
            "Research data that cannot be linked to individual users",
            "General usage trends to improve typing education",
          ],
        },
      ],
    },
    {
      id: "data-security",
      title: "Data Security",
      icon: Lock,
      content: [
        {
          subtitle: "Security Measures",
          details: [
            "Industry-standard encryption for data transmission (HTTPS/SSL)",
            "Secure servers with regular security updates and monitoring",
            "Access controls limiting who can view your information",
            "Regular security audits and vulnerability assessments",
          ],
        },
        {
          subtitle: "Data Retention",
          details: [
            "Typing test results are stored temporarily for session purposes",
            "Contact information is retained only as long as necessary",
            "You can request deletion of your data at any time",
            "Inactive data is automatically purged according to our retention schedule",
          ],
        },
        {
          subtitle: "Your Security",
          details: [
            "Use strong, unique passwords if you create an account",
            "Keep your browser and device software updated",
            "Be cautious when using public computers or networks",
            "Contact us immediately if you suspect any security issues",
          ],
        },
      ],
    },
    {
      id: "cookies-tracking",
      title: "Cookies and Tracking",
      icon: Eye,
      content: [
        {
          subtitle: "Essential Cookies",
          details: [
            "Session cookies to maintain your typing test state",
            "Preference cookies to remember your settings (dark mode, sound)",
            "Security cookies to protect against malicious activity",
          ],
        },
        {
          subtitle: "Analytics Cookies",
          details: [
            "Google Analytics to understand how our site is used (anonymized)",
            "Performance monitoring to identify and fix technical issues",
            "Usage statistics to improve our service",
          ],
        },
        {
          subtitle: "Cookie Control",
          details: [
            "You can disable cookies in your browser settings",
            "Essential cookies are required for the site to function properly",
            "Disabling analytics cookies won't affect your typing test experience",
            "We respect Do Not Track browser settings",
          ],
        },
      ],
    },
    {
      id: "user-rights",
      title: "Your Rights and Choices",
      icon: UserCheck,
      content: [
        {
          subtitle: "Access and Control",
          details: [
            "Request a copy of the personal information we have about you",
            "Ask us to correct any inaccurate information",
            "Request deletion of your personal information",
            "Opt out of non-essential communications",
          ],
        },
        {
          subtitle: "Data Portability",
          details: [
            "Export your typing test history and statistics",
            "Receive your data in a commonly used format",
            "Transfer your information to another service if desired",
          ],
        },
        {
          subtitle: "Withdrawal of Consent",
          details: [
            "Withdraw consent for data processing at any time",
            "Stop using our service without penalty",
            "Request that we stop processing your information",
          ],
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-xl font-bold text-slate-900">TypingMaster</span>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/" className="text-slate-600 hover:text-cyan-600 transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-slate-600 hover:text-cyan-600 transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-slate-600 hover:text-cyan-600 transition-colors">
                Contact
              </Link>
              <Link href="/terms" className="text-slate-600 hover:text-cyan-600 transition-colors">
                Terms
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 max-w-4xl">
        {/* Hero Section */}
        <section className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">Privacy Policy</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Your privacy is important to us. This policy explains how we collect, use, and protect your information
              when you use our online typing speed test platform.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-cyan-600" />
                <span>Last updated: January 15, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-cyan-600" />
                <span>Applies to all users worldwide</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Quick Summary */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200/50 rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                  <UserCheck className="h-6 w-6 text-cyan-600" />
                  Privacy at a Glance
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-3 text-green-700">✓ What We Do</h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li>• Protect your personal information with industry-standard security</li>
                      <li>• Only collect data necessary to provide our typing test service</li>
                      <li>• Give you control over your information and privacy settings</li>
                      <li>• Provide transparent information about our data practices</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-3 text-red-700">✗ What We Don't Do</h3>
                    <ul className="space-y-2 text-sm text-slate-700">
                      <li>• Never sell your personal information to third parties</li>
                      <li>• Don't track or store the actual text you type during tests</li>
                      <li>• No hidden data collection or undisclosed sharing</li>
                      <li>• Don't require personal information to use our basic service</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Detailed Sections */}
        <div className="space-y-12">
          {sections.map((section, index) => (
            <motion.section
              key={section.id}
              id={section.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Card className="bg-white shadow-lg rounded-2xl overflow-hidden">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center">
                      <section.icon className="h-5 w-5 text-cyan-600" />
                    </div>
                    {section.title}
                  </h2>

                  <div className="space-y-8">
                    {section.content.map((subsection, subIndex) => (
                      <div key={subIndex}>
                        <h3 className="text-lg font-semibold text-slate-900 mb-4">{subsection.subtitle}</h3>
                        <ul className="space-y-3">
                          {subsection.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="flex items-start gap-3">
                              <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                              <span className="text-slate-700 leading-relaxed">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          ))}
        </div>

        {/* International Compliance */}
        <section className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Card className="bg-white shadow-lg rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                  <Globe className="h-6 w-6 text-cyan-600" />
                  International Compliance
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">GDPR Compliance (EU)</h3>
                    <ul className="space-y-2 text-slate-700">
                      <li>• Right to access your personal data</li>
                      <li>• Right to rectification of inaccurate data</li>
                      <li>• Right to erasure ("right to be forgotten")</li>
                      <li>• Right to data portability</li>
                      <li>• Right to object to processing</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">CCPA Compliance (California)</h3>
                    <ul className="space-y-2 text-slate-700">
                      <li>• Right to know what personal information is collected</li>
                      <li>• Right to delete personal information</li>
                      <li>• Right to opt-out of the sale of personal information</li>
                      <li>• Right to non-discrimination for exercising privacy rights</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-slate-50 rounded-xl">
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Children's Privacy</h3>
                  <p className="text-slate-700 leading-relaxed">
                    Our service is designed to be safe for users of all ages, including children under 13. We do not
                    knowingly collect personal information from children without parental consent. If you believe we
                    have collected information from a child under 13, please contact us immediately so we can remove it.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Contact Information */}
        <section className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Card className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl overflow-hidden">
              <CardContent className="p-8 text-center">
                <Mail className="h-12 w-12 mx-auto mb-6 opacity-80" />
                <h2 className="text-2xl font-bold mb-4">Questions About Your Privacy?</h2>
                <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
                  If you have any questions about this privacy policy or how we handle your information, please don't
                  hesitate to contact us.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-white text-slate-900 hover:bg-slate-100 font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      Contact Us
                    </motion.div>
                  </Link>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="border border-white/30 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-lg transition-colors inline-flex items-center gap-2"
                  >
                    <Mail className="h-4 w-4" />
                    privacy@typingmaster.com
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12 mt-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">T</span>
              </div>
              <span className="font-bold text-slate-900">TypingMaster</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/about" className="text-slate-600 hover:text-cyan-600 transition-colors text-sm">
                About Us
              </Link>
              <Link href="/contact" className="text-slate-600 hover:text-cyan-600 transition-colors text-sm">
                Contact Us
              </Link>
              <Link href="/terms" className="text-slate-600 hover:text-cyan-600 transition-colors text-sm">
                Terms of Service
              </Link>
            </div>
          </div>
          <div className="text-center mt-8 pt-8 border-t border-slate-200">
            <p className="text-slate-600 text-sm">© 2024 TypingMaster. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

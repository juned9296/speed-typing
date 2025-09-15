"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Shield, Users, AlertTriangle, Scale, Globe, Mail, Calendar } from "lucide-react"
import Link from "next/link"

export default function TermsPage() {
  const sections = [
    {
      id: "acceptance",
      title: "Acceptance of Terms",
      icon: FileText,
      content: [
        "By accessing and using TypingMaster's online typing speed test platform, you accept and agree to be bound by the terms and provision of this agreement.",
        "If you do not agree to abide by the above, please do not use this service.",
        "These terms apply to all visitors, users, and others who access or use the service.",
        "We reserve the right to update these terms at any time. Continued use of the service constitutes acceptance of any changes.",
      ],
    },
    {
      id: "service-description",
      title: "Service Description",
      icon: Globe,
      content: [
        "TypingMaster provides a free online typing speed test platform that measures words per minute (WPM), accuracy, and other typing performance metrics.",
        "Our service includes various difficulty levels, real-time feedback, and educational content about typing skills.",
        "The service is provided 'as is' and we make no warranties about its availability, accuracy, or fitness for any particular purpose.",
        "We may modify, suspend, or discontinue any part of the service at any time without prior notice.",
      ],
    },
    {
      id: "user-conduct",
      title: "User Conduct and Responsibilities",
      icon: Users,
      content: [
        "You agree to use the service only for lawful purposes and in accordance with these terms.",
        "You will not attempt to interfere with, compromise the security of, or decipher any transmissions to or from the servers running the service.",
        "You will not use any automated systems or software to extract data from the website for commercial purposes.",
        "You are responsible for maintaining the confidentiality of any account information and for all activities that occur under your account.",
        "You agree not to reproduce, duplicate, copy, sell, resell, or exploit any portion of the service without express written permission.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Rights",
      icon: Shield,
      content: [
        "The service and its original content, features, and functionality are and will remain the exclusive property of TypingMaster and its licensors.",
        "The service is protected by copyright, trademark, and other laws.",
        "Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent.",
        "You may not modify, reproduce, distribute, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our service, except as permitted by these terms.",
      ],
    },
    {
      id: "privacy-data",
      title: "Privacy and Data Usage",
      icon: Shield,
      content: [
        "Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the service.",
        "We collect and use information as described in our Privacy Policy, including typing performance data to improve our service.",
        "You consent to the collection and use of information in accordance with our Privacy Policy.",
        "We do not sell, trade, or rent your personal information to third parties.",
        "You have the right to request deletion of your personal data at any time by contacting us.",
      ],
    },
    {
      id: "disclaimers",
      title: "Disclaimers and Limitations",
      icon: AlertTriangle,
      content: [
        "The information on this website is provided on an 'as is' basis. To the fullest extent permitted by law, this company excludes all representations, warranties, conditions and terms.",
        "We do not guarantee that the service will be uninterrupted, timely, secure, or error-free.",
        "Your use of the service is at your sole risk. The service is provided 'as is' and 'as available' without any warranties of any kind.",
        "We shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.",
        "In no event shall our total liability to you for all damages exceed the amount paid by you, if any, for accessing the service.",
      ],
    },
    {
      id: "termination",
      title: "Termination",
      icon: AlertTriangle,
      content: [
        "We may terminate or suspend your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the terms.",
        "Upon termination, your right to use the service will cease immediately.",
        "If you wish to terminate your account, you may simply discontinue using the service.",
        "All provisions of the terms which by their nature should survive termination shall survive termination.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law and Jurisdiction",
      icon: Scale,
      content: [
        "These terms shall be interpreted and governed by the laws of the State of California, United States.",
        "Any disputes arising from these terms or your use of the service shall be resolved in the courts of San Francisco County, California.",
        "If any provision of these terms is held to be invalid or unenforceable, the remaining provisions will remain in full force and effect.",
        "Our failure to enforce any right or provision of these terms will not be considered a waiver of those rights.",
      ],
    },
  ]

  const keyPoints = [
    {
      title: "Free Service",
      description: "Our typing speed test is completely free to use with no hidden fees or premium requirements.",
      icon: "💰",
    },
    {
      title: "Educational Purpose",
      description: "The service is designed for educational and skill improvement purposes.",
      icon: "📚",
    },
    {
      title: "No Registration Required",
      description: "You can use our basic typing test without creating an account or providing personal information.",
      icon: "🔓",
    },
    {
      title: "Fair Use",
      description: "Please use our service responsibly and don't attempt to abuse or exploit it.",
      icon: "⚖️",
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
              <Link href="/privacy" className="text-slate-600 hover:text-cyan-600 transition-colors">
                Privacy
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
              <Scale className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">Terms of Service</h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Please read these terms and conditions carefully before using our online typing speed test platform. By
              using our service, you agree to these terms.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-cyan-600" />
                <span>Last updated: January 15, 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-cyan-600" />
                <span>Effective worldwide</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Key Points Summary */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-200/50 rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Key Points</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {keyPoints.map((point, index) => (
                    <motion.div
                      key={point.title}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="text-2xl">{point.icon}</div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-2">{point.title}</h3>
                        <p className="text-sm text-slate-700">{point.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Detailed Terms Sections */}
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

                  <div className="space-y-4">
                    {section.content.map((paragraph, paragraphIndex) => (
                      <div key={paragraphIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-slate-700 leading-relaxed">{paragraph}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.section>
          ))}
        </div>

        {/* Educational Use Section */}
        <section className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Card className="bg-white shadow-lg rounded-2xl overflow-hidden">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                  <Users className="h-6 w-6 text-cyan-600" />
                  Educational and Classroom Use
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Teachers and Educators</h3>
                    <ul className="space-y-3 text-slate-700">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Free to use in classrooms and educational settings</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>No registration required for basic use</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Safe and appropriate content for all ages</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Contact us for bulk usage or special requirements</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Students and Learners</h3>
                    <ul className="space-y-3 text-slate-700">
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Use responsibly and for legitimate learning purposes</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Respect the platform and other users</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Don't attempt to cheat or manipulate results</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>Report any issues or concerns to us</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-slate-50 rounded-xl">
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Commercial Use</h3>
                  <p className="text-slate-700 leading-relaxed">
                    If you wish to use our service for commercial purposes, integrate it into your own platform, or use
                    it in ways not covered by these terms, please contact us to discuss licensing options. We're happy
                    to work with businesses and organizations to provide appropriate usage rights.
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
                <h2 className="text-2xl font-bold mb-4">Questions About These Terms?</h2>
                <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
                  If you have any questions about these terms of service or need clarification on any point, please
                  don't hesitate to contact us.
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
                    legal@typingmaster.com
                  </motion.div>
                </div>
                <div className="mt-6 text-sm opacity-75">
                  <p>
                    These terms are effective as of January 15, 2024, and will remain in effect except with respect to
                    any changes in their provisions in the future.
                  </p>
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
              <Link href="/privacy" className="text-slate-600 hover:text-cyan-600 transition-colors text-sm">
                Privacy Policy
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

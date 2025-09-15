"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Users,
  Target,
  Award,
  Globe,
  Heart,
  Lightbulb,
  Shield,
  TrendingUp,
  Clock,
  CheckCircle,
  ArrowRight,
  Mail,
} from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      bio: "Former software engineer with 10+ years experience in educational technology. Passionate about making typing skills accessible to everyone.",
      expertise: "Product Strategy, EdTech",
      image: "👩‍💼",
    },
    {
      name: "Dr. Michael Chen",
      role: "Head of Research",
      bio: "PhD in Human-Computer Interaction. Specializes in typing ergonomics and learning methodologies for optimal skill development.",
      expertise: "UX Research, Ergonomics",
      image: "👨‍🔬",
    },
    {
      name: "Lisa Rodriguez",
      role: "Lead Developer",
      bio: "Full-stack developer with expertise in creating responsive, accessible web applications. Ensures our platform works perfectly on all devices.",
      expertise: "Web Development, Accessibility",
      image: "👩‍💻",
    },
    {
      name: "James Wilson",
      role: "Content Specialist",
      bio: "Professional typing instructor and content creator. Develops our typing exercises and educational materials for maximum learning impact.",
      expertise: "Typing Education, Content Creation",
      image: "👨‍🏫",
    },
  ]

  const milestones = [
    {
      year: "2020",
      title: "TypingMaster Founded",
      description: "Started as a simple typing test tool for personal use",
      icon: Lightbulb,
    },
    {
      year: "2021",
      title: "Public Launch",
      description: "Launched to the public with basic WPM testing features",
      icon: Globe,
    },
    {
      year: "2022",
      title: "1 Million Users",
      description: "Reached our first million typing test completions",
      icon: Users,
    },
    {
      year: "2023",
      title: "Advanced Features",
      description: "Added difficulty levels, analytics, and progress tracking",
      icon: TrendingUp,
    },
    {
      year: "2024",
      title: "Global Recognition",
      description: "Became the #1 free online typing speed test platform",
      icon: Award,
    },
  ]

  const values = [
    {
      title: "Accessibility First",
      description:
        "We believe typing skills should be accessible to everyone, regardless of their background or current skill level.",
      icon: Heart,
      color: "from-red-400 to-pink-500",
    },
    {
      title: "Quality Education",
      description:
        "Our content is carefully crafted by experts to provide the most effective learning experience possible.",
      icon: Award,
      color: "from-yellow-400 to-orange-500",
    },
    {
      title: "Privacy Protection",
      description:
        "We respect user privacy and never collect unnecessary personal information or share data with third parties.",
      icon: Shield,
      color: "from-green-400 to-emerald-500",
    },
    {
      title: "Continuous Innovation",
      description:
        "We constantly improve our platform based on user feedback and the latest research in typing education.",
      icon: Lightbulb,
      color: "from-blue-400 to-cyan-500",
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
              <Link href="/contact/" className="text-slate-600 hover:text-cyan-600 transition-colors">
                Contact
              </Link>
              <Link href="/privacy/" className="text-slate-600 hover:text-cyan-600 transition-colors">
                Privacy
              </Link>
              <Link href="/terms/" className="text-slate-600 hover:text-cyan-600 transition-colors">
                Terms
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-16 max-w-6xl">
        {/* Hero Section */}
        <section className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
              About{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                TypingMaster
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
              We're on a mission to help millions of people worldwide improve their typing skills through our
              comprehensive, free online typing speed test platform.
            </p>
            <div className="flex flex-wrap justify-center gap-8 text-center">
              <div className="flex flex-col items-center">
                <div className="text-3xl font-bold text-cyan-600 mb-1">5M+</div>
                <div className="text-sm text-slate-600">Tests Completed</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-3xl font-bold text-cyan-600 mb-1">150+</div>
                <div className="text-sm text-slate-600">Countries Served</div>
              </div>
              <div className="flex flex-col items-center">
                <div className="text-3xl font-bold text-cyan-600 mb-1">4.9/5</div>
                <div className="text-sm text-slate-600">User Rating</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Mission Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Mission</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                To democratize typing education and make professional-grade typing skills accessible to everyone,
                everywhere.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Why Typing Speed Matters</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Career Advancement</h4>
                      <p className="text-slate-600">
                        Fast typing skills can increase productivity by up to 40% and are essential for most modern
                        jobs.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Educational Success</h4>
                      <p className="text-slate-600">
                        Students with good typing skills can focus on content creation rather than struggling with
                        mechanics.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-1">Digital Literacy</h4>
                      <p className="text-slate-600">
                        Typing proficiency is a fundamental digital skill in our increasingly connected world.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Our Approach</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-cyan-600" />
                    <span className="text-slate-700">Scientifically-backed testing methods</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-cyan-600" />
                    <span className="text-slate-700">Real-time performance feedback</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <TrendingUp className="h-5 w-5 text-cyan-600" />
                    <span className="text-slate-700">Progressive difficulty levels</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-cyan-600" />
                    <span className="text-slate-700">Privacy-first design</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Values Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Values</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                These core principles guide everything we do at TypingMaster.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="bg-white/80 border-slate-200/50 backdrop-blur-sm shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
                    <CardContent className="p-8">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-6`}
                      >
                        <value.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-4">{value.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Timeline Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Journey</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                From a simple idea to the world's leading online typing speed test platform.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-600 rounded-full"></div>
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                      <Card className="bg-white shadow-lg rounded-2xl overflow-hidden">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <milestone.icon className="h-6 w-6 text-cyan-600" />
                            <span className="text-2xl font-bold text-cyan-600">{milestone.year}</span>
                          </div>
                          <h3 className="text-xl font-bold text-slate-900 mb-2">{milestone.title}</h3>
                          <p className="text-slate-600">{milestone.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="relative z-10">
                      <div className="w-4 h-4 bg-cyan-500 rounded-full border-4 border-white shadow-lg"></div>
                    </div>
                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Team Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Meet Our Team</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Passionate experts dedicated to improving typing education worldwide.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 h-full">
                    <CardContent className="p-6 text-center">
                      <div className="text-6xl mb-4">{member.image}</div>
                      <h3 className="text-xl font-bold text-slate-900 mb-1">{member.name}</h3>
                      <p className="text-cyan-600 font-semibold mb-3">{member.role}</p>
                      <p className="text-slate-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                      <div className="bg-slate-50 rounded-lg p-3">
                        <p className="text-xs font-semibold text-slate-700 mb-1">Expertise</p>
                        <p className="text-xs text-slate-600">{member.expertise}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Contact CTA */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Card className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-3xl overflow-hidden">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl font-bold mb-6">Ready to Improve Your Typing Skills?</h2>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Join millions of users who have improved their typing speed and accuracy with TypingMaster. Start your
                  journey today!
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/">
                    <Button className="bg-white text-cyan-600 hover:bg-slate-100 font-semibold px-8 py-3 rounded-xl">
                      Take Typing Test
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/contact/">
                    <Button
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-cyan-600 font-semibold px-8 py-3 rounded-xl bg-transparent"
                    >
                      Contact Us
                      <Mail className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">T</span>
              </div>
              <span className="font-bold text-slate-900">TypingMaster</span>
            </div>
            <div className="flex items-center space-x-6">
              <Link href="/privacy/" className="text-slate-600 hover:text-cyan-600 transition-colors text-sm">
                Privacy Policy
              </Link>
              <Link href="/terms/" className="text-slate-600 hover:text-cyan-600 transition-colors text-sm">
                Terms of Service
              </Link>
              <Link href="/contact/" className="text-slate-600 hover:text-cyan-600 transition-colors text-sm">
                Contact Us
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

"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import {
  Moon,
  Sun,
  Volume2,
  VolumeX,
  RotateCcw,
  Share2,
  Clock,
  Type,
  Keyboard,
  TrendingUp,
  Home,
  BookOpen,
  Info,
  ChevronRight,
  Calendar,
  User,
  Play,
  Trophy,
  Github,
  Twitter,
  Mail,
  Heart,
  MessageCircle,
  Target,
  CheckCircle,
  ArrowRight,
  Star,
  BarChart3,
  Timer,
  Gauge,
} from "lucide-react"

import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"

// SEO-optimized typing test content with varying difficulty
const typingTests = {
  beginner: [
    {
      id: 1,
      title: "Basic Typing Practice",
      text: "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is perfect for practicing your typing skills. Regular practice with simple sentences like this will help you build muscle memory and improve your typing speed gradually.",
      difficulty: "Beginner",
      estimatedTime: "1-2 min",
      color: "from-green-400 to-emerald-500",
      keywords: "basic typing, beginner typing test, simple typing practice",
    },
    {
      id: 2,
      title: "Everyday Words",
      text: "Learning to type faster is an important skill in today's digital world. Whether you are a student writing essays or a professional sending emails, good typing skills will save you time and increase your productivity. Practice makes perfect when it comes to typing speed.",
      difficulty: "Beginner",
      estimatedTime: "1-2 min",
      color: "from-green-400 to-emerald-500",
      keywords: "typing skills, digital literacy, productivity",
    },
  ],
  intermediate: [
    {
      id: 3,
      title: "Professional Communication",
      text: "Effective communication in the workplace requires clear, concise, and well-structured messages. Whether drafting emails, creating reports, or participating in online meetings, your ability to type quickly and accurately directly impacts your professional efficiency and credibility in the modern business environment.",
      difficulty: "Intermediate",
      estimatedTime: "2-3 min",
      color: "from-yellow-400 to-orange-500",
      keywords: "professional typing, business communication, workplace skills",
    },
    {
      id: 4,
      title: "Technology and Innovation",
      text: "The rapid advancement of technology continues to reshape how we work, learn, and communicate. From artificial intelligence to cloud computing, staying current with technological trends requires continuous learning and adaptation. Strong typing skills enable efficient research and knowledge acquisition in our digital age.",
      difficulty: "Intermediate",
      estimatedTime: "2-3 min",
      color: "from-yellow-400 to-orange-500",
      keywords: "technology typing, digital skills, innovation",
    },
  ],
  advanced: [
    {
      id: 5,
      title: "Complex Technical Content",
      text: "Advanced software development methodologies encompass various paradigms including object-oriented programming, functional programming, and reactive programming. Understanding these concepts requires not only theoretical knowledge but also practical implementation experience through extensive coding practice and collaborative development environments.",
      difficulty: "Advanced",
      estimatedTime: "3-4 min",
      color: "from-red-400 to-pink-500",
      keywords: "advanced typing, technical typing, programming content",
    },
    {
      id: 6,
      title: "Academic Research",
      text: "Contemporary research methodologies in interdisciplinary studies require comprehensive understanding of quantitative and qualitative analysis techniques. Researchers must synthesize information from multiple sources, critically evaluate evidence, and present findings through peer-reviewed publications that contribute meaningfully to their respective fields of study.",
      difficulty: "Advanced",
      estimatedTime: "3-4 min",
      color: "from-red-400 to-pink-500",
      keywords: "academic typing, research writing, scholarly content",
    },
  ],
}

// SEO-focused blog posts about typing
const blogPosts = [
  {
    id: 1,
    title: "10 Proven Tips to Improve Your Typing Speed Fast",
    slug: "improve-typing-speed-tips",
    excerpt:
      "Discover scientifically-backed techniques to increase your WPM and typing accuracy. Learn proper finger placement, posture, and practice methods used by professional typists.",
    author: "Sarah Johnson",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Typing Tips",
    likes: 324,
    comments: 28,
    keywords: "improve typing speed, typing tips, WPM increase",
  },
  {
    id: 2,
    title: "Why Typing Speed Matters in 2024: Career Benefits",
    slug: "typing-speed-career-benefits",
    excerpt:
      "Explore how fast typing skills can boost your career prospects, increase productivity, and make you more competitive in the modern job market.",
    author: "Dr. Michael Chen",
    date: "2024-01-12",
    readTime: "7 min read",
    category: "Career",
    likes: 189,
    comments: 15,
    keywords: "typing speed career, professional typing, workplace productivity",
  },
  {
    id: 3,
    title: "The Science Behind Touch Typing: How Your Brain Learns",
    slug: "science-touch-typing-brain",
    excerpt:
      "Understanding the neurological processes behind touch typing and how muscle memory develops. Learn the most effective methods for training your brain.",
    author: "Lisa Rodriguez",
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Science",
    likes: 267,
    comments: 22,
    keywords: "touch typing science, muscle memory, typing psychology",
  },
]

interface TypingStats {
  wpm: number
  cpm: number
  accuracy: number
  mistakes: number
  totalChars: number
  timeElapsed: number
  timeRemaining: number
  difficulty?: string
}

export default function TypingSpeedApp() {
  const pathname = usePathname()
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isStarted, setIsStarted] = useState(false)
  const [isFinished, setIsFinished] = useState(false)
  const [currentParagraph, setCurrentParagraph] = useState("")
  const [currentTest, setCurrentTest] = useState<any>(null)
  const [typedText, setTypedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(60)
  const [testDuration] = useState(60)
  const [mistakes, setMistakes] = useState(0)
  const [isSoundEnabled, setIsSoundEnabled] = useState(true)
  const [showResults, setShowResults] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const inputRef = useRef<HTMLDivElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)

  // Initialize audio context for sound feedback
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      } catch (error) {
        console.log("Audio context not supported")
      }
    }
  }, [])

  // Enhanced sound feedback
  const playKeystrokeSound = useCallback(
    (isCorrect: boolean) => {
      if (!isSoundEnabled || !audioContextRef.current) return

      try {
        const audioContext = audioContextRef.current
        const oscillator = audioContext.createOscillator()
        const gainNode = audioContext.createGain()

        oscillator.connect(gainNode)
        gainNode.connect(audioContext.destination)

        oscillator.frequency.setValueAtTime(isCorrect ? 800 : 400, audioContext.currentTime)
        oscillator.type = "sine"

        gainNode.gain.setValueAtTime(0, audioContext.currentTime)
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.01)
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.1)

        oscillator.start(audioContext.currentTime)
        oscillator.stop(audioContext.currentTime + 0.1)
      } catch (error) {
        console.log("Sound playback failed")
      }
    },
    [isSoundEnabled],
  )

  // Calculate comprehensive stats
  const calculateStats = useCallback((): TypingStats => {
    const timeInMinutes = timeElapsed / 60
    const wordsTyped = typedText
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length
    const wpm = timeInMinutes > 0 ? Math.round(wordsTyped / timeInMinutes) : 0
    const cpm = Math.round(typedText.length / timeInMinutes) || 0
    const accuracy = typedText.length > 0 ? Math.round(((typedText.length - mistakes) / typedText.length) * 100) : 100

    return {
      wpm,
      cpm,
      accuracy,
      mistakes,
      totalChars: typedText.length,
      timeElapsed,
      timeRemaining,
      difficulty: currentTest?.difficulty || "Standard",
    }
  }, [timeElapsed, timeRemaining, typedText, mistakes, currentTest])

  const stats = calculateStats()
  const progress = currentParagraph.length > 0 ? (currentIndex / currentParagraph.length) * 100 : 0

  // Initialize with SEO-friendly default paragraph
  useEffect(() => {
    if (!currentTest) {
      const defaultParagraph =
        "Welcome to our professional online typing speed test. This comprehensive typing assessment will measure your words per minute (WPM), accuracy percentage, and overall typing performance. Regular practice with typing tests like this one can significantly improve your keyboard skills, boost productivity, and enhance your professional capabilities in today's digital workplace."
      setCurrentParagraph(defaultParagraph)
    } else {
      setCurrentParagraph(currentTest.text)
    }
  }, [currentTest])

  // Timer effect
  useEffect(() => {
    if (isStarted && !isFinished && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeElapsed((prev) => prev + 1)
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsFinished(true)
            setShowResults(true)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isStarted, isFinished, timeRemaining])

  // Handle typing with enhanced feedback
  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (!isStarted || isFinished || timeRemaining <= 0) return

      if (e.key === "Backspace") {
        e.preventDefault()
        if (currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1)
          setTypedText((prev) => prev.slice(0, -1))
        }
        return
      }

      if (e.key.length === 1) {
        e.preventDefault()
        const expectedChar = currentParagraph[currentIndex]
        const isCorrect = e.key === expectedChar

        playKeystrokeSound(isCorrect)

        if (!isCorrect) {
          setMistakes((prev) => prev + 1)
        }

        setTypedText((prev) => prev + e.key)
        setCurrentIndex((prev) => prev + 1)

        if (currentIndex + 1 >= currentParagraph.length) {
          setIsFinished(true)
          setShowResults(true)
        }
      }
    },
    [isStarted, isFinished, timeRemaining, currentIndex, currentParagraph, playKeystrokeSound],
  )

  // Add event listener for typing
  useEffect(() => {
    if (isStarted && !isFinished) {
      document.addEventListener("keydown", handleKeyPress)
      return () => document.removeEventListener("keydown", handleKeyPress)
    }
  }, [handleKeyPress, isStarted, isFinished])

  // Start typing test
  const startTest = (test?: any) => {
    if (test) {
      setCurrentTest(test)
      setCurrentParagraph(test.text)
    }
    setIsStarted(true)
    setIsFinished(false)
    setTypedText("")
    setCurrentIndex(0)
    setTimeElapsed(0)
    setTimeRemaining(testDuration)
    setMistakes(0)
    setShowResults(false)

    setTimeout(() => {
      const typingSection = document.getElementById("typing-test")
      if (typingSection) {
        typingSection.scrollIntoView({ behavior: "smooth" })
      }
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 100)
  }

  // Reset test
  const resetTest = () => {
    setIsStarted(false)
    setIsFinished(false)
    setCurrentTest(null)
    setTypedText("")
    setCurrentIndex(0)
    setTimeElapsed(0)
    setTimeRemaining(testDuration)
    setMistakes(0)
    setShowResults(false)
    const defaultParagraph =
      "Welcome to our professional online typing speed test. This comprehensive typing assessment will measure your words per minute (WPM), accuracy percentage, and overall typing performance. Regular practice with typing tests like this one can significantly improve your keyboard skills, boost productivity, and enhance your professional capabilities in today's digital workplace."
    setCurrentParagraph(defaultParagraph)
  }

  // Enhanced results sharing
  const shareResults = async () => {
    const text = `🎯 Online Typing Speed Test Results:\n⚡ WPM: ${stats.wpm}\n🎯 Accuracy: ${stats.accuracy}%\n📊 Difficulty: ${stats.difficulty}\n❌ Mistakes: ${stats.mistakes}\n⏱️ Time: ${stats.timeElapsed}s\n📝 Characters: ${stats.totalChars}\n\nTake the test: https://your-domain.com`

    try {
      if (navigator.share && navigator.canShare && navigator.canShare({ text })) {
        await navigator.share({
          title: "My Online Typing Speed Test Results",
          text: text,
        })
      } else {
        await navigator.clipboard.writeText(text)
      }
    } catch (error) {
      try {
        await navigator.clipboard.writeText(text)
      } catch (clipboardError) {
        console.log("Sharing not available")
      }
    }
  }

  // Render paragraph with enhanced highlighting
  const renderParagraph = () => {
    const wordsPerLine = 15
    const currentWordIndex = typedText.split(" ").length - 1
    const startWordIndex = Math.max(0, currentWordIndex - wordsPerLine)
    const endWordIndex = Math.min(currentParagraph.split(" ").length, currentWordIndex + wordsPerLine * 2)

    const words = currentParagraph.split(" ")
    const visibleText = isStarted
      ? words.slice(startWordIndex, endWordIndex).join(" ")
      : currentParagraph.slice(0, 200) + "..."
    const visibleStartIndex = isStarted
      ? currentParagraph.indexOf(words.slice(startWordIndex, endWordIndex).join(" "))
      : 0

    return visibleText.split("").map((char, index) => {
      const actualIndex = visibleStartIndex + index
      let className = `transition-all duration-200 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`

      if (actualIndex < currentIndex) {
        const typedChar = typedText[actualIndex]
        className =
          typedChar === char
            ? `${isDarkMode ? "text-emerald-400 bg-emerald-900/20" : "text-emerald-600 bg-emerald-100/80"} rounded-sm`
            : `${isDarkMode ? "text-red-400 bg-red-900/20" : "text-red-600 bg-red-100/80"} rounded-sm`
      } else if (actualIndex === currentIndex && isStarted && !isFinished) {
        className = `${
          isDarkMode ? "text-white bg-cyan-500/40" : "text-slate-900 bg-cyan-200/80"
        } animate-pulse rounded-sm`
      }

      return (
        <span key={`${actualIndex}-${char}`} className={`${className} px-0.5 py-0.5`}>
          {char}
        </span>
      )
    })
  }

  // Get performance feedback
  const getPerformanceData = () => {
    const { wpm, accuracy } = stats

    if (wpm >= 80 && accuracy >= 95) {
      return {
        message: "Exceptional Performance! 🚀",
        animal: "🐆",
        description: "You're typing like a professional!",
        color: "from-yellow-400 to-orange-500",
        bgColor: "from-yellow-500/20 to-orange-500/20",
      }
    } else if (wpm >= 60 && accuracy >= 90) {
      return {
        message: "Excellent Work! 🎉",
        animal: "🐰",
        description: "Great speed and accuracy!",
        color: "from-green-400 to-emerald-500",
        bgColor: "from-green-500/20 to-emerald-500/20",
      }
    } else if (wpm >= 40 && accuracy >= 85) {
      return {
        message: "Good Progress! 👏",
        animal: "🐎",
        description: "You're improving steadily!",
        color: "from-blue-400 to-cyan-500",
        bgColor: "from-blue-500/20 to-cyan-500/20",
      }
    } else if (wpm >= 20) {
      return {
        message: "Keep Practicing! 💪",
        animal: "🐢",
        description: "Consistency leads to improvement!",
        color: "from-purple-400 to-pink-500",
        bgColor: "from-purple-500/20 to-pink-500/20",
      }
    } else {
      return {
        message: "Great Start! 📚",
        animal: "🐌",
        description: "Every expert was once a beginner!",
        color: "from-slate-400 to-slate-500",
        bgColor: "from-slate-500/20 to-slate-600/20",
      }
    }
  }

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${
        isDarkMode ? "dark bg-slate-900" : "bg-gradient-to-br from-slate-50 via-white to-cyan-50"
      }`}
    >
      {/* SEO-focused floating elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className={`absolute top-20 left-10 ${isDarkMode ? "text-slate-700/30" : "text-cyan-200/40"}`}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <Keyboard className="h-12 w-12" />
        </motion.div>
        <motion.div
          className={`absolute top-40 right-20 ${isDarkMode ? "text-slate-700/30" : "text-cyan-200/40"}`}
          animate={{
            y: [0, 15, 0],
            rotate: [0, -15, 15, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 8,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <Gauge className="h-10 w-10" />
        </motion.div>
      </div>

      {/* Enhanced SEO-focused header */}
      <motion.header
        className={`sticky top-0 z-50 backdrop-blur-2xl ${
          isDarkMode ? "bg-slate-900/95 border-slate-700/50" : "bg-white/95 border-slate-200/50"
        } border-b shadow-lg`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            {/* SEO-optimized logo */}
            <Link href="/" aria-label="TypingMaster - Online Typing Speed Test Home">
              <motion.div
                className="flex items-center space-x-4 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Type className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl blur opacity-20"></div>
                </div>
                <div>
                  <h1 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"} tracking-tight`}>
                    TypingMaster
                  </h1>
                  <p className={`text-xs ${isDarkMode ? "text-slate-400" : "text-slate-500"} font-medium`}>
                    Online Typing Speed Test
                  </p>
                </div>
              </motion.div>
            </Link>

            {/* Navigation with SEO-friendly links */}
            <nav className="hidden md:flex items-center space-x-8" role="navigation">
              {[
                { name: "Home", href: "#home", icon: Home },
                { name: "Test", href: "#typing-test", icon: Timer },
                { name: "Tips", href: "#blog", icon: BookOpen },
                { name: "About", href: "#about", icon: Info },
              ].map((item) => (
                <Link key={item.name} href={item.href}>
                  <motion.div
                    className={`flex items-center space-x-2 text-sm font-medium transition-all duration-300 hover:text-cyan-500 relative ${
                      isDarkMode ? "text-slate-300" : "text-slate-600"
                    }`}
                    whileHover={{ y: -2 }}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </motion.div>
                </Link>
              ))}
            </nav>

            {/* Control buttons */}
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                className={`h-10 w-10 rounded-xl ${
                  isDarkMode ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-600"
                }`}
                aria-label={isSoundEnabled ? "Disable sound" : "Enable sound"}
              >
                {isSoundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`h-10 w-10 rounded-xl ${
                  isDarkMode ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-600"
                }`}
                aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              <Button
                onClick={() => startTest()}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start Test
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="container mx-auto px-6 py-16 max-w-7xl">
        {/* SEO-optimized hero section */}
        <section id="home" className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              className={`inline-block text-sm font-semibold tracking-wider uppercase mb-6 px-4 py-2 rounded-full ${
                isDarkMode
                  ? "bg-slate-800 text-cyan-400 border border-slate-700"
                  : "bg-cyan-50 text-cyan-600 border border-cyan-200"
              }`}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              #1 Free Online Typing Speed Test
            </motion.div>

            <motion.h1
              className={`text-6xl md:text-8xl font-bold mb-8 ${
                isDarkMode ? "text-white" : "text-slate-900"
              } tracking-tight leading-tight`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Online Typing
              <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                Speed Test
              </span>
            </motion.h1>

            <motion.p
              className={`text-xl md:text-2xl mb-16 max-w-4xl mx-auto ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              } leading-relaxed font-light`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Test your typing speed and accuracy with our professional online typing test. Measure your WPM (words per
              minute), track your progress, and improve your keyboard skills with real-time feedback and comprehensive
              analytics.
            </motion.p>

            {/* Key benefits */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {[
                { icon: Timer, label: "Real-time Results", desc: "Instant WPM tracking" },
                { icon: Target, label: "Accuracy Focus", desc: "Precision measurement" },
                { icon: BarChart3, label: "Progress Analytics", desc: "Detailed insights" },
                { icon: Trophy, label: "Skill Building", desc: "Improve over time" },
              ].map((benefit, index) => (
                <motion.div
                  key={benefit.label}
                  className={`p-6 rounded-xl ${
                    isDarkMode ? "bg-slate-800/50" : "bg-white/80"
                  } shadow-lg backdrop-blur-sm border ${isDarkMode ? "border-slate-700/50" : "border-slate-200/50"}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <benefit.icon className="h-8 w-8 text-cyan-500 mx-auto mb-3" />
                  <div className={`text-lg font-bold ${isDarkMode ? "text-white" : "text-slate-800"} mb-1`}>
                    {benefit.label}
                  </div>
                  <div className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>{benefit.desc}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Enhanced typing test section */}
        <section id="typing-test" className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Stats display */}
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 mb-16">
              {/* Timer circle */}
              <motion.div className="relative" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                <div
                  className={`w-28 h-28 rounded-full border-4 border-cyan-400 flex items-center justify-center shadow-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-white"
                  } relative overflow-hidden`}
                >
                  <div className="text-center z-10">
                    <motion.div
                      className={`text-3xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}
                      key={timeRemaining}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {timeRemaining}
                    </motion.div>
                    <div className={`text-xs font-medium ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                      seconds
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-8 md:gap-16">
                {[
                  { label: "WPM", value: stats.wpm, icon: "⚡", desc: "Words per minute" },
                  { label: "CPM", value: stats.cpm, icon: "📝", desc: "Characters per minute" },
                  { label: "Accuracy", value: `${stats.accuracy}%`, icon: "🎯", desc: "Typing accuracy" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <motion.div
                      className={`text-5xl md:text-6xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"} mb-2`}
                      key={stat.value}
                      initial={{ scale: 1.2, opacity: 0.8 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 0.4,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div
                      className={`text-sm font-medium ${
                        isDarkMode ? "text-slate-400" : "text-slate-500"
                      } flex items-center justify-center gap-2`}
                    >
                      <span>{stat.icon}</span>
                      <span className="hidden md:inline">{stat.desc}</span>
                      <span className="md:hidden">{stat.label}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Start button */}
            {!isStarted && (
              <motion.div
                className="text-center mb-16"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} className="inline-block">
                  <Button
                    onClick={() => startTest()}
                    className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-600 hover:via-blue-600 hover:to-indigo-700 text-white font-bold py-4 px-12 rounded-2xl text-xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-500 relative overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <span className="relative z-10 flex items-center gap-3">
                      <Play className="h-6 w-6" />
                      Start Online Typing Test
                    </span>
                  </Button>
                </motion.div>
              </motion.div>
            )}

            {/* Progress bar */}
            <AnimatePresence>
              {isStarted && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-8"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className={`text-sm font-semibold ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                      Progress
                    </span>
                    <span className={`text-sm font-bold ${isDarkMode ? "text-cyan-400" : "text-cyan-600"}`}>
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className={`h-3 rounded-full overflow-hidden ${isDarkMode ? "bg-slate-800" : "bg-slate-200"}`}>
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Typing area */}
            <Card
              className={`${
                isDarkMode
                  ? "bg-slate-800/50 border-slate-700/50 backdrop-blur-xl"
                  : "bg-white/80 border-slate-200/50 backdrop-blur-xl"
              } shadow-2xl rounded-3xl overflow-hidden`}
            >
              <CardContent className="p-8 md:p-12">
                {!isStarted ? (
                  <motion.div
                    className="text-center py-20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.div
                      className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${
                        isDarkMode ? "bg-slate-700" : "bg-slate-100"
                      } mb-8`}
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    >
                      <Type className={`h-12 w-12 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`} />
                    </motion.div>
                    <h2 className={`text-3xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                      Ready to Test Your Typing Speed?
                    </h2>
                    <p
                      className={`text-lg ${
                        isDarkMode ? "text-slate-400" : "text-slate-600"
                      } max-w-2xl mx-auto leading-relaxed mb-8`}
                    >
                      Our online typing speed test will measure your WPM (words per minute) and accuracy. The test lasts
                      60 seconds and provides detailed analytics to help you improve your typing skills.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                      {["✨ Real-time feedback", "📊 Detailed analytics", "🎯 Accuracy tracking"].map(
                        (feature, index) => (
                          <div
                            key={index}
                            className={`p-3 rounded-lg ${
                              isDarkMode ? "bg-slate-700/50" : "bg-slate-50"
                            } text-sm font-medium ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}
                          >
                            {feature}
                          </div>
                        ),
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    <div
                      className={`text-xl md:text-2xl leading-relaxed font-medium tracking-wide ${
                        isDarkMode ? "text-slate-300" : "text-slate-700"
                      } mb-8`}
                    >
                      {renderParagraph()}
                    </div>

                    <div
                      ref={inputRef}
                      className={`text-xl md:text-2xl leading-relaxed font-medium tracking-wide focus:outline-none cursor-text min-h-[100px] p-6 rounded-2xl ${
                        isDarkMode
                          ? "bg-slate-900/50 text-slate-300 border border-slate-700/50"
                          : "bg-slate-50/50 text-slate-700 border border-slate-200/50"
                      } transition-all duration-300`}
                      tabIndex={0}
                    >
                      <div className={`${isDarkMode ? "text-slate-500" : "text-slate-400"} mb-4 text-sm font-medium`}>
                        Type here:
                      </div>
                      {typedText}
                      {!isFinished && (
                        <motion.span
                          className={`inline-block w-1 h-7 ml-1 ${
                            isDarkMode ? "bg-cyan-400" : "bg-cyan-500"
                          } rounded-full`}
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                        />
                      )}
                    </div>

                    <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-200/50 dark:border-slate-700/50">
                      <div className={`text-sm font-medium ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                        {isFinished ? (
                          <motion.span
                            className="text-emerald-500 font-semibold flex items-center gap-2"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.3 }}
                          >
                            <CheckCircle className="h-4 w-4" />
                            Test completed successfully!
                          </motion.span>
                        ) : (
                          <span className="flex items-center gap-2">
                            Mistakes: <span className="text-red-500 font-bold">{mistakes}</span>
                          </span>
                        )}
                      </div>

                      <Button
                        onClick={resetTest}
                        variant="outline"
                        size="sm"
                        className={`${
                          isDarkMode
                            ? "border-slate-600 hover:bg-slate-700 text-slate-300"
                            : "border-slate-300 hover:bg-slate-50 text-slate-700"
                        } rounded-xl font-medium transition-all duration-300`}
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Reset Test
                      </Button>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Typing difficulty levels */}
        <section id="difficulty-levels" className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                Choose Your Typing Challenge
              </h2>
              <p className={`text-xl ${isDarkMode ? "text-slate-400" : "text-slate-600"} max-w-3xl mx-auto`}>
                Select a typing test that matches your skill level. Each difficulty offers unique content designed to
                challenge and improve your typing abilities.
              </p>
            </div>

            {Object.entries(typingTests).map(([difficulty, tests], categoryIndex) => (
              <div key={difficulty} className="mb-12">
                <motion.h3
                  className={`text-2xl font-bold mb-6 ${
                    isDarkMode ? "text-white" : "text-slate-900"
                  } capitalize flex items-center gap-3`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
                >
                  {difficulty === "beginner" && <span className="text-2xl">🌱</span>}
                  {difficulty === "intermediate" && <span className="text-2xl">🚀</span>}
                  {difficulty === "advanced" && <span className="text-2xl">⚡</span>}
                  {difficulty} Level Typing Tests
                </motion.h3>

                <div className="grid md:grid-cols-2 gap-6">
                  {tests.map((test, testIndex) => (
                    <motion.div
                      key={test.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: categoryIndex * 0.2 + testIndex * 0.1,
                      }}
                    >
                      <Card
                        className={`${
                          isDarkMode ? "bg-slate-800/50 border-slate-700/50" : "bg-white/80 border-slate-200/50"
                        } backdrop-blur-xl shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer`}
                        onClick={() => startTest(test)}
                      >
                        <CardContent className="p-8">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4
                                className={`text-xl font-bold mb-2 ${
                                  isDarkMode ? "text-white" : "text-slate-900"
                                } group-hover:text-cyan-500 transition-colors`}
                              >
                                {test.title}
                              </h4>
                              <div className="flex items-center gap-3 mb-3">
                                <Badge className={`bg-gradient-to-r ${test.color} text-white font-semibold`}>
                                  {test.difficulty}
                                </Badge>
                                <span
                                  className={`text-sm ${
                                    isDarkMode ? "text-slate-400" : "text-slate-600"
                                  } flex items-center gap-1`}
                                >
                                  <Clock className="h-4 w-4" />
                                  {test.estimatedTime}
                                </span>
                              </div>
                            </div>
                            <motion.div
                              className={`p-3 rounded-xl ${
                                isDarkMode ? "bg-slate-700" : "bg-slate-100"
                              } group-hover:bg-cyan-500 transition-colors`}
                              whileHover={{ scale: 1.1 }}
                            >
                              <Keyboard
                                className={`h-6 w-6 ${
                                  isDarkMode ? "text-slate-400" : "text-slate-600"
                                } group-hover:text-white transition-colors`}
                              />
                            </motion.div>
                          </div>

                          <p
                            className={`${
                              isDarkMode ? "text-slate-400" : "text-slate-600"
                            } mb-6 leading-relaxed line-clamp-3`}
                          >
                            {test.text.slice(0, 120)}...
                          </p>

                          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                              Start This Typing Test
                              <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                          </motion.div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* SEO-focused blog section */}
        <section id="blog" className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                Typing Tips & Guides
              </h2>
              <p className={`text-xl ${isDarkMode ? "text-slate-400" : "text-slate-600"} max-w-3xl mx-auto`}>
                Learn from experts and discover proven techniques to improve your typing speed, accuracy, and overall
                keyboard skills.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {blogPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    className={`${
                      isDarkMode ? "bg-slate-800/50 border-slate-700/50" : "bg-white/80 border-slate-200/50"
                    } backdrop-blur-xl shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full`}
                  >
                    <CardContent className="p-8 h-full flex flex-col">
                      <div className="flex items-center gap-3 mb-4">
                        <Badge
                          className={`${
                            isDarkMode ? "bg-slate-700 text-slate-300" : "bg-slate-100 text-slate-700"
                          } font-medium`}
                        >
                          {post.category}
                        </Badge>
                        <span
                          className={`text-sm ${
                            isDarkMode ? "text-slate-400" : "text-slate-600"
                          } flex items-center gap-1`}
                        >
                          <Calendar className="h-3 w-3" />
                          {new Date(post.date).toLocaleDateString()}
                        </span>
                      </div>

                      <h3
                        className={`text-xl font-bold mb-3 ${
                          isDarkMode ? "text-white" : "text-slate-900"
                        } group-hover:text-cyan-500 transition-colors line-clamp-2`}
                      >
                        {post.title}
                      </h3>

                      <p
                        className={`${
                          isDarkMode ? "text-slate-400" : "text-slate-600"
                        } leading-relaxed mb-6 flex-grow line-clamp-3`}
                      >
                        {post.excerpt}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full ${
                              isDarkMode ? "bg-slate-700" : "bg-slate-200"
                            } flex items-center justify-center`}
                          >
                            <User className={`h-4 w-4 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`} />
                          </div>
                          <div>
                            <p className={`text-sm font-medium ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}>
                              {post.author}
                            </p>
                            <p className={`text-xs ${isDarkMode ? "text-slate-500" : "text-slate-500"}`}>
                              {post.readTime}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm">
                          <span
                            className={`flex items-center gap-1 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}
                          >
                            <Heart className="h-4 w-4" />
                            {post.likes}
                          </span>
                          <span
                            className={`flex items-center gap-1 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}
                          >
                            <MessageCircle className="h-4 w-4" />
                            {post.comments}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.article>
              ))}
            </div>

            <div className="text-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                  View All Typing Articles
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Why typing speed matters section */}
        <section id="about" className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                Why Typing Speed Matters
              </h2>
              <p className={`text-xl ${isDarkMode ? "text-slate-400" : "text-slate-600"} max-w-3xl mx-auto`}>
                In today's digital world, fast and accurate typing is essential for productivity, career advancement,
                and effective communication.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Career Advancement",
                  description:
                    "Fast typing skills can boost your productivity and make you more valuable in the workplace. Many employers consider typing speed when hiring for office positions.",
                  icon: TrendingUp,
                  color: "from-green-400 to-emerald-500",
                  stats: "65+ WPM preferred by employers",
                },
                {
                  title: "Time Savings",
                  description:
                    "Improving from 40 WPM to 70 WPM can save you hours each week. Over a year, this translates to significant time savings for other important tasks.",
                  icon: Clock,
                  color: "from-blue-400 to-cyan-500",
                  stats: "Save 2+ hours per week",
                },
                {
                  title: "Better Communication",
                  description:
                    "Fast typing enables real-time communication in chats, emails, and collaborative documents. Express your thoughts quickly and clearly.",
                  icon: MessageCircle,
                  color: "from-purple-400 to-indigo-500",
                  stats: "Instant digital communication",
                },
                {
                  title: "Academic Success",
                  description:
                    "Students with good typing skills can take notes faster, complete assignments more efficiently, and focus on content rather than mechanics.",
                  icon: BookOpen,
                  color: "from-yellow-400 to-orange-500",
                  stats: "Essential for modern education",
                },
                {
                  title: "Reduced Fatigue",
                  description:
                    "Proper typing technique and speed reduce physical strain on your hands and wrists, preventing repetitive stress injuries.",
                  icon: Heart,
                  color: "from-red-400 to-pink-500",
                  stats: "Prevent RSI and fatigue",
                },
                {
                  title: "Competitive Edge",
                  description:
                    "In competitive fields like programming, journalism, and data entry, superior typing skills provide a significant advantage over peers.",
                  icon: Trophy,
                  color: "from-indigo-400 to-purple-500",
                  stats: "Stand out from competition",
                },
              ].map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    className={`${
                      isDarkMode ? "bg-slate-800/50 border-slate-700/50" : "bg-white/80 border-slate-200/50"
                    } backdrop-blur-xl shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 group h-full`}
                  >
                    <CardContent className="p-8 h-full flex flex-col">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center text-2xl shadow-lg mb-6`}
                      >
                        <benefit.icon className="h-8 w-8 text-white" />
                      </div>
                      <h3
                        className={`text-xl font-bold ${
                          isDarkMode ? "text-white" : "text-slate-900"
                        } group-hover:text-cyan-500 transition-colors mb-4`}
                      >
                        {benefit.title}
                      </h3>
                      <p
                        className={`${isDarkMode ? "text-slate-400" : "text-slate-600"} leading-relaxed flex-grow mb-4`}
                      >
                        {benefit.description}
                      </p>
                      <div
                        className={`text-sm font-semibold ${
                          isDarkMode ? "text-cyan-400" : "text-cyan-600"
                        } flex items-center gap-2`}
                      >
                        <Star className="h-4 w-4" />
                        {benefit.stats}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FAQ Section for SEO */}
        <section id="faq" className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                Frequently Asked Questions
              </h2>
              <p className={`text-xl ${isDarkMode ? "text-slate-400" : "text-slate-600"} max-w-3xl mx-auto`}>
                Get answers to common questions about typing speed tests, WPM measurement, and improving your typing
                skills.
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {[
                {
                  question: "What is a good typing speed?",
                  answer:
                    "The average typing speed is around 40 WPM (words per minute). A good typing speed is considered 60-70 WPM, while professional typists often achieve 80+ WPM with high accuracy. For most office jobs, 65+ WPM is preferred.",
                },
                {
                  question: "How is WPM calculated in typing tests?",
                  answer:
                    "WPM is calculated by dividing the total number of characters typed (including spaces) by 5, then dividing by the time in minutes. This gives a standardized measurement that accounts for different word lengths.",
                },
                {
                  question: "How can I improve my typing speed?",
                  answer:
                    "Practice regularly with proper finger placement, maintain good posture, focus on accuracy before speed, use all ten fingers, and take typing tests frequently to track progress. Consistency is key to improvement.",
                },
                {
                  question: "What is touch typing?",
                  answer:
                    "Touch typing is the ability to type without looking at the keyboard. It involves using muscle memory to know where keys are located, allowing for faster and more accurate typing.",
                },
                {
                  question: "How accurate should my typing be?",
                  answer:
                    "Aim for at least 95% accuracy. It's better to type slower with high accuracy than fast with many mistakes. Accuracy should always be prioritized over speed when learning.",
                },
                {
                  question: "How often should I take typing tests?",
                  answer:
                    "Take typing tests regularly to track your progress - daily practice for 15-30 minutes is ideal. Use online typing tests to monitor your WPM and accuracy improvements over time.",
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    className={`${
                      isDarkMode ? "bg-slate-800/50 border-slate-700/50" : "bg-white/80 border-slate-200/50"
                    } backdrop-blur-xl shadow-lg rounded-2xl overflow-hidden`}
                  >
                    <CardContent className="p-8">
                      <h3
                        className={`text-lg font-bold ${
                          isDarkMode ? "text-white" : "text-slate-900"
                        } mb-4 flex items-center gap-3`}
                      >
                        <div className="w-6 h-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          ?
                        </div>
                        {faq.question}
                      </h3>
                      <p className={`${isDarkMode ? "text-slate-400" : "text-slate-600"} leading-relaxed pl-9`}>
                        {faq.answer}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      {/* Enhanced SEO-focused footer */}
      <footer
        className={`${isDarkMode ? "bg-slate-900 border-slate-800" : "bg-slate-50 border-slate-200"} border-t mt-24`}
      >
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand section */}
            <div className="md:col-span-2">
              <motion.div className="flex items-center space-x-4 mb-6" whileHover={{ scale: 1.02 }}>
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <Type className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}>TypingMaster</h3>
                  <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                    Online Typing Speed Test
                  </p>
                </div>
              </motion.div>
              <p className={`${isDarkMode ? "text-slate-400" : "text-slate-600"} leading-relaxed mb-6 max-w-md`}>
                The most comprehensive online typing speed test platform. Measure your WPM, track your progress, and
                improve your typing skills with our professional tools and detailed analytics.
              </p>
              <div className="flex items-center space-x-4">
                {[
                  { icon: Github, href: "https://github.com", label: "GitHub" },
                  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                  { icon: Mail, href: "mailto:contact@typingmaster.com", label: "Email" },
                ].map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`w-10 h-10 rounded-xl ${
                        isDarkMode ? "bg-slate-800 hover:bg-slate-700" : "bg-white hover:bg-slate-100"
                      } flex items-center justify-center shadow-lg transition-colors`}
                    >
                      <social.icon className={`h-5 w-5 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`} />
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className={`font-bold text-lg mb-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>Quick Links</h4>
              <ul className="space-y-4">
                {[
                  { name: "Online Typing Test", href: "#typing-test" },
                  { name: "Typing Tips", href: "#blog" },
                  { name: "Why Speed Matters", href: "#about" },
                  { name: "FAQ", href: "#faq" },
                  { name: "Privacy Policy", href: "/privacy" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`${
                        isDarkMode ? "text-slate-400 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"
                      } transition-colors font-medium`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typing Resources */}
            <div>
              <h4 className={`font-bold text-lg mb-6 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                Typing Resources
              </h4>
              <ul className="space-y-4">
                {[
                  { name: "Beginner Typing Tests", href: "#difficulty-levels" },
                  { name: "Advanced Typing Tests", href: "#difficulty-levels" },
                  { name: "Typing Speed Calculator", href: "#typing-test" },
                  { name: "WPM Improvement Guide", href: "#blog" },
                  { name: "Touch Typing Tutorial", href: "#blog" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className={`${
                        isDarkMode ? "text-slate-400 hover:text-cyan-400" : "text-slate-600 hover:text-cyan-600"
                      } transition-colors font-medium`}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className={`border-t ${
              isDarkMode ? "border-slate-800" : "border-slate-200"
            } mt-12 pt-8 flex flex-col md:flex-row items-center justify-between`}
          >
            <p className={`${isDarkMode ? "text-slate-400" : "text-slate-600"} text-sm`}>
              © 2024 TypingMaster. All rights reserved. The best free online typing speed test.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <span className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>Made with</span>
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4 text-red-500" />
                <span className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                  for typing enthusiasts
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Enhanced Results Modal */}
      <Dialog open={showResults} onOpenChange={setShowResults}>
        <DialogContent
          className={`max-w-2xl ${
            isDarkMode ? "bg-slate-900 border-slate-700" : "bg-white border-slate-200"
          } rounded-3xl shadow-2xl`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8"
          >
            {(() => {
              const performance = getPerformanceData()
              return (
                <div className="text-center">
                  <motion.div
                    className={`w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br ${performance.bgColor} flex items-center justify-center text-6xl`}
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  >
                    {performance.animal}
                  </motion.div>

                  <motion.h2
                    className={`text-4xl font-bold mb-4 bg-gradient-to-r ${performance.color} bg-clip-text text-transparent`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    {performance.message}
                  </motion.h2>

                  <motion.p
                    className={`text-xl mb-8 ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    {performance.description}
                  </motion.p>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    {[
                      { label: "WPM", value: stats.wpm, icon: "⚡" },
                      {
                        label: "Accuracy",
                        value: `${stats.accuracy}%`,
                        icon: "🎯",
                      },
                      {
                        label: "Time",
                        value: `${stats.timeElapsed}s`,
                        icon: "⏱️",
                      },
                      { label: "Mistakes", value: stats.mistakes, icon: "❌" },
                    ].map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        className={`p-4 rounded-2xl ${isDarkMode ? "bg-slate-800" : "bg-slate-50"}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                      >
                        <div className="text-2xl mb-2">{stat.icon}</div>
                        <div className={`text-2xl font-bold mb-1 ${isDarkMode ? "text-white" : "text-slate-900"}`}>
                          {stat.value}
                        </div>
                        <div className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-4 justify-center mb-8">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        onClick={shareResults}
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold px-6 py-3 rounded-xl"
                      >
                        <Share2 className="h-4 w-4 mr-2" />
                        Share Results
                      </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        onClick={() => {
                          resetTest()
                          setShowResults(false)
                        }}
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-6 py-3 rounded-xl"
                      >
                        <RotateCcw className="h-4 w-4 mr-2" />
                        Take Another Test
                      </Button>
                    </motion.div>
                  </div>

                  <div className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"} text-center`}>
                    <p>Share your results and challenge your friends to beat your score!</p>
                  </div>
                </div>
              )
            })()}
          </motion.div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

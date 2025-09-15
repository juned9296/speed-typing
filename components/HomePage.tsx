"use client"
import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Play,
  RotateCcw,
  Share2,
  Clock,
  Target,
  Trophy,
  Keyboard,
  Type,
  Timer,
  Gauge,
  CheckCircle,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Menu,
  X,
  ArrowRight,
  BarChart3,
  BookOpen,
  Home,
  Info,
  Download,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

// Enhanced typing test content with more variety for each difficulty level
const typingTests = {
  beginner: [
    {
      id: 1,
      title: "Basic Typing Practice",
      text: "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is perfect for practicing your typing skills. Regular practice with simple sentences like this will help you build muscle memory and improve your typing speed gradually.",
      difficulty: "Beginner",
      estimatedTime: "1-2 min",
      color: "from-green-400 to-emerald-500",
    },
    {
      id: 2,
      title: "Everyday Words",
      text: "Learning to type faster is an important skill in today's digital world. Whether you are a student writing essays or a professional sending emails, good typing skills will save you time and increase your productivity. Practice makes perfect when it comes to typing speed.",
      difficulty: "Beginner",
      estimatedTime: "1-2 min",
      color: "from-green-400 to-emerald-500",
    },
    {
      id: 3,
      title: "Simple Sentences",
      text: "The sun shines brightly in the clear blue sky. Birds are singing beautiful songs in the tall green trees. Children are playing happily in the colorful playground. This is a wonderful day to practice typing and improve your keyboard skills with simple words.",
      difficulty: "Beginner",
      estimatedTime: "1-2 min",
      color: "from-green-400 to-emerald-500",
    },
    {
      id: 4,
      title: "Common Phrases",
      text: "Good morning and welcome to our typing practice session. Today we will focus on building your confidence with common words and phrases. Remember to keep your fingers on the home row keys and maintain a steady rhythm while typing these sentences.",
      difficulty: "Beginner",
      estimatedTime: "1-2 min",
      color: "from-green-400 to-emerald-500",
    },
    {
      id: 5,
      title: "Basic Communication",
      text: "Hello there, how are you doing today? I hope you are having a great time learning to type faster. Communication is very important in our daily lives, and being able to type quickly will help you express your thoughts more efficiently.",
      difficulty: "Beginner",
      estimatedTime: "1-2 min",
      color: "from-green-400 to-emerald-500",
    },
  ],
  intermediate: [
    {
      id: 6,
      title: "Professional Communication",
      text: "Effective communication in the workplace requires clear, concise, and well-structured messages. Whether drafting emails, creating reports, or participating in online meetings, your ability to type quickly and accurately directly impacts your professional efficiency and credibility in the modern business environment.",
      difficulty: "Intermediate",
      estimatedTime: "2-3 min",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 7,
      title: "Technology and Innovation",
      text: "The rapid advancement of technology continues to reshape how we work, learn, and communicate. From artificial intelligence to cloud computing, staying current with technological trends requires continuous learning and adaptation. Strong typing skills enable efficient research and knowledge acquisition in our digital age.",
      difficulty: "Intermediate",
      estimatedTime: "2-3 min",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 8,
      title: "Educational Excellence",
      text: "Modern education systems emphasize critical thinking, collaborative learning, and digital literacy. Students must develop comprehensive skills including research methodology, analytical reasoning, and effective presentation techniques. These competencies prepare them for success in an increasingly competitive global marketplace.",
      difficulty: "Intermediate",
      estimatedTime: "2-3 min",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 9,
      title: "Business Strategy",
      text: "Successful organizations implement strategic planning processes that align with market dynamics and customer expectations. Leadership teams must evaluate competitive landscapes, identify growth opportunities, and execute initiatives that drive sustainable performance improvements across all operational departments.",
      difficulty: "Intermediate",
      estimatedTime: "2-3 min",
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: 10,
      title: "Digital Transformation",
      text: "Companies worldwide are embracing digital transformation initiatives to enhance operational efficiency and customer experience. This comprehensive approach involves integrating advanced technologies, redesigning business processes, and fostering innovation culture throughout the organization to maintain competitive advantages.",
      difficulty: "Intermediate",
      estimatedTime: "2-3 min",
      color: "from-yellow-400 to-orange-500",
    },
  ],
  advanced: [
    {
      id: 11,
      title: "Complex Technical Content",
      text: "Advanced software development methodologies encompass various paradigms including object-oriented programming, functional programming, and reactive programming. Understanding these concepts requires not only theoretical knowledge but also practical implementation experience through extensive coding practice and collaborative development environments.",
      difficulty: "Advanced",
      estimatedTime: "3-4 min",
      color: "from-red-400 to-pink-500",
    },
    {
      id: 12,
      title: "Academic Research",
      text: "Contemporary research methodologies in interdisciplinary studies require comprehensive understanding of quantitative and qualitative analysis techniques. Researchers must synthesize information from multiple sources, critically evaluate evidence, and present findings through peer-reviewed publications that contribute meaningfully to their respective fields of study.",
      difficulty: "Advanced",
      estimatedTime: "3-4 min",
      color: "from-red-400 to-pink-500",
    },
    {
      id: 13,
      title: "Scientific Innovation",
      text: "Breakthrough discoveries in biotechnology, nanotechnology, and quantum computing represent paradigm shifts that fundamentally alter our understanding of natural phenomena. These revolutionary advances necessitate interdisciplinary collaboration between theoretical physicists, experimental researchers, and computational scientists to translate abstract concepts into practical applications.",
      difficulty: "Advanced",
      estimatedTime: "3-4 min",
      color: "from-red-400 to-pink-500",
    },
    {
      id: 14,
      title: "Philosophical Discourse",
      text: "Epistemological frameworks in contemporary philosophy examine the fundamental nature of knowledge, justified belief, and rational inquiry. Scholars debate whether objective truth exists independently of human perception, or whether our understanding is inevitably constrained by cognitive limitations and cultural conditioning that shape interpretive processes.",
      difficulty: "Advanced",
      estimatedTime: "3-4 min",
      color: "from-red-400 to-pink-500",
    },
    {
      id: 15,
      title: "Economic Theory",
      text: "Macroeconomic equilibrium models incorporate complex variables including monetary policy, fiscal interventions, international trade dynamics, and behavioral economics principles. These sophisticated frameworks attempt to predict market fluctuations, inflation patterns, and employment trends while accounting for psychological factors that influence consumer decision-making processes.",
      difficulty: "Advanced",
      estimatedTime: "3-4 min",
      color: "from-red-400 to-pink-500",
    },
  ],
}

// Default sentences for when no specific test is selected
const defaultSentences = [
  "Welcome to our professional online typing speed test. This comprehensive typing assessment will measure your words per minute (WPM), accuracy percentage, and overall typing performance. Regular practice with typing tests like this one can significantly improve your keyboard skills, boost productivity, and enhance your professional capabilities in today's digital workplace.",
  "Typing proficiency has become an essential skill in the modern digital era. Whether you're a student completing assignments, a professional managing correspondence, or someone pursuing personal development, the ability to type quickly and accurately can dramatically improve your efficiency and communication effectiveness.",
  "Our advanced typing test platform provides real-time feedback and comprehensive analytics to help you track your progress. With various difficulty levels and engaging content, you can customize your practice sessions to match your current skill level and gradually advance to more challenging typing exercises.",
  "Consistent practice is the key to developing exceptional typing skills. By dedicating just a few minutes each day to structured typing exercises, you can build muscle memory, improve finger dexterity, and achieve remarkable improvements in both speed and accuracy over time.",
  "The benefits of fast typing extend far beyond simple productivity gains. Enhanced typing skills can boost your confidence in digital communication, reduce physical strain from prolonged keyboard use, and open up new opportunities in careers that require extensive computer work.",
]

// Blog posts for SEO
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

export default function HomePage() {
  // State management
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
  const [testHistory, setTestHistory] = useState<TypingStats[]>([])
  const [isMobile, setIsMobile] = useState(false)

  // New state for tracking last used sentences to prevent consecutive duplicates
  const [lastUsedSentences, setLastUsedSentences] = useState<{
    beginner: number | null
    intermediate: number | null
    advanced: number | null
    default: number | null
  }>({
    beginner: null,
    intermediate: null,
    advanced: null,
    default: null,
  })

  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const inputRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Function to get a random sentence that's different from the last one
  const getRandomSentence = useCallback(
    (difficulty?: string) => {
      if (difficulty && typingTests[difficulty as keyof typeof typingTests]) {
        const tests = typingTests[difficulty as keyof typeof typingTests]
        const lastUsedIndex = lastUsedSentences[difficulty as keyof typeof lastUsedSentences]

        // If there's only one test or no last used index, return a random one
        if (tests.length <= 1) {
          return tests[0]
        }

        // Filter out the last used test to prevent consecutive duplicates
        const availableTests = tests.filter((_, index) => index !== lastUsedIndex)
        const randomIndex = Math.floor(Math.random() * availableTests.length)
        const selectedTest = availableTests[randomIndex]

        // Update the last used index for this difficulty
        const originalIndex = tests.findIndex((test) => test.id === selectedTest.id)
        setLastUsedSentences((prev) => ({
          ...prev,
          [difficulty]: originalIndex,
        }))

        return selectedTest
      } else {
        // Handle default sentences
        const lastUsedIndex = lastUsedSentences.default

        if (defaultSentences.length <= 1) {
          return { text: defaultSentences[0], difficulty: "Standard" }
        }

        const availableSentences = defaultSentences.filter((_, index) => index !== lastUsedIndex)
        const randomIndex = Math.floor(Math.random() * availableSentences.length)
        const selectedSentence = availableSentences[randomIndex]

        // Update the last used index for default sentences
        const originalIndex = defaultSentences.findIndex((sentence) => sentence === selectedSentence)
        setLastUsedSentences((prev) => ({
          ...prev,
          default: originalIndex,
        }))

        return { text: selectedSentence, difficulty: "Standard" }
      }
    },
    [lastUsedSentences],
  )

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Initialize audio context for sound feedback
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)()
      } catch (error) {
        console.log("Audio context not supported")
      }
      // Load test history from localStorage
      const savedHistory = localStorage.getItem("typingTestHistory")
      if (savedHistory) {
        setTestHistory(JSON.parse(savedHistory))
      }

      // Load last used sentences from localStorage
      const savedLastUsed = localStorage.getItem("lastUsedSentences")
      if (savedLastUsed) {
        setLastUsedSentences(JSON.parse(savedLastUsed))
      }
    }
  }, [])

  // Save last used sentences to localStorage whenever it changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("lastUsedSentences", JSON.stringify(lastUsedSentences))
    }
  }, [lastUsedSentences])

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

  // Initialize with a random default paragraph
  useEffect(() => {
    if (!currentTest && !currentParagraph) {
      const randomDefault = getRandomSentence()
      setCurrentParagraph(randomDefault.text)
    }
  }, [currentTest, currentParagraph, getRandomSentence])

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

  // Enhanced mobile-friendly typing handler
  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (!isStarted || isFinished || timeRemaining <= 0) return

      e.preventDefault()

      if (e.key === "Backspace") {
        if (currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1)
          setTypedText((prev) => prev.slice(0, -1))
        }
        return
      }

      if (e.key.length === 1) {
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

  // Mobile touch typing handler
  const handleMobileInput = useCallback(
    (inputValue: string) => {
      if (!isStarted || isFinished || timeRemaining <= 0) return

      // Handle backspace (when input is shorter than current typed text)
      if (inputValue.length < typedText.length) {
        const newLength = inputValue.length
        setTypedText(inputValue)
        setCurrentIndex(newLength)
        return
      }

      // Handle new character input
      if (inputValue.length > typedText.length) {
        const newChar = inputValue[inputValue.length - 1]
        const expectedChar = currentParagraph[currentIndex]
        const isCorrect = newChar === expectedChar

        playKeystrokeSound(isCorrect)

        if (!isCorrect) {
          setMistakes((prev) => prev + 1)
        }

        setTypedText(inputValue)
        setCurrentIndex(inputValue.length)

        if (inputValue.length >= currentParagraph.length) {
          setIsFinished(true)
          setShowResults(true)
        }
      }
    },
    [isStarted, isFinished, timeRemaining, currentIndex, currentParagraph, playKeystrokeSound, typedText],
  )

  // Add event listener for typing
  useEffect(() => {
    if (isStarted && !isFinished && !isMobile) {
      document.addEventListener("keydown", handleKeyPress)
      return () => document.removeEventListener("keydown", handleKeyPress)
    }
  }, [handleKeyPress, isStarted, isFinished, isMobile])

  // Enhanced start test function with random sentence selection
  const startTest = (test?: any) => {
    let selectedTest

    if (test) {
      // If a specific test is provided, get a random sentence from that difficulty
      selectedTest = getRandomSentence(test.difficulty.toLowerCase())
      setCurrentTest(selectedTest)
      setCurrentParagraph(selectedTest.text)
    } else {
      // If no specific test, get a random default sentence
      selectedTest = getRandomSentence()
      setCurrentTest(selectedTest)
      setCurrentParagraph(selectedTest.text)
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
      if (isMobile && textareaRef.current) {
        textareaRef.current.focus()
      } else if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 100)
  }

  // Enhanced reset test function with new random sentence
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

    // Get a new random default sentence
    const randomDefault = getRandomSentence()
    setCurrentParagraph(randomDefault.text)
  }

  // Save test results to history
  const saveTestResult = (result: TypingStats) => {
    const newHistory = [result, ...testHistory].slice(0, 10) // Keep last 10 results
    setTestHistory(newHistory)
    if (typeof window !== "undefined") {
      localStorage.setItem("typingTestHistory", JSON.stringify(newHistory))
    }
  }

  // Enhanced results sharing with better mobile support
  const shareResults = async () => {
    const text = `🎯 Online Typing Speed Test Results:\n⚡ WPM: ${stats.wpm}\n🎯 Accuracy: ${stats.accuracy}%\n📊 Difficulty: ${stats.difficulty}\n❌ Mistakes: ${stats.mistakes}\n⏱️ Time: ${stats.timeElapsed}s\n📝 Characters: ${stats.totalChars}\n\nTake the test: ${window.location.href}`

    try {
      if (navigator.share) {
        await navigator.share({
          title: "My Online Typing Speed Test Results",
          text: text,
          url: window.location.href,
        })
      } else {
        await navigator.clipboard.writeText(text)
        // Show success message
        alert("Results copied to clipboard!")
      }
    } catch (error) {
      try {
        await navigator.clipboard.writeText(text)
        alert("Results copied to clipboard!")
      } catch (clipboardError) {
        // Fallback for older browsers
        const textArea = document.createElement("textarea")
        textArea.value = text
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
        alert("Results copied to clipboard!")
      }
    }
  }

  // Download results as image
  const downloadResults = useCallback(() => {
    const canvas = document.createElement("canvas")
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = 800
    canvas.height = 600

    // Background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
    gradient.addColorStop(0, isDarkMode ? "#1e293b" : "#f8fafc")
    gradient.addColorStop(1, isDarkMode ? "#0f172a" : "#e2e8f0")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Title
    ctx.fillStyle = isDarkMode ? "#ffffff" : "#1e293b"
    ctx.font = "bold 32px Arial"
    ctx.textAlign = "center"
    ctx.fillText("Typing Speed Test Results", canvas.width / 2, 80)

    // Performance message
    const performance = getPerformanceData()
    ctx.font = "bold 24px Arial"
    ctx.fillStyle = "#06b6d4"
    ctx.fillText(performance.message, canvas.width / 2, 130)

    // Stats
    const statsData = [
      { label: "WPM", value: stats.wpm.toString(), x: 150, y: 220 },
      { label: "Accuracy", value: `${stats.accuracy}%`, x: 350, y: 220 },
      { label: "Time", value: `${stats.timeElapsed}s`, x: 550, y: 220 },
      { label: "Mistakes", value: stats.mistakes.toString(), x: 650, y: 220 },
    ]

    statsData.forEach((stat) => {
      // Stat value
      ctx.font = "bold 48px Arial"
      ctx.fillStyle = isDarkMode ? "#ffffff" : "#1e293b"
      ctx.textAlign = "center"
      ctx.fillText(stat.value, stat.x, stat.y)

      // Stat label
      ctx.font = "16px Arial"
      ctx.fillStyle = isDarkMode ? "#94a3b8" : "#64748b"
      ctx.fillText(stat.label, stat.x, stat.y + 30)
    })

    // Additional info
    ctx.font = "18px Arial"
    ctx.fillStyle = isDarkMode ? "#94a3b8" : "#64748b"
    ctx.textAlign = "center"
    ctx.fillText(`Difficulty: ${stats.difficulty}`, canvas.width / 2, 320)
    ctx.fillText(`Characters Typed: ${stats.totalChars}`, canvas.width / 2, 350)
    ctx.fillText(`Test Duration: ${testDuration} seconds`, canvas.width / 2, 380)

    // Footer
    ctx.font = "14px Arial"
    ctx.fillText("Generated by TypingMaster - Online Typing Speed Test", canvas.width / 2, 550)
    ctx.fillText(new Date().toLocaleDateString(), canvas.width / 2, 570)

    // Download
    const link = document.createElement("a")
    link.download = `typing-test-results-${Date.now()}.png`
    link.href = canvas.toDataURL()
    link.click()
  }, [stats, isDarkMode, testDuration])

  // Render paragraph with enhanced highlighting for mobile
  const renderParagraph = () => {
    const wordsPerLine = isMobile ? 8 : 15
    const currentWordIndex = typedText.split(" ").length - 1
    const startWordIndex = Math.max(0, currentWordIndex - wordsPerLine)
    const endWordIndex = Math.min(currentParagraph.split(" ").length, currentWordIndex + wordsPerLine * 2)

    const words = currentParagraph.split(" ")
    const visibleText = isStarted
      ? words.slice(startWordIndex, endWordIndex).join(" ")
      : currentParagraph.slice(0, isMobile ? 150 : 200) + "..."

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

  // Handle results completion
  useEffect(() => {
    if (isFinished && showResults) {
      const finalStats = calculateStats()
      saveTestResult(finalStats)
    }
  }, [isFinished, showResults, calculateStats])

  return (
    <div
      className={`overflow-x-hidden max-w-full min-h-screen transition-all duration-700 ${
        isDarkMode ? "dark bg-slate-900" : "bg-gradient-to-br from-slate-50 via-white to-cyan-50"
      }`}
    >
      {/* SEO-focused floating elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className={`absolute top-20 left-4 md:left-10 ${isDarkMode ? "text-slate-700/30" : "text-cyan-200/40"}`}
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
          <Keyboard className="h-8 w-8 md:h-12 md:w-12" />
        </motion.div>
        <motion.div
          className={`absolute top-40 right-4 md:right-20 ${isDarkMode ? "text-slate-700/30" : "text-cyan-200/40"}`}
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
          <Gauge className="h-8 w-8 md:h-10 md:w-10" />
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
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-5">
          <div className="flex items-center justify-between">
            {/* SEO-optimized logo */}
            <Link href="/" aria-label="TypingMaster - Online Typing Speed Test Home">
              <motion.div
                className="flex items-center space-x-2 md:space-x-4 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Type className="h-4 w-4 md:h-5 md:w-5 text-white" />
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl blur opacity-20"></div>
                </div>
                <div>
                  <h1
                    className={`text-lg md:text-2xl font-bold ${
                      isDarkMode ? "text-white" : "text-slate-900"
                    } tracking-tight`}
                  >
                    TypingMaster
                  </h1>
                  <p
                    className={`text-xs ${
                      isDarkMode ? "text-slate-400" : "text-slate-500"
                    } font-medium hidden md:block`}
                  >
                    Online Typing Speed Test
                  </p>
                </div>
              </motion.div>
            </Link>

            {/* Navigation with SEO-friendly links - Hidden on mobile */}
            <nav className="hidden lg:flex items-center space-x-8" role="navigation">
              {[
                { name: "Home", href: "#home", icon: Home },
                { name: "Test", href: "#typing-test", icon: Timer },
                { name: "Tips", href: "#blog", icon: BookOpen },
                { name: "About", href: "/about/", icon: Info },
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

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`h-8 w-8 md:h-10 md:w-10 rounded-xl ${
                  isDarkMode ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-600"
                }`}
              >
                {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
            </div>

            {/* Control buttons */}
            <div className="hidden md:flex items-center space-x-3">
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
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-4 md:px-6 py-2.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start Test
              </Button>
            </div>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-700/50"
              >
                <nav className="flex flex-col space-y-4">
                  {[
                    { name: "Home", href: "#home", icon: Home },
                    { name: "Test", href: "#typing-test", icon: Timer },
                    { name: "Tips", href: "#blog", icon: BookOpen },
                    { name: "About", href: "/about/", icon: Info },
                  ].map((item) => (
                    <Link key={item.name} href={item.href}>
                      <div
                        className={`flex items-center space-x-3 text-sm font-medium ${
                          isDarkMode ? "text-slate-300" : "text-slate-600"
                        } hover:text-cyan-500 transition-colors`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </div>
                    </Link>
                  ))}
                </nav>
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                      className={`h-8 w-8 rounded-lg ${
                        isDarkMode ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isSoundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`h-8 w-8 rounded-lg ${
                        isDarkMode ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                    </Button>
                  </div>
                  <Button
                    onClick={() => {
                      startTest()
                      setIsMobileMenuOpen(false)
                    }}
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-4 py-2 rounded-lg text-sm"
                  >
                    Start Test
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="container mx-auto px-4 md:px-6 py-8 md:py-16 max-w-7xl">
        {/* SEO-optimized hero section */}
        <section id="home" className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              className={`inline-block text-xs md:text-sm font-semibold tracking-wider uppercase mb-4 md:mb-6 px-3 md:px-4 py-2 rounded-full ${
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
              className={`text-4xl md:text-6xl lg:text-8xl font-bold mb-6 md:mb-8 ${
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
              className={`text-lg md:text-xl lg:text-2xl mb-12 md:mb-16 max-w-4xl mx-auto ${
                isDarkMode ? "text-slate-300" : "text-slate-600"
              } leading-relaxed font-light px-4`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Test your typing speed and accuracy with our professional online typing test. Each test presents a unique
              sentence to keep your practice fresh and engaging. Measure your WPM, track your progress, and improve your
              keyboard skills with real-time feedback.
            </motion.p>

            {/* Key benefits */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto mb-8 md:mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              {[
                {
                  icon: Timer,
                  label: "Real-time Results",
                  desc: "Instant WPM tracking",
                },
                {
                  icon: Target,
                  label: "Accuracy Focus",
                  desc: "Precision measurement",
                },
                {
                  icon: BarChart3,
                  label: "Progress Analytics",
                  desc: "Detailed insights",
                },
                {
                  icon: Trophy,
                  label: "Unique Content",
                  desc: "Fresh sentences every time",
                },
              ].map((benefit, index) => (
                <motion.div
                  key={benefit.label}
                  className={`p-4 md:p-6 rounded-xl ${
                    isDarkMode ? "bg-slate-800/50" : "bg-white/80"
                  } shadow-lg backdrop-blur-sm border ${isDarkMode ? "border-slate-700/50" : "border-slate-200/50"}`}
                  whileHover={{ scale: 1.05, y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <benefit.icon className="h-6 w-6 md:h-8 md:w-8 text-cyan-500 mx-auto mb-2 md:mb-3" />
                  <div className={`text-sm md:text-lg font-bold ${isDarkMode ? "text-white" : "text-slate-800"} mb-1`}>
                    {benefit.label}
                  </div>
                  <div className={`text-xs md:text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                    {benefit.desc}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>

        {/* Enhanced typing test section */}
        <section id="typing-test" className="mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* Stats display */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 lg:gap-16 mb-12 md:mb-16">
              {/* Timer circle */}
              <motion.div className="relative" whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                <div
                  className={`w-20 h-20 md:w-28 md:h-28 rounded-full border-4 border-cyan-400 flex items-center justify-center shadow-2xl ${
                    isDarkMode ? "bg-slate-800" : "bg-white"
                  } relative overflow-hidden`}
                >
                  <div className="text-center z-10">
                    <motion.div
                      className={`text-2xl md:text-3xl font-bold ${isDarkMode ? "text-white" : "text-slate-900"}`}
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
              <div className="flex flex-wrap items-center gap-4 md:gap-8 lg:gap-16">
                {[
                  {
                    label: "WPM",
                    value: stats.wpm,
                    icon: "⚡",
                    desc: "Words per minute",
                  },
                  {
                    label: "CPM",
                    value: stats.cpm,
                    icon: "📝",
                    desc: "Characters per minute",
                  },
                  {
                    label: "Accuracy",
                    value: `${stats.accuracy}%`,
                    icon: "🎯",
                    desc: "Typing accuracy",
                  },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <motion.div
                      className={`text-3xl md:text-5xl lg:text-6xl font-bold ${
                        isDarkMode ? "text-white" : "text-slate-900"
                      } mb-2`}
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
                      className={`text-xs md:text-sm font-medium ${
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
                className="text-center mb-12 md:mb-16"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }} className="inline-block">
                  <Button
                    onClick={() => startTest()}
                    className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-600 hover:via-blue-600 hover:to-indigo-700 text-white font-bold py-3 px-6 md:py-4 md:px-12 rounded-xl md:rounded-2xl text-base md:text-xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-500 relative overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    />
                    <span className="relative z-10 flex items-center gap-2 md:gap-3">
                      <Play className="h-4 w-4 md:h-6 md:w-6" />
                      Start Random Typing Test
                    </span>
                  </Button>
                </motion.div>
                <p className={`text-sm mt-4 ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                  ✨ Each test presents a unique sentence for fresh practice
                </p>
              </motion.div>
            )}

            {/* Progress bar */}
            <AnimatePresence>
              {isStarted && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-6 md:mb-8"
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
              } shadow-2xl rounded-2xl md:rounded-3xl overflow-hidden`}
            >
              <CardContent className="p-6 md:p-8 lg:p-12">
                {!isStarted ? (
                  <motion.div
                    className="text-center py-12 md:py-20"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <motion.div
                      className={`inline-flex items-center justify-center w-16 h-16 md:w-24 md:h-24 rounded-full ${
                        isDarkMode ? "bg-slate-700" : "bg-slate-100"
                      } mb-6 md:mb-8`}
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
                      <Type className={`h-8 w-8 md:h-12 md:w-12 ${isDarkMode ? "text-slate-400" : "text-slate-500"}`} />
                    </motion.div>
                    <h2
                      className={`text-2xl md:text-3xl font-bold mb-4 md:mb-6 ${
                        isDarkMode ? "text-white" : "text-slate-900"
                      }`}
                    >
                      Ready for a Fresh Typing Challenge?
                    </h2>
                    <p
                      className={`text-base md:text-lg ${
                        isDarkMode ? "text-slate-400" : "text-slate-600"
                      } max-w-2xl mx-auto leading-relaxed mb-6 md:mb-8 px-4`}
                    >
                      Our intelligent system selects a unique sentence for each test, ensuring you never practice the
                      same content twice in a row. This keeps your typing practice engaging and challenging.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 max-w-2xl mx-auto">
                      {["🔄 Unique sentences every test", "📊 Detailed analytics", "🎯 Accuracy tracking"].map(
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
                      className={`text-lg md:text-xl lg:text-2xl leading-relaxed font-medium tracking-wide ${
                        isDarkMode ? "text-slate-300" : "text-slate-700"
                      } mb-6 md:mb-8`}
                    >
                      {renderParagraph()}
                    </div>

                    {/* Mobile input field */}
                    {isMobile ? (
                      <div className="mb-6">
                        <textarea
                          ref={textareaRef}
                          value={typedText}
                          onChange={(e) => handleMobileInput(e.target.value)}
                          placeholder="Start typing here..."
                          className={`w-full text-lg md:text-xl leading-relaxed font-medium tracking-wide focus:outline-none resize-none min-h-[120px] p-4 md:p-6 rounded-2xl ${
                            isDarkMode
                              ? "bg-slate-900/50 text-slate-300 border border-slate-700/50 placeholder-slate-500"
                              : "bg-slate-50/50 text-slate-700 border border-slate-200/50 placeholder-slate-400"
                          } transition-all duration-300`}
                          disabled={!isStarted || isFinished}
                          autoFocus={isStarted}
                        />
                      </div>
                    ) : (
                      <div
                        ref={inputRef}
                        className={`text-lg md:text-xl lg:text-2xl leading-relaxed font-medium tracking-wide focus:outline-none cursor-text min-h-[100px] p-4 md:p-6 rounded-2xl ${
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
                            className={`inline-block w-1 h-6 md:h-7 ml-1 ${
                              isDarkMode ? "bg-cyan-400" : "bg-cyan-500"
                            } rounded-full`}
                            animate={{ opacity: [1, 0] }}
                            transition={{
                              duration: 1,
                              repeat: Number.POSITIVE_INFINITY,
                            }}
                          />
                        )}
                      </div>
                    )}

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-6 md:mt-8 pt-4 md:pt-6 border-t border-slate-200/50 dark:border-slate-700/50 gap-4">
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
                        New Random Test
                      </Button>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Typing difficulty levels with random selection */}
        <section id="difficulty-levels" className="mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <div className="text-center mb-12 md:mb-16">
              <h2
                className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 ${
                  isDarkMode ? "text-white" : "text-slate-900"
                }`}
              >
                Choose Your Typing Challenge
              </h2>
              <p
                className={`text-lg md:text-xl ${
                  isDarkMode ? "text-slate-400" : "text-slate-600"
                } max-w-3xl mx-auto px-4`}
              >
                Select a difficulty level and get a random sentence from our extensive collection. Each test guarantees
                a unique experience with no consecutive duplicates.
              </p>
            </div>
            {Object.entries(typingTests).map(([difficulty, tests], categoryIndex) => (
              <div key={difficulty} className="mb-8 md:mb-12">
                <motion.h3
                  className={`text-xl md:text-2xl font-bold mb-4 md:mb-6 ${
                    isDarkMode ? "text-white" : "text-slate-900"
                  } capitalize flex items-center gap-3 px-4`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.2 }}
                >
                  {difficulty === "beginner" && <span className="text-xl md:text-2xl">🌱</span>}
                  {difficulty === "intermediate" && <span className="text-xl md:text-2xl">🚀</span>}
                  {difficulty === "advanced" && <span className="text-xl md:text-2xl">⚡</span>}
                  {difficulty} Level ({tests.length} unique sentences)
                </motion.h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: categoryIndex * 0.2,
                    }}
                  >
                    <Card
                      className={`${
                        isDarkMode ? "bg-slate-800/50 border-slate-700/50" : "bg-white/80 border-slate-200/50"
                      } backdrop-blur-xl shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 group cursor-pointer h-full`}
                      onClick={() =>
                        startTest({ difficulty: difficulty.charAt(0).toUpperCase() + difficulty.slice(1) })
                      }
                    >
                      <CardContent className="p-6 md:p-8">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h4
                              className={`text-lg md:text-xl font-bold mb-2 ${
                                isDarkMode ? "text-white" : "text-slate-900"
                              } group-hover:text-cyan-500 transition-colors`}
                            >
                              Random {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Test
                            </h4>
                            <div className="flex items-center gap-3 mb-3">
                              <Badge className={`bg-gradient-to-r ${tests[0].color} text-white font-semibold`}>
                                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                              </Badge>
                              <span
                                className={`text-sm ${
                                  isDarkMode ? "text-slate-400" : "text-slate-600"
                                } flex items-center gap-1`}
                              >
                                <Clock className="h-4 w-4" />
                                {tests[0].estimatedTime}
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
                              className={`h-5 w-5 md:h-6 md:w-6 ${
                                isDarkMode ? "text-slate-400" : "text-slate-600"
                              } group-hover:text-white transition-colors`}
                            />
                          </motion.div>
                        </div>
                        <p className={`${isDarkMode ? "text-slate-400" : "text-slate-600"} mb-6 leading-relaxed`}>
                          Get a random sentence from our collection of {tests.length} unique {difficulty} level texts.
                          Each test provides fresh content to keep your practice engaging and challenging.
                        </p>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
                            Start Random {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Test
                            <ArrowRight className="h-4 w-4 ml-2" />
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Enhanced Results Modal with working Share and Download buttons */}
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
              className="p-6 md:p-8"
            >
              {(() => {
                const performance = getPerformanceData()
                return (
                  <div className="text-center">
                    <motion.div
                      className={`w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 md:mb-8 rounded-full bg-gradient-to-br ${performance.bgColor} flex items-center justify-center text-4xl md:text-6xl`}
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
                      className={`text-2xl md:text-4xl font-bold mb-3 md:mb-4 bg-gradient-to-r ${performance.color} bg-clip-text text-transparent`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      {performance.message}
                    </motion.h2>
                    <motion.p
                      className={`text-lg md:text-xl mb-6 md:mb-8 ${isDarkMode ? "text-slate-300" : "text-slate-700"}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                    >
                      {performance.description}
                    </motion.p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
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
                          className={`p-3 md:p-4 rounded-2xl ${isDarkMode ? "bg-slate-800" : "bg-slate-50"}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                        >
                          <div className="text-xl md:text-2xl mb-2">{stat.icon}</div>
                          <div
                            className={`text-xl md:text-2xl font-bold mb-1 ${
                              isDarkMode ? "text-white" : "text-slate-900"
                            }`}
                          >
                            {stat.value}
                          </div>
                          <div className={`text-xs md:text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"}`}>
                            {stat.label}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex flex-col md:flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          onClick={shareResults}
                          className="w-full md:w-auto bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold px-6 py-3 rounded-xl"
                        >
                          <Share2 className="h-4 w-4 mr-2" />
                          Share Results
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          onClick={downloadResults}
                          className="w-full md:w-auto bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold px-6 py-3 rounded-xl"
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download Results
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button
                          onClick={() => {
                            resetTest()
                            setShowResults(false)
                          }}
                          className="w-full md:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold px-6 py-3 rounded-xl"
                        >
                          <RotateCcw className="h-4 w-4 mr-2" />
                          Try Another Random Test
                        </Button>
                      </motion.div>
                    </div>

                    <div className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-600"} text-center`}>
                      <p>Ready for another unique typing challenge? Each new test brings fresh content!</p>
                    </div>
                  </div>
                )
              })()}
            </motion.div>
          </DialogContent>
        </Dialog>

        {/* Hidden canvas for download functionality */}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </main>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "TypingMaster - Online Typing Speed Test with Unique Content",
            description:
              "Professional online typing speed test with unique sentences for every test. Measure your WPM, accuracy, and improve typing skills with fresh content that never repeats consecutively.",
            url: "https://your-domain.com",
            applicationCategory: "EducationalApplication",
            operatingSystem: "Web Browser",
            browserRequirements: "Requires JavaScript",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              ratingCount: "75000",
              bestRating: "5",
              worstRating: "1",
            },
            author: {
              "@type": "Organization",
              name: "TypingMaster Team",
              url: "https://your-domain.com",
            },
            publisher: {
              "@type": "Organization",
              name: "TypingMaster",
              logo: {
                "@type": "ImageObject",
                url: "https://your-domain.com/logo.png",
              },
            },
          }),
        }}
      />
    </div>
  )
}

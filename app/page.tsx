"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import {
  ArrowRight,
  Shield,
  Zap,
  Globe,
  Lock,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Wallet,
  Users,
  ChevronRight,
  Menu,
  X,
  CheckCircle2,
  Play,
  Star
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Ticker {
  symbol: string
  price: number
  change: number
}

const tickers: Ticker[] = [
  { symbol: "BTC/USD", price: 67432.50, change: 1.86 },
  { symbol: "ETH/USD", price: 3456.78, change: -1.29 },
  { symbol: "SOL/USD", price: 178.23, change: 7.52 },
  { symbol: "EUR/USD", price: 1.0847, change: 0.11 },
  { symbol: "AAPL", price: 189.45, change: 1.72 },
  { symbol: "NVDA", price: 924.78, change: 3.45 },
]

const features = [
  {
    icon: Zap,
    title: "Quantum-Speed Execution",
    description: "Execute trades in microseconds with our cutting-edge quantum-optimized infrastructure."
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description: "Multi-layer encryption, cold storage, and 24/7 monitoring protect your assets."
  },
  {
    icon: Globe,
    title: "Global Markets",
    description: "Access crypto, forex, and stock markets all in one unified platform."
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Professional-grade charts, indicators, and AI-powered market insights."
  },
  {
    icon: Wallet,
    title: "Multi-Asset Wallet",
    description: "Securely store and manage all your digital and traditional assets."
  },
  {
    icon: Lock,
    title: "Regulatory Compliant",
    description: "Fully licensed and regulated in major financial jurisdictions worldwide."
  },
]

const stats = [
  { value: "$2.8T+", label: "Trading Volume" },
  { value: "150+", label: "Countries" },
  { value: "12M+", label: "Active Traders" },
  { value: "99.99%", label: "Uptime" },
]

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Crypto Fund Manager",
    content: "Quantum Cyber has transformed how we execute large-volume trades. The speed and reliability are unmatched.",
    rating: 5
  },
  {
    name: "Marcus Rodriguez",
    role: "Forex Trader",
    content: "Finally, a platform that combines crypto, forex, and stocks. The unified experience saves me hours every day.",
    rating: 5
  },
  {
    name: "Emily Watson",
    role: "Retail Investor",
    content: "The interface is so intuitive. I went from beginner to confident trader in just weeks.",
    rating: 5
  },
]

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentTickers, setCurrentTickers] = useState(tickers)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTickers(prev => prev.map(ticker => ({
        ...ticker,
        price: ticker.price * (1 + (Math.random() - 0.5) * 0.001),
        change: ticker.change + (Math.random() - 0.5) * 0.1
      })))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg glow-primary">
                <span className="text-primary-foreground font-bold text-lg">QC</span>
              </div>
              <span className="font-bold text-xl hidden sm:inline-block">Quantum Cyber</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/markets" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Markets
              </Link>
              <Link href="/trade/spot" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Trade
              </Link>
              <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Button variant="ghost" size="sm">Sign In</Button>
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <Button 
              variant="ghost" 
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border p-4">
            <nav className="flex flex-col gap-2">
              <Link href="/markets" className="px-4 py-2 hover:bg-secondary rounded-md">Markets</Link>
              <Link href="/trade/spot" className="px-4 py-2 hover:bg-secondary rounded-md">Trade</Link>
              <Link href="#features" className="px-4 py-2 hover:bg-secondary rounded-md">Features</Link>
              <Link href="#pricing" className="px-4 py-2 hover:bg-secondary rounded-md">Pricing</Link>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" className="flex-1">Sign In</Button>
                <Button className="flex-1 bg-primary text-primary-foreground">Get Started</Button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Live Ticker */}
      <div className="bg-secondary/50 border-b border-border overflow-hidden">
        <div className="flex animate-marquee">
          {[...currentTickers, ...currentTickers].map((ticker, idx) => (
            <div
              key={`${ticker.symbol}-${idx}`}
              className="flex items-center gap-3 px-6 py-2 whitespace-nowrap border-r border-border/50"
            >
              <span className="font-medium text-sm">{ticker.symbol}</span>
              <span className="font-mono text-sm">
                ${ticker.price < 10 ? ticker.price.toFixed(4) : ticker.price.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </span>
              <span className={cn(
                "flex items-center gap-1 text-xs font-medium",
                ticker.change >= 0 ? "text-success" : "text-destructive"
              )}>
                {ticker.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {ticker.change >= 0 ? "+" : ""}{ticker.change.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
        <style jsx>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 25s linear infinite;
          }
        `}</style>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 py-20 lg:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="outline" className="mb-6 border-primary/50 text-primary">
              <Zap className="h-3 w-3 mr-1" />
              Now with AI-Powered Trading Signals
            </Badge>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
              Trade the Future with{" "}
              <span className="text-primary">Quantum Speed</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              The world&apos;s most powerful trading platform. Access crypto, forex, and stocks with 
              institutional-grade tools and microsecond execution.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary" asChild>
                <Link href="/trade/spot">
                  Start Trading <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="group">
                <Play className="h-4 w-4 mr-2 group-hover:text-primary transition-colors" />
                Watch Demo
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-success" />
                SOC 2 Certified
              </div>
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-success" />
                256-bit Encryption
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                Fully Regulated
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-border bg-secondary/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Features</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Everything You Need to Trade Like a Pro
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional-grade tools, institutional liquidity, and unmatched security — all in one platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <Card key={idx} className="bg-card/50 hover:bg-card transition-colors group">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Preview */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="outline" className="mb-4">Platform</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                A Trading Interface Built for Speed
              </h2>
              <p className="text-muted-foreground mb-8">
                Our platform is designed from the ground up for professional traders. 
                Real-time data, advanced charting, and instant execution — all in a 
                beautiful, intuitive interface.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  "Real-time price charts with 100+ indicators",
                  "One-click trading with customizable hotkeys",
                  "Advanced order types including OCO and trailing stops",
                  "Multi-monitor support and customizable layouts"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-success flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <Button className="bg-primary text-primary-foreground" asChild>
                <Link href="/trade/spot">
                  Try the Platform <ChevronRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-video bg-card rounded-xl border border-border overflow-hidden shadow-2xl">
                <div className="h-8 bg-secondary border-b border-border flex items-center gap-2 px-4">
                  <div className="w-3 h-3 rounded-full bg-destructive/50" />
                  <div className="w-3 h-3 rounded-full bg-primary/50" />
                  <div className="w-3 h-3 rounded-full bg-success/50" />
                  <span className="text-xs text-muted-foreground ml-2">BTC/USD — Quantum Cyber Trading</span>
                </div>
                <div className="p-4 space-y-3">
                  {/* Mock Chart */}
                  <div className="h-32 bg-secondary/50 rounded-lg flex items-end justify-around px-2 pb-2">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <div 
                        key={i}
                        className="w-2 bg-success/80 rounded-t"
                        style={{ height: `${20 + Math.random() * 80}%` }}
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-secondary/50 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Price</div>
                      <div className="font-mono font-bold text-success">$67,432.50</div>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">24h Change</div>
                      <div className="font-mono font-bold text-success">+1.86%</div>
                    </div>
                    <div className="bg-secondary/50 rounded-lg p-3">
                      <div className="text-xs text-muted-foreground mb-1">Volume</div>
                      <div className="font-mono font-bold">$24.5B</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Millions of Traders
            </h2>
            <p className="text-muted-foreground">
              See what our community has to say about Quantum Cyber.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="bg-card/50">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">&quot;{testimonial.content}&quot;</p>
                  <div>
                    <div className="font-medium">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Ready to Trade at Quantum Speed?
            </h2>
            <p className="text-muted-foreground mb-8">
              Join millions of traders who trust Quantum Cyber for their crypto, forex, and stock trading needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-background h-12"
              />
              <Button size="lg" className="bg-primary text-primary-foreground whitespace-nowrap">
                Get Started Free
              </Button>
            </div>
            
            <p className="text-xs text-muted-foreground mt-4">
              No credit card required. Start trading in minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                  <span className="text-primary-foreground font-bold text-lg">QC</span>
                </div>
                <span className="font-bold text-xl">Quantum Cyber</span>
              </Link>
              <p className="text-sm text-muted-foreground max-w-xs">
                The world&apos;s most powerful trading platform for crypto, forex, and stocks.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/trade/spot" className="hover:text-foreground">Spot Trading</Link></li>
                <li><Link href="#" className="hover:text-foreground">Margin Trading</Link></li>
                <li><Link href="#" className="hover:text-foreground">Futures</Link></li>
                <li><Link href="#" className="hover:text-foreground">Staking</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">About Us</Link></li>
                <li><Link href="#" className="hover:text-foreground">Careers</Link></li>
                <li><Link href="#" className="hover:text-foreground">Press</Link></li>
                <li><Link href="#" className="hover:text-foreground">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-foreground">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-foreground">Terms of Service</Link></li>
                <li><Link href="#" className="hover:text-foreground">Risk Disclosure</Link></li>
                <li><Link href="#" className="hover:text-foreground">Compliance</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              2024 Quantum Cyber LLC. All rights reserved.
            </p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <Link href="#" className="text-muted-foreground hover:text-foreground">
                <Users className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

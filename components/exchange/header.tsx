"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Bell, 
  User, 
  ChevronDown, 
  Wallet,
  Settings,
  LogOut,
  Menu,
  X
} from "lucide-react"

export function ExchangeHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center px-4 gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded">
            <span className="text-primary-foreground font-bold text-sm">QC</span>
          </div>
          <span className="font-bold text-lg hidden sm:inline-block">Quantum Cyber</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 ml-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1">
                Trade <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem asChild>
                <Link href="/trade/spot">Spot Trading</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/trade/margin">Margin Trading</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/trade/futures">Futures</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1">
                Markets <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem asChild>
                <Link href="/markets?type=crypto">Crypto</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/markets?type=forex">Forex</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/markets?type=stocks">Stocks</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" asChild>
            <Link href="/portfolio">Portfolio</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1">
                Earn <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Staking</DropdownMenuItem>
              <DropdownMenuItem>Savings</DropdownMenuItem>
              <DropdownMenuItem>Liquidity Pools</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* Search */}
        <div className="flex-1 max-w-sm hidden lg:flex">
          <div className="relative w-full">
            <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search markets..."
              className="pl-9 h-8 bg-secondary border-0"
            />
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2 ml-auto">
          {/* Portfolio Balance */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-secondary">
            <Wallet className="h-4 w-4 text-primary" />
            <span className="text-sm font-mono">$125,432.58</span>
          </div>

          {/* Deposit Button */}
          <Button size="sm" className="hidden sm:flex bg-primary text-primary-foreground hover:bg-primary/90">
            Deposit
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-4 w-4" />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-primary" />
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Wallet className="mr-2 h-4 w-4" />
                Wallet
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem className="text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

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
        <div className="md:hidden border-t border-border bg-background p-4">
          <nav className="flex flex-col gap-2">
            <Link href="/trade/spot" className="px-3 py-2 rounded-md hover:bg-secondary">
              Spot Trading
            </Link>
            <Link href="/trade/margin" className="px-3 py-2 rounded-md hover:bg-secondary">
              Margin Trading
            </Link>
            <Link href="/markets" className="px-3 py-2 rounded-md hover:bg-secondary">
              Markets
            </Link>
            <Link href="/portfolio" className="px-3 py-2 rounded-md hover:bg-secondary">
              Portfolio
            </Link>
            <Button className="mt-2 bg-primary text-primary-foreground">
              Deposit
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

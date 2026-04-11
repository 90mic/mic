"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

interface TickerItem {
  symbol: string
  price: number
  change: number
  changePercent: number
}

const initialTickers: TickerItem[] = [
  { symbol: "BTC/USD", price: 67432.50, change: 1234.50, changePercent: 1.86 },
  { symbol: "ETH/USD", price: 3456.78, change: -45.32, changePercent: -1.29 },
  { symbol: "EUR/USD", price: 1.0847, change: 0.0012, changePercent: 0.11 },
  { symbol: "AAPL", price: 189.45, change: 3.21, changePercent: 1.72 },
  { symbol: "SOL/USD", price: 178.23, change: 12.45, changePercent: 7.52 },
  { symbol: "GBP/USD", price: 1.2654, change: -0.0034, changePercent: -0.27 },
  { symbol: "GOOGL", price: 174.32, change: 2.15, changePercent: 1.25 },
  { symbol: "XRP/USD", price: 0.6234, change: 0.0123, changePercent: 2.01 },
]

export function PriceTicker() {
  const [tickers, setTickers] = useState(initialTickers)

  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prev => prev.map(ticker => {
        const variance = ticker.price * 0.001 * (Math.random() - 0.5)
        const newPrice = ticker.price + variance
        const newChange = ticker.change + variance
        const newChangePercent = (newChange / (newPrice - newChange)) * 100
        return {
          ...ticker,
          price: newPrice,
          change: newChange,
          changePercent: newChangePercent,
        }
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price: number) => {
    if (price < 10) return price.toFixed(4)
    if (price < 1000) return price.toFixed(2)
    return price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  }

  return (
    <div className="w-full bg-secondary/50 border-b border-border overflow-hidden">
      <div className="flex animate-scroll">
        {[...tickers, ...tickers].map((ticker, idx) => (
          <div
            key={`${ticker.symbol}-${idx}`}
            className="flex items-center gap-3 px-6 py-2 whitespace-nowrap border-r border-border/50"
          >
            <span className="font-medium text-sm">{ticker.symbol}</span>
            <span className="font-mono text-sm">${formatPrice(ticker.price)}</span>
            <span 
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                ticker.change >= 0 ? "text-success" : "text-destructive"
              )}
            >
              {ticker.change >= 0 ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {ticker.changePercent >= 0 ? "+" : ""}{ticker.changePercent.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}

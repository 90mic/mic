"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface Trade {
  id: string
  price: number
  amount: number
  time: string
  side: "buy" | "sell"
}

const generateTrade = (basePrice: number): Trade => {
  const side = Math.random() > 0.5 ? "buy" : "sell"
  const priceVariance = basePrice * 0.001 * (Math.random() - 0.5)
  return {
    id: Math.random().toString(36).substr(2, 9),
    price: basePrice + priceVariance,
    amount: Math.random() * 0.5 + 0.01,
    time: new Date().toLocaleTimeString("en-US", { 
      hour: "2-digit", 
      minute: "2-digit", 
      second: "2-digit",
      hour12: false 
    }),
    side,
  }
}

interface RecentTradesProps {
  basePrice?: number
}

export function RecentTrades({ basePrice = 67432.50 }: RecentTradesProps) {
  const [trades, setTrades] = useState<Trade[]>([])

  useEffect(() => {
    // Initialize with some trades
    const initialTrades = Array.from({ length: 20 }, () => generateTrade(basePrice))
    setTrades(initialTrades)

    // Add new trades periodically
    const interval = setInterval(() => {
      setTrades(prev => {
        const newTrade = generateTrade(basePrice)
        return [newTrade, ...prev.slice(0, 19)]
      })
    }, 1500)

    return () => clearInterval(interval)
  }, [basePrice])

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <CardTitle className="text-sm font-medium">Recent Trades</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        {/* Header */}
        <div className="grid grid-cols-3 text-xs text-muted-foreground px-4 py-1 border-b border-border">
          <span>Price (USD)</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Time</span>
        </div>

        {/* Trades List */}
        <div className="overflow-y-auto h-[calc(100%-24px)]">
          {trades.map((trade, idx) => (
            <div 
              key={trade.id}
              className={cn(
                "grid grid-cols-3 text-xs py-1 px-4 hover:bg-secondary/50 transition-colors",
                idx === 0 && "animate-pulse"
              )}
            >
              <span className={cn(
                "font-mono",
                trade.side === "buy" ? "text-success" : "text-destructive"
              )}>
                {trade.price.toFixed(2)}
              </span>
              <span className="font-mono text-right">
                {trade.amount.toFixed(5)}
              </span>
              <span className="font-mono text-right text-muted-foreground">
                {trade.time}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

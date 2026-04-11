"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Star, Search, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface Market {
  symbol: string
  name: string
  price: number
  change: number
  volume: string
  type: "crypto" | "forex" | "stock"
  favorite?: boolean
}

const markets: Market[] = [
  { symbol: "BTC/USD", name: "Bitcoin", price: 67432.50, change: 1.86, volume: "24.5B", type: "crypto" },
  { symbol: "ETH/USD", name: "Ethereum", price: 3456.78, change: -1.29, volume: "12.3B", type: "crypto" },
  { symbol: "SOL/USD", name: "Solana", price: 178.23, change: 7.52, volume: "4.2B", type: "crypto" },
  { symbol: "XRP/USD", name: "Ripple", price: 0.6234, change: 2.01, volume: "2.1B", type: "crypto" },
  { symbol: "BNB/USD", name: "BNB", price: 612.45, change: -0.54, volume: "1.8B", type: "crypto" },
  { symbol: "ADA/USD", name: "Cardano", price: 0.4521, change: 3.21, volume: "890M", type: "crypto" },
  { symbol: "DOGE/USD", name: "Dogecoin", price: 0.1234, change: -2.34, volume: "1.2B", type: "crypto" },
  { symbol: "EUR/USD", name: "Euro", price: 1.0847, change: 0.11, volume: "156B", type: "forex" },
  { symbol: "GBP/USD", name: "British Pound", price: 1.2654, change: -0.27, volume: "98B", type: "forex" },
  { symbol: "USD/JPY", name: "Japanese Yen", price: 154.32, change: 0.45, volume: "112B", type: "forex" },
  { symbol: "AUD/USD", name: "Australian Dollar", price: 0.6521, change: -0.89, volume: "45B", type: "forex" },
  { symbol: "AAPL", name: "Apple Inc.", price: 189.45, change: 1.72, volume: "52M", type: "stock" },
  { symbol: "GOOGL", name: "Alphabet Inc.", price: 174.32, change: 1.25, volume: "28M", type: "stock" },
  { symbol: "MSFT", name: "Microsoft", price: 428.56, change: 0.89, volume: "21M", type: "stock" },
  { symbol: "NVDA", name: "NVIDIA", price: 924.78, change: 3.45, volume: "45M", type: "stock" },
  { symbol: "TSLA", name: "Tesla", price: 178.92, change: -1.23, volume: "89M", type: "stock" },
]

export function MarketList() {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [favorites, setFavorites] = useState<string[]>(["BTC/USD", "ETH/USD"])

  const toggleFavorite = (symbol: string) => {
    setFavorites(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    )
  }

  const filteredMarkets = markets.filter(market => {
    const matchesSearch = market.symbol.toLowerCase().includes(search.toLowerCase()) ||
                         market.name.toLowerCase().includes(search.toLowerCase())
    
    if (activeTab === "favorites") return favorites.includes(market.symbol) && matchesSearch
    if (activeTab === "all") return matchesSearch
    return market.type === activeTab && matchesSearch
  })

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <CardTitle className="text-sm font-medium">Markets</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0 flex flex-col">
        {/* Search */}
        <div className="px-3 pb-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 h-8 text-xs bg-secondary border-0"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="px-3 pb-2">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full h-7 bg-secondary">
              <TabsTrigger value="favorites" className="flex-1 text-xs px-1 h-5">
                <Star className="h-3 w-3" />
              </TabsTrigger>
              <TabsTrigger value="all" className="flex-1 text-xs px-1 h-5">All</TabsTrigger>
              <TabsTrigger value="crypto" className="flex-1 text-xs px-1 h-5">Crypto</TabsTrigger>
              <TabsTrigger value="forex" className="flex-1 text-xs px-1 h-5">Forex</TabsTrigger>
              <TabsTrigger value="stock" className="flex-1 text-xs px-1 h-5">Stocks</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Header */}
        <div className="grid grid-cols-[20px_1fr_1fr_1fr] text-xs text-muted-foreground px-3 py-1 border-b border-border">
          <span></span>
          <span>Pair</span>
          <span className="text-right">Price</span>
          <span className="text-right">24h %</span>
        </div>

        {/* Market List */}
        <div className="flex-1 overflow-y-auto">
          {filteredMarkets.map(market => (
            <div 
              key={market.symbol}
              className="grid grid-cols-[20px_1fr_1fr_1fr] items-center text-xs py-2 px-3 hover:bg-secondary/50 cursor-pointer transition-colors"
            >
              <button
                onClick={() => toggleFavorite(market.symbol)}
                className="p-0"
              >
                <Star 
                  className={cn(
                    "h-3 w-3",
                    favorites.includes(market.symbol) 
                      ? "fill-primary text-primary" 
                      : "text-muted-foreground hover:text-foreground"
                  )}
                />
              </button>
              <div>
                <span className="font-medium">{market.symbol}</span>
              </div>
              <span className="font-mono text-right">
                ${market.price < 10 ? market.price.toFixed(4) : market.price.toLocaleString()}
              </span>
              <span className={cn(
                "flex items-center justify-end gap-1 font-medium",
                market.change >= 0 ? "text-success" : "text-destructive"
              )}>
                {market.change >= 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {market.change >= 0 ? "+" : ""}{market.change.toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

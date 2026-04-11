"use client"

import { useState } from "react"
import Link from "next/link"
import { ExchangeHeader } from "@/components/exchange/header"
import { PriceTicker } from "@/components/exchange/price-ticker"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Star, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight,
  Filter,
  ChevronUp,
  ChevronDown
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Asset {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  volume24h: string
  marketCap: string
  type: "crypto" | "forex" | "stock"
  logo?: string
  sparkline?: number[]
}

const assets: Asset[] = [
  { id: "1", symbol: "BTC", name: "Bitcoin", price: 67432.50, change24h: 1.86, volume24h: "$24.5B", marketCap: "$1.32T", type: "crypto", sparkline: [65000, 66500, 65800, 67000, 66800, 67200, 67432] },
  { id: "2", symbol: "ETH", name: "Ethereum", price: 3456.78, change24h: -1.29, volume24h: "$12.3B", marketCap: "$415B", type: "crypto", sparkline: [3500, 3480, 3520, 3490, 3470, 3460, 3456] },
  { id: "3", symbol: "SOL", name: "Solana", price: 178.23, change24h: 7.52, volume24h: "$4.2B", marketCap: "$78B", type: "crypto", sparkline: [165, 168, 172, 175, 174, 176, 178] },
  { id: "4", symbol: "XRP", name: "Ripple", price: 0.6234, change24h: 2.01, volume24h: "$2.1B", marketCap: "$34B", type: "crypto", sparkline: [0.61, 0.615, 0.608, 0.612, 0.618, 0.62, 0.623] },
  { id: "5", symbol: "BNB", name: "BNB", price: 612.45, change24h: -0.54, volume24h: "$1.8B", marketCap: "$91B", type: "crypto", sparkline: [618, 615, 612, 614, 610, 612, 612] },
  { id: "6", symbol: "ADA", name: "Cardano", price: 0.4521, change24h: 3.21, volume24h: "$890M", marketCap: "$16B", type: "crypto", sparkline: [0.44, 0.442, 0.445, 0.448, 0.45, 0.451, 0.452] },
  { id: "7", symbol: "DOGE", name: "Dogecoin", price: 0.1234, change24h: -2.34, volume24h: "$1.2B", marketCap: "$17.6B", type: "crypto", sparkline: [0.128, 0.126, 0.125, 0.124, 0.123, 0.124, 0.123] },
  { id: "8", symbol: "AVAX", name: "Avalanche", price: 38.45, change24h: 4.12, volume24h: "$567M", marketCap: "$14.8B", type: "crypto", sparkline: [37, 37.5, 38, 37.8, 38.2, 38.3, 38.45] },
  { id: "9", symbol: "LINK", name: "Chainlink", price: 14.67, change24h: 1.89, volume24h: "$412M", marketCap: "$8.6B", type: "crypto", sparkline: [14.2, 14.4, 14.5, 14.45, 14.55, 14.6, 14.67] },
  { id: "10", symbol: "DOT", name: "Polkadot", price: 7.23, change24h: -0.89, volume24h: "$234M", marketCap: "$9.8B", type: "crypto", sparkline: [7.3, 7.28, 7.25, 7.22, 7.24, 7.23, 7.23] },
  { id: "11", symbol: "EUR/USD", name: "Euro / US Dollar", price: 1.0847, change24h: 0.11, volume24h: "$156B", marketCap: "-", type: "forex", sparkline: [1.082, 1.083, 1.084, 1.0835, 1.0845, 1.0842, 1.0847] },
  { id: "12", symbol: "GBP/USD", name: "British Pound / USD", price: 1.2654, change24h: -0.27, volume24h: "$98B", marketCap: "-", type: "forex", sparkline: [1.27, 1.268, 1.267, 1.266, 1.265, 1.266, 1.265] },
  { id: "13", symbol: "USD/JPY", name: "US Dollar / Yen", price: 154.32, change24h: 0.45, volume24h: "$112B", marketCap: "-", type: "forex", sparkline: [153.5, 153.8, 154, 154.1, 154.2, 154.25, 154.32] },
  { id: "14", symbol: "AUD/USD", name: "Australian Dollar / USD", price: 0.6521, change24h: -0.89, volume24h: "$45B", marketCap: "-", type: "forex", sparkline: [0.658, 0.656, 0.655, 0.654, 0.653, 0.652, 0.652] },
  { id: "15", symbol: "USD/CAD", name: "US Dollar / CAD", price: 1.3645, change24h: 0.23, volume24h: "$38B", marketCap: "-", type: "forex", sparkline: [1.362, 1.363, 1.3635, 1.364, 1.3645, 1.3642, 1.3645] },
  { id: "16", symbol: "AAPL", name: "Apple Inc.", price: 189.45, change24h: 1.72, volume24h: "52M", marketCap: "$2.94T", type: "stock", sparkline: [186, 187, 188, 187.5, 188.5, 189, 189.45] },
  { id: "17", symbol: "GOOGL", name: "Alphabet Inc.", price: 174.32, change24h: 1.25, volume24h: "28M", marketCap: "$2.15T", type: "stock", sparkline: [172, 173, 172.5, 173.5, 174, 174.2, 174.32] },
  { id: "18", symbol: "MSFT", name: "Microsoft Corp.", price: 428.56, change24h: 0.89, volume24h: "21M", marketCap: "$3.18T", type: "stock", sparkline: [425, 426, 427, 426.5, 428, 428.3, 428.56] },
  { id: "19", symbol: "NVDA", name: "NVIDIA Corp.", price: 924.78, change24h: 3.45, volume24h: "45M", marketCap: "$2.27T", type: "stock", sparkline: [895, 900, 910, 915, 920, 922, 924.78] },
  { id: "20", symbol: "TSLA", name: "Tesla Inc.", price: 178.92, change24h: -1.23, volume24h: "89M", marketCap: "$570B", type: "stock", sparkline: [182, 180, 179, 180, 179.5, 179, 178.92] },
  { id: "21", symbol: "AMZN", name: "Amazon.com Inc.", price: 185.67, change24h: 2.15, volume24h: "35M", marketCap: "$1.93T", type: "stock", sparkline: [182, 183, 184, 183.5, 185, 185.5, 185.67] },
  { id: "22", symbol: "META", name: "Meta Platforms", price: 512.34, change24h: 1.67, volume24h: "18M", marketCap: "$1.31T", type: "stock", sparkline: [505, 508, 510, 509, 511, 512, 512.34] },
]

const MiniSparkline = ({ data, positive }: { data: number[], positive: boolean }) => {
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const points = data.map((value, i) => {
    const x = (i / (data.length - 1)) * 60
    const y = 20 - ((value - min) / range) * 20
    return `${x},${y}`
  }).join(" ")

  return (
    <svg width="60" height="20" className="inline-block">
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "oklch(0.72 0.19 145)" : "oklch(0.55 0.22 25)"}
        strokeWidth="1.5"
      />
    </svg>
  )
}

export default function MarketsPage() {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [favorites, setFavorites] = useState<string[]>(["BTC", "ETH", "AAPL"])
  const [sortBy, setSortBy] = useState<"price" | "change" | "volume">("change")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc")

  const toggleFavorite = (symbol: string) => {
    setFavorites(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    )
  }

  const handleSort = (column: "price" | "change" | "volume") => {
    if (sortBy === column) {
      setSortDir(prev => prev === "asc" ? "desc" : "asc")
    } else {
      setSortBy(column)
      setSortDir("desc")
    }
  }

  const filteredAssets = assets
    .filter(asset => {
      const matchesSearch = asset.symbol.toLowerCase().includes(search.toLowerCase()) ||
                           asset.name.toLowerCase().includes(search.toLowerCase())
      
      if (activeTab === "favorites") return favorites.includes(asset.symbol) && matchesSearch
      if (activeTab === "all") return matchesSearch
      return asset.type === activeTab && matchesSearch
    })
    .sort((a, b) => {
      let comparison = 0
      if (sortBy === "price") comparison = a.price - b.price
      else if (sortBy === "change") comparison = a.change24h - b.change24h
      return sortDir === "desc" ? -comparison : comparison
    })

  const topGainers = [...assets].sort((a, b) => b.change24h - a.change24h).slice(0, 5)
  const topLosers = [...assets].sort((a, b) => a.change24h - b.change24h).slice(0, 5)

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <ExchangeHeader />
      <PriceTicker />
      
      <main className="flex-1 p-4 lg:p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Markets</h1>
          <p className="text-muted-foreground">Trade crypto, forex, and stocks with quantum-speed execution</p>
        </div>

        {/* Top Movers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-success" />
                Top Gainers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {topGainers.map((asset, idx) => (
                  <div key={asset.id} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-4">{idx + 1}</span>
                      <span className="font-medium">{asset.symbol}</span>
                      <Badge variant="outline" className="text-xs">{asset.type}</Badge>
                    </div>
                    <span className="text-success font-mono text-sm">
                      +{asset.change24h.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingDown className="h-4 w-4 text-destructive" />
                Top Losers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {topLosers.map((asset, idx) => (
                  <div key={asset.id} className="flex items-center justify-between py-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-4">{idx + 1}</span>
                      <span className="font-medium">{asset.symbol}</span>
                      <Badge variant="outline" className="text-xs">{asset.type}</Badge>
                    </div>
                    <span className="text-destructive font-mono text-sm">
                      {asset.change24h.toFixed(2)}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or symbol..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-secondary border-0"
            />
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-secondary">
              <TabsTrigger value="favorites" className="gap-1">
                <Star className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Favorites</span>
              </TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="crypto">Crypto</TabsTrigger>
              <TabsTrigger value="forex">Forex</TabsTrigger>
              <TabsTrigger value="stock">Stocks</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Assets Table */}
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground w-10"></th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Name</th>
                    <th 
                      className="text-right py-3 px-4 text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground"
                      onClick={() => handleSort("price")}
                    >
                      <span className="flex items-center justify-end gap-1">
                        Price
                        {sortBy === "price" && (
                          sortDir === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />
                        )}
                      </span>
                    </th>
                    <th 
                      className="text-right py-3 px-4 text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground"
                      onClick={() => handleSort("change")}
                    >
                      <span className="flex items-center justify-end gap-1">
                        24h Change
                        {sortBy === "change" && (
                          sortDir === "desc" ? <ChevronDown className="h-3 w-3" /> : <ChevronUp className="h-3 w-3" />
                        )}
                      </span>
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground hidden md:table-cell">24h Volume</th>
                    <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground hidden lg:table-cell">Market Cap</th>
                    <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground hidden sm:table-cell">Last 7 Days</th>
                    <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground"></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAssets.map((asset) => (
                    <tr 
                      key={asset.id} 
                      className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <button onClick={() => toggleFavorite(asset.symbol)}>
                          <Star 
                            className={cn(
                              "h-4 w-4",
                              favorites.includes(asset.symbol) 
                                ? "fill-primary text-primary" 
                                : "text-muted-foreground hover:text-foreground"
                            )}
                          />
                        </button>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold">
                            {asset.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <div className="font-medium">{asset.symbol}</div>
                            <div className="text-xs text-muted-foreground">{asset.name}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono">
                        ${asset.price < 10 ? asset.price.toFixed(4) : asset.price.toLocaleString()}
                      </td>
                      <td className={cn(
                        "py-3 px-4 text-right font-mono font-medium",
                        asset.change24h >= 0 ? "text-success" : "text-destructive"
                      )}>
                        {asset.change24h >= 0 ? "+" : ""}{asset.change24h.toFixed(2)}%
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-muted-foreground hidden md:table-cell">
                        {asset.volume24h}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-muted-foreground hidden lg:table-cell">
                        {asset.marketCap}
                      </td>
                      <td className="py-3 px-4 text-right hidden sm:table-cell">
                        {asset.sparkline && (
                          <MiniSparkline data={asset.sparkline} positive={asset.change24h >= 0} />
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <Button size="sm" variant="ghost" asChild>
                          <Link href={`/trade/spot?pair=${asset.symbol}/USD`}>
                            Trade <ArrowUpRight className="h-3 w-3 ml-1" />
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

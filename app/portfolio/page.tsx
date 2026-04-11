"use client"

import { useState } from "react"
import { ExchangeHeader } from "@/components/exchange/header"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts"
import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Eye,
  EyeOff,
  Copy,
  ExternalLink,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Holding {
  symbol: string
  name: string
  amount: number
  value: number
  price: number
  change24h: number
  allocation: number
  color: string
}

const holdings: Holding[] = [
  { symbol: "BTC", name: "Bitcoin", amount: 1.2345, value: 83245.67, price: 67432.50, change24h: 1.86, allocation: 45.2, color: "oklch(0.88 0.18 95)" },
  { symbol: "ETH", name: "Ethereum", amount: 12.5678, value: 43456.78, price: 3456.78, change24h: -1.29, allocation: 23.6, color: "oklch(0.65 0.15 250)" },
  { symbol: "SOL", name: "Solana", amount: 156.789, value: 27952.34, price: 178.23, change24h: 7.52, allocation: 15.2, color: "oklch(0.72 0.19 145)" },
  { symbol: "AAPL", name: "Apple Inc.", amount: 50, value: 9472.50, price: 189.45, change24h: 1.72, allocation: 5.1, color: "oklch(0.65 0.08 200)" },
  { symbol: "USD", name: "US Dollar", amount: 15432.58, value: 15432.58, price: 1, change24h: 0, allocation: 8.4, color: "oklch(0.55 0 0)" },
  { symbol: "Other", name: "Other Assets", amount: 0, value: 4567.89, price: 0, change24h: 0.45, allocation: 2.5, color: "oklch(0.45 0.05 90)" },
]

const portfolioHistory = [
  { date: "Jan", value: 145000 },
  { date: "Feb", value: 152000 },
  { date: "Mar", value: 148000 },
  { date: "Apr", value: 165000 },
  { date: "May", value: 172000 },
  { date: "Jun", value: 168000 },
  { date: "Jul", value: 178000 },
  { date: "Aug", value: 184127 },
]

interface Transaction {
  id: string
  type: "deposit" | "withdraw" | "buy" | "sell"
  asset: string
  amount: number
  value: number
  status: "completed" | "pending" | "failed"
  date: string
  txHash?: string
}

const transactions: Transaction[] = [
  { id: "1", type: "buy", asset: "BTC", amount: 0.05, value: 3371.63, status: "completed", date: "2024-01-15 14:32", txHash: "0x1a2b3c..." },
  { id: "2", type: "sell", asset: "ETH", amount: 2.5, value: 8641.95, status: "completed", date: "2024-01-14 09:15", txHash: "0x4d5e6f..." },
  { id: "3", type: "deposit", asset: "USD", amount: 5000, value: 5000, status: "completed", date: "2024-01-13 16:45" },
  { id: "4", type: "withdraw", asset: "USD", amount: 1000, value: 1000, status: "pending", date: "2024-01-12 11:20" },
  { id: "5", type: "buy", asset: "SOL", amount: 25, value: 4455.75, status: "completed", date: "2024-01-11 08:00", txHash: "0x7g8h9i..." },
  { id: "6", type: "sell", asset: "DOGE", amount: 5000, value: 617, status: "failed", date: "2024-01-10 22:30" },
]

export default function PortfolioPage() {
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [timeRange, setTimeRange] = useState("1M")
  
  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0)
  const totalChange = 2847.32
  const totalChangePercent = 1.57

  const pieData = holdings.map(h => ({
    name: h.symbol,
    value: h.allocation,
    color: h.color,
  }))

  const getStatusIcon = (status: Transaction["status"]) => {
    switch (status) {
      case "completed": return <CheckCircle2 className="h-4 w-4 text-success" />
      case "pending": return <Clock className="h-4 w-4 text-primary" />
      case "failed": return <XCircle className="h-4 w-4 text-destructive" />
    }
  }

  const getTypeIcon = (type: Transaction["type"]) => {
    switch (type) {
      case "deposit": return <ArrowDownLeft className="h-4 w-4 text-success" />
      case "withdraw": return <ArrowUpRight className="h-4 w-4 text-destructive" />
      case "buy": return <TrendingUp className="h-4 w-4 text-success" />
      case "sell": return <TrendingDown className="h-4 w-4 text-destructive" />
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <ExchangeHeader />
      
      <main className="flex-1 p-4 lg:p-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">Portfolio</h1>
            <p className="text-muted-foreground">Track your assets and performance</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <ArrowDownLeft className="h-4 w-4 mr-2" />
              Deposit
            </Button>
            <Button variant="outline" size="sm">
              <ArrowUpRight className="h-4 w-4 mr-2" />
              Withdraw
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground">
              <RefreshCw className="h-4 w-4 mr-2" />
              Trade
            </Button>
          </div>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {/* Total Balance Card */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Portfolio Value</CardTitle>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-8 w-8"
                  onClick={() => setBalanceVisible(!balanceVisible)}
                >
                  {balanceVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-end gap-4 mb-4">
                <span className="text-4xl font-bold font-mono">
                  {balanceVisible ? `$${totalValue.toLocaleString()}` : "••••••••"}
                </span>
                <div className={cn(
                  "flex items-center gap-1 text-sm font-medium pb-1",
                  totalChange >= 0 ? "text-success" : "text-destructive"
                )}>
                  {totalChange >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  {totalChange >= 0 ? "+" : ""}${totalChange.toLocaleString()} ({totalChangePercent}%)
                </div>
              </div>

              {/* Time Range Selector */}
              <div className="flex gap-1 mb-4">
                {["24H", "1W", "1M", "3M", "1Y", "ALL"].map((range) => (
                  <Button
                    key={range}
                    variant={timeRange === range ? "default" : "ghost"}
                    size="sm"
                    className={cn(
                      "h-7 text-xs",
                      timeRange === range && "bg-primary text-primary-foreground"
                    )}
                    onClick={() => setTimeRange(range)}
                  >
                    {range}
                  </Button>
                ))}
              </div>

              {/* Chart */}
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={portfolioHistory}>
                    <defs>
                      <linearGradient id="portfolioGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="oklch(0.88 0.18 95)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="oklch(0.88 0.18 95)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis 
                      dataKey="date" 
                      axisLine={false} 
                      tickLine={false}
                      tick={{ fill: "oklch(0.65 0 0)", fontSize: 10 }}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false}
                      tick={{ fill: "oklch(0.65 0 0)", fontSize: 10 }}
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                      width={50}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.13 0.005 90)",
                        border: "1px solid oklch(0.25 0.01 90)",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, "Value"]}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="oklch(0.88 0.18 95)"
                      strokeWidth={2}
                      fill="url(#portfolioGradient)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Allocation Card */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Asset Allocation</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[180px] mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {holdings.slice(0, 4).map((holding) => (
                  <div key={holding.symbol} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: holding.color }}
                      />
                      <span>{holding.symbol}</span>
                    </div>
                    <span className="font-mono text-muted-foreground">{holding.allocation}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Holdings & Transactions */}
        <Tabs defaultValue="holdings" className="space-y-4">
          <TabsList className="bg-secondary">
            <TabsTrigger value="holdings">Holdings</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="orders">Open Orders</TabsTrigger>
          </TabsList>

          <TabsContent value="holdings">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Asset</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Balance</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Price</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">24h Change</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground hidden md:table-cell">Value</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground hidden lg:table-cell">Allocation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {holdings.map((holding) => (
                        <tr 
                          key={holding.symbol}
                          className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div 
                                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                                style={{ backgroundColor: holding.color, color: "oklch(0.11 0 0)" }}
                              >
                                {holding.symbol.slice(0, 2)}
                              </div>
                              <div>
                                <div className="font-medium">{holding.symbol}</div>
                                <div className="text-xs text-muted-foreground">{holding.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right font-mono">
                            {balanceVisible ? holding.amount.toLocaleString() : "••••"}
                          </td>
                          <td className="py-4 px-4 text-right font-mono">
                            ${holding.price < 10 ? holding.price.toFixed(4) : holding.price.toLocaleString()}
                          </td>
                          <td className={cn(
                            "py-4 px-4 text-right font-mono font-medium",
                            holding.change24h >= 0 ? "text-success" : "text-destructive"
                          )}>
                            {holding.change24h >= 0 ? "+" : ""}{holding.change24h.toFixed(2)}%
                          </td>
                          <td className="py-4 px-4 text-right font-mono hidden md:table-cell">
                            {balanceVisible ? `$${holding.value.toLocaleString()}` : "••••••"}
                          </td>
                          <td className="py-4 px-4 hidden lg:table-cell">
                            <div className="flex items-center justify-end gap-2">
                              <Progress value={holding.allocation} className="w-20 h-1.5" />
                              <span className="font-mono text-sm text-muted-foreground w-12 text-right">
                                {holding.allocation}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Type</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">Asset</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Amount</th>
                        <th className="text-right py-3 px-4 text-xs font-medium text-muted-foreground">Value</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground hidden md:table-cell">Date</th>
                        <th className="text-center py-3 px-4 text-xs font-medium text-muted-foreground">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {transactions.map((tx) => (
                        <tr 
                          key={tx.id}
                          className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
                        >
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              {getTypeIcon(tx.type)}
                              <span className="capitalize">{tx.type}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-medium">{tx.asset}</td>
                          <td className="py-4 px-4 text-right font-mono">
                            {tx.amount.toLocaleString()}
                          </td>
                          <td className="py-4 px-4 text-right font-mono">
                            ${tx.value.toLocaleString()}
                          </td>
                          <td className="py-4 px-4 text-muted-foreground text-sm hidden md:table-cell">
                            {tx.date}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center justify-center gap-2">
                              {getStatusIcon(tx.status)}
                              <Badge 
                                variant="outline"
                                className={cn(
                                  "text-xs capitalize",
                                  tx.status === "completed" && "border-success text-success",
                                  tx.status === "pending" && "border-primary text-primary",
                                  tx.status === "failed" && "border-destructive text-destructive"
                                )}
                              >
                                {tx.status}
                              </Badge>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardContent className="py-12">
                <div className="text-center">
                  <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Open Orders</h3>
                  <p className="text-muted-foreground mb-4">You have no pending orders at the moment</p>
                  <Button className="bg-primary text-primary-foreground">
                    Start Trading
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

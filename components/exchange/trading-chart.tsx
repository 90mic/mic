"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from "recharts"
import { Maximize2, Settings, BarChart3 } from "lucide-react"

interface ChartData {
  time: string
  price: number
  volume: number
}

const generateChartData = (basePrice: number, points: number): ChartData[] => {
  const data: ChartData[] = []
  let currentPrice = basePrice
  const now = new Date()
  
  for (let i = points; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60000)
    const change = (Math.random() - 0.48) * basePrice * 0.002
    currentPrice = Math.max(basePrice * 0.95, Math.min(basePrice * 1.05, currentPrice + change))
    data.push({
      time: time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      price: currentPrice,
      volume: Math.random() * 1000000 + 500000,
    })
  }
  return data
}

const timeframes = ["1m", "5m", "15m", "1H", "4H", "1D", "1W"]

interface TradingChartProps {
  symbol?: string
  basePrice?: number
}

export function TradingChart({ symbol = "BTC/USD", basePrice = 67432.50 }: TradingChartProps) {
  const [timeframe, setTimeframe] = useState("1H")
  const [chartData, setChartData] = useState<ChartData[]>([])
  const [currentPrice, setCurrentPrice] = useState(basePrice)

  useEffect(() => {
    setChartData(generateChartData(basePrice, 60))
  }, [basePrice, timeframe])

  useEffect(() => {
    const interval = setInterval(() => {
      setChartData(prev => {
        if (prev.length === 0) return prev
        const lastPrice = prev[prev.length - 1].price
        const change = (Math.random() - 0.48) * lastPrice * 0.001
        const newPrice = lastPrice + change
        setCurrentPrice(newPrice)
        
        const newData = [...prev.slice(1), {
          time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
          price: newPrice,
          volume: Math.random() * 1000000 + 500000,
        }]
        return newData
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const priceChange = chartData.length > 0 ? currentPrice - chartData[0].price : 0
  const priceChangePercent = chartData.length > 0 ? (priceChange / chartData[0].price) * 100 : 0
  const isPositive = priceChange >= 0

  const minPrice = Math.min(...chartData.map(d => d.price)) * 0.999
  const maxPrice = Math.max(...chartData.map(d => d.price)) * 1.001

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <h2 className="text-xl font-bold">{symbol}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-2xl font-mono font-bold">
                  ${currentPrice.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className={`text-sm font-medium ${isPositive ? "text-success" : "text-destructive"}`}>
                  {isPositive ? "+" : ""}{priceChange.toFixed(2)} ({isPositive ? "+" : ""}{priceChangePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Tabs value={timeframe} onValueChange={setTimeframe}>
              <TabsList className="bg-secondary h-8">
                {timeframes.map(tf => (
                  <TabsTrigger 
                    key={tf} 
                    value={tf}
                    className="text-xs px-2 h-6 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {tf}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <BarChart3 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 h-[calc(100%-80px)]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop 
                  offset="5%" 
                  stopColor={isPositive ? "oklch(0.72 0.19 145)" : "oklch(0.55 0.22 25)"} 
                  stopOpacity={0.3}
                />
                <stop 
                  offset="95%" 
                  stopColor={isPositive ? "oklch(0.72 0.19 145)" : "oklch(0.55 0.22 25)"} 
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.65 0 0)", fontSize: 10 }}
              interval="preserveStartEnd"
            />
            <YAxis 
              domain={[minPrice, maxPrice]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.65 0 0)", fontSize: 10 }}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
              width={70}
              orientation="right"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.13 0.005 90)",
                border: "1px solid oklch(0.25 0.01 90)",
                borderRadius: "8px",
                padding: "8px 12px",
              }}
              labelStyle={{ color: "oklch(0.65 0 0)", marginBottom: "4px" }}
              formatter={(value: number) => [
                `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
                "Price"
              ]}
            />
            <ReferenceLine 
              y={currentPrice} 
              stroke={isPositive ? "oklch(0.72 0.19 145)" : "oklch(0.55 0.22 25)"} 
              strokeDasharray="3 3"
              strokeOpacity={0.5}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke={isPositive ? "oklch(0.72 0.19 145)" : "oklch(0.55 0.22 25)"}
              strokeWidth={2}
              fill="url(#priceGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

interface TradeFormProps {
  symbol?: string
  currentPrice?: number
  availableBalance?: number
}

export function TradeForm({ 
  symbol = "BTC", 
  currentPrice = 67432.50,
  availableBalance = 45678.90 
}: TradeFormProps) {
  const [orderType, setOrderType] = useState<"limit" | "market">("limit")
  const [side, setSide] = useState<"buy" | "sell">("buy")
  const [price, setPrice] = useState(currentPrice.toString())
  const [amount, setAmount] = useState("")
  const [percentage, setPercentage] = useState([0])

  const total = parseFloat(amount || "0") * parseFloat(price || "0")
  const maxBuy = availableBalance / currentPrice
  const maxSell = 1.5 // Assuming user has 1.5 BTC

  const handlePercentageChange = (value: number[]) => {
    setPercentage(value)
    const max = side === "buy" ? maxBuy : maxSell
    setAmount((max * (value[0] / 100)).toFixed(6))
  }

  const handleQuickPercentage = (pct: number) => {
    setPercentage([pct])
    const max = side === "buy" ? maxBuy : maxSell
    setAmount((max * (pct / 100)).toFixed(6))
  }

  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-medium">Place Order</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Buy/Sell Toggle */}
        <div className="grid grid-cols-2 gap-1 p-1 bg-secondary rounded-lg">
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-9",
              side === "buy" && "bg-success text-success-foreground hover:bg-success/90"
            )}
            onClick={() => setSide("buy")}
          >
            Buy
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={cn(
              "h-9",
              side === "sell" && "bg-destructive text-destructive-foreground hover:bg-destructive/90"
            )}
            onClick={() => setSide("sell")}
          >
            Sell
          </Button>
        </div>

        {/* Order Type */}
        <Tabs value={orderType} onValueChange={(v) => setOrderType(v as typeof orderType)}>
          <TabsList className="w-full bg-secondary">
            <TabsTrigger value="limit" className="flex-1 text-xs">Limit</TabsTrigger>
            <TabsTrigger value="market" className="flex-1 text-xs">Market</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Available Balance */}
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Available</span>
          <span className="font-mono">
            {side === "buy" 
              ? `$${availableBalance.toLocaleString()}` 
              : `${maxSell.toFixed(6)} ${symbol}`
            }
          </span>
        </div>

        {/* Price Input */}
        {orderType === "limit" && (
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Price (USD)</Label>
            <Input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="font-mono h-9 bg-secondary border-0"
            />
          </div>
        )}

        {/* Amount Input */}
        <div className="space-y-2">
          <Label className="text-xs text-muted-foreground">Amount ({symbol})</Label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="font-mono h-9 bg-secondary border-0"
          />
        </div>

        {/* Percentage Slider */}
        <div className="space-y-3">
          <Slider
            value={percentage}
            onValueChange={handlePercentageChange}
            max={100}
            step={1}
            className="py-2"
          />
          <div className="flex gap-1">
            {[25, 50, 75, 100].map((pct) => (
              <Button
                key={pct}
                variant="outline"
                size="sm"
                className="flex-1 h-7 text-xs"
                onClick={() => handleQuickPercentage(pct)}
              >
                {pct}%
              </Button>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between py-2 border-t border-border">
          <span className="text-sm text-muted-foreground">Total</span>
          <span className="font-mono font-medium">
            ${total.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
        </div>

        {/* Submit Button */}
        <Button 
          className={cn(
            "w-full h-11 font-semibold",
            side === "buy" 
              ? "bg-success hover:bg-success/90 text-success-foreground glow-success" 
              : "bg-destructive hover:bg-destructive/90 text-destructive-foreground glow-destructive"
          )}
        >
          {side === "buy" ? "Buy" : "Sell"} {symbol}
        </Button>
      </CardContent>
    </Card>
  )
}

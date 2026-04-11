"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

interface Order {
  price: number
  amount: number
  total: number
}

const generateOrders = (basePrice: number, side: "ask" | "bid", count: number): Order[] => {
  const orders: Order[] = []
  let price = side === "ask" ? basePrice * 1.0001 : basePrice * 0.9999
  
  for (let i = 0; i < count; i++) {
    const amount = Math.random() * 2 + 0.1
    const priceStep = side === "ask" 
      ? price * (1 + Math.random() * 0.0005)
      : price * (1 - Math.random() * 0.0005)
    price = priceStep
    orders.push({
      price,
      amount,
      total: price * amount,
    })
  }
  
  return side === "ask" ? orders : orders.reverse()
}

interface OrderBookProps {
  basePrice?: number
}

export function OrderBook({ basePrice = 67432.50 }: OrderBookProps) {
  const [view, setView] = useState<"both" | "bids" | "asks">("both")
  const [asks, setAsks] = useState<Order[]>([])
  const [bids, setBids] = useState<Order[]>([])
  const [spread, setSpread] = useState(0)

  useEffect(() => {
    const updateOrders = () => {
      const newAsks = generateOrders(basePrice, "ask", 12)
      const newBids = generateOrders(basePrice, "bid", 12)
      setAsks(newAsks)
      setBids(newBids)
      if (newAsks.length > 0 && newBids.length > 0) {
        setSpread(newAsks[0].price - newBids[0].price)
      }
    }

    updateOrders()
    const interval = setInterval(updateOrders, 2000)
    return () => clearInterval(interval)
  }, [basePrice])

  const maxAskTotal = Math.max(...asks.map(o => o.total), 1)
  const maxBidTotal = Math.max(...bids.map(o => o.total), 1)

  const formatPrice = (price: number) => price.toFixed(2)
  const formatAmount = (amount: number) => amount.toFixed(5)

  const OrderRow = ({ order, side, maxTotal }: { order: Order; side: "ask" | "bid"; maxTotal: number }) => {
    const percentage = (order.total / maxTotal) * 100
    
    return (
      <div className="relative group hover:bg-secondary/50">
        <div 
          className={cn(
            "absolute top-0 bottom-0 opacity-20",
            side === "ask" ? "bg-destructive right-0" : "bg-success left-0"
          )}
          style={{ width: `${percentage}%` }}
        />
        <div className="relative grid grid-cols-3 text-xs py-1 px-2">
          <span className={cn(
            "font-mono",
            side === "ask" ? "text-destructive" : "text-success"
          )}>
            {formatPrice(order.price)}
          </span>
          <span className="font-mono text-right">{formatAmount(order.amount)}</span>
          <span className="font-mono text-right text-muted-foreground">
            {formatPrice(order.total)}
          </span>
        </div>
      </div>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Order Book</CardTitle>
          <Tabs value={view} onValueChange={(v) => setView(v as typeof view)}>
            <TabsList className="h-7 bg-secondary">
              <TabsTrigger value="both" className="text-xs px-2 h-5">Both</TabsTrigger>
              <TabsTrigger value="bids" className="text-xs px-2 h-5">Bids</TabsTrigger>
              <TabsTrigger value="asks" className="text-xs px-2 h-5">Asks</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        {/* Header */}
        <div className="grid grid-cols-3 text-xs text-muted-foreground px-2 py-1 border-b border-border">
          <span>Price (USD)</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Total</span>
        </div>

        <div className="flex flex-col h-[calc(100%-24px)]">
          {/* Asks */}
          {(view === "both" || view === "asks") && (
            <div className={cn(
              "overflow-y-auto flex flex-col-reverse",
              view === "both" ? "flex-1" : "h-full"
            )}>
              {asks.map((order, idx) => (
                <OrderRow key={`ask-${idx}`} order={order} side="ask" maxTotal={maxAskTotal} />
              ))}
            </div>
          )}

          {/* Spread */}
          {view === "both" && (
            <div className="flex items-center justify-center gap-2 py-2 border-y border-border bg-secondary/30">
              <span className="text-lg font-mono font-bold">
                ${formatPrice(basePrice)}
              </span>
              <span className="text-xs text-muted-foreground">
                Spread: ${spread.toFixed(2)} ({((spread / basePrice) * 100).toFixed(3)}%)
              </span>
            </div>
          )}

          {/* Bids */}
          {(view === "both" || view === "bids") && (
            <div className={cn(
              "overflow-y-auto",
              view === "both" ? "flex-1" : "h-full"
            )}>
              {bids.map((order, idx) => (
                <OrderRow key={`bid-${idx}`} order={order} side="bid" maxTotal={maxBidTotal} />
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

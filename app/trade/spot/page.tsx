import { ExchangeHeader } from "@/components/exchange/header"
import { PriceTicker } from "@/components/exchange/price-ticker"
import { TradingChart } from "@/components/exchange/trading-chart"
import { OrderBook } from "@/components/exchange/order-book"
import { TradeForm } from "@/components/exchange/trade-form"
import { RecentTrades } from "@/components/exchange/recent-trades"
import { MarketList } from "@/components/exchange/market-list"

export default function SpotTradingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <ExchangeHeader />
      <PriceTicker />
      
      <main className="flex-1 p-2 lg:p-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-4 h-full">
          {/* Left Panel - Market List */}
          <div className="lg:col-span-2 h-[300px] lg:h-[calc(100vh-180px)]">
            <MarketList />
          </div>

          {/* Center Panel - Chart & Order Book */}
          <div className="lg:col-span-7 flex flex-col gap-2 lg:gap-4">
            {/* Trading Chart */}
            <div className="h-[400px] lg:h-[60%]">
              <TradingChart symbol="BTC/USD" basePrice={67432.50} />
            </div>
            
            {/* Bottom section - Order Book & Recent Trades */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 lg:gap-4 h-[400px] lg:h-[calc(40%-16px)]">
              <OrderBook basePrice={67432.50} />
              <RecentTrades basePrice={67432.50} />
            </div>
          </div>

          {/* Right Panel - Trade Form */}
          <div className="lg:col-span-3 h-[500px] lg:h-[calc(100vh-180px)]">
            <TradeForm symbol="BTC" currentPrice={67432.50} availableBalance={45678.90} />
          </div>
        </div>
      </main>
    </div>
  )
}

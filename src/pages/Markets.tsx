import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LiquidBlob from '../components/LiquidBlob'
import { marketAssets } from '../data/markets'

interface PriceData {
  usd: number
  usd_24h_change: number
}

type PricesById = Record<string, PriceData>

function formatPrice(value: number) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  })
}

function Markets() {
  const [prices, setPrices] = useState<PricesById | null>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    let cancelled = false

    async function fetchPrices() {
      try {
        const ids = marketAssets.map((a) => a.coingeckoId).join(',')
        const res = await fetch(
          `https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`,
        )
        if (!res.ok) throw new Error('Request failed')
        const data = (await res.json()) as PricesById
        if (!cancelled) {
          setPrices(data)
          setError(false)
        }
      } catch {
        if (!cancelled) setError(true)
      }
    }

    fetchPrices()
    const interval = setInterval(fetchPrices, 30000)
    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="min-h-screen bg-neutral-950">
      <Navbar />

      <div className="relative overflow-hidden border-b border-white/10">
        <LiquidBlob
          className="right-[10%] top-[-40%] h-64 w-64"
          color="bg-emerald-400/10"
        />
        <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl"
          >
            Markets
          </motion.h1>
          <p className="mt-4 max-w-xl text-neutral-400">
            Real-time prices for major assets across every network Hyperliquid
            supports.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-neutral-400">
              <tr>
                <th className="px-3 py-3 font-medium sm:px-4">Asset</th>
                <th className="px-3 py-3 font-medium sm:px-4">Price</th>
                <th className="px-3 py-3 font-medium sm:px-4">24h</th>
              </tr>
            </thead>
            <tbody>
              {marketAssets.map((asset) => {
                const data = prices?.[asset.coingeckoId]
                const change = data?.usd_24h_change ?? 0
                return (
                  <tr
                    key={asset.coingeckoId}
                    className="border-t border-white/10 text-neutral-300"
                  >
                    <td className="px-3 py-3 sm:px-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <asset.Icon variant="branded" size={22} />
                        <span>{asset.name}</span>
                        <span className="hidden text-xs text-neutral-500 sm:inline">
                          {asset.symbol}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 sm:px-4">
                      {data ? formatPrice(data.usd) : error ? '—' : '…'}
                    </td>
                    <td
                      className={`px-3 py-3 sm:px-4 ${
                        !data
                          ? 'text-neutral-500'
                          : change >= 0
                            ? 'text-emerald-400'
                            : 'text-red-400'
                      }`}
                    >
                      {data
                        ? `${change >= 0 ? '+' : ''}${change.toFixed(2)}%`
                        : error
                          ? '—'
                          : '…'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-neutral-600">
          {error
            ? 'Unable to load live prices right now — showing the last known state.'
            : 'Live prices, refreshed every 30 seconds.'}
        </p>
      </div>

      <Footer />
    </div>
  )
}

export default Markets

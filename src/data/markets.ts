import type { IconComponent } from '@web3icons/react'
import {
  TokenBTC,
  TokenETH,
  TokenSOL,
  TokenBNB,
  TokenMATIC,
  TokenARB,
  TokenOP,
  TokenAVAX,
} from '@web3icons/react'

export interface MarketAsset {
  coingeckoId: string
  symbol: string
  name: string
  Icon: IconComponent
}

// coingeckoId maps to the free CoinGecko /simple/price endpoint
export const marketAssets: MarketAsset[] = [
  { coingeckoId: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', Icon: TokenBTC },
  { coingeckoId: 'ethereum', symbol: 'ETH', name: 'Ethereum', Icon: TokenETH },
  { coingeckoId: 'solana', symbol: 'SOL', name: 'Solana', Icon: TokenSOL },
  { coingeckoId: 'binancecoin', symbol: 'BNB', name: 'BNB', Icon: TokenBNB },
  {
    coingeckoId: 'matic-network',
    symbol: 'MATIC',
    name: 'Polygon',
    Icon: TokenMATIC,
  },
  { coingeckoId: 'arbitrum', symbol: 'ARB', name: 'Arbitrum', Icon: TokenARB },
  { coingeckoId: 'optimism', symbol: 'OP', name: 'Optimism', Icon: TokenOP },
  {
    coingeckoId: 'avalanche-2',
    symbol: 'AVAX',
    name: 'Avalanche',
    Icon: TokenAVAX,
  },
]

import type { IconComponent } from '@web3icons/react'
import {
  NetworkEthereum,
  NetworkArbitrumOne,
  NetworkPolygon,
  NetworkOptimism,
  NetworkBase,
  NetworkBinanceSmartChain,
} from '@web3icons/react'

export interface NetworkOption {
  id: string
  name: string
  chainId: number
  Icon: IconComponent
}

export const networks: NetworkOption[] = [
  { id: 'ethereum', name: 'Ethereum', chainId: 1, Icon: NetworkEthereum },
  {
    id: 'arbitrum-one',
    name: 'Arbitrum',
    chainId: 42161,
    Icon: NetworkArbitrumOne,
  },
  { id: 'polygon', name: 'Polygon', chainId: 137, Icon: NetworkPolygon },
  { id: 'optimism', name: 'Optimism', chainId: 10, Icon: NetworkOptimism },
  { id: 'base', name: 'Base', chainId: 8453, Icon: NetworkBase },
  {
    id: 'binance-smart-chain',
    name: 'BNB Chain',
    chainId: 56,
    Icon: NetworkBinanceSmartChain,
  },
]

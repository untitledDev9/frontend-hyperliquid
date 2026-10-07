import type { ComponentType } from 'react'
import type { IconComponentProps } from '@web3icons/react'
import WalletMetamask from '@web3icons/react/icons/wallets/WalletMetamask'

export const HyperFoundationIcon: ComponentType<IconComponentProps> = ({ variant = 'branded', ...props }) => {
  const colorMap: Record<string, string> = {
    branded: '#6FFFFF',
    mono: 'currentColor',
    background: 'currentColor',
  }
  const color = colorMap[variant] || '#6FFFFF'

  return (
    <svg viewBox="0 0 512 512" {...props} xmlns="http://www.w3.org/2000/svg">
      <path d="M150 200C130 200 110 220 110 245C110 290 130 330 180 345C200 320 230 310 230 270C230 235 210 200 150 200Z" fill={color}/>
      <path d="M362 200C382 200 402 220 402 245C402 290 382 330 332 345C312 320 282 310 282 270C282 235 302 200 362 200Z" fill={color}/>
    </svg>
  )
}
HyperFoundationIcon.displayName = 'HyperFoundationIcon'

export const BinanceWeb3Icon: ComponentType<IconComponentProps> = (props) => {
  return (
    <img
      src="https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xB8c77482e45F1F44dE1745F52C74426C631bDD52/logo.png"
      alt="Binance Web3"
      style={{ width: '100%', height: '100%', ...props.style }}
      {...(props as any)}
    />
  )
}
BinanceWeb3Icon.displayName = 'BinanceWeb3Icon'

export const SafePalIcon: ComponentType<IconComponentProps> = (props) => {
  return (
    <img
      src="https://wallet-asset.oss-cn-hongkong.aliyuncs.com/2023/11/07/b84c618d-ac81-4d1a-b4ce-fb0c16de34b5.png"
      onError={(e) => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg viewBox=%220 0 512 512%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect fill=%22%232E7D32%22 width=%22512%22 height=%22512%22/%3E%3C/svg%3E' }}
      alt="SafePal"
      style={{ width: '100%', height: '100%', objectFit: 'contain', ...props.style }}
      {...(props as any)}
    />
  )
}
SafePalIcon.displayName = 'SafePalIcon'

export const BitfrostIcon: ComponentType<IconComponentProps> = (props) => {
  return (
    <img
      src="https://assets.coingecko.com/coins/images/23382/large/VSBFST.png"
      onError={(e) => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg viewBox=%220 0 512 512%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Crect fill=%226DD5FF%22 width=%22512%22 height=%22512%22/%3E%3C/svg%3E' }}
      alt="Bitfrost"
      style={{ width: '100%', height: '100%', objectFit: 'contain', ...props.style }}
      {...(props as any)}
    />
  )
}
BitfrostIcon.displayName = 'BitfrostIcon'

export const BitgetIcon: ComponentType<IconComponentProps> = (props) => {
  return (
    <img
      src="/bitget.webp"
      alt="Bitget"
      style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%', ...props.style }}
      {...(props as any)}
    />
  )
}
BitgetIcon.displayName = 'BitgetIcon'

export const XamanIcon: ComponentType<IconComponentProps> = (props) => {
  return (
    <img
      src="/xaman.png"
      alt="Xaman"
      style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%', ...props.style }}
      {...(props as any)}
    />
  )
}
XamanIcon.displayName = 'XamanIcon'

export const MoneroIcon: ComponentType<IconComponentProps> = (props) => {
  return (
    <img
      src="/monero-symbol-on-white-480.png"
      alt="Monero"
      style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%', ...props.style }}
      {...(props as any)}
    />
  )
}
MoneroIcon.displayName = 'MoneroIcon'

export const CakeWalletIcon: ComponentType<IconComponentProps> = (props) => {
  return (
    <img
      src="/cake.png"
      alt="Cake Wallet"
      style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%', ...props.style }}
      {...(props as any)}
    />
  )
}
CakeWalletIcon.displayName = 'CakeWalletIcon'


import WalletTrust from '@web3icons/react/icons/wallets/WalletTrust'
import WalletCoinbase from '@web3icons/react/icons/wallets/WalletCoinbase'
import WalletWalletConnect from '@web3icons/react/icons/wallets/WalletWalletConnect'
import WalletRainbow from '@web3icons/react/icons/wallets/WalletRainbow'
import WalletRabby from '@web3icons/react/icons/wallets/WalletRabby'
import WalletLedger from '@web3icons/react/icons/wallets/WalletLedger'
import WalletPhantom from '@web3icons/react/icons/wallets/WalletPhantom'
import WalletArgent from '@web3icons/react/icons/wallets/WalletArgent'
import WalletTokenPocket from '@web3icons/react/icons/wallets/WalletTokenPocket'
import WalletExodus from '@web3icons/react/icons/wallets/WalletExodus'
import WalletDaimo from '@web3icons/react/icons/wallets/WalletDaimo'
import WalletSafe from '@web3icons/react/icons/wallets/WalletSafe'
import WalletSequence from '@web3icons/react/icons/wallets/WalletSequence'
import WalletXdefi from '@web3icons/react/icons/wallets/WalletXdefi'
import WalletOkx from '@web3icons/react/icons/wallets/WalletOkx'
import WalletImtoken from '@web3icons/react/icons/wallets/WalletImtoken'
import WalletSolflare from '@web3icons/react/icons/wallets/WalletSolflare'
import WalletBackpack from '@web3icons/react/icons/wallets/WalletBackpack'
import WalletKeplr from '@web3icons/react/icons/wallets/WalletKeplr'
import WalletAmbire from '@web3icons/react/icons/wallets/WalletAmbire'
import WalletAtomic from '@web3icons/react/icons/wallets/WalletAtomic'
import WalletKraken from '@web3icons/react/icons/wallets/WalletKraken'
import WalletTemple from '@web3icons/react/icons/wallets/WalletTemple'
import WalletRonin from '@web3icons/react/icons/wallets/WalletRonin'
import WalletGlow from '@web3icons/react/icons/wallets/WalletGlow'
import WalletEnkrypt from '@web3icons/react/icons/wallets/WalletEnkrypt'
import WalletBitbox from '@web3icons/react/icons/wallets/WalletBitbox'
import WalletTrezor from '@web3icons/react/icons/wallets/WalletTrezor'
import WalletCoin98 from '@web3icons/react/icons/wallets/WalletCoin98'
import WalletPortal from '@web3icons/react/icons/wallets/WalletPortal'
import WalletVenly from '@web3icons/react/icons/wallets/WalletVenly'
import WalletMyEtherWallet from '@web3icons/react/icons/wallets/WalletMyEtherWallet'

type IconType = ComponentType<IconComponentProps>

export const walletIconMap: Record<string, IconType> = {
  'hyper-foundation': HyperFoundationIcon,
  metamask: WalletMetamask,
  trust: WalletTrust,
  coinbase: WalletCoinbase,
  'wallet-connect': WalletWalletConnect,
  rainbow: WalletRainbow,
  rabby: WalletRabby,
  ledger: WalletLedger,
  phantom: WalletPhantom,
  argent: WalletArgent,
  'token-pocket': WalletTokenPocket,
  exodus: WalletExodus,
  daimo: WalletDaimo,
  safe: WalletSafe,
  sequence: WalletSequence,
  xdefi: WalletXdefi,
  okx: WalletOkx,
  imtoken: WalletImtoken,
  solflare: WalletSolflare,
  backpack: WalletBackpack,
  keplr: WalletKeplr,
  ambire: WalletAmbire,
  atomic: WalletAtomic,
  kraken: WalletKraken,
  temple: WalletTemple,
  ronin: WalletRonin,
  glow: WalletGlow,
  enkrypt: WalletEnkrypt,
  bitbox: WalletBitbox,
  trezor: WalletTrezor,
  coin98: WalletCoin98,
  portal: WalletPortal,
  venly: WalletVenly,
  'my-ether-wallet': WalletMyEtherWallet,
}

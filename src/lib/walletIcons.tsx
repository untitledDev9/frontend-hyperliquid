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

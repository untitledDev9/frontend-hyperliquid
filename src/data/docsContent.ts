export interface DocPage {
  id: string
  path: string
  title: string
  summary: string
  details: string[]
}

export interface DocCategory {
  id: string
  label: string
  pages: DocPage[]
}

export const docCategories: DocCategory[] = [
  {
    id: 'getting-started',
    label: 'Getting Started',
    pages: [
      {
        id: 'overview',
        path: '/docs/overview',
        title: 'Overview',
        summary:
          'Hyperliquid is a multi-chain wallet connector — link a wallet once and follow live market data across every supported network from a single interface.',
        details: [
          'Connect a wallet once and use it across every supported network.',
          'Follow live prices for major assets without leaving the app.',
          'One consistent interface for wallets, networks, and markets.',
        ],
      },
    ],
  },
  {
    id: 'wallets',
    label: 'Wallets',
    pages: [
      {
        id: 'connect-wallet',
        path: '/docs/connect-wallet',
        title: 'Connect Wallet',
        summary:
          'The primary action across the site. Opens a searchable wallet-selection modal covering 30+ wallets.',
        details: [
          'Supported wallets include MetaMask, Trust Wallet, Coinbase Wallet, Rainbow, Ledger, Phantom, and many more.',
          'Selecting a wallet shows a brief connecting animation for preview purposes.',
          'See the Security & Disclaimer page for details on what this flow does and does not do.',
        ],
      },
      {
        id: 'supported-wallets',
        path: '/docs/supported-wallets',
        title: 'Supported Wallets',
        summary:
          'A closer look at the wallets available in the connect flow, grouped by how you would typically use them.',
        details: [
          'Browser extension wallets, including MetaMask, Rabby, Rainbow, and Trust Wallet, inject directly into the browser.',
          'Mobile wallets connect through a WalletConnect-style QR code or an in-app deep link.',
          'Hardware wallets, including Ledger, appear in the list for completeness alongside software wallets.',
          'The full list is searchable from the Connect Wallet modal by typing any part of a wallet name.',
        ],
      },
      {
        id: 'disconnecting',
        path: '/docs/disconnecting',
        title: 'Disconnecting a Wallet',
        summary:
          'What happens when you close the connect flow or want to start over.',
        details: [
          'Closing the wallet modal does not end a real session, since no live connection is established today.',
          'No wallet state is stored between visits — reopening Connect Wallet always starts from the full wallet list.',
          'Once live wallet connections are added, a visible disconnect control will sit in the navbar next to the connected address.',
        ],
      },
      {
        id: 'wallet-permissions',
        path: '/docs/wallet-permissions',
        title: 'Wallet Permissions & Data',
        summary:
          'What a wallet connection would, and would not, give this site access to.',
        details: [
          'A standard wallet connection shares only a public address — never a private key or recovery phrase.',
          'Viewing a balance or address never authorizes a transaction on its own; that always requires a separate signature request.',
          'This interface does not currently request a live wallet connection — see Security & Disclaimer for the current state.',
        ],
      },
      {
        id: 'troubleshooting',
        path: '/docs/troubleshooting',
        title: 'Troubleshooting Connections',
        summary:
          'Common issues people run into with wallet-connect flows in general, and how to approach them.',
        details: [
          'Wallet not listed: use the search bar in the Connect Wallet modal — it filters all 30+ options instantly.',
          'Extension not detected: most browser wallets need to be installed and unlocked before they can be used.',
          'Mobile connections typically rely on a QR scan or an in-app browser deep link rather than a browser extension.',
        ],
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    pages: [
      {
        id: 'faq',
        path: '/docs/faq',
        title: 'FAQ',
        summary: 'Answers to common questions about how Hyperliquid works.',
        details: [
          'Covers wallet connection, supported networks, and data sources.',
        ],
      },
      {
        id: 'security',
        path: '/docs/security',
        title: 'Security & Disclaimer',
        summary:
          'Important context on what this interface does — and does not — do.',
        details: ['Read this before connecting a wallet.'],
      },
      {
        id: 'glossary',
        path: '/docs/glossary',
        title: 'Glossary',
        summary:
          'Quick definitions for wallet and network terms used across this site.',
        details: [],
      },
      {
        id: 'roadmap',
        path: '/docs/roadmap',
        title: 'Roadmap',
        summary: "What's shipped so far, and what's planned next.",
        details: [
          'Shipped: wallet-selection UI, live market prices, and multi-network support in the interface.',
          'Planned: live wallet connections through a library such as wagmi or the WalletConnect SDK.',
          'Planned: persistent preferences carried across visits.',
        ],
      },
      {
        id: 'changelog',
        path: '/docs/changelog',
        title: 'Changelog',
        summary: "A running log of what's changed on this site.",
        details: [],
      },
      {
        id: 'contact',
        path: '/docs/contact',
        title: 'Contact & Support',
        summary:
          'How to reach out with questions or feedback about this interface.',
        details: [
          'Live support channels are not available on this preview yet.',
          'Check back on this page as support options are added.',
        ],
      },
      {
        id: 'terms',
        path: '/docs/terms',
        title: 'Terms of Use',
        summary: 'The current terms covering use of this preview interface.',
        details: [
          'Provided as-is, with no warranties of any kind, while this interface is in preview.',
          'No funds are custodied, and no trades are executed through this site.',
          'Full terms will be published ahead of any production launch.',
        ],
      },
      {
        id: 'privacy',
        path: '/docs/privacy',
        title: 'Privacy',
        summary: 'What information this interface does, and does not, collect.',
        details: [
          'No wallet addresses, private keys, or personal data are collected by this interface.',
          'Market price requests are made directly from your browser to a third-party data provider.',
          'No analytics or tracking scripts are included in this preview.',
        ],
      },
    ],
  },
]

export const allDocPages: DocPage[] = docCategories.flatMap((c) => c.pages)

export function findDocPage(id: string): DocPage {
  const page = allDocPages.find((p) => p.id === id)
  if (!page) throw new Error(`Unknown doc page: ${id}`)
  return page
}

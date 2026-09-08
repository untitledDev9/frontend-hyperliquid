import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

interface WalletModalContextValue {
  isOpen: boolean
  open: () => void
  close: () => void
}

const WalletModalContext = createContext<WalletModalContextValue | null>(null)

export function WalletModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo(
    () => ({
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
    }),
    [isOpen],
  )

  return (
    <WalletModalContext.Provider value={value}>
      {children}
    </WalletModalContext.Provider>
  )
}

export function useWalletModal() {
  const ctx = useContext(WalletModalContext)
  if (!ctx) {
    throw new Error('useWalletModal must be used within a WalletModalProvider')
  }
  return ctx
}

import { createContext, useContext, useState, type ReactNode } from 'react'
import type { WalletState, WalletType } from '@/types'
import { connectWallet, saveWalletPreference, clearWalletPreference } from '@/utils/wallet'

interface WalletContextValue extends WalletState {
  connect: (walletType: WalletType) => Promise<void>
  disconnect: () => void
}

const WalletContext = createContext<WalletContextValue | null>(null)

// TODO: add auto-reconnect from localStorage preference
export function WalletProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WalletState>({
    status: 'disconnected',
    address: null,
    walletType: null,
    error: null,
  })

  async function connect(walletType: WalletType) {
    setState((s) => ({ ...s, status: 'connecting', walletType, error: null }))
    try {
      const address = await connectWallet(walletType)
      setState({ status: 'connected', address, walletType, error: null })
      saveWalletPreference(walletType)
    } catch (err) {
      setState((s) => ({ ...s, status: 'error', error: err instanceof Error ? err.message : 'Connection failed' }))
    }
  }

  function disconnect() {
    clearWalletPreference()
    setState({ status: 'disconnected', address: null, walletType: null, error: null })
  }

  return <WalletContext.Provider value={{ ...state, connect, disconnect }}>{children}</WalletContext.Provider>
}

export function useWallet(): WalletContextValue {
  const ctx = useContext(WalletContext)
  if (!ctx) throw new Error('useWallet must be used inside WalletProvider')
  return ctx
}

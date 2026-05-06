import type { WalletType } from '@/types'

const WALLET_PREF_KEY = 'stellend_wallet_pref'

export function saveWalletPreference(wallet: WalletType): void {
  localStorage.setItem(WALLET_PREF_KEY, wallet)
}

export function loadWalletPreference(): WalletType | null {
  return (localStorage.getItem(WALLET_PREF_KEY) as WalletType) ?? null
}

export function clearWalletPreference(): void {
  localStorage.removeItem(WALLET_PREF_KEY)
}

export function shortenAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`
}

// TODO: implement real wallet adapters (Freighter, Albedo, xBull, Rabet)
export async function connectWallet(_walletType: WalletType): Promise<string> {
  // Placeholder — returns a mock address until wallet SDKs are integrated
  return Promise.resolve('GPLACEHOLDER000000000000000000000000000000000000000000000000')
}

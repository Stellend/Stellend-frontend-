export type WalletType = 'freighter' | 'albedo' | 'xbull' | 'rabet'

export type WalletStatus = 'disconnected' | 'connecting' | 'connected' | 'error'

export interface WalletState {
  status: WalletStatus
  address: string | null
  walletType: WalletType | null
  error: string | null
}

// TODO: define CreditLine and DashboardSummary when backend API is ready

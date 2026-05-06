import { useWallet } from '@/context/WalletContext'
import type { WalletType } from '@/types'

interface Props {
  open: boolean
  onClose: () => void
  onConnected?: () => void
}

const WALLETS: { id: WalletType; label: string }[] = [
  { id: 'freighter', label: 'Freighter' },
  { id: 'albedo', label: 'Albedo' },
  { id: 'xbull', label: 'xBull' },
  { id: 'rabet', label: 'Rabet' },
]

// TODO: use native <dialog>, add availability detection, add icons
export default function WalletConnectionModal({ open, onClose, onConnected }: Props) {
  const { connect, status, error } = useWallet()

  if (!open) return null

  async function handleSelect(walletType: WalletType) {
    await connect(walletType)
    onConnected?.()
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Connect Wallet</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <ul className="wallet-list">
          {WALLETS.map((w) => (
            <li key={w.id}>
              <button
                className="wallet-option"
                onClick={() => handleSelect(w.id)}
                disabled={status === 'connecting'}
              >
                {w.label}
              </button>
            </li>
          ))}
        </ul>

        {/* TODO: add security note and "not installed" detection */}
      </div>
    </div>
  )
}

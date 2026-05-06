import { useWallet } from '@/context/WalletContext'
import { shortenAddress } from '@/utils/wallet'

interface Props {
  onOpenModal: () => void
}

// TODO: add connection status indicator dot
export default function WalletButton({ onOpenModal }: Props) {
  const { status, address, disconnect } = useWallet()

  if (status === 'connected' && address) {
    return (
      <div className="wallet-button-group">
        <span className="wallet-address">{shortenAddress(address)}</span>
        <button className="btn btn-outline" onClick={disconnect}>Disconnect</button>
      </div>
    )
  }

  return (
    <button className="btn btn-primary" onClick={onOpenModal} disabled={status === 'connecting'}>
      {status === 'connecting' ? 'Connecting…' : 'Connect Wallet'}
    </button>
  )
}

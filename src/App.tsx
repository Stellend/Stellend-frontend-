import { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import { WalletProvider } from '@/context/WalletContext'
import WalletButton from '@/components/WalletButton'
import WalletConnectionModal from '@/components/WalletConnectionModal'
import Dashboard from '@/pages/Dashboard'
import CreditLines from '@/pages/CreditLines'

// TODO: add OnboardingFlow for first-time users
function AppShell() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <span className="logo">Stellend</span>
          <nav className="nav">
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Dashboard
            </NavLink>
            <NavLink to="/credit-lines" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Credit Lines
            </NavLink>
          </nav>
          <div className="header-actions">
            <WalletButton onOpenModal={() => setModalOpen(true)} />
          </div>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/credit-lines" element={<CreditLines />} />
      </Routes>

      <WalletConnectionModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export default function App() {
  return (
    <WalletProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </WalletProvider>
  )
}

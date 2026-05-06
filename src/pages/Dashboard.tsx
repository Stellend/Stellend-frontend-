// TODO: fetch summary from stellend-backend API
// TODO: build stat cards (credit limit, utilization, risk score, available, active lines)
export default function Dashboard() {
  return (
    <main className="page">
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Your credit summary will appear here.</p>
      <div className="placeholder-box">
        <p>📊 Dashboard stats coming soon</p>
        <p className="placeholder-note">Connect your wallet and link to the stellend-backend to see your credit limit, utilization, and risk score.</p>
      </div>
    </main>
  )
}

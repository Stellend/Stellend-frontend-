// TODO: fetch credit lines from stellend-backend API
// TODO: build table with columns: Lender, Limit, Utilized, Rate, Due Date, Status
export default function CreditLines() {
  return (
    <main className="page">
      <h1 className="page-title">Credit Lines</h1>
      <p className="page-subtitle">Your active and pending credit lines will appear here.</p>
      <div className="placeholder-box">
        <p>📋 Credit lines table coming soon</p>
        <p className="placeholder-note">Connect your wallet and link to the stellend-backend to manage your credit lines.</p>
      </div>
    </main>
  )
}

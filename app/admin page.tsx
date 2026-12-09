export default function AdminPage() {
  const cards = [
    "Total Chanda", "Cash", "UPI", "Total Expenses",
    "Member Money Given", "Current Balance", "Pending Requests",
    "Pending Approvals"
  ];

  return (
    <main className="min-h-screen bg-neutral-950 p-6 text-white">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <div key={card} className="rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl">
              <p className="text-sm text-white/60">{card}</p>
              <p className="mt-3 text-2xl font-semibold">—</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

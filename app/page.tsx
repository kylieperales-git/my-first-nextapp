export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-3xl flex flex-col items-center gap-6">
        <span className="text-sm font-semibold tracking-widest uppercase text-indigo-400">
          Now in public beta
        </span>

        <h1 className="text-5xl sm:text-7xl font-extrabold text-white leading-tight">
          Ship faster.
          <br />
          <span className="text-white-400">Build smarter.</span>
        </h1>

        <p className="text-xl text-blue-400 max-w-xl leading-relaxed">
          The all-in-one platform that helps your team go from idea to production
          in days, not months.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <button className="bg-indigo-500 hover:bg-indigo-500 text-white text-base font-semibold px-8 py-3 rounded-lg transition-colors">
            Get started for free
          </button>
          <button className="bg-red-800 hover:bg-gray-700 text-gray-200 text-base font-semibold px-8 py-3 rounded-lg transition-colors">
            See how it works
          </button>
        </div>

        <p className="text-sm text-gray-600 mt-2">
          GIVE US YOUR CREDIT CARD &mdash; free forever on the starter plan.
        </p>
  
        <p className="text-sm text-gray-600 mt-2">
          GIVE US YOUR CREDIT CARD &mdash; free forever on the starter plan.
        </p>
      </div>

    </main>
  );
}

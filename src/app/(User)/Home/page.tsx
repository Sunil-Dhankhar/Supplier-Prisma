"use client";

export default function Home() {
  return (
    <div className="min-h-screen p-6 md:p-10">
      {/* Header */}
      <header className="mb-8 -mt-10 md:mt-0">
        <h1 className="text-4xl font-bold">Dashboard Home</h1>
        <p className="mt-2">
          Welcome back! Here's a quick overview of your dashboard.
        </p>
      </header>

      {/* Main content */}
      <section className="shadow rounded-lg p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4">Overview</h2>
        <p className="leading-relaxed">
          This is Home page dashboard. You can monitor your attendance, productions,
          and manage your suppliars from here. Sidebar supports accordion-style navigation
          on desktop and mobile.
        </p>
      </section>
    </div>
  );
}

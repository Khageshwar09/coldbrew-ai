"use client";

export default function ComparisonTable() {
  const rows = [
    ["AI Email Generations", "10/day", "Unlimited"],
    ["Templates", "4", "All 8"],
    ["History", "Limited", "Unlimited"],
    ["Analytics", "Basic", "Advanced"],
    ["Favorites", "❌", "✅"],
    ["Export PDF", "❌", "✅"],
    ["Priority Support", "❌", "✅"],
  ];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-black text-slate-900">
        Compare Plans
      </h2>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="py-4 text-left">Feature</th>
              <th className="py-4 text-center">Free</th>
              <th className="py-4 text-center">Pro</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row[0]}
                className="border-b last:border-none"
              >
                <td className="py-5 font-medium">
                  {row[0]}
                </td>

                <td className="py-5 text-center">
                  {row[1]}
                </td>

                <td className="py-5 text-center font-semibold text-blue-700">
                  {row[2]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
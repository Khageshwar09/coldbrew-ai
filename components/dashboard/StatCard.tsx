import { LucideIcon, TrendingUp } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  color?: string;
}

export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  color = "bg-blue-600",
}: StatCardProps) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-2xl ${color} text-white shadow-lg`}
        >
          <Icon className="h-7 w-7" />
        </div>

        <div className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          <TrendingUp className="h-4 w-4" />
          {change}
        </div>
      </div>

      <h3 className="mt-6 text-sm font-medium text-slate-500">
        {title}
      </h3>

      <h2 className="mt-2 text-4xl font-black text-slate-900">
        {value}
      </h2>
    </div>
  );
}
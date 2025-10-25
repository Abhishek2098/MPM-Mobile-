// src/app/admin/page.tsx
import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const [count] = await Promise.all([
    prisma.enquiry.count(),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="text-sm text-zinc-400">Total Enquiries</div>
          <div className="mt-1 text-3xl font-semibold">{count}</div>
        </div>
        {/* add more cards later */}
      </div>
    </div>
  );
}
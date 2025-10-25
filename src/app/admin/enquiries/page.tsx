// src/app/admin/enquiries/page.tsx
import { prisma } from "@/lib/prisma";
import { format } from "date-fns";
import { requireAdmin } from "@/lib/requireAdminServer";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  // Redirects to /admin/login if missing/invalid admin cookie
  await requireAdmin("/admin/enquiries");

  const items = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <h1 className="text-2xl font-semibold">Enquiries</h1>
        <div className="text-sm text-zinc-400">{items.length} total</div>
      </div>

      {items.length === 0 ? (
        <p className="text-zinc-400">No enquiries yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead className="bg-white/[0.03] text-zinc-400">
              <tr>
                <th className="px-3 py-2 text-left">When</th>
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Email</th>
                <th className="px-3 py-2 text-left">Phone</th>
                <th className="px-3 py-2 text-left">Service</th>
                <th className="px-3 py-2 text-left">Preferred date</th>
                <th className="px-3 py-2 text-left">Message</th>
              </tr>
            </thead>
            <tbody>
              {items.map((e) => (
                <tr key={e.id} className="border-t border-white/5">
                  <td className="px-3 py-2 text-zinc-400">
                    {format(e.createdAt, "dd MMM yyyy, HH:mm")}
                  </td>
                  <td className="px-3 py-2">{e.name}</td>
                  <td className="px-3 py-2">
                    <a href={`mailto:${e.email}`} className="hover:underline">
                      {e.email}
                    </a>
                  </td>
                  <td className="px-3 py-2">{e.phone || "-"}</td>
                  <td className="px-3 py-2">{e.service || "-"}</td>
                  <td className="px-3 py-2">
                    {e.preferredDate ? format(e.preferredDate, "dd MMM yyyy") : "-"}
                  </td>
                  <td className="px-3 py-2 max-w-[420px]">
                    <div className="line-clamp-3 text-zinc-300">{e.message || "-"}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
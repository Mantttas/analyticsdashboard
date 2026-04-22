import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createVisit } from "@/actions/visits";
import { redirect } from "next/navigation";
import VisitsChart from "./VisitsChart";
import Link from "next/link";

export default async function SitePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await auth();

  const site = await prisma.site.findUnique({
    where: { id },
    include: {
      visits: {
        orderBy: { date: "asc" },
      },
    },
  });

  if (!site) redirect("/dashboard");

  const totalVisits = site.visits.reduce((sum, v) => sum + v.count, 0);

  const chartData = site.visits.map((v) => ({
    date: v.date.toLocaleDateString("lt-LT"),
    visitors: v.count,
  }));

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <Link href="/dashboard" className="text-sm text-gray-500 hover:text-black mb-6 block">
        ← Back to dashboard
      </Link>

      <h1 className="text-2xl font-bold">{site.name}</h1>
      <p className="text-gray-500 mb-6">{site.url}</p>

      <div className="border rounded-lg p-4 mb-8 inline-block">
        <p className="text-sm text-gray-500">Total visitors</p>
        <p className="text-3xl font-bold">{totalVisits.toLocaleString()}</p>
      </div>

      {chartData.length > 0 ? (
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Visitor trend</h2>
          <VisitsChart data={chartData} />
        </div>
      ) : (
        <p className="text-gray-500 mb-8">No visits logged yet. Add your first entry below.</p>
      )}

      <div className="border rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Log visitors</h2>
        <form action={createVisit.bind(null, site.id)} className="flex gap-2">
          <input
            name="date"
            type="date"
            required
            defaultValue={new Date().toISOString().split("T")[0]}
            className="border px-3 py-2 rounded"
          />
          <input
            name="count"
            type="number"
            placeholder="Visitor count"
            required
            min="0"
            className="border px-3 py-2 rounded flex-1"
          />
          <button type="submit" className="bg-black text-white px-4 py-2 rounded">
            Log
          </button>
        </form>
      </div>
    </main>
  );
}

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createSite, deleteSite } from "@/actions/sites";
import Link from "next/link";

export default async function Dashboard() {
  const session = await auth();

  const user = await prisma.user.findUnique({
    where: { email: session?.user?.email! },
    include: { sites: true },
  });

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">My Sites</h1>

      <form action={createSite} className="flex gap-2 mb-8">
        <input
          name="name"
          placeholder="Site name"
          required
          className="border px-3 py-2 rounded flex-1"
        />
        <input
          name="url"
          placeholder="URL e.g. myblog.lt"
          required
          className="border px-3 py-2 rounded flex-1"
        />
        <button type="submit" className="bg-black text-white px-4 py-2 rounded">
          Add
        </button>
      </form>

      {user?.sites.length === 0 && <p className="text-gray-500">No sites yet. Add one above.</p>}

      <div className="flex flex-col gap-3">
        {user?.sites.map((site) => (
          <div key={site.id} className="flex items-center justify-between border p-4 rounded-lg">
            <div>
              <p className="font-medium">{site.name}</p>
              <p className="text-sm text-gray-500">{site.url}</p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/dashboard/sites/${site.id}`}
                className="text-sm bg-gray-100 px-3 py-1 rounded hover:bg-gray-200"
              >
                View
              </Link>
              <form action={deleteSite.bind(null, site.id)}>
                <button
                  type="submit"
                  className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200"
                >
                  Delete
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

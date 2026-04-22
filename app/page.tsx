import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-2xl font-bold">analyticsdashboard</h1>
        <p className="text-gray-500">Track your website visitors</p>
        <Link href="/login" className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">
          Get started
        </Link>
      </div>
    </main>
  );
}

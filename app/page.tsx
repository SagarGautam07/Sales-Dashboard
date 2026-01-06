import Link from "next/link";
import { Button } from "@/components/atoms/Button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center py-16 px-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Sales Dashboard
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Interactive sales analytics with charts and filters
          </p>
          <Link href="/dashboard">
            <Button variant="primary" className="text-lg px-8 py-3">
              View Dashboard
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Multiple Chart Types
            </h2>
            <p className="text-gray-600">
              Switch between bar, line, and pie charts to visualize your data
              differently
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Custom Filters
            </h2>
            <p className="text-gray-600">
              Set your own sales threshold to filter and analyze specific data
              ranges
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Year Comparison
            </h2>
            <p className="text-gray-600">
              Compare sales data across 2022, 2023, and 2024 to track
              performance trends
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

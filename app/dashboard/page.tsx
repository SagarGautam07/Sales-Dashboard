"use client";

import React, { useState } from "react";
import { SalesChartContainer } from "@/components/organisms/SalesChartContainer";
import { FilterInput } from "@/components/molecules/FilterInput";
import {
  getSalesByYear,
  yearlySalesData,
} from "@/data/mockSalesData";
import { Button } from "@/components/atoms/Button";

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [threshold, setThreshold] = useState<number>(0);

  const currentData = getSalesByYear(selectedYear);
  const currentYearData = yearlySalesData.find((y) => y.year === selectedYear);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sales Dashboard
          </h1>
          <p className="text-gray-600">
            Analyze sales performance across different years
          </p>
        </div>

        {/* Year Selector */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-3">
            {yearlySalesData.map((yearData) => (
              <Button
                key={yearData.year}
                variant={selectedYear === yearData.year ? "primary" : "outline"}
                onClick={() => setSelectedYear(yearData.year)}
                className="min-w-[100px]"
              >
                {yearData.year}
              </Button>
            ))}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500 mb-1">
              Total Sales ({selectedYear})
            </h3>
            <p className="text-3xl font-bold text-gray-900">
              {currentYearData
                ? formatCurrency(currentYearData.total)
                : formatCurrency(0)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500 mb-1">
              Average Monthly Sales
            </h3>
            <p className="text-3xl font-bold text-gray-900">
              {currentYearData
                ? formatCurrency(
                    Math.round(currentYearData.total / currentYearData.data.length)
                  )
                : formatCurrency(0)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-medium text-gray-500 mb-1">
              Data Points
            </h3>
            <p className="text-3xl font-bold text-gray-900">
              {currentData.length} months
            </p>
          </div>
        </div>

        {/* Filter Input */}
        <div className="mb-6 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Filter Options
          </h2>
          <FilterInput
            onFilterChange={setThreshold}
            initialThreshold={threshold}
          />
        </div>

        {/* Chart Container */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <SalesChartContainer data={currentData} threshold={threshold} />
        </div>

        {/* Year Comparison */}
        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Year Comparison
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {yearlySalesData.map((yearData) => (
              <div
                key={yearData.year}
                className={`p-4 rounded-lg border-2 ${
                  selectedYear === yearData.year
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200"
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {yearData.year}
                </h3>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(yearData.total)}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {yearData.data.length} months
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


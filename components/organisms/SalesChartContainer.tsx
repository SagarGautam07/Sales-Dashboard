"use client";

import React, { useState } from "react";
import { BarChart } from "./BarChart";
import { LineChart } from "./LineChart";
import { PieChart } from "./PieChart";
import { ChartTypeSwitcher, ChartType } from "../molecules/ChartTypeSwitcher";
import { SalesData } from "@/data/mockSalesData";

interface SalesChartContainerProps {
  data: SalesData[];
  threshold?: number;
}

export const SalesChartContainer: React.FC<SalesChartContainerProps> = ({
  data,
  threshold = 0,
}) => {
  const [chartType, setChartType] = useState<ChartType>("bar");

  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return <BarChart data={data} threshold={threshold} />;
      case "line":
        return <LineChart data={data} threshold={threshold} />;
      case "pie":
        return <PieChart data={data} threshold={threshold} />;
      default:
        return <BarChart data={data} threshold={threshold} />;
    }
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Sales Chart</h2>
        <ChartTypeSwitcher
          currentType={chartType}
          onTypeChange={setChartType}
        />
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md">
        {renderChart()}
      </div>
    </div>
  );
};


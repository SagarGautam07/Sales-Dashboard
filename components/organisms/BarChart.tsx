"use client";

import React from "react";
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { SalesData } from "@/data/mockSalesData";

interface BarChartProps {
  data: SalesData[];
  threshold?: number;
}

export const BarChart: React.FC<BarChartProps> = ({ data, threshold = 0 }) => {
  const filteredData = data.filter((item) => item.sales >= threshold);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <ResponsiveContainer width="100%" height={400}>
      <RechartsBarChart data={filteredData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis tickFormatter={formatCurrency} />
        <Tooltip
          formatter={(value: number | undefined) =>
            value !== undefined ? formatCurrency(value) : ""
          }
          labelStyle={{ color: "#000" }}
        />
        <Legend />
        <Bar
          dataKey="sales"
          fill="#3b82f6"
          name="Sales"
          radius={[8, 8, 0, 0]}
        />
      </RechartsBarChart>
    </ResponsiveContainer>
  );
};


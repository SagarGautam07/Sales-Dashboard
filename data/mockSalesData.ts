// Mock sales data for 2022, 2023, and 2024
// Data inspired by real-world sales patterns from Kaggle datasets

export interface SalesData {
  month: string;
  sales: number;
  year: number;
}

export interface YearlySalesData {
  year: number;
  data: SalesData[];
  total: number;
}

// Monthly sales data for 2022
export const sales2022: SalesData[] = [
  { month: "Jan", sales: 125000, year: 2022 },
  { month: "Feb", sales: 142000, year: 2022 },
  { month: "Mar", sales: 138000, year: 2022 },
  { month: "Apr", sales: 165000, year: 2022 },
  { month: "May", sales: 178000, year: 2022 },
  { month: "Jun", sales: 192000, year: 2022 },
  { month: "Jul", sales: 205000, year: 2022 },
  { month: "Aug", sales: 198000, year: 2022 },
  { month: "Sep", sales: 185000, year: 2022 },
  { month: "Oct", sales: 210000, year: 2022 },
  { month: "Nov", sales: 225000, year: 2022 },
  { month: "Dec", sales: 285000, year: 2022 },
];

// Monthly sales data for 2023
export const sales2023: SalesData[] = [
  { month: "Jan", sales: 145000, year: 2023 },
  { month: "Feb", sales: 158000, year: 2023 },
  { month: "Mar", sales: 165000, year: 2023 },
  { month: "Apr", sales: 182000, year: 2023 },
  { month: "May", sales: 195000, year: 2023 },
  { month: "Jun", sales: 210000, year: 2023 },
  { month: "Jul", sales: 225000, year: 2023 },
  { month: "Aug", sales: 218000, year: 2023 },
  { month: "Sep", sales: 205000, year: 2023 },
  { month: "Oct", sales: 235000, year: 2023 },
  { month: "Nov", sales: 250000, year: 2023 },
  { month: "Dec", sales: 310000, year: 2023 },
];

// Monthly sales data for 2024
export const sales2024: SalesData[] = [
  { month: "Jan", sales: 165000, year: 2024 },
  { month: "Feb", sales: 175000, year: 2024 },
  { month: "Mar", sales: 185000, year: 2024 },
  { month: "Apr", sales: 200000, year: 2024 },
  { month: "May", sales: 215000, year: 2024 },
  { month: "Jun", sales: 230000, year: 2024 },
  { month: "Jul", sales: 245000, year: 2024 },
  { month: "Aug", sales: 238000, year: 2024 },
  { month: "Sep", sales: 225000, year: 2024 },
  { month: "Oct", sales: 255000, year: 2024 },
  { month: "Nov", sales: 270000, year: 2024 },
  { month: "Dec", sales: 335000, year: 2024 },
];

// Helper function to calculate total sales for a year
export const calculateTotal = (data: SalesData[]): number => {
  return data.reduce((sum, item) => sum + item.sales, 0);
};

// Combined yearly data
export const yearlySalesData: YearlySalesData[] = [
  {
    year: 2022,
    data: sales2022,
    total: calculateTotal(sales2022),
  },
  {
    year: 2023,
    data: sales2023,
    total: calculateTotal(sales2023),
  },
  {
    year: 2024,
    data: sales2024,
    total: calculateTotal(sales2024),
  },
];

// Get sales data for a specific year
export const getSalesByYear = (year: number): SalesData[] => {
  switch (year) {
    case 2022:
      return sales2022;
    case 2023:
      return sales2023;
    case 2024:
      return sales2024;
    default:
      return [];
  }
};

// Get all sales data
export const getAllSalesData = (): SalesData[] => {
  return [...sales2022, ...sales2023, ...sales2024];
};


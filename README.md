# Sales Dashboard

A modern, interactive sales analytics dashboard built with Next.js 15, TypeScript, Tailwind CSS, and Recharts. This project demonstrates atomic design principles and provides comprehensive sales data visualization for multiple years.

## 🚀 Features

- **Multiple Chart Types**: Switch between Bar, Line, and Pie charts using Recharts
- **Custom Sales Threshold Filter**: Set your own minimum sales amount to filter data
- **Year Comparison**: View and compare sales data for 2022, 2023, and 2024
- **Atomic Design Structure**: Organized component architecture following atomic design principles
- **Responsive Design**: Fully responsive layout that works on all device sizes
- **Interactive Visualizations**: Hover tooltips, legends, and dynamic chart rendering

## 📁 Project Structure

This project follows **Atomic Design Principles**:

```
sales-dashboard/
├── app/
│   ├── dashboard/          # Dashboard page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── atoms/              # Basic building blocks
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── Label.tsx
│   ├── molecules/          # Simple component groups
│   │   ├── FilterInput.tsx
│   │   └── ChartTypeSwitcher.tsx
│   └── organisms/          # Complex components
│       ├── BarChart.tsx
│       ├── LineChart.tsx
│       ├── PieChart.tsx
│       └── SalesChartContainer.tsx
├── data/
│   └── mockSalesData.ts    # Mock sales data for 2022-2024
└── public/                 # Static assets
```

### Atomic Design Breakdown

- **Atoms**: Basic UI elements (Button, Input, Label)
- **Molecules**: Simple combinations of atoms (FilterInput, ChartTypeSwitcher)
- **Organisms**: Complex components (Chart components, SalesChartContainer)
- **Templates**: Page layouts (Dashboard page structure)
- **Pages**: Complete pages (Dashboard, Home)

## 🛠️ Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Composable charting library built on React components
- **React 19**: Latest React version

## 📦 Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd sales-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Viewing the Dashboard

1. Start on the home page at `/`
2. Click "View Dashboard" or navigate to `/dashboard`
3. Select a year (2022, 2023, or 2024) to view sales data
4. Use the filter input to set a minimum sales threshold
5. Switch between chart types (Bar, Line, Pie) using the buttons

### Filtering Data

- Enter a minimum sales amount in the "Sales Threshold" input
- Click "Apply Filter" to filter the chart data
- Click "Reset" to clear the filter and show all data

### Chart Types

- **Bar Chart**: Best for comparing monthly sales values
- **Line Chart**: Ideal for tracking sales trends over time
- **Pie Chart**: Shows percentage distribution of sales by month

## 📊 Data

The project includes mock sales data for:
- **2022**: 12 months of sales data
- **2023**: 12 months of sales data
- **2024**: 12 months of sales data

Data is stored in `data/mockSalesData.ts` and can be easily replaced with real API data.

## 🔧 Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## 🎨 Customization

### Adding New Chart Types

1. Create a new chart component in `components/organisms/`
2. Add the chart type to `ChartTypeSwitcher.tsx`
3. Update `SalesChartContainer.tsx` to include the new chart

### Integrating Real API Data

1. Create an API route in `app/api/`
2. Replace mock data imports with API calls
3. Use React hooks (useState, useEffect) to fetch data

Example:
```typescript
const [data, setData] = useState<SalesData[]>([]);

useEffect(() => {
  fetch('/api/sales')
    .then(res => res.json())
    .then(setData);
}, []);
```

## 📝 What I Did in This Project

1. **Set up Next.js 15** with TypeScript and Tailwind CSS
2. **Implemented Atomic Design** structure for component organization
3. **Created mock sales data** for 2022, 2023, and 2024
4. **Built multiple chart components** using Recharts (Bar, Line, Pie)
5. **Implemented custom filter** for sales threshold
6. **Created chart type switcher** to toggle between visualization types
7. **Built comprehensive dashboard** with year comparison and summary cards
8. **Added responsive design** with Tailwind CSS
9. **Created proper TypeScript types** for type safety
10. **Organized code** following best practices and atomic design principles

## 🚀 Future Enhancements

- [ ] API Integration: Replace mock data with real API endpoints
- [ ] Additional Chart Types: Add area charts, radar charts, etc.
- [ ] Export Functionality: Export charts as images or PDFs
- [ ] Date Range Picker: Filter data by custom date ranges
- [ ] Multiple Datasets: Compare multiple product lines or regions
- [ ] Real-time Updates: WebSocket integration for live data
- [ ] Dark Mode: Toggle between light and dark themes
- [ ] Data Export: Download data as CSV or JSON

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

Created as a demonstration of modern web development practices with Next.js and React.

---

**Note**: This project uses mock data. For production use, integrate with a real API or database.

# Sales-Dashboard
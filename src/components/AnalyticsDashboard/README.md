# AnalyticsDashboard Component

A comprehensive analytics dashboard component for React Native Paper that displays metrics, charts, and data tables with full theming support.

## Features

- **KPI Cards**: Display key metrics with trend indicators
- **Multiple Chart Types**: Line charts, bar charts, and pie/donut charts
- **Date Range Filtering**: Quick date range selection with visual feedback
- **Data Tables**: Detailed data presentation using DataTable component
- **Responsive Design**: Adapts to different screen sizes
- **Loading States**: Built-in loading and refresh functionality
- **Mock Data**: Includes sample data for demonstration
- **Full Theme Support**: Automatically adapts to light/dark themes

## Installation

The AnalyticsDashboard is part of react-native-paper and can be imported directly:

```javascript
import { AnalyticsDashboard } from 'react-native-paper';
```

## Basic Usage

```javascript
import * as React from 'react';
import { AnalyticsDashboard } from 'react-native-paper';

const MyAnalytics = () => {
  const [dateRange, setDateRange] = React.useState('30days');

  return (
    <AnalyticsDashboard
      dateRange={dateRange}
      onDateRangeChange={setDateRange}
      onRefresh={() => {
        console.log('Refreshing data...');
      }}
    />
  );
};

export default MyAnalytics;
```

## Props

### AnalyticsDashboard

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `loading` | `boolean` | `false` | Show loading indicator |
| `onRefresh` | `() => void` | - | Callback when pull-to-refresh is triggered |
| `dateRange` | `DateRange` | `'30days'` | Initial date range selection |
| `onDateRangeChange` | `(range: DateRange) => void` | - | Callback when date range changes |
| `customData` | `object` | - | Custom data for all dashboard components |
| `style` | `StyleProp<ViewStyle>` | - | Additional styles |

### DateRange Type

```typescript
type DateRange = 'today' | '7days' | '30days' | '90days' | 'year' | 'all';
```

## Custom Data

You can provide custom data for any dashboard component:

```javascript
const customData = {
  kpis: [
    {
      title: 'Active Users',
      value: '8,234',
      icon: 'account',
      trend: { value: 15.2, isPositive: true },
      subtitle: 'Last 7 days',
    },
  ],
  lineChartData: [
    { label: 'Mon', value: 120 },
    { label: 'Tue', value: 150 },
    // ...
  ],
  barChartData: [
    { label: 'Category A', value: 450, color: '#4CAF50' },
    // ...
  ],
  pieChartData: [
    { label: 'Segment 1', value: 35 },
    // ...
  ],
  tableData: [
    { name: 'Item 1', value: 100, status: 'Active' },
    // ...
  ],
};

<AnalyticsDashboard customData={customData} />
```

## Using Individual Components

You can also use dashboard components individually:

### KPICard

```javascript
import { AnalyticsDashboard } from 'react-native-paper';

<AnalyticsDashboard.KPICard
  title="Total Revenue"
  value="$45.2K"
  icon="currency-usd"
  trend={{ value: 12.5, isPositive: true }}
  subtitle="vs last month"
/>
```

### LineChart

```javascript
<AnalyticsDashboard.LineChart
  title="Sales Trend"
  data={[
    { label: 'Jan', value: 4200 },
    { label: 'Feb', value: 5100 },
    { label: 'Mar', value: 4800 },
  ]}
  color="#2196F3"
/>
```

### BarChart

```javascript
<AnalyticsDashboard.BarChart
  title="Traffic by Source"
  data={[
    { label: 'Organic', value: 5420 },
    { label: 'Paid', value: 3280 },
    { label: 'Social', value: 2150 },
  ]}
  horizontal={true}
/>
```

### PieChart

```javascript
<AnalyticsDashboard.PieChart
  title="Market Share"
  data={[
    { label: 'Product A', value: 42, color: '#4CAF50' },
    { label: 'Product B', value: 28, color: '#2196F3' },
    { label: 'Product C', value: 18, color: '#FF9800' },
    { label: 'Product D', value: 12, color: '#9C27B0' },
  ]}
  donut={true}
/>
```

### DateRangeFilter

```javascript
<AnalyticsDashboard.DateRangeFilter
  selectedRange="30days"
  onRangeChange={(range) => console.log('Selected:', range)}
/>
```

## Advanced Examples

### With Loading State

```javascript
const [loading, setLoading] = React.useState(true);

React.useEffect(() => {
  // Simulate data loading
  setTimeout(() => setLoading(false), 2000);
}, []);

<AnalyticsDashboard loading={loading} />
```

### With Custom Refresh Logic

```javascript
const handleRefresh = async () => {
  try {
    const data = await fetchAnalyticsData();
    setAnalyticsData(data);
  } catch (error) {
    console.error('Failed to refresh:', error);
  }
};

<AnalyticsDashboard onRefresh={handleRefresh} />
```

### Responsive Layout

The dashboard automatically adjusts to different screen sizes:
- KPI cards wrap on smaller screens
- Charts stack vertically on mobile
- Tables remain scrollable horizontally

## Theming

All components automatically support light and dark themes:

```javascript
import { Provider as PaperProvider, DarkTheme } from 'react-native-paper';

<PaperProvider theme={DarkTheme}>
  <AnalyticsDashboard />
</PaperProvider>
```

## Icons

The component uses Material Community Icons. Make sure you have `react-native-vector-icons` installed and configured in your project.

Available icon names can be found at: https://materialdesignicons.com/

## Performance Considerations

- Charts are rendered using React Native's View components for maximum compatibility
- For large datasets, consider implementing pagination or data aggregation
- Use the `loading` prop to show a loading indicator while fetching data
- Memoize data calculations for better performance

## Notes

- The chart components provide basic visualizations suitable for most use cases
- For more advanced charting needs, consider integrating with dedicated charting libraries like:
  - `react-native-chart-kit`
  - `victory-native`
  - `react-native-svg-charts`
- All components are fully typed with TypeScript
- Components follow Material Design guidelines
- Pull-to-refresh is enabled by default on the main dashboard

## Related Components

- `Card` - Used as the base for all dashboard components
- `DataTable` - Used for tabular data presentation
- `Surface` - Used for elevated surfaces
- `Button` - Used for actions and filters
- All Typography components for text display

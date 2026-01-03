import * as React from 'react';
import {
  ScrollView,
  StyleSheet,
  View,
  StyleProp,
  ViewStyle,
  RefreshControl,
} from 'react-native';
import { withTheme } from '../../core/theming';
import KPICard from './KPICard';
import LineChart from './LineChart';
import BarChart from './BarChart';
import PieChart from './PieChart';
import DateRangeFilter, { DateRange } from './DateRangeFilter';
import DataTable from '../DataTable/DataTable';
import Card from '../Card/Card';
import Title from '../Typography/Title';
import ActivityIndicator from '../ActivityIndicator';
import Button from '../Button';

export type AnalyticsDashboardProps = {
  loading?: boolean;
  onRefresh?: () => void;
  dateRange?: DateRange;
  onDateRangeChange?: (range: DateRange) => void;
  customData?: {
    kpis?: Array<{
      title: string;
      value: string | number;
      icon?: string;
      trend?: { value: number; isPositive: boolean };
      subtitle?: string;
    }>;
    lineChartData?: Array<{ label: string; value: number }>;
    barChartData?: Array<{ label: string; value: number; color?: string }>;
    pieChartData?: Array<{ label: string; value: number; color?: string }>;
    tableData?: Array<{ [key: string]: string | number }>;
  };
  style?: StyleProp<ViewStyle>;
  theme: ReactNativePaper.Theme;
};

type State = {
  refreshing: boolean;
  selectedRange: DateRange;
};

class AnalyticsDashboard extends React.Component<
  AnalyticsDashboardProps,
  State
> {
  static KPICard = KPICard;
  static LineChart = LineChart;
  static BarChart = BarChart;
  static PieChart = PieChart;
  static DateRangeFilter = DateRangeFilter;

  state: State = {
    refreshing: false,
    selectedRange: this.props.dateRange || '30days',
  };

  private handleRefresh = async () => {
    this.setState({ refreshing: true });
    if (this.props.onRefresh) {
      await this.props.onRefresh();
    }
    setTimeout(() => {
      this.setState({ refreshing: false });
    }, 1000);
  };

  private handleDateRangeChange = (range: DateRange) => {
    this.setState({ selectedRange: range });
    if (this.props.onDateRangeChange) {
      this.props.onDateRangeChange(range);
    }
  };

  private getMockKPIs = () => {
    if (this.props.customData?.kpis) {
      return this.props.customData.kpis;
    }

    return [
      {
        title: 'Total Users',
        value: '12,458',
        icon: 'account-group',
        trend: { value: 12.5, isPositive: true },
        subtitle: 'vs last period',
      },
      {
        title: 'Engagement Rate',
        value: '68.4%',
        icon: 'chart-line',
        trend: { value: 3.2, isPositive: true },
        subtitle: 'vs last period',
      },
      {
        title: 'Conversion Rate',
        value: '4.8%',
        icon: 'currency-usd',
        trend: { value: 1.8, isPositive: false },
        subtitle: 'vs last period',
      },
      {
        title: 'Revenue',
        value: '$45.2K',
        icon: 'cash',
        trend: { value: 8.7, isPositive: true },
        subtitle: 'vs last period',
      },
    ];
  };

  private getMockLineChartData = () => {
    if (this.props.customData?.lineChartData) {
      return this.props.customData.lineChartData;
    }

    return [
      { label: 'Jan', value: 4200 },
      { label: 'Feb', value: 5100 },
      { label: 'Mar', value: 4800 },
      { label: 'Apr', value: 6200 },
      { label: 'May', value: 7100 },
      { label: 'Jun', value: 6800 },
      { label: 'Jul', value: 8200 },
    ];
  };

  private getMockBarChartData = () => {
    if (this.props.customData?.barChartData) {
      return this.props.customData.barChartData;
    }

    return [
      { label: 'Mobile', value: 5420 },
      { label: 'Desktop', value: 4280 },
      { label: 'Tablet', value: 2150 },
      { label: 'Other', value: 608 },
    ];
  };

  private getMockPieChartData = () => {
    if (this.props.customData?.pieChartData) {
      return this.props.customData.pieChartData;
    }

    return [
      { label: 'Organic', value: 42 },
      { label: 'Direct', value: 28 },
      { label: 'Social', value: 18 },
      { label: 'Referral', value: 12 },
    ];
  };

  private getMockTableData = () => {
    if (this.props.customData?.tableData) {
      return this.props.customData.tableData;
    }

    return [
      { page: '/home', views: 12458, avgTime: '3:24', bounceRate: '32%' },
      { page: '/products', views: 8234, avgTime: '5:18', bounceRate: '28%' },
      { page: '/about', views: 5621, avgTime: '2:45', bounceRate: '45%' },
      { page: '/contact', views: 3412, avgTime: '1:52', bounceRate: '52%' },
      { page: '/blog', views: 2891, avgTime: '4:32', bounceRate: '38%' },
    ];
  };

  render() {
    const { loading, style, theme } = this.props;
    const { refreshing, selectedRange } = this.state;

    if (loading) {
      return (
        <View style={[styles.container, styles.loadingContainer, style]}>
          <ActivityIndicator size="large" />
        </View>
      );
    }

    const kpis = this.getMockKPIs();
    const lineChartData = this.getMockLineChartData();
    const barChartData = this.getMockBarChartData();
    const pieChartData = this.getMockPieChartData();
    const tableData = this.getMockTableData();

    return (
      <ScrollView
        style={[styles.container, style]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={this.handleRefresh} />
        }
      >
        <DateRangeFilter
          selectedRange={selectedRange}
          onRangeChange={this.handleDateRangeChange}
        />

        <View style={styles.kpiContainer}>
          {kpis.map((kpi, index) => (
            <KPICard
              key={index}
              title={kpi.title}
              value={kpi.value}
              icon={kpi.icon}
              trend={kpi.trend}
              subtitle={kpi.subtitle}
              style={styles.kpiCard}
            />
          ))}
        </View>

        <LineChart
          title="User Growth Trend"
          data={lineChartData}
        />

        <View style={styles.chartRow}>
          <View style={styles.chartHalf}>
            <BarChart
              title="Traffic by Device"
              data={barChartData}
              horizontal
            />
          </View>
          <View style={styles.chartHalf}>
            <PieChart
              title="Traffic Sources"
              data={pieChartData}
              donut
            />
          </View>
        </View>

        <Card style={styles.tableCard} elevation={2}>
          <Card.Content>
            <View style={styles.tableHeader}>
              <Title style={styles.tableTitle}>Top Pages</Title>
              <Button mode="text" compact onPress={() => {}}>
                View All
              </Button>
            </View>
            <DataTable>
              <DataTable.Header>
                <DataTable.Title>Page</DataTable.Title>
                <DataTable.Title numeric>Views</DataTable.Title>
                <DataTable.Title numeric>Avg. Time</DataTable.Title>
                <DataTable.Title numeric>Bounce</DataTable.Title>
              </DataTable.Header>

              {tableData.map((row, index) => (
                <DataTable.Row key={index}>
                  <DataTable.Cell>{row.page}</DataTable.Cell>
                  <DataTable.Cell numeric>{row.views}</DataTable.Cell>
                  <DataTable.Cell numeric>{row.avgTime}</DataTable.Cell>
                  <DataTable.Cell numeric>{row.bounceRate}</DataTable.Cell>
                </DataTable.Row>
              ))}
            </DataTable>
          </Card.Content>
        </Card>
      </ScrollView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  kpiContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginVertical: 8,
  },
  kpiCard: {
    flex: 1,
    minWidth: 150,
    maxWidth: 200,
  },
  chartRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chartHalf: {
    flex: 1,
    minWidth: 300,
  },
  tableCard: {
    margin: 8,
    marginBottom: 24,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tableTitle: {
    fontSize: 16,
  },
});

export default withTheme(AnalyticsDashboard);

import * as React from 'react';
import { View, StyleSheet } from 'react-native';
import AnalyticsDashboard from './AnalyticsDashboard';

export default function AnalyticsDashboardExample() {
  const [loading, setLoading] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<'today' | '7days' | '30days' | '90days' | 'year' | 'all'>('30days');

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <AnalyticsDashboard
        loading={loading}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onRefresh={handleRefresh}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

import * as React from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import { withTheme } from '../../core/theming';
import Button from '../Button';
import Caption from '../Typography/Caption';
import Surface from '../Surface';

export type DateRange =
  | 'today'
  | '7days'
  | '30days'
  | '90days'
  | 'year'
  | 'all';

export type DateRangeFilterProps = {
  selectedRange: DateRange;
  onRangeChange: (range: DateRange) => void;
  style?: StyleProp<ViewStyle>;
  theme: ReactNativePaper.Theme;
};

const DateRangeFilter = ({
  selectedRange,
  onRangeChange,
  style,
  theme,
}: DateRangeFilterProps) => {
  const ranges: { value: DateRange; label: string }[] = [
    { value: 'today', label: 'Today' },
    { value: '7days', label: '7 Days' },
    { value: '30days', label: '30 Days' },
    { value: '90days', label: '90 Days' },
    { value: 'year', label: 'Year' },
    { value: 'all', label: 'All Time' },
  ];

  const getDateRangeText = () => {
    const now = new Date();
    const formatDate = (date: Date) =>
      date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    switch (selectedRange) {
      case 'today':
        return formatDate(now);
      case '7days': {
        const start = new Date(now);
        start.setDate(start.getDate() - 7);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case '30days': {
        const start = new Date(now);
        start.setDate(start.getDate() - 30);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case '90days': {
        const start = new Date(now);
        start.setDate(start.getDate() - 90);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case 'year': {
        const start = new Date(now);
        start.setFullYear(start.getFullYear() - 1);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case 'all':
        return 'All available data';
      default:
        return '';
    }
  };

  return (
    <Surface style={[styles.container, style]}>
      <View style={styles.buttonContainer}>
        {ranges.map((range) => (
          <Button
            key={range.value}
            mode={selectedRange === range.value ? 'contained' : 'outlined'}
            onPress={() => onRangeChange(range.value)}
            style={styles.button}
            compact
          >
            {range.label}
          </Button>
        ))}
      </View>
      <Caption style={styles.dateText}>{getDateRangeText()}</Caption>
    </Surface>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    margin: 8,
    elevation: 2,
    borderRadius: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 8,
  },
  button: {
    margin: 4,
    minWidth: 70,
  },
  dateText: {
    textAlign: 'center',
    fontSize: 11,
    opacity: 0.7,
  },
});

export default withTheme(DateRangeFilter);

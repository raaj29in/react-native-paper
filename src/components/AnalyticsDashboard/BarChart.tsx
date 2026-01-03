import * as React from 'react';
import { StyleSheet, View, StyleProp, ViewStyle, Dimensions } from 'react-native';
import { withTheme } from '../../core/theming';
import Card from '../Card/Card';
import Title from '../Typography/Title';
import Caption from '../Typography/Caption';

export type BarChartDataPoint = {
  label: string;
  value: number;
  color?: string;
};

export type BarChartProps = {
  title: string;
  data: BarChartDataPoint[];
  color?: string;
  horizontal?: boolean;
  style?: StyleProp<ViewStyle>;
  theme: ReactNativePaper.Theme;
};

const BarChart = ({
  title,
  data,
  color,
  horizontal = false,
  style,
  theme,
}: BarChartProps) => {
  const { colors } = theme;
  const defaultColor = color || colors.primary;

  if (!data || data.length === 0) {
    return (
      <Card style={[styles.card, style]} elevation={2}>
        <Card.Content>
          <Title style={styles.title}>{title}</Title>
          <Caption>No data available</Caption>
        </Card.Content>
      </Card>
    );
  }

  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <Card style={[styles.card, style]} elevation={2}>
      <Card.Content>
        <Title style={styles.title}>{title}</Title>
        <View style={[styles.chartContainer, horizontal && styles.horizontalChart]}>
          {data.map((item, index) => {
            const percentage = (item.value / maxValue) * 100;
            const barColor = item.color || defaultColor;

            return (
              <View key={index} style={styles.barContainer}>
                {horizontal ? (
                  <>
                    <Caption style={styles.labelHorizontal} numberOfLines={1}>
                      {item.label}
                    </Caption>
                    <View style={styles.barWrapper}>
                      <View
                        style={[
                          styles.barHorizontal,
                          {
                            width: `${percentage}%`,
                            backgroundColor: barColor,
                          },
                        ]}
                      />
                      <Caption style={styles.value}>{item.value}</Caption>
                    </View>
                  </>
                ) : (
                  <>
                    <View style={styles.barVerticalContainer}>
                      <View
                        style={[
                          styles.barVertical,
                          {
                            height: `${percentage}%`,
                            backgroundColor: barColor,
                          },
                        ]}
                      />
                    </View>
                    <Caption
                      style={styles.labelVertical}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                    >
                      {item.label}
                    </Caption>
                    <Caption style={styles.valueVertical}>{item.value}</Caption>
                  </>
                )}
              </View>
            );
          })}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    margin: 8,
  },
  title: {
    fontSize: 16,
    marginBottom: 16,
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 200,
    marginTop: 8,
  },
  horizontalChart: {
    flexDirection: 'column',
    alignItems: 'stretch',
    height: 'auto',
    justifyContent: 'flex-start',
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  barVerticalContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  barVertical: {
    width: '80%',
    minHeight: 4,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  barHorizontal: {
    height: 24,
    minWidth: 4,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
  labelVertical: {
    fontSize: 10,
    marginTop: 4,
    textAlign: 'center',
  },
  labelHorizontal: {
    fontSize: 11,
    marginBottom: 4,
    width: 80,
  },
  valueVertical: {
    fontSize: 10,
    fontWeight: '600',
  },
  value: {
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 8,
  },
  barWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flex: 1,
  },
});

export default withTheme(BarChart);

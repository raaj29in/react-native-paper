import * as React from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import { withTheme } from '../../core/theming';
import Card from '../Card/Card';
import Title from '../Typography/Title';
import Caption from '../Typography/Caption';

export type PieChartDataPoint = {
  label: string;
  value: number;
  color?: string;
};

export type PieChartProps = {
  title: string;
  data: PieChartDataPoint[];
  colors?: string[];
  donut?: boolean;
  style?: StyleProp<ViewStyle>;
  theme: ReactNativePaper.Theme;
};

const PieChart = ({
  title,
  data,
  colors: customColors,
  donut = false,
  style,
  theme,
}: PieChartProps) => {
  const { colors } = theme;

  const defaultColors = [
    colors.primary,
    colors.accent,
    '#4CAF50',
    '#FF9800',
    '#9C27B0',
    '#00BCD4',
    '#FFEB3B',
    '#795548',
  ];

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

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const chartSize = 160;
  const donutThickness = 40;

  const dataWithPercentages = data.map((item, index) => ({
    ...item,
    percentage: (item.value / total) * 100,
    color:
      item.color || customColors?.[index] || defaultColors[index % defaultColors.length],
  }));

  let cumulativeAngle = -90;

  return (
    <Card style={[styles.card, style]} elevation={2}>
      <Card.Content>
        <Title style={styles.title}>{title}</Title>
        <View style={styles.container}>
          <View style={[styles.chartContainer, { width: chartSize, height: chartSize }]}>
            {dataWithPercentages.map((item, index) => {
              const angle = (item.percentage / 100) * 360;
              const startAngle = cumulativeAngle;
              cumulativeAngle += angle;

              return (
                <View key={index} style={styles.segmentContainer}>
                  <PieSegment
                    percentage={item.percentage}
                    startAngle={startAngle}
                    color={item.color}
                    size={chartSize}
                    donut={donut}
                    donutThickness={donutThickness}
                  />
                </View>
              );
            })}
            {donut && (
              <View
                style={[
                  styles.donutHole,
                  {
                    width: chartSize - donutThickness * 2,
                    height: chartSize - donutThickness * 2,
                    borderRadius: (chartSize - donutThickness * 2) / 2,
                    backgroundColor: colors.surface,
                  },
                ]}
              />
            )}
          </View>
          <View style={styles.legend}>
            {dataWithPercentages.map((item, index) => (
              <View key={index} style={styles.legendItem}>
                <View
                  style={[
                    styles.legendColor,
                    { backgroundColor: item.color },
                  ]}
                />
                <Caption style={styles.legendLabel}>
                  {item.label} ({item.percentage.toFixed(1)}%)
                </Caption>
              </View>
            ))}
          </View>
        </View>
      </Card.Content>
    </Card>
  );
};

const PieSegment = ({
  percentage,
  startAngle,
  color,
  size,
  donut,
  donutThickness,
}: {
  percentage: number;
  startAngle: number;
  color: string;
  size: number;
  donut: boolean;
  donutThickness: number;
}) => {
  const angle = (percentage / 100) * 360;
  const radius = size / 2;
  const innerRadius = donut ? radius - donutThickness : 0;

  const createArcPath = () => {
    const startAngleRad = (startAngle * Math.PI) / 180;
    const endAngleRad = ((startAngle + angle) * Math.PI) / 180;

    const x1 = radius + radius * Math.cos(startAngleRad);
    const y1 = radius + radius * Math.sin(startAngleRad);
    const x2 = radius + radius * Math.cos(endAngleRad);
    const y2 = radius + radius * Math.sin(endAngleRad);

    if (donut) {
      const x1Inner = radius + innerRadius * Math.cos(startAngleRad);
      const y1Inner = radius + innerRadius * Math.sin(startAngleRad);
      const x2Inner = radius + innerRadius * Math.cos(endAngleRad);
      const y2Inner = radius + innerRadius * Math.sin(endAngleRad);

      return {
        outer: { x1, y1, x2, y2 },
        inner: { x1: x1Inner, y1: y1Inner, x2: x2Inner, y2: y2Inner },
      };
    }

    return { outer: { x1, y1, x2, y2 }, inner: null };
  };

  const paths = createArcPath();
  const largeArc = angle > 180 ? 1 : 0;

  const isFullCircle = percentage >= 99.9;

  if (isFullCircle) {
    return (
      <View
        style={[
          styles.fullCircle,
          {
            width: size,
            height: size,
            borderRadius: radius,
            backgroundColor: color,
          },
        ]}
      />
    );
  }

  const rotation = startAngle + 90;
  const skewAngle = 90 - angle / 2;

  return (
    <View
      style={[
        styles.segment,
        {
          width: radius,
          height: radius,
          backgroundColor: color,
          transform: [{ rotate: `${rotation}deg` }],
          borderTopRightRadius: radius,
          opacity: angle < 180 ? 1 : 0,
        },
      ]}
    />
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
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  chartContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 16,
  },
  segmentContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  segment: {
    position: 'absolute',
    top: 0,
    left: '50%',
  },
  fullCircle: {
    position: 'absolute',
  },
  donutHole: {
    position: 'absolute',
    elevation: 1,
  },
  legend: {
    flex: 1,
    minWidth: 120,
    paddingHorizontal: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 2,
    marginRight: 8,
  },
  legendLabel: {
    fontSize: 11,
    flex: 1,
  },
});

export default withTheme(PieChart);

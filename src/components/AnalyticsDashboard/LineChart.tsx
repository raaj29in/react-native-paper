import * as React from 'react';
import { StyleSheet, View, StyleProp, ViewStyle, Dimensions } from 'react-native';
import { withTheme } from '../../core/theming';
import Card from '../Card/Card';
import Title from '../Typography/Title';
import Caption from '../Typography/Caption';
import Surface from '../Surface';

export type LineChartDataPoint = {
  label: string;
  value: number;
};

export type LineChartProps = {
  title: string;
  data: LineChartDataPoint[];
  color?: string;
  style?: StyleProp<ViewStyle>;
  theme: ReactNativePaper.Theme;
};

const LineChart = ({ title, data, color, style, theme }: LineChartProps) => {
  const { colors } = theme;
  const chartColor = color || colors.primary;
  const chartWidth = Dimensions.get('window').width - 64;
  const chartHeight = 200;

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
  const minValue = Math.min(...data.map((d) => d.value));
  const range = maxValue - minValue || 1;
  const pointSpacing = chartWidth / (data.length - 1 || 1);

  const points = data.map((point, index) => {
    const x = index * pointSpacing;
    const y = chartHeight - ((point.value - minValue) / range) * chartHeight;
    return { x, y, value: point.value, label: point.label };
  });

  const pathData = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');

  return (
    <Card style={[styles.card, style]} elevation={2}>
      <Card.Content>
        <Title style={styles.title}>{title}</Title>
        <View style={styles.chartContainer}>
          <View style={[styles.chart, { width: chartWidth, height: chartHeight }]}>
            <View style={styles.gridLines}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View
                  key={i}
                  style={[
                    styles.gridLine,
                    { top: (chartHeight / 4) * i, width: chartWidth },
                  ]}
                />
              ))}
            </View>
            <View style={styles.lineContainer}>
              {points.map((point, index) => {
                if (index === 0) return null;
                const prevPoint = points[index - 1];
                const width = Math.sqrt(
                  Math.pow(point.x - prevPoint.x, 2) +
                    Math.pow(point.y - prevPoint.y, 2)
                );
                const angle =
                  Math.atan2(point.y - prevPoint.y, point.x - prevPoint.x) *
                  (180 / Math.PI);

                return (
                  <View
                    key={index}
                    style={[
                      styles.line,
                      {
                        left: prevPoint.x,
                        top: prevPoint.y,
                        width: width,
                        backgroundColor: chartColor,
                        transform: [{ rotate: `${angle}deg` }],
                      },
                    ]}
                  />
                );
              })}
              {points.map((point, index) => (
                <Surface
                  key={index}
                  style={[
                    styles.point,
                    {
                      left: point.x - 4,
                      top: point.y - 4,
                      backgroundColor: chartColor,
                    },
                  ]}
                />
              ))}
            </View>
          </View>
          <View style={styles.labels}>
            {data.map((point, index) => (
              <Caption
                key={index}
                style={[styles.label, { width: pointSpacing }]}
                numberOfLines={1}
              >
                {point.label}
              </Caption>
            ))}
          </View>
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
    marginVertical: 8,
  },
  chart: {
    position: 'relative',
    marginBottom: 8,
  },
  gridLines: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gridLine: {
    position: 'absolute',
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  lineContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  line: {
    position: 'absolute',
    height: 2,
    transformOrigin: 'left center',
  },
  point: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
    elevation: 2,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 10,
    textAlign: 'center',
  },
});

export default withTheme(LineChart);

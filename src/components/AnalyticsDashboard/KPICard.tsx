import * as React from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import Card from '../Card/Card';
import { withTheme } from '../../core/theming';
import Title from '../Typography/Title';
import Caption from '../Typography/Caption';
import Icon from '../Icon';

export type KPICardProps = {
  title: string;
  value: string | number;
  icon?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  subtitle?: string;
  style?: StyleProp<ViewStyle>;
  theme: ReactNativePaper.Theme;
};

const KPICard = ({
  title,
  value,
  icon,
  trend,
  subtitle,
  style,
  theme,
}: KPICardProps) => {
  const { colors } = theme;

  return (
    <Card style={[styles.card, style]} elevation={2}>
      <Card.Content>
        <View style={styles.header}>
          <Caption style={styles.title}>{title}</Caption>
          {icon && (
            <Icon
              name={icon}
              size={20}
              color={colors.primary}
            />
          )}
        </View>
        <View style={styles.content}>
          <Title style={styles.value}>{value}</Title>
          {trend && (
            <View
              style={[
                styles.trend,
                {
                  backgroundColor: trend.isPositive
                    ? 'rgba(76, 175, 80, 0.1)'
                    : 'rgba(244, 67, 54, 0.1)',
                },
              ]}
            >
              <Icon
                name={trend.isPositive ? 'arrow-up' : 'arrow-down'}
                size={12}
                color={trend.isPositive ? '#4CAF50' : '#F44336'}
              />
              <Caption
                style={[
                  styles.trendText,
                  { color: trend.isPositive ? '#4CAF50' : '#F44336' },
                ]}
              >
                {Math.abs(trend.value)}%
              </Caption>
            </View>
          )}
        </View>
        {subtitle && <Caption style={styles.subtitle}>{subtitle}</Caption>}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    minWidth: 150,
    margin: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    textTransform: 'uppercase',
    opacity: 0.7,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
    marginRight: 8,
  },
  trend: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  trendText: {
    fontSize: 11,
    marginLeft: 2,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 11,
    opacity: 0.6,
  },
});

export default withTheme(KPICard);

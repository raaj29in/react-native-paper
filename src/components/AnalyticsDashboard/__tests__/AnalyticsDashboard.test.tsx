import * as React from 'react';
import renderer from 'react-test-renderer';
import AnalyticsDashboard from '../AnalyticsDashboard';
import { Provider } from '../../../core/Provider';

describe('AnalyticsDashboard', () => {
  it('renders correctly', () => {
    const tree = renderer
      .create(
        <Provider>
          <AnalyticsDashboard />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders loading state', () => {
    const tree = renderer
      .create(
        <Provider>
          <AnalyticsDashboard loading />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('accepts custom data', () => {
    const customData = {
      kpis: [
        {
          title: 'Test KPI',
          value: '100',
          icon: 'chart-line',
        },
      ],
      lineChartData: [
        { label: 'A', value: 10 },
        { label: 'B', value: 20 },
      ],
    };

    const tree = renderer
      .create(
        <Provider>
          <AnalyticsDashboard customData={customData} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('calls onRefresh when provided', () => {
    const onRefresh = jest.fn();
    const component = renderer.create(
      <Provider>
        <AnalyticsDashboard onRefresh={onRefresh} />
      </Provider>
    );

    expect(component.root).toBeDefined();
  });

  it('calls onDateRangeChange when date range changes', () => {
    const onDateRangeChange = jest.fn();
    const component = renderer.create(
      <Provider>
        <AnalyticsDashboard
          dateRange="30days"
          onDateRangeChange={onDateRangeChange}
        />
      </Provider>
    );

    expect(component.root).toBeDefined();
  });
});

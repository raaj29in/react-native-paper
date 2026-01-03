import * as React from 'react';
import renderer from 'react-test-renderer';
import KPICard from '../KPICard';
import { Provider } from '../../../core/Provider';

describe('KPICard', () => {
  it('renders correctly with basic props', () => {
    const tree = renderer
      .create(
        <Provider>
          <KPICard title="Total Users" value="12,458" />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders with trend indicator', () => {
    const tree = renderer
      .create(
        <Provider>
          <KPICard
            title="Revenue"
            value="$45.2K"
            trend={{ value: 12.5, isPositive: true }}
          />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders with icon', () => {
    const tree = renderer
      .create(
        <Provider>
          <KPICard
            title="Engagement"
            value="68.4%"
            icon="chart-line"
          />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders with subtitle', () => {
    const tree = renderer
      .create(
        <Provider>
          <KPICard
            title="Conversion"
            value="4.8%"
            subtitle="vs last period"
          />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});

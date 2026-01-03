import * as React from 'react';
import renderer from 'react-test-renderer';
import PieChart from '../PieChart';
import { Provider } from '../../../core/Provider';

describe('PieChart', () => {
  const mockData = [
    { label: 'Organic', value: 42 },
    { label: 'Direct', value: 28 },
    { label: 'Social', value: 18 },
    { label: 'Referral', value: 12 },
  ];

  it('renders correctly with data', () => {
    const tree = renderer
      .create(
        <Provider>
          <PieChart title="Traffic Sources" data={mockData} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders as donut chart', () => {
    const tree = renderer
      .create(
        <Provider>
          <PieChart title="Traffic Sources" data={mockData} donut />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders with custom colors', () => {
    const tree = renderer
      .create(
        <Provider>
          <PieChart
            title="Traffic Sources"
            data={mockData}
            colors={['#FF5722', '#4CAF50', '#2196F3', '#FFC107']}
          />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('handles empty data', () => {
    const tree = renderer
      .create(
        <Provider>
          <PieChart title="Traffic Sources" data={[]} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});

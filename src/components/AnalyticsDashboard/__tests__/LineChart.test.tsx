import * as React from 'react';
import renderer from 'react-test-renderer';
import LineChart from '../LineChart';
import { Provider } from '../../../core/Provider';

describe('LineChart', () => {
  const mockData = [
    { label: 'Jan', value: 4200 },
    { label: 'Feb', value: 5100 },
    { label: 'Mar', value: 4800 },
  ];

  it('renders correctly with data', () => {
    const tree = renderer
      .create(
        <Provider>
          <LineChart title="Sales Trend" data={mockData} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders with custom color', () => {
    const tree = renderer
      .create(
        <Provider>
          <LineChart title="Sales Trend" data={mockData} color="#FF5722" />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('handles empty data', () => {
    const tree = renderer
      .create(
        <Provider>
          <LineChart title="Sales Trend" data={[]} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});

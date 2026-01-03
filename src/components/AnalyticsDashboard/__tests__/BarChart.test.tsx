import * as React from 'react';
import renderer from 'react-test-renderer';
import BarChart from '../BarChart';
import { Provider } from '../../../core/Provider';

describe('BarChart', () => {
  const mockData = [
    { label: 'Mobile', value: 5420 },
    { label: 'Desktop', value: 4280 },
    { label: 'Tablet', value: 2150 },
  ];

  it('renders correctly with data', () => {
    const tree = renderer
      .create(
        <Provider>
          <BarChart title="Traffic by Device" data={mockData} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders horizontal bar chart', () => {
    const tree = renderer
      .create(
        <Provider>
          <BarChart title="Traffic by Device" data={mockData} horizontal />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders with custom colors', () => {
    const coloredData = [
      { label: 'A', value: 100, color: '#FF5722' },
      { label: 'B', value: 80, color: '#4CAF50' },
    ];
    const tree = renderer
      .create(
        <Provider>
          <BarChart title="Custom Colors" data={coloredData} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('handles empty data', () => {
    const tree = renderer
      .create(
        <Provider>
          <BarChart title="Traffic by Device" data={[]} />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});

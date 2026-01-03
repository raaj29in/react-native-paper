import * as React from 'react';
import renderer from 'react-test-renderer';
import DateRangeFilter from '../DateRangeFilter';
import { Provider } from '../../../core/Provider';

describe('DateRangeFilter', () => {
  const mockOnRangeChange = jest.fn();

  it('renders correctly with default range', () => {
    const tree = renderer
      .create(
        <Provider>
          <DateRangeFilter
            selectedRange="30days"
            onRangeChange={mockOnRangeChange}
          />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('renders all date range options', () => {
    const tree = renderer
      .create(
        <Provider>
          <DateRangeFilter
            selectedRange="7days"
            onRangeChange={mockOnRangeChange}
          />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  it('highlights selected range', () => {
    const tree = renderer
      .create(
        <Provider>
          <DateRangeFilter
            selectedRange="year"
            onRangeChange={mockOnRangeChange}
          />
        </Provider>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});

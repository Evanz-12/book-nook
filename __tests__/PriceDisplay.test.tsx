import { render, screen } from '@testing-library/react-native';
import React from 'react';
import PriceDisplay from '../components/PriceDisplay';

describe('PriceDisplay', () => {
  it('renders correct price format', async () => {
    await render(<PriceDisplay price={12.99} />);
    expect(screen.getByText('$12.99')).toBeTruthy();
  });

  it('handles $0.00', async () => {
    await render(<PriceDisplay price={0} />);
    expect(screen.getByText('$0.00')).toBeTruthy();
  });

  it('handles large prices', async () => {
    await render(<PriceDisplay price={1234.5} />);
    expect(screen.getByText('$1234.50')).toBeTruthy();
  });
});

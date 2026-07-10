import { fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import CheckoutButton from '../components/CheckoutButton';

describe('CheckoutButton', () => {
  it('renders correctly', async () => {
    await render(<CheckoutButton total={25.98} onPress={jest.fn()} />);
    expect(screen.getByText('Checkout')).toBeTruthy();
  });

  it('is disabled when the cart is empty', async () => {
    const onPress = jest.fn();
    await render(<CheckoutButton total={0} disabled onPress={onPress} />);

    await fireEvent.press(screen.getByTestId('checkout-button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('shows the correct total', async () => {
    await render(<CheckoutButton total={42.5} onPress={jest.fn()} />);
    expect(screen.getByText('$42.50')).toBeTruthy();
  });

  it('calls onPress when enabled and tapped', async () => {
    const onPress = jest.fn();
    await render(<CheckoutButton total={10} onPress={onPress} />);

    await fireEvent.press(screen.getByTestId('checkout-button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

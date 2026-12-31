import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../CartSlice';
import CartItem from '../CartItem';

function renderCart(items = []) {
  const onContinueShopping = vi.fn();
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: { cart: { items } },
  });
  return {
    store,
    onContinueShopping,
    ...render(
      <Provider store={store}>
        <CartItem onContinueShopping={onContinueShopping} />
      </Provider>
    ),
  };
}

describe('CartItem', () => {
  const items = [
    { name: 'Snake Plant', image: 'snake.jpg', cost: '$15', quantity: 2 },
    { name: 'Spider Plant', image: 'spider.jpg', cost: '$12', quantity: 1 },
  ];

  it('shows empty cart message when cart has no items', () => {
    renderCart([]);
    expect(screen.getByText(/your cart is empty/i)).toBeInTheDocument();
    expect(screen.getByText(/Total Cart Amount: \$0/)).toBeInTheDocument();
  });

  it('calculates item subtotals and total cart amount accurately', () => {
    renderCart(items);
    expect(screen.getByText('Total: $30')).toBeInTheDocument();
    expect(screen.getByText('Total: $12')).toBeInTheDocument();
    expect(screen.getByText('Total Cart Amount: $42')).toBeInTheDocument();
  });

  it('increments, decrements, and removes items cleanly', async () => {
    const user = userEvent.setup();
    renderCart(items);

    const incButtons = screen.getAllByRole('button', { name: '+' });
    await user.click(incButtons[0]);
    expect(screen.getByText('Total Cart Amount: $57')).toBeInTheDocument();

    const decButtons = screen.getAllByRole('button', { name: '-' });
    await user.click(decButtons[1]);
    expect(screen.queryByText('Spider Plant')).not.toBeInTheDocument();
    expect(screen.getByText('Total Cart Amount: $45')).toBeInTheDocument();
  });
});

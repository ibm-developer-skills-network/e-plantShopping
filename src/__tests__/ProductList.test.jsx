import { describe, it, expect, vi } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { removeItem } from '../CartSlice';
import ProductList from '../ProductList';

function renderWithStore(preloadedItems = []) {
  const store = configureStore({
    reducer: { cart: cartReducer },
    preloadedState: { cart: { items: preloadedItems } },
  });
  return {
    store,
    ...render(
      <Provider store={store}>
        <ProductList onHomeClick={vi.fn()} />
      </Provider>
    ),
  };
}

describe('ProductList', () => {
  it('displays single dollar sign on product prices without double $$', () => {
    renderWithStore();
    expect(screen.queryByText(/\$\$\d+/)).not.toBeInTheDocument();
    expect(screen.getAllByText('$15').length).toBeGreaterThan(0);
  });

  it('capitalizes all plant names properly', () => {
    renderWithStore();
    expect(screen.queryByText('oregano')).not.toBeInTheDocument();
    expect(screen.getByText('Oregano')).toBeInTheDocument();
  });

  it('updates cart badge count and button state when adding and removing items', async () => {
    const user = userEvent.setup();
    const { store } = renderWithStore();

    const badge = screen.getByTestId('cart-quantity-count');
    expect(badge).toHaveTextContent('0');

    const addButtons = screen.getAllByRole('button', { name: /add to cart/i });
    await user.click(addButtons[0]);

    expect(badge).toHaveTextContent('1');
    expect(addButtons[0]).toBeDisabled();
    expect(addButtons[0]).toHaveTextContent(/added to cart/i);

    act(() => {
      store.dispatch(removeItem('Snake Plant'));
    });
    expect(screen.getByTestId('cart-quantity-count')).toHaveTextContent('0');
    expect(addButtons[0]).not.toBeDisabled();
    expect(addButtons[0]).toHaveTextContent(/add to cart/i);
  });

  it('displays total quantity across multiple items and units in the cart badge', () => {
    renderWithStore([
      { name: 'Snake Plant', image: 'snake.jpg', cost: '$15', quantity: 2 },
      { name: 'Spider Plant', image: 'spider.jpg', cost: '$12', quantity: 3 },
    ]);
    expect(screen.getByTestId('cart-quantity-count')).toHaveTextContent('5');
    expect(screen.getByRole('button', { name: /view shopping cart/i })).toBeInTheDocument();
  });
});

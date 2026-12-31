import { describe, it, expect } from 'vitest';
import cartReducer, { addItem, removeItem, updateQuantity } from '../CartSlice';

describe('CartSlice', () => {
  const samplePlant = {
    name: 'Snake Plant',
    image: 'snake.jpg',
    cost: '$15',
  };

  it('adds a new item with quantity 1', () => {
    const state = cartReducer(undefined, addItem(samplePlant));
    expect(state.items).toEqual([{ ...samplePlant, quantity: 1 }]);
  });

  it('increments quantity when adding an existing item', () => {
    const initial = { items: [{ ...samplePlant, quantity: 1 }] };
    const state = cartReducer(initial, addItem(samplePlant));
    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
  });

  it('removes item by name', () => {
    const initial = { items: [{ ...samplePlant, quantity: 2 }] };
    const state = cartReducer(initial, removeItem('Snake Plant'));
    expect(state.items).toEqual([]);
  });

  it('updates item quantity when positive', () => {
    const initial = { items: [{ ...samplePlant, quantity: 1 }] };
    const state = cartReducer(initial, updateQuantity({ name: 'Snake Plant', quantity: 4 }));
    expect(state.items[0].quantity).toBe(4);
  });

  it('removes item when updateQuantity sets quantity to 0 or less', () => {
    const initial = { items: [{ ...samplePlant, quantity: 1 }] };
    const state = cartReducer(initial, updateQuantity({ name: 'Snake Plant', quantity: 0 }));
    expect(state.items).toEqual([]);
  });
});

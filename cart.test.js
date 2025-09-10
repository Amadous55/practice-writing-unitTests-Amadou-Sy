const { addItem, removeItem, getTotalItems } = require('./cart');

test('addItem adds a PS5', () => {
  const cart = [];
  addItem(cart, 'PS5', 1);
  expect(cart).toEqual([{ item: 'PS5', quantity: 1 }]);
});

test('removeItem removes a PS5', () => {
  const cart = [{ item: 'PS5', quantity: 1 }];
  const updated = removeItem(cart, 'PS5');
  expect(updated).toEqual([]);
});

test('getTotalItems sums quantities', () => {
  const cart = [
    { item: 'PS5', quantity: 1 },
    { item: 'controller', quantity: 2 }
  ];
  expect(getTotalItems(cart)).toBe(3);
});
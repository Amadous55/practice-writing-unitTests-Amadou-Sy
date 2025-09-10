function addItem(cart, item, quantity) {
  cart.push({ item, quantity });
  return cart;
}

function removeItem(cart, item) {
  return cart.filter(x => x.item !== item);
}

function getTotalItems(cart) {
  return cart.reduce((sum, x) => sum + x.quantity, 0);
}

module.exports = { addItem, removeItem, getTotalItems };

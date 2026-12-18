import { productsInOrder } from '../src/catalogue.js'
import { countItems } from '../src/orders.js'

test('product lists keep the requested order and skip missing IDs', () => {
  const products = [{ id: 5 }, { id: 7 }, { id: 5, name: 'duplicate' }]
  expect(productsInOrder(products, [7, 6, 5])).toEqual([products[1], products[0]])
})

test('the item count includes every unit, not just distinct products', () => {
  expect(countItems([])).toBe(0)
  expect(countItems([{ qty: 3 }, { qty: 2 }])).toBe(5)
})

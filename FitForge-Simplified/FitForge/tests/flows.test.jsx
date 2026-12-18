import { screen, within } from '@testing-library/react'
import { products } from '../api/products.js'
import { exercisesByName } from '../src/data.js'
import { openPage } from './openPage.jsx'

test('routine uses the selected level and still shows the Sunday rest note', async () => {
  const user = openPage('/routine?day=Wednesday&level=high')
  const squat = await screen.findByText('Back Squat')
  expect(squat.closest('article')).toHaveTextContent(exercisesByName['Back Squat'].sets.high + ' · high')
  await user.selectOptions(screen.getByLabelText('Your level'), 'moderate')
  expect(squat.closest('article')).toHaveTextContent(exercisesByName['Back Squat'].sets.moderate + ' · moderate')
  await user.click(screen.getByRole('button', { name: /Sun.*Rest Day/i }))
  expect(screen.getByText(/Full rest/)).toBeInTheDocument()
})

test('exercise cards follow the selected training level', async () => {
  const user = openPage('/exercises')
  const press = await screen.findByText('Barbell Bench Press')
  await user.selectOptions(screen.getByLabelText('Your level'), 'high')
  expect(press.closest('article')).toHaveTextContent(exercisesByName['Barbell Bench Press'].sets.high + ' · high')
})

test('shop search ignores case and spaces, and clear restores the collection', async () => {
  const user = openPage('/shop/sale')
  const search = await screen.findByRole('searchbox')
  await screen.findByText('6 products')
  await user.type(search, '  TEE ')
  expect(screen.getByText('1 product')).toBeInTheDocument()
  expect(screen.getAllByRole('article')).toHaveLength(1)
  await user.click(screen.getByRole('button', { name: 'Clear filters' }))
  expect(screen.getAllByRole('article')).toHaveLength(6)
  await user.selectOptions(screen.getByLabelText('Sort by'), 'asc')
  expect(screen.getAllByRole('article')[0]).toHaveTextContent('Resistance Band Set')
})

test('invalid sizes trigger an error, then retry handles an empty catalogue', async () => {
  global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [{ ...products[0], sizes: [] }] })
  global.fetch.mockResolvedValueOnce({ ok: true, json: async () => [] })
  const user = openPage('/shop')
  expect(await screen.findByRole('alert')).toHaveTextContent('couldn’t load')
  await user.click(screen.getByText('Retry'))
  await screen.findByText('No products are available right now.')
  await user.click(screen.getByText('Retry'))
  await screen.findByText('24 products')
})

test('saved cart keeps shirt sizes separate and drops unavailable sizes', async () => {
  const lines = ['S', 'M', 'invalid'].map(size => ({ id: 13, size, qty: 1 }))
  localStorage.setItem('fitforge-cart', JSON.stringify(lines))
  const user = openPage('/cart')
  const summary = within(await screen.findByRole('complementary'))
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  expect(summary.getByText('$38.40')).toBeInTheDocument()
  await user.click(screen.getByLabelText('Increase Core Training Tee size S quantity'))
  expect(summary.getByText('$57.60')).toBeInTheDocument()
  await user.click(screen.getByText('Checkout'))
  await user.click(screen.getByText('View order history'))
  await screen.findByText('3 items')
  expect(screen.getByText('You saved $14.40')).toBeInTheDocument()
})

test('water added on the dashboard remains in the tracker', async () => {
  const user = openPage('/dashboard')
  await user.click(await screen.findByText('+250 ml'))
  await user.click(screen.getByText('Tracker'))
  await screen.findByText('1750 ml remaining')
})

test.each(['/login', '/signup'])('%s shows the current account instead of a form', async path => {
  localStorage.setItem('fitforge-session', JSON.stringify({ name: 'Sam', email: 'sam@example.test' }))
  openPage(path)
  await screen.findByText('Signed in as Sam.')
  expect(screen.queryByLabelText('Password')).not.toBeInTheDocument()
})

test('the water goal can be edited and a drink can be removed', async () => {
  const user = openPage('/water')
  await user.click(await screen.findByText('Edit goal'))
  const goal = screen.getByLabelText('Daily goal (ml)')
  await user.clear(goal)
  await user.type(goal, '1800')
  await user.click(screen.getByText('Save'))
  await user.click(screen.getByRole('button', { name: '500 ml' }))
  expect(screen.getByText('1300 ml remaining')).toBeInTheDocument()
  await user.click(screen.getByLabelText('Remove 500 ml entry'))
  expect(screen.getByText('1800 ml remaining')).toBeInTheDocument()
})

test('a saved product is still on the wishlist after leaving the shop', async () => {
  const user = openPage('/shop/equipment')
  await user.click(await screen.findByLabelText('Save to wishlist · Adjustable Dumbbell Pair', { selector: 'article > button' }))
  await user.click(screen.getByRole('link', { name: 'Wishlist 1' }))
  await screen.findByRole('heading', { name: 'Adjustable Dumbbell Pair' })
})

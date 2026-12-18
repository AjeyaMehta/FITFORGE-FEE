import { screen, within } from '@testing-library/react'
import { openPage } from './openPage.jsx'

async function openCartWithTwoDumbbellPairs() {
  const user = openPage('/shop')
  const heading = await screen.findByRole('heading', { name: 'Adjustable Dumbbell Pair' })
  expect(global.fetch).toHaveBeenCalledWith('/api/products', expect.any(Object))
  const card = within(heading.closest('article'))
  const addButton = card.getByRole('button', { name: 'Add to Cart' })

  await user.click(addButton)
  await user.click(addButton)
  await user.click(screen.getByRole('link', { name: /^Cart / }))
  await screen.findByRole('heading', { name: 'Cart' })
  return user
}

test('adding the dumbbell pair twice gives 2 items and a $179.98 total', async () => {
  await openCartWithTwoDumbbellPairs()

  const summary = within(screen.getByRole('complementary'))
  expect(screen.getAllByRole('listitem')).toHaveLength(1)
  expect(screen.getByRole('link', { name: 'Cart 2' })).toBeInTheDocument()
  expect(summary.getByText('2')).toBeInTheDocument()
  expect(summary.getByText('$179.98')).toBeInTheDocument()
})

test('checkout confirms the $179.98 order and resets the cart to 0', async () => {
  const user = await openCartWithTwoDumbbellPairs()
  await user.click(screen.getByRole('button', { name: 'Checkout' }))

  expect(screen.getByRole('heading', { name: 'Demo order confirmed' })).toBeInTheDocument()
  expect(screen.getByRole('status')).toHaveTextContent('Your total for 2 items is $179.98.')
  expect(screen.getByRole('link', { name: 'Cart 0' })).toBeInTheDocument()
})

test('signup displays an error when the two passwords differ', async () => {
  const user = openPage('/signup')
  const nameInput = await screen.findByLabelText('Name')
  await user.type(nameInput, 'Demo Member')
  await user.type(screen.getByLabelText('Email'), 'member@example.test')
  await user.type(screen.getByLabelText('Password'), 'practice123')
  await user.type(screen.getByLabelText('Confirm password'), 'practice456')
  await user.click(screen.getByRole('button', { name: 'Create account' }))

  expect(screen.getByText('Passwords do not match.')).toBeInTheDocument()
})

test('the BMI calculator shows 22.9 for 175 cm and 70 kg', async () => {
  const user = openPage('/calculators')
  const heightInput = await screen.findByRole('spinbutton', { name: 'Height (cm)' })
  await user.type(heightInput, '175')
  await user.type(screen.getByRole('spinbutton', { name: 'Weight (kg)' }), '70')
  await user.click(screen.getByRole('button', { name: 'Calculate BMI' }))

  expect(screen.getByText('22.9')).toBeInTheDocument()
})
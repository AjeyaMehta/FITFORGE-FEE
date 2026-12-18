import { configure, render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { products } from '../api/products.js'
import App from '../src/App.jsx'

// Lazy routes can take longer than a second on a cold test run.
configure({ asyncUtilTimeout: 5000 })
const originalFetch = global.fetch

beforeEach(() => {
  window.localStorage.clear()
  global.fetch = jest.fn(async () => ({ ok: true, json: async () => products }))
})

afterEach(() => {
  global.fetch = originalFetch
})

export function openPage(path) {
  const user = userEvent.setup()
  render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>
  )
  return user
}


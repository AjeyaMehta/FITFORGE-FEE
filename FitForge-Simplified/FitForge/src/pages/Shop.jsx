import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { collections, selectProducts } from '../catalogue.js'
import { useProducts } from '../context/ProductsContext.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import SectionHead from '../components/SectionHead.jsx'
import NotFound from './NotFound.jsx'
import './Shop.css'

function productType(product) {
  return product.type || product.cat
}

function Catalogue({ collection }) {
  const { products, status } = useProducts()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [sort, setSort] = useState('')

  const matches = selectProducts(products, collection)
  const types = [...new Set(matches.map(productType))]
  const query = search.trim().toLowerCase()
  const visible = matches.filter(product => {
    if (type && productType(product) !== type) return false
    const text = [product.name, product.cat, product.description].join(' ')
    return text.toLowerCase().includes(query)
  })

  if (sort === 'asc') visible.sort((a, b) => a.price - b.price)
  if (sort === 'desc') visible.sort((a, b) => b.price - a.price)

  function clearFilters() {
    setSearch('')
    setType('')
    setSort('')
  }

  return (
    <>
      <div className="shop-tools">
        <input type="search" aria-label="Search products" placeholder="Search this collection"
          value={search} onChange={event => setSearch(event.target.value)} />
        <select aria-label="Product type" value={type} onChange={event => setType(event.target.value)}>
          <option value="">All types</option>
          {types.map(name => <option key={name}>{name}</option>)}
        </select>
        <select aria-label="Sort by" value={sort} onChange={event => setSort(event.target.value)}>
          <option value="">Recommended</option>
          <option value="asc">Price low to high</option>
          <option value="desc">Price high to low</option>
        </select>
      </div>
      {status === 'success' && (
        <div className="result-count">
          <span aria-live="polite">{visible.length} {visible.length === 1 ? 'product' : 'products'}</span>
          {(search || type || sort) && <button onClick={clearFilters}>Clear filters</button>}
        </div>
      )}
      {status === 'success' && !visible.length
        ? <p className="section-sub">No matches here. Try another search or collection.</p>
        : <ProductGrid items={visible} />}
    </>
  )
}

export default function Shop() {
  const { collection = 'all' } = useParams()
  const active = collections.find(item => item.path === collection)
  if (!active) return <NotFound />
  return (
    <main className="section page shop">
      <SectionHead eyebrow="FitForge shop" title={collection === 'all' ? 'Gear that earns its keep' : active.title} />
      <nav className="shop-categories" aria-label="Collections">
        {collections.map(({ path, title }) => (
          <Link key={path} to={path === 'all' ? '/shop' : '/shop/' + path}
            aria-current={collection === path ? 'page' : undefined}>{title}</Link>
        ))}
      </nav>
      <Catalogue key={collection} collection={collection} />
    </main>
  )
}
import { Link } from 'react-router-dom'
import SaleOffers from '../components/SaleOffers.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Icon from '../components/Icon.jsx'
import { exerciseCount } from '../data.js'
import { useProducts } from '../context/ProductsContext.jsx'
import { selectProducts } from '../catalogue.js'
import './Home.css'

const departments = [
  ['men', 'Men', 'Training tees, tanks & shorts'],
  ['women', 'Women', 'Studio tops, shorts & leggings'],
  ['compression', 'Compression Wear', 'Fitted tops & base layers'],
]

function Shelf({ title, eyebrow, href, link, offers, children }) {
  return (
    <section className="section featured">
      <div className="featured-head">
        <SectionHead eyebrow={eyebrow} title={title} />
        <div className="shelf-links">
          {offers && <SaleOffers deals={offers} />}
          <Link to={href} className="text-link">{link} <Icon name="arrow" size={18} /></Link>
        </div>
      </div>
      {children}
    </section>
  )
}

export default function Home() {
  const { products, status } = useProducts()
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <p className="eyebrow">Gym gear &nbsp;/&nbsp; Training tools</p>
          <h1>Forged in effort.<br /><span>Built to last.</span></h1>
          <p className="hero-sub">
            Find your gear, calculate your targets and plan a week of workouts at your level.
          </p>
          <div className="hero-cta">
            <Link to="/shop" className="btn btn-primary">
              Shop Gear <Icon name="arrow" />
            </Link>
            <Link to="/calculators" className="btn btn-ghost">
              <Icon name="calculator" size={18} /> Calculate Your Stats
            </Link>
          </div>
          <div className="hero-stats">
            <div><Icon name="people" /><strong>4.8k+</strong><span>Lifters supplied</span></div>
            <div><Icon name="weights" /><strong>{exerciseCount}</strong><span>Exercises</span></div>
            <div><Icon name="calendar" /><strong>7 days</strong><span>Weekly routine</span></div>
          </div>
        </div>
      </section>
      <Shelf title="Featured products" eyebrow="The rack" href="/shop/equipment" link="See all gear"
        offers={selectProducts(products, 'sale')}>
        <ProductGrid items={selectProducts(products, 'equipment')} limit={4} />
      </Shelf>
      <Shelf title="Gym wear" eyebrow="Shop by collection" href="/shop/gym-wear" link="Browse all gym wear">
        <div className="departments">
          {departments.map(([path, label, text]) => (
            <Link key={path} to={'/shop/' + path} className="department">
              <h3>{label}</h3>
              <span>{text}</span>
              <Icon name="arrow" size={23} />
            </Link>
          ))}
        </div>
      </Shelf>
      {status === 'success' && (
        <Shelf title="Top picks" eyebrow="The FitForge edit" href="/shop/top-picks" link="See all picks">
          <ProductGrid items={selectProducts(products, 'top-picks')} limit={4} />
        </Shelf>
      )}
      <section className="section home-tools">
        <div>
          <p className="eyebrow">Your training</p>
          <h2>What’s on today?</h2>
          <p className="section-sub">Check off your exercises, track water and revisit your latest order.</p>
          <Link className="btn btn-primary" to="/dashboard">My dashboard <Icon name="arrow" /></Link>
        </div>
        <div className="tool-links">
          <Link to="/routine"><Icon name="calendar" /> Weekly routine <Icon name="arrow" /></Link>
          <Link to="/water"><Icon name="drop" /> Water tracker <Icon name="arrow" /></Link>
          <Link to="/exercises"><Icon name="weights" /> Exercise library <Icon name="arrow" /></Link>
        </div>
      </section>
    </main>
  )
}

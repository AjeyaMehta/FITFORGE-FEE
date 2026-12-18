import { useState } from 'react'
import { Link } from 'react-router-dom'
import LevelSelect from '../components/LevelSelect.jsx'
import Icon from '../components/Icon.jsx'
import ProductImage from '../components/ProductImage.jsx'
import { routine, exercisesByName } from '../data.js'
import { useWishlist } from '../context/WishlistContext.jsx'
import { countItems, readOrders, orderTotal } from '../orders.js'
import { dayOf, useWater } from '../useWater.js'
import './Dashboard.css'

function loadSession(key, date, exercises) {
  try {
    const session = JSON.parse(localStorage.getItem(key))
    const level = ['beginner', 'moderate', 'high'].includes(session?.level) ? session.level : 'beginner'
    const completed = session?.date === date && Array.isArray(session.completed)
      ? exercises.filter(name => session.completed.includes(name)) : []
    return { level, completed, date }
  } catch {
    return { level: 'beginner', completed: [], date }
  }
}

function Today({ owner, now }) {
  const day = now.toLocaleDateString('en-US', { weekday: 'long' })
  const { exercises, focus } = routine[day]
  const key = 'fitforge-session-plan-' + owner
  const [session, setSession] = useState(() => loadSession(key, dayOf(now), exercises))
  const [failed, setFailed] = useState(false)
  const { level, completed } = session

  function update(changes) {
    const next = { ...session, ...changes }
    setSession(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }

  function toggle(name) {
    const next = completed.includes(name)
      ? completed.filter(exercise => exercise !== name)
      : [...completed, name]
    update({ completed: next })
  }

  return (
    <section className="dash-card training">
      <div className="dash-row">
        <h2><Icon name="weights" size={25} /> Today’s routine</h2>
        {day !== 'Sunday' && (
          <LevelSelect level={level} onChange={level => update({ level })} />
        )}
      </div>
      <h3>{focus}</h3>
      {day === 'Sunday' ? <p className="section-sub">Rest today. Your next training session is on Monday.</p> : (
        <>
          <progress aria-label="Workout progress" value={completed.length} max={exercises.length} />
          <p className="section-sub" aria-live="polite">
            {completed.length === exercises.length ? 'Session complete!' : completed.length + ' of ' + exercises.length + ' completed'}
          </p>
          <div className="session-list">
            {exercises.map(name => (
              <label key={name}>
                <input type="checkbox" checked={completed.includes(name)} onChange={() => toggle(name)} />
                <span>{name}</span>
                <small>{exercisesByName[name]?.sets[level]}</small>
              </label>
            ))}
          </div>
        </>
      )}
      {failed && <p role="alert">Progress couldn’t be saved in this browser.</p>}
      <Link to={`/routine?day=${day}&level=${level}`} className="text-link">View weekly routine <Icon name="arrow" /></Link>
    </section>
  )
}

function RecentOrders({ owner }) {
  const orders = readOrders(owner)
  return (
    <section className="dash-card">
      <div className="dash-row">
        <h2><Icon name="box" size={24} /> Recent orders</h2>
        <Link to="/orders" className="text-link">View all <Icon name="arrow" size={16} /></Link>
      </div>
      {!orders && <p role="alert">Order history is unavailable.</p>}
      {orders?.length === 0 && (
        <p className="section-sub">No orders yet. <Link className="text-link" to="/shop">Explore the shop</Link></p>
      )}
      {orders?.slice(0, 2).map(({ items, id, created }) => (
        <div className="dash-order" key={id}>
          <ProductImage product={items[0]} />
          <div>
            <strong>
              {items[0].name}{items[0].size && ' · ' + items[0].size}
              {items.length > 1 && ' + ' + (items.length - 1) + ' more'}
            </strong>
            <p>{new Date(created).toLocaleDateString('en-IN', { dateStyle: 'medium' })} · {id}</p>
          </div>
          <div>
            <strong>${orderTotal(items)}</strong>
            <p>Total qty {countItems(items)}</p>
          </div>
        </div>
      ))}
    </section>
  )
}

export default function Dashboard({ owner, user }) {
  const { count } = useWishlist()
  const { now, add, total, water, saveFailed } = useWater(owner)
  return (
    <main className="section page dashboard">
      <p className="eyebrow">My dashboard</p>
      <h1>{user ? 'Welcome, ' + user.name : 'Your day at a glance'}</h1>
      <p className="section-sub">
        {now.toLocaleDateString('en-IN', { dateStyle: 'full' })}
        {!user && <> · Guest view · <Link className="text-link" to="/login">Log in</Link></>}
      </p>
      <div className="dashboard-grid">
        <Today key={dayOf(now)} owner={owner} now={now} />
        <div className="dash-side">
          <section className="dash-card dash-water">
            <div className="dash-row">
              <h2><Icon name="drop" size={24} /> Water today</h2>
              <Link to="/water" className="text-link">Tracker <Icon name="arrow" size={16} /></Link>
            </div>
            <div className="dash-row">
              <p aria-live="polite"><strong>{total} ml</strong> / {water.goal} ml</p>
              <button className="btn btn-ghost" onClick={() => add(250)}>+250 ml</button>
            </div>
            <progress aria-label="Water progress" value={Math.min(total, water.goal)} max={water.goal} />
            {saveFailed && <p role="alert">This entry couldn’t be saved.</p>}
          </section>
          <RecentOrders owner={owner} />
          <Link to="/wishlist" className="dash-card calc-link">
            <Icon name="heart" /> My wishlist ({count}) <Icon name="arrow" />
          </Link>
          <Link to="/calculators" className="dash-card calc-link">
            <Icon name="calculator" /> BMI & calorie calculators <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </main>
  )
}
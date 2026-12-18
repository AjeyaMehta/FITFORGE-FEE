import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { useWater } from '../useWater.js'
import './Water.css'

export default function Water({ owner }) {
  const { water, now, entries, total, progress, saveFailed, add, setGoal, removeEntry } = useWater(owner)
  const [amount, setAmount] = useState('')
  const [goalInput, setGoalInput] = useState(null)

  function saveGoal(event) {
    event.preventDefault()
    if (setGoal(Number(goalInput))) setGoalInput(null)
  }

  function addDrink(event) {
    event.preventDefault()
    add(Number(amount))
    setAmount('')
  }

  return (
    <main className="section page water">
      <SectionHead eyebrow={now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
        title="Water tracker" text="Log each drink in millilitres. Your daily total resets at local midnight." />
      {saveFailed && <p role="alert">Browser storage is unavailable. Changes will be lost when you leave this page.</p>}
      <div className="water-grid">
        <section className="water-progress">
          <h3>Daily goal</h3>
          <div className="water-ring" aria-live="polite">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle cx="60" cy="60" r="54" />
              <circle cx="60" cy="60" r="54" pathLength="100" strokeDasharray="100"
                strokeDashoffset={100 - progress} />
            </svg>
            <Icon name={total >= water.goal ? 'check' : 'drop'} size={32} />
            <strong>{total} ml</strong>
            <span>of {water.goal} ml</span>
          </div>
          <p className="remaining">{total >= water.goal ? 'Goal reached!' : (water.goal - total) + ' ml remaining'}</p>
          {goalInput === null ? (
            <button className="btn btn-ghost" onClick={() => setGoalInput(String(water.goal))}>Edit goal</button>
          ) : (
            <form onSubmit={saveGoal} className="water-form">
              <label>Daily goal (ml)
                <input type="number" min="1" max="99999" required autoFocus value={goalInput}
                  onChange={event => setGoalInput(event.target.value)} />
              </label>
              <button className="btn btn-primary">Save</button>
              <button type="button" className="btn btn-ghost" onClick={() => setGoalInput(null)}>Cancel</button>
            </form>
          )}
        </section>

        <section className="water-log">
          <h3>Add water</h3>
          <div className="quick-drinks">
            {[150, 250, 500].map(ml => (
              <button key={ml} onClick={() => add(ml)}>
                <Icon name="plus" size={16} /> {ml} ml
              </button>
            ))}
          </div>
          <form className="water-form" onSubmit={addDrink}>
            <label>Custom amount (ml)
              <input required type="number" min="1" max="99999" placeholder="e.g. 300"
                value={amount} onChange={event => setAmount(event.target.value)} />
            </label>
            <button className="btn btn-primary">Add water</button>
          </form>
          <h3>Today’s log</h3>
          {entries.length === 0 ? <p className="section-sub">No drinks logged today.</p> : (
            <ul>
              {entries.map((entry, i) => (
                <li key={entry.time}>
                  <Icon name="drop" />
                  <strong>{entry.amount} ml</strong>
                  <time dateTime={entry.time}>
                    {new Date(entry.time).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}
                  </time>
                  <button aria-label={`Remove ${entry.amount} ml entry`} title="Remove entry"
                    onClick={() => removeEntry(i)}>
                    <Icon name="close" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
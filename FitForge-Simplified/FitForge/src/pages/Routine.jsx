import { useSearchParams } from 'react-router-dom'
import { useState } from 'react'
import { ExerciseList } from '../components/ExerciseCard.jsx'
import LevelSelect from '../components/LevelSelect.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { routine, exercisesByName } from '../data.js'
import './Routine.css'

export default function Routine() {
  const [params] = useSearchParams()
  const dayParam = params.get('day')
  const levelParam = params.get('level')
  const [day, setDay] = useState(Object.keys(routine).includes(dayParam) ? dayParam : 'Monday')
  const [level, setLevel] = useState(['moderate', 'high'].includes(levelParam) ? levelParam : 'beginner')
  const { focus, exercises } = routine[day]
  // Sunday has a rest note rather than a list of exercises.
  const session = exercises.map(name => exercisesByName[name] ?? { name })

  return (
    <main className="section page section-alt">
      <SectionHead
        eyebrow="THE WEEK"
        title="Your 7-day forging schedule"
        text="Tap a day to see the full session. Choose your level to match the sets and reps."
      />

      <LevelSelect id="routine-level-select" level={level} onChange={setLevel} />

      <div className="routine-grid">
        {Object.entries(routine).map(([name, item]) => (
          <button
            key={name}
            aria-pressed={day === name}
            className={`day-card ${day === name ? 'active' : ''}`}
            onClick={() => setDay(name)}
          >
            <b>{name.slice(0, 3)}</b>
            <span>{item.focus}</span>
          </button>
        ))}
      </div>

      <div className="routine-detail">
        <h3>
          {day} — {focus}
        </h3>
        <ExerciseList exercises={session} level={level} />
      </div>
    </main>
  )
}
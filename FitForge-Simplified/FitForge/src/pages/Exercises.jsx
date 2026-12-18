import { useState } from 'react'
import { ExerciseList } from '../components/ExerciseCard.jsx'
import LevelSelect from '../components/LevelSelect.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { exerciseData } from '../data.js'

export default function Exercises() {
  const groups = Object.keys(exerciseData)
  const [selected, setSelected] = useState('Chest')
  const [level, setLevel] = useState('beginner')

  return (
    <main className="section page">
      <SectionHead
        eyebrow="THE ANVIL"
        title="Pick a muscle, get to work"
        text="Choose your level, tap a group, then get after the sets and reps."
      />

      <LevelSelect id="level-select" level={level} onChange={setLevel} />

      <div className="muscle-picker">
        {groups.map((group) => (
          <button
            key={group}
            aria-pressed={selected === group}
            className={`muscle-btn ${selected === group ? 'active' : ''}`}
            onClick={() => setSelected(group)}
          >
            {group}
          </button>
        ))}
      </div>

      <ExerciseList exercises={exerciseData[selected]} level={level} />
    </main>
  )
}
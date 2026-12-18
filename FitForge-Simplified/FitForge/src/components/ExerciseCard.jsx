import './ExerciseCard.css'
import Icon from './Icon.jsx'

export default function ExerciseCard({ exercise = {}, level = '' }) {
  const sets = typeof exercise.sets === 'string' ? exercise.sets : exercise.sets?.[level]
  const meta = [sets, level].filter(Boolean).join(' · ')

  return (
    <article className="exercise-card">
      <Icon name="weights" size={24} />
      <h4>{exercise.name ?? 'Exercise'}</h4>
      {meta ? <span className="exercise-meta">{meta}</span> : null}
      {exercise.tip ? <p>{exercise.tip}</p> : null}
    </article>
  )
}
export function ExerciseList({ exercises, level }) {
  return (
    <div className="exercise-list">
      {exercises.map(exercise => (
        <ExerciseCard key={exercise.name} exercise={exercise} level={level} />
      ))}
    </div>
  )
}

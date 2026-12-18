export default function LevelSelect({ id, level, onChange }) {
  const select = (
    <select
      id={id}
      aria-label={id ? undefined : 'Training level'}
      value={level}
      onChange={event => onChange(event.target.value)}
    >
      <option value="beginner">Beginner</option>
      <option value="moderate">Moderate</option>
      <option value="high">High</option>
    </select>
  )

  if (!id) return select

  return (
    <div className="level-picker">
      <label htmlFor={id}>Your level</label>
      {select}
    </div>
  )
}

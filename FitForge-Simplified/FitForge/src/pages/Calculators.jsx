import { useState } from 'react'
import SectionHead from '../components/SectionHead.jsx'
import './Calculators.css'

function bmiCategory(bmi) {
  if (bmi === null) return 'Enter your stats'
  if (bmi < 18.5) return 'Underweight'
  if (bmi < 25) return 'Normal weight'
  if (bmi < 30) return 'Overweight'
  return 'Obese'
}

function Measurements() {
  return (
    <>
      <label>
        Height (cm)
        <input
          name="height"
          type="number"
          min="80"
          max="250"
          step="any"
          placeholder="e.g. 175"
          required
        />
      </label>
      <label>
        Weight (kg)
        <input
          name="weight"
          type="number"
          min="20"
          max="300"
          step="any"
          placeholder="e.g. 70.5"
          required
        />
      </label>
    </>
  )
}

export default function Calculators() {
  const [tab, setTab] = useState('bmi')
  const [bmi, setBmi] = useState(null)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  function resetResults() {
    setBmi(null)
    setResult(null)
    setError('')
  }

  function selectTab(nextTab) {
    if (nextTab === tab) return
    resetResults()
    setTab(nextTab)
  }

  function calculateBmi(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    const form = new FormData(event.currentTarget)
    const heightM = Number(form.get('height')) / 100
    const weight = Number(form.get('weight'))
    setBmi(weight / (heightM * heightM))
  }

  function calculateCalories(event) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    const form = new FormData(event.currentTarget)

    const age = Number(form.get('age'))
    const height = Number(form.get('height'))
    const weight = Number(form.get('weight'))
    const activity = Number(form.get('activity'))
    const goal = Number(form.get('goal'))
    const gender = form.get('gender')

    const offset = gender === 'male' ? 5 : -161
    const bmr = 10 * weight + 6.25 * height - 5 * age + offset
    const target = Math.round(bmr * activity + goal)
    if (!Number.isFinite(target) || Math.round(bmr) <= 0 || target <= 0) {
      setResult(null)
      setError('These values give an invalid estimate. Check your age, measurements and goal.')
      return
    }
    setError('')
    setResult({ bmr: Math.round(bmr), target })
  }

  return (
    <main className="section page section-alt">
      <SectionHead
        eyebrow="THE GAUGE ROOM"
        title="Know your numbers"
        text="Calculate your BMI or estimate daily calories for your goal."
      />

      <div className="calc-tabs">
        <button
          aria-pressed={tab === 'bmi'}
          className={`calc-tab ${tab === 'bmi' ? 'active' : ''}`}
          onClick={() => selectTab('bmi')}
        >
          BMI Calculator
        </button>
        <button
          aria-pressed={tab === 'calories'}
          className={`calc-tab ${tab === 'calories' ? 'active' : ''}`}
          onClick={() => selectTab('calories')}
        >
          Calorie Calculator
        </button>
      </div>

      {tab === 'bmi' ? (
        <div className="calc-panel" key="bmi">
          <form className="calc-form" onSubmit={calculateBmi} onChange={resetResults}>
            <Measurements />
            <button className="btn btn-primary">Calculate BMI</button>
          </form>
          <div aria-live="polite" className="result-box">
            <strong className="big-result">
              {bmi === null ? '--' : bmi.toFixed(1)}
            </strong>
            <span>{bmiCategory(bmi)}</span>
          </div>
        </div>
      ) : (
        <div className="calc-panel" key="calories">
          <form className="calc-form calc-wide" onSubmit={calculateCalories} onChange={resetResults}>
            <label>
              Gender
              <select name="gender">
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </label>
            <label>
              Age
              <input name="age" type="number" min="1" max="120" step="1" required placeholder="e.g. 24" />
            </label>
            <Measurements />
            <label>
              Activity
              <select name="activity" defaultValue="1.55">
                <option value="1.2">Sedentary</option>
                <option value="1.375">Light</option>
                <option value="1.55">Moderate</option>
                <option value="1.725">Active</option>
                <option value="1.9">Very Active</option>
              </select>
            </label>
            <label>
              Goal
              <select name="goal">
                <option value="-500">Cut</option>
                <option value="0">Maintain</option>
                <option value="300">Bulk</option>
              </select>
            </label>
            <button className="btn btn-primary">Calculate Calories</button>
          </form>
          <div aria-live="polite" className="result-box calorie-box">
            {error && <div role="alert">{error}</div>}
            <p>
              BMR <strong>{result?.bmr ?? '--'}</strong> kcal/day
            </p>
            <p>
              Daily Target <strong>{result?.target ?? '--'}</strong> kcal/day
            </p>
            {result && (
              <div className="macros">
                <span>Protein {Math.round((result.target * 0.3) / 4)}g</span>
                <span>Carbs {Math.round((result.target * 0.4) / 4)}g</span>
                <span>Fat {Math.round((result.target * 0.3) / 9)}g</span>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
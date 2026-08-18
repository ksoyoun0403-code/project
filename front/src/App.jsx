import { useState } from 'react'

const initialForm = {
  exerciseName: '',
  weight: '',
  reps: '',
  sets: '',
}

function App() {
  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')

    const exerciseName = form.exerciseName.trim()
    const weight = Number(form.weight)
    const reps = Number(form.reps)
    const sets = Number(form.sets)

    if (!exerciseName) {
      setMessage('운동명을 입력해주세요.')
      return
    }

    if (form.weight === '' || !Number.isFinite(weight) || weight < 0) {
      setMessage('중량은 0 이상의 숫자로 입력해주세요.')
      return
    }

    if (!Number.isInteger(reps) || reps < 1) {
      setMessage('횟수는 1 이상의 정수로 입력해주세요.')
      return
    }

    if (!Number.isInteger(sets) || sets < 1) {
      setMessage('세트는 1 이상의 정수로 입력해주세요.')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/workouts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ exerciseName, weight, reps, sets }),
      })

      if (!response.ok) {
        throw new Error(`등록 요청 실패: ${response.status}`)
      }

      const savedWorkout = await response.json()
      setForm(initialForm)
      setMessage(`운동 기록이 등록되었습니다. (ID: ${savedWorkout.id})`)
    } catch (error) {
      console.error(error)
      setMessage('운동 기록 등록에 실패했습니다. 잠시 후 다시 시도해주세요.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main>
      <h1>운동 기록 등록</h1>

      <form onSubmit={handleSubmit}>
        <p>
          <label htmlFor="exerciseName">운동명</label><br />
          <input
            id="exerciseName"
            name="exerciseName"
            value={form.exerciseName}
            onChange={handleChange}
            maxLength="100"
            required
          />
        </p>

        <p>
          <label htmlFor="weight">중량(kg)</label><br />
          <input
            id="weight"
            name="weight"
            type="number"
            value={form.weight}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />
        </p>

        <p>
          <label htmlFor="reps">횟수</label><br />
          <input
            id="reps"
            name="reps"
            type="number"
            value={form.reps}
            onChange={handleChange}
            min="1"
            step="1"
            required
          />
        </p>

        <p>
          <label htmlFor="sets">세트</label><br />
          <input
            id="sets"
            name="sets"
            type="number"
            value={form.sets}
            onChange={handleChange}
            min="1"
            step="1"
            required
          />
        </p>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? '등록 중...' : '등록'}
        </button>
      </form>

      {message && <p aria-live="polite">{message}</p>}
    </main>
  )
}

export default App

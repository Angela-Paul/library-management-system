import { useState } from 'react'

const SPACES = [
  { id: '1', name: 'Room A (4 seats)' },
  { id: '2', name: 'Room B (8 seats)' },
  { id: '3', name: 'Quiet Study Pod (1 seat)' },
]

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  })
  const [message, setMessage] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.endTime <= form.startTime) {
      setMessage({ type: 'error', text: 'End time must be after start time.' })
      return
    }
    // The real POST to the backend (with conflict checking) comes next week.
    setMessage({ type: 'ok', text: 'Booking request ready to send.' })
  }

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <h1>Book a Study Space</h1>

        <select
          name="spaceId"
          value={form.spaceId}
          onChange={handleChange}
          required
        >
          <option value="">Select a study space</option>
          {SPACES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        {message && (
          <p className={message.type === 'error' ? 'message error' : 'message'}>
            {message.text}
          </p>
        )}

        <button type="submit">Request Booking</button>
      </form>
    </div>
  )
}
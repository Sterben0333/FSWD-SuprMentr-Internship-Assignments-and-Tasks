import { useEffect, useState } from 'react'
import './App.css'

const API_BASE_URL = 'http://localhost:2000/api'

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    loadNotes()
  }, [])

  async function loadNotes() {
    try {
      const res = await fetch(API_BASE_URL + '/notes')
      const data = await res.json()
      setNotes(data)
    } catch {
      setError('Failed to load notes')
    }
  }

  async function addNote(e) {
    e.preventDefault()

    if (!title || !content) return

    try {
      const res = await fetch(API_BASE_URL + '/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content })
      })

      const data = await res.json()
      setNotes(prev => [...prev, data])

      setTitle('')
      setContent('')
    } catch {
      setError('Failed to add note')
    }
  }

  async function deleteNote(id) {
    try {
      await fetch(API_BASE_URL + '/notes/' + id, {
        method: 'DELETE'
      })

      setNotes(prev => prev.filter(n => n.id !== id))
    } catch {
      setError('Failed to delete note')
    }
  }

  return (
    <main className="page">
      <div className="container">

        <header className="header">
          <h1>Quick Notes</h1>
          <p>A quick note App used for taking simple notes</p>
        </header>

        <section className="panel">

          <form className="form" onSubmit={addNote}>
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              placeholder="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <button type="submit">Add</button>
          </form>

          {error && <p className="error">{error}</p>}

          <div className="listWrap">
            {notes.length === 0 && <p className="empty">No notes yet.</p>}

            {notes.map(note => (
              <div key={note.id} className="taskItem">
                <div>
                  <h3>{note.title}</h3>
                  <p>{note.content}</p>
                </div>

                <div className="actions">
                  <button onClick={() => deleteNote(note.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

        </section>
      </div>
    </main>
  )
}

export default App
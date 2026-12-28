import { useState } from 'react'
import './App.css'

function App() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! Welcome to KLE AI. How can I help you today?'
    }
  ])

  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)

  async function send(e) {
    e.preventDefault()

    if (!draft.trim() || loading) return

    const userMessage = {
      role: 'user',
      text: draft.trim()
    }

    const updatedMessages = [...messages, userMessage]

    setMessages([
      ...updatedMessages,
      {
        role: 'assistant',
        text: 'Thinking...'
      }
    ])

    setDraft('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messages: updatedMessages
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'AI request failed')
      }

      setMessages([
        ...updatedMessages,
        {
          role: 'assistant',
          text: data.reply || 'No response received.'
        }
      ])

    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: 'assistant',
          text: 'Error: ' + error.message
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <h2>KLE AI</h2>
        <span>Powered by Gemini</span>
      </header>

      <main className="messages">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`bubble ${message.role}`}
          >
            {message.text}
          </div>
        ))}
      </main>

      <form className="composer" onSubmit={send}>
        <input
          value={draft}
          onChange={e => setDraft(e.target.value)}
          placeholder="Message KLE AI..."
          disabled={loading}
        />

        <button
          type="submit"
          disabled={loading || !draft.trim()}
        >
          {loading ? 'Thinking...' : 'Send'}
        </button>
      </form>
    </div>
  )
}

export default App
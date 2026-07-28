import { useState } from 'react'
import faqData from '../../data/faq.json'
import './ChatbotDemo.css'

function normalize(str) {
  return str.toLowerCase().trim()
}

function findBestMatch(input) {
  const normalizedInput = normalize(input)
  if (!normalizedInput) return null

  // Exact or substring match first
  const direct = faqData.find(
    (entry) =>
      normalize(entry.question) === normalizedInput ||
      normalize(entry.question).includes(normalizedInput) ||
      normalizedInput.includes(normalize(entry.question))
  )
  if (direct) return direct

  // Fall back to word-overlap scoring
  const inputWords = normalizedInput.split(/\s+/).filter(Boolean)
  let best = null
  let bestScore = 0

  faqData.forEach((entry) => {
    const entryWords = normalize(entry.question).split(/\s+/).filter(Boolean)
    const overlap = inputWords.filter((w) => entryWords.includes(w)).length
    if (overlap > bestScore) {
      bestScore = overlap
      best = entry
    }
  })

  return bestScore > 0 ? best : null
}

const SAMPLE_QUESTIONS = [
  'When is the fee deadline?',
  'शुल्क जमा करने की अंतिम तिथि क्या है?',
  'ఫీజు చివరి తేదీ ఎప్పుడు?',
  'Hello',
]

export default function ChatbotDemo() {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! Ask me about fee deadlines, or just say hello — in English, Hindi, Garhwali, Punjabi, or Telugu.' },
  ])
  const [input, setInput] = useState('')

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const match = findBestMatch(trimmed)
    const reply = match
      ? match.answer
      : "I don't have an answer for that in this demo's FAQ set — try one of the sample questions below."

    setMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed },
      { from: 'bot', text: reply },
    ])
    setInput('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  return (
    <div className="chatbot-demo">
      <p className="chatbot-demo__note mono">
        Runs entirely in your browser against the FAQ dataset — no external API calls.
      </p>

      <div className="chatbot-demo__window" role="log" aria-live="polite">
        {messages.map((m, idx) => (
          <div key={idx} className={`chatbot-demo__bubble chatbot-demo__bubble--${m.from}`}>
            {m.text}
          </div>
        ))}
      </div>

      <div className="chatbot-demo__samples">
        {SAMPLE_QUESTIONS.map((q) => (
          <button key={q} type="button" className="tag chatbot-demo__sample" onClick={() => sendMessage(q)}>
            {q}
          </button>
        ))}
      </div>

      <form className="chatbot-demo__form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a question..."
          aria-label="Chat message"
        />
        <button type="submit" className="btn btn-primary">
          Send
        </button>
      </form>
    </div>
  )
}

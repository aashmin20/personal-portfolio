import { useMemo, useState } from 'react'
import './BudgetTrackerDemo.css'

const CATEGORIES = ['Food', 'Rent', 'Utilities', 'Transport', 'Other']

const SEED = [
  { date: '2025-02-01', category: 'Food', description: 'Stuffed Bread', amount: 505 },
]

export default function BudgetTrackerDemo() {
  const [transactions, setTransactions] = useState(SEED)
  const [form, setForm] = useState({
    date: '',
    category: CATEGORIES[0],
    description: '',
    amount: '',
  })
  const [filterCategory, setFilterCategory] = useState('All')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleAdd = (e) => {
    e.preventDefault()
    if (!form.date || !form.description.trim() || !form.amount) {
      setError('Fill in date, description, and amount.')
      return
    }
    const amountNum = Number(form.amount)
    if (Number.isNaN(amountNum) || amountNum <= 0) {
      setError('Amount must be a positive number.')
      return
    }

    setTransactions((prev) => [
      ...prev,
      { ...form, amount: amountNum },
    ])
    setForm({ date: '', category: CATEGORIES[0], description: '', amount: '' })
    setError('')
  }

  const filtered = useMemo(() => {
    if (filterCategory === 'All') return transactions
    return transactions.filter((t) => t.category === filterCategory)
  }, [transactions, filterCategory])

  const total = useMemo(
    () => filtered.reduce((sum, t) => sum + t.amount, 0),
    [filtered]
  )

  return (
    <div className="budget-demo">
      <p className="budget-demo__note mono">
        In-browser recreation of the CLI tool — state resets on refresh, nothing is saved to a server.
      </p>

      <form className="budget-demo__form" onSubmit={handleAdd}>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          aria-label="Expense date"
        />
        <select name="category" value={form.category} onChange={handleChange} aria-label="Expense category">
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          aria-label="Expense description"
        />
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          aria-label="Expense amount"
          min="0"
          step="0.01"
        />
        <button type="submit" className="btn btn-primary">
          Add Expense
        </button>
      </form>

      {error && <p className="budget-demo__error">{error}</p>}

      <div className="budget-demo__filter">
        <label htmlFor="filter" className="mono">
          view:
        </label>
        <select
          id="filter"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="budget-demo__total mono">Total: ₹{total.toFixed(2)}</span>
      </div>

      <div className="budget-demo__table-wrap">
        <table className="budget-demo__table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="budget-demo__empty">
                  No expenses yet.
                </td>
              </tr>
            ) : (
              filtered.map((t, idx) => (
                <tr key={idx}>
                  <td>{t.date}</td>
                  <td>
                    <span className="tag">{t.category}</span>
                  </td>
                  <td>{t.description}</td>
                  <td>₹{t.amount.toFixed(2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { Plus, Trash2, Play, Users } from 'lucide-react'

export function SetupScreen({ onStartGame }) {
  const [names, setNames] = useState(['', ''])
  const [error, setError] = useState('')

  const handleChange = (index, value) => {
    setError('')
    setNames((prev) => prev.map((n, i) => (i === index ? value : n)))
  }

  const handleAddRow = () => {
    setNames((prev) => [...prev, ''])
  }

  const handleRemoveRow = (index) => {
    if (names.length <= 2) return
    setNames((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = names.map((n) => n.trim())
    if (trimmed.some((n) => n === '')) {
      setError('Please fill in all player names (or remove empty rows).')
      return
    }
    if (trimmed.length < 2) {
      setError('You need at least 2 players to start a game.')
      return
    }
    onStartGame(trimmed)
  }

  return (
    <div className="mx-auto max-w-lg animate-slide-up">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/40 sm:p-8 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Setup Players</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Add 2 or more players. You can also add or remove people mid-game.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {names.map((name, index) => (
            <div key={index} className="flex items-center gap-2 animate-fade-in">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-xs font-bold text-slate-400 dark:text-slate-500">
                  P{index + 1}
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => handleChange(index, e.target.value)}
                  placeholder={`Player ${index + 1} name`}
                  maxLength={24}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2.5 pr-4 pl-10 text-sm font-medium text-slate-900 placeholder-slate-400 transition outline-none focus:border-sky-500 focus:bg-white focus:ring-3 focus:ring-sky-500/15 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white dark:placeholder-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-800"
                />
              </div>
              {names.length > 2 && (
                <button
                  type="button"
                  onClick={() => handleRemoveRow(index)}
                  aria-label={`Remove Player ${index + 1}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 active:scale-95 dark:border-slate-700 dark:hover:border-rose-500/50 dark:hover:bg-rose-950/40 dark:hover:text-rose-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}

          {error && (
            <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-2.5 pt-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAddRow}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700/70"
            >
              <Plus className="h-4 w-4" />
              Add Player
            </button>
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:from-sky-600 hover:to-indigo-700 active:scale-[0.98]"
            >
              <Play className="h-4 w-4 fill-current" />
              Start Game
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

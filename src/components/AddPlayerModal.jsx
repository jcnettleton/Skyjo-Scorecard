import { useState, useEffect, useMemo } from 'react'
import { X, UserPlus } from 'lucide-react'

export function AddPlayerModal({
  open,
  players,
  playerTotals,
  roundsCount,
  onClose,
  onAddPlayer,
}) {
  const [name, setName] = useState('')
  const [startingMode, setStartingMode] = useState('zero')
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setName('')
      setStartingMode('zero')
      setError('')
    }
  }, [open])

  const { highestScore, averageScore } = useMemo(() => {
    if (players.length === 0 || roundsCount === 0) {
      return { highestScore: 0, averageScore: 0 }
    }
    const totals = players.map((p) => playerTotals[p.id] ?? 0)
    const highest = Math.max(...totals)
    const avg = Math.round(totals.reduce((a, b) => a + b, 0) / totals.length)
    return { highestScore: highest, averageScore: avg }
  }, [players, playerTotals, roundsCount])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Please enter a player name.')
      return
    }
    const duplicate = players.some(
      (p) => p.name.trim().toLowerCase() === trimmed.toLowerCase()
    )
    if (duplicate) {
      setError(`${trimmed} is already in the game.`)
      return
    }
    onAddPlayer(trimmed, startingMode)
    onClose()
  }

  const options = [
    {
      id: 'zero',
      label: 'Start at 0',
      value: 0,
      desc: 'Fresh start from zero points',
    },
    {
      id: 'highest',
      label: 'Highest Score',
      value: highestScore,
      desc: 'Match the current highest total',
    },
    {
      id: 'average',
      label: 'Average Score',
      value: averageScore,
      desc: 'Start at the table average',
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-xs animate-fade-in sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl animate-slide-up sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400">
              <UserPlus className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Add Player Mid-Game
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Joining at Round {roundsCount + 1}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="midgame-player-name"
              className="mb-1.5 block text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400"
            >
              Player Name
            </label>
            <input
              id="midgame-player-name"
              type="text"
              autoFocus
              maxLength={24}
              value={name}
              onChange={(e) => {
                setError('')
                setName(e.target.value)
              }}
              placeholder="Enter player name"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm font-semibold text-slate-900 placeholder-slate-400 transition outline-none focus:border-sky-500 focus:bg-white focus:ring-3 focus:ring-sky-500/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              Starting Score
            </label>
            <div className="grid grid-cols-1 gap-2">
              {options.map((opt) => {
                const selected = startingMode === opt.id
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setStartingMode(opt.id)}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                      selected
                        ? 'border-sky-500 bg-sky-50/80 ring-2 ring-sky-500/20 dark:border-sky-400 dark:bg-sky-950/50'
                        : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-sm font-bold ${
                          selected
                            ? 'text-sky-700 dark:text-sky-300'
                            : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{opt.desc}</div>
                    </div>
                    <span
                      className={`tabular-nums rounded-lg px-2.5 py-1 text-sm font-extrabold ${
                        selected
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {opt.value} pts
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
              {error}
            </p>
          )}

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-[2] rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:from-sky-600 hover:to-indigo-700 active:scale-[0.98]"
            >
              Add to Game
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

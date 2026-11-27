import { useState, useEffect, useMemo } from 'react'
import { X, AlertCircle, CheckCircle2, Eye } from 'lucide-react'

export function ScoreModal({
  open,
  roundNumber,
  players,
  editingRound,
  onClose,
  onSubmit,
}) {
  const activePlayers = useMemo(() => {
    if (!editingRound) return players
    return players.filter((p) => editingRound.entries[p.id] !== undefined)
  }, [players, editingRound])

  const [scores, setScores] = useState({})
  const [revealerId, setRevealerId] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return
    setError('')
    if (editingRound) {
      const initialScores = {}
      for (const p of activePlayers) {
        initialScores[p.id] = String(editingRound.entries[p.id].raw)
      }
      setScores(initialScores)
      setRevealerId(editingRound.revealerId || '')
    } else {
      const initialScores = {}
      for (const p of activePlayers) {
        initialScores[p.id] = ''
      }
      setScores(initialScores)
      setRevealerId('')
    }
  }, [open, editingRound, activePlayers])

  const doublingPreview = useMemo(() => {
    if (!revealerId) return null
    const parsed = {}
    for (const p of activePlayers) {
      const val = parseInt(scores[p.id], 10)
      if (scores[p.id] === '' || Number.isNaN(val)) return null
      parsed[p.id] = val
    }
    const lowest = Math.min(...Object.values(parsed))
    const revScore = parsed[revealerId]
    if (revScore === undefined) return null
    const revName = activePlayers.find((p) => p.id === revealerId)?.name || 'Revealer'
    if (revScore > lowest) {
      return {
        doubled: true,
        message: `${revName} isn't the lowest (${lowest}) — score doubles from ${revScore} to ${revScore * 2}!`,
      }
    }
    return {
      doubled: false,
      message: `${revName} has the lowest score (${revScore}) — no penalty!`,
    }
  }, [scores, revealerId, activePlayers])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    const parsed = {}
    for (const p of activePlayers) {
      const rawStr = (scores[p.id] ?? '').trim()
      const num = Number(rawStr)
      if (rawStr === '' || !Number.isInteger(num)) {
        setError(`Please enter a valid whole number for ${p.name}.`)
        return
      }
      parsed[p.id] = num
    }

    if (!revealerId || parsed[revealerId] === undefined) {
      setError('Please select who revealed all their cards first.')
      return
    }

    onSubmit(parsed, revealerId)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-xs animate-fade-in sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl animate-slide-up sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              {editingRound ? `Editing Round ${roundNumber}` : `Round ${roundNumber}`}
            </p>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Enter Round Scores
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2.5">
            {activePlayers.map((player, idx) => (
              <div key={player.id} className="flex items-center justify-between gap-3">
                <label
                  htmlFor={`score-${player.id}`}
                  className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-700 dark:text-slate-200"
                >
                  {player.name}
                </label>
                <input
                  id={`score-${player.id}`}
                  type="number"
                  inputMode="numeric"
                  autoFocus={idx === 0}
                  value={scores[player.id] ?? ''}
                  onChange={(e) => {
                    setError('')
                    setScores((prev) => ({ ...prev, [player.id]: e.target.value }))
                  }}
                  placeholder="0"
                  className="w-28 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-center tabular-nums text-base font-bold text-slate-900 transition outline-none focus:border-sky-500 focus:bg-white focus:ring-3 focus:ring-sky-500/15 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-sky-400 dark:focus:bg-slate-800"
                />
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
              <Eye className="h-3.5 w-3.5 text-sky-500" />
              Who revealed all cards?
            </div>
            <div className="flex flex-wrap gap-2">
              {activePlayers.map((player) => {
                const selected = revealerId === player.id
                return (
                  <button
                    key={player.id}
                    type="button"
                    onClick={() => {
                      setError('')
                      setRevealerId(player.id)
                    }}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition active:scale-95 ${
                      selected
                        ? 'border-sky-500 bg-sky-500 text-white shadow-md shadow-sky-500/25'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-300 hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-500/50'
                    }`}
                  >
                    {player.name}
                  </button>
                )
              })}
            </div>
          </div>

          {doublingPreview && (
            <div
              className={`flex items-start gap-2.5 rounded-xl p-3 text-xs font-semibold animate-fade-in ${
                doublingPreview.doubled
                  ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
              }`}
            >
              {doublingPreview.doubled ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              ) : (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              )}
              <span>{doublingPreview.message}</span>
            </div>
          )}

          {error && (
            <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
              {error}
            </p>
          )}

          <div className="flex gap-2.5 pt-1">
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
              {editingRound ? 'Save Changes' : 'Submit Scores'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

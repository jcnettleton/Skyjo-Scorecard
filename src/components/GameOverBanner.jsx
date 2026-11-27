import { Trophy, RotateCcw, Users } from 'lucide-react'

export function GameOverBanner({ winners, onPlayAgainSamePlayers, onNewPlayers }) {
  if (winners.length === 0) return null

  const isTie = winners.length > 1
  const winningScore = winners[0].total
  const winnerNames = winners.map((w) => w.name).join(' & ')

  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-300/80 bg-gradient-to-br from-emerald-50 via-white to-sky-50 p-6 text-center shadow-lg shadow-emerald-500/10 animate-pop dark:border-emerald-500/30 dark:from-emerald-950/50 dark:via-slate-900 dark:to-sky-950/40">
      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shadow-lg shadow-amber-500/30">
        <Trophy className="h-7 w-7" />
      </div>

      <p className="text-xs font-extrabold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
        Game Over
      </p>
      <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
        {isTie ? `It's a tie between ${winnerNames}!` : `${winnerNames} wins!`}
      </h2>
      <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
        Lowest total score: <span className="font-extrabold text-emerald-600 dark:text-emerald-400">{winningScore} pts</span>
      </p>

      <div className="mt-5 flex flex-col justify-center gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={onPlayAgainSamePlayers}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition hover:from-emerald-600 hover:to-teal-700 active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4" />
          Play Again (Same Players)
        </button>
        <button
          type="button"
          onClick={onNewPlayers}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <Users className="h-4 w-4" />
          Change Players
        </button>
      </div>
    </div>
  )
}

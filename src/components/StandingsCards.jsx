import { Crown, UserMinus } from 'lucide-react'

function getRankBadge(rank) {
  if (rank === 1) {
    return 'bg-amber-400/20 text-amber-600 border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
  }
  if (rank === 2) {
    return 'bg-slate-200/70 text-slate-700 border-slate-300 dark:bg-slate-700/60 dark:text-slate-200 dark:border-slate-600'
  }
  if (rank === 3) {
    return 'bg-orange-200/60 text-orange-700 border-orange-300 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30'
  }
  return 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'
}

function getProgressColor(total) {
  if (total >= 85) return 'bg-rose-500'
  if (total >= 60) return 'bg-amber-500'
  return 'bg-emerald-500'
}

export function StandingsCards({
  standings,
  canRemovePlayer,
  gameIsOver,
  onRequestRemovePlayer,
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
          Current Standings
        </h2>
        <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
          Lowest score leads
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {standings.map((player) => {
          const pct = Math.max(0, Math.min(100, (player.total / 100) * 100))
          const isLeader = player.rank === 1

          return (
            <div
              key={player.id}
              className={`group relative overflow-hidden rounded-2xl border p-3.5 transition-all duration-300 animate-pop ${
                isLeader
                  ? 'border-sky-300/80 bg-gradient-to-br from-sky-50/90 to-white shadow-sm dark:border-sky-500/40 dark:from-sky-950/40 dark:to-slate-900'
                  : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold ${getRankBadge(
                      player.rank
                    )}`}
                  >
                    {isLeader ? <Crown className="h-3.5 w-3.5" /> : `#${player.rank}`}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {player.name}
                    </p>
                    {player.joinedAtRound > 0 && (
                      <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                        Joined R{player.joinedAtRound + 1}
                        {player.startingOffset !== 0 ? ` @ ${player.startingOffset}` : ''}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`tabular-nums text-xl font-extrabold ${
                      player.total >= 100
                        ? 'text-rose-600 dark:text-rose-400'
                        : isLeader
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {player.total}
                  </span>

                  {canRemovePlayer && !gameIsOver && (
                    <button
                      type="button"
                      onClick={() => onRequestRemovePlayer(player)}
                      title={`Remove ${player.name}`}
                      aria-label={`Remove ${player.name}`}
                      className="rounded-lg border border-slate-200/80 bg-slate-50 p-1.5 text-slate-400 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-400 dark:hover:border-rose-500/50 dark:hover:bg-rose-950/50 dark:hover:text-rose-400"
                    >
                      <UserMinus className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Progress bar toward 100 pts */}
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getProgressColor(
                    player.total
                  )}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

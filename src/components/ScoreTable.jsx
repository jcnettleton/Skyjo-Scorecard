import { Pencil } from 'lucide-react'

function getCellTone(entry) {
  if (!entry) return 'text-slate-300 dark:text-slate-600'
  if (entry.doubled) {
    return 'bg-rose-50/80 text-rose-600 font-bold dark:bg-rose-950/30 dark:text-rose-400'
  }
  if (entry.final < 0) {
    return 'bg-emerald-50/70 text-emerald-600 font-semibold dark:bg-emerald-950/30 dark:text-emerald-400'
  }
  if (entry.final === 0) {
    return 'bg-sky-50/70 text-sky-600 font-semibold dark:bg-sky-950/30 dark:text-sky-400'
  }
  if (entry.final >= 18) {
    return 'text-amber-600 font-semibold dark:text-amber-400'
  }
  return 'text-slate-700 dark:text-slate-300'
}

export function ScoreTable({ players, rounds, playerTotals, gameIsOver, onEditRound }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold tracking-wide text-slate-500 uppercase dark:text-slate-400">
          Scoreboard
        </h2>
        {rounds.length > 0 && !gameIsOver && (
          <span className="text-xs text-slate-400 dark:text-slate-500">
            Tap a round header to edit
          </span>
        )}
      </div>

      <div className="table-scroll overflow-x-auto rounded-2xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/90 text-xs font-bold tracking-wide text-slate-500 uppercase dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-400">
              <th className="sticky left-0 z-20 min-w-[115px] bg-slate-50 px-3.5 py-3 text-left sm:min-w-[140px] dark:bg-slate-800">
                Player
              </th>
              <th className="sticky left-[115px] z-20 min-w-[70px] border-r border-slate-200 bg-slate-50 px-3 py-3 text-center sm:left-[140px] dark:border-slate-700 dark:bg-slate-800">
                Total
              </th>
              {rounds.length === 0 ? (
                <th className="px-4 py-3 text-center font-medium normal-case text-slate-400 dark:text-slate-500">
                  No rounds played yet
                </th>
              ) : (
                rounds.map((round, idx) => (
                  <th key={round.id} className="min-w-[72px] px-2 py-2.5 text-center">
                    {!gameIsOver ? (
                      <button
                        type="button"
                        onClick={() => onEditRound(round)}
                        title={`Edit Round ${idx + 1}`}
                        className="group inline-flex items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-sky-100 hover:text-sky-700 dark:hover:bg-sky-900/50 dark:hover:text-sky-300"
                      >
                        <span>R{idx + 1}</span>
                        <Pencil className="h-3 w-3 opacity-0 transition group-hover:opacity-100" />
                      </button>
                    ) : (
                      <span>R{idx + 1}</span>
                    )}
                  </th>
                ))
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
            {players.map((player) => {
              const total = playerTotals[player.id] ?? 0
              return (
                <tr
                  key={player.id}
                  className="group transition-colors hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                >
                  <td className="sticky left-0 z-10 bg-white px-3.5 py-3 text-left font-bold text-slate-900 group-hover:bg-slate-50 dark:bg-slate-900 dark:text-white dark:group-hover:bg-slate-800/90">
                    <div className="truncate max-w-[100px] sm:max-w-[130px]">{player.name}</div>
                    {player.startingOffset !== 0 && (
                      <div className="text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                        Start: {player.startingOffset}
                      </div>
                    )}
                  </td>

                  <td className="sticky left-[115px] z-10 border-r border-slate-200 bg-white px-3 py-3 text-center tabular-nums font-extrabold text-sky-600 group-hover:bg-slate-50 sm:left-[140px] dark:border-slate-700 dark:bg-slate-900 dark:text-sky-400 dark:group-hover:bg-slate-800/90">
                    {total}
                  </td>

                  {rounds.length === 0 ? (
                    <td className="px-4 py-3 text-center text-slate-300 dark:text-slate-600">—</td>
                  ) : (
                    rounds.map((round) => {
                      const entry = round.entries[player.id]
                      return (
                        <td
                          key={round.id}
                          className={`px-2.5 py-3 text-center tabular-nums ${getCellTone(entry)}`}
                        >
                          {entry ? (
                            <div className="inline-flex items-center justify-center gap-1">
                              <span>{entry.final}</span>
                              {entry.doubled && (
                                <span
                                  title={`Revealed & doubled from ${entry.raw}`}
                                  className="rounded bg-rose-500/15 px-1 py-0.5 text-[10px] font-extrabold text-rose-600 dark:bg-rose-400/20 dark:text-rose-300"
                                >
                                  ×2
                                </span>
                              )}
                            </div>
                          ) : (
                            '—'
                          )}
                        </td>
                      )
                    })
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

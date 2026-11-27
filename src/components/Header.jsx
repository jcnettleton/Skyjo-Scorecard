import { UserPlus, Undo2, RotateCcw, Layers } from 'lucide-react'

export function Header({
  phase,
  canUndo,
  gameIsOver,
  onOpenAddPlayer,
  onUndoLastRound,
  onRequestNewGame,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md transition-colors dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-base font-extrabold tracking-tight text-slate-900 sm:text-lg dark:text-white">
              Skyjo Scorecard
            </h1>
            <p className="hidden text-xs text-slate-500 sm:block dark:text-slate-400">
              First to 100 ends it · Lowest score wins
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {phase === 'playing' && (
            <>
              {!gameIsOver && (
                <button
                  type="button"
                  onClick={onOpenAddPlayer}
                  title="Add player mid-game"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 active:scale-95 sm:px-3 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:bg-sky-950/40 dark:hover:text-sky-300"
                >
                  <UserPlus className="h-4 w-4" />
                  <span className="hidden sm:inline">Add Player</span>
                </button>
              )}

              {canUndo && (
                <button
                  type="button"
                  onClick={onUndoLastRound}
                  title="Undo last round"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700 active:scale-95 sm:px-3 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-amber-500/50 dark:hover:bg-amber-950/40 dark:hover:text-amber-300"
                >
                  <Undo2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Undo</span>
                </button>
              )}

              <button
                type="button"
                onClick={onRequestNewGame}
                title="New game"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 active:scale-95 sm:px-3 sm:text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-rose-500/50 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline">New Game</span>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

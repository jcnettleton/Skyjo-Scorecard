import { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { PlusCircle } from 'lucide-react'
import { useGameState } from './hooks/useGameState'
import { Header } from './components/Header'
import { SetupScreen } from './components/SetupScreen'
import { StandingsCards } from './components/StandingsCards'
import { ScoreTable } from './components/ScoreTable'
import { ScoreModal } from './components/ScoreModal'
import { AddPlayerModal } from './components/AddPlayerModal'
import { ConfirmModal } from './components/ConfirmModal'
import { GameOverBanner } from './components/GameOverBanner'

export default function App() {
  const {
    phase,
    players,
    rounds,
    playerTotals,
    standings,
    gameIsOver,
    winners,
    startGame,
    addRound,
    editRound,
    undoLastRound,
    addPlayerMidGame,
    removePlayerMidGame,
    resetGame,
  } = useGameState()

  const [scoreModalOpen, setScoreModalOpen] = useState(false)
  const [editingRound, setEditingRound] = useState(null)
  const [addPlayerModalOpen, setAddPlayerModalOpen] = useState(false)
  const [confirmNewGameOpen, setConfirmNewGameOpen] = useState(false)
  const [playerToRemove, setPlayerToRemove] = useState(null)

  // Fire confetti when game transitions into game-over state
  const prevGameOverRef = useRef(gameIsOver)
  useEffect(() => {
    if (!prevGameOverRef.current && gameIsOver) {
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
      })
    }
    prevGameOverRef.current = gameIsOver
  }, [gameIsOver])

  const handleOpenNewRound = () => {
    setEditingRound(null)
    setScoreModalOpen(true)
  }

  const handleOpenEditRound = (round) => {
    setEditingRound(round)
    setScoreModalOpen(true)
  }

  const handleScoreSubmit = (rawScoresByPlayerId, revealerId) => {
    if (editingRound) {
      editRound(editingRound.id, rawScoresByPlayerId, revealerId)
    } else {
      addRound(rawScoresByPlayerId, revealerId)
    }
    setScoreModalOpen(false)
    setEditingRound(null)
  }

  const editingRoundNumber = editingRound
    ? rounds.findIndex((r) => r.id === editingRound.id) + 1
    : rounds.length + 1

  return (
    <div className="flex min-h-full flex-col bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Header
        phase={phase}
        canUndo={rounds.length > 0 && !gameIsOver}
        gameIsOver={gameIsOver}
        onOpenAddPlayer={() => setAddPlayerModalOpen(true)}
        onUndoLastRound={undoLastRound}
        onRequestNewGame={() => setConfirmNewGameOpen(true)}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-6 pb-8 sm:px-6 sm:py-8">
        {phase === 'setup' ? (
          <SetupScreen onStartGame={startGame} />
        ) : (
          <div className="space-y-6 animate-fade-in">
            {gameIsOver && (
              <GameOverBanner
                winners={winners}
                onPlayAgainSamePlayers={() => resetGame(true)}
                onNewPlayers={() => resetGame(false)}
              />
            )}

            <StandingsCards
              standings={standings}
              canRemovePlayer={players.length > 2}
              gameIsOver={gameIsOver}
              onRequestRemovePlayer={(player) => setPlayerToRemove(player)}
            />

            <ScoreTable
              players={players}
              rounds={rounds}
              playerTotals={playerTotals}
              gameIsOver={gameIsOver}
              onEditRound={handleOpenEditRound}
            />

            {!gameIsOver && (
              <div className="sticky bottom-4 z-20 flex justify-center pt-2">
                <button
                  type="button"
                  onClick={handleOpenNewRound}
                  className="inline-flex w-full max-w-md items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-sky-500/30 transition hover:from-sky-600 hover:to-indigo-700 active:scale-[0.98]"
                >
                  <PlusCircle className="h-5 w-5" />
                  Enter Round {rounds.length + 1} Scores
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="py-4 text-center text-xs font-medium text-slate-400 dark:text-slate-600">
        John Nettleton · Skyjo Scorecard
      </footer>

      <ScoreModal
        open={scoreModalOpen}
        roundNumber={editingRoundNumber}
        players={players}
        editingRound={editingRound}
        onClose={() => {
          setScoreModalOpen(false)
          setEditingRound(null)
        }}
        onSubmit={handleScoreSubmit}
      />

      <AddPlayerModal
        open={addPlayerModalOpen}
        players={players}
        playerTotals={playerTotals}
        roundsCount={rounds.length}
        onClose={() => setAddPlayerModalOpen(false)}
        onAddPlayer={addPlayerMidGame}
      />

      <ConfirmModal
        open={confirmNewGameOpen}
        title="Start a New Game?"
        message="This will clear the current scoreboard. You can restart with the same players or pick a new group."
        confirmLabel="Change Players"
        secondaryAction={{
          label: 'Same Players',
          onClick: () => {
            resetGame(true)
            setConfirmNewGameOpen(false)
          },
        }}
        onConfirm={() => {
          resetGame(false)
          setConfirmNewGameOpen(false)
        }}
        onCancel={() => setConfirmNewGameOpen(false)}
      />

      <ConfirmModal
        open={Boolean(playerToRemove)}
        title={`Remove ${playerToRemove?.name ?? 'Player'}?`}
        message={`Are you sure you want to remove ${playerToRemove?.name ?? 'this player'} from the current game?`}
        confirmLabel="Remove Player"
        onConfirm={() => {
          if (playerToRemove) {
            removePlayerMidGame(playerToRemove.id)
          }
          setPlayerToRemove(null)
        }}
        onCancel={() => setPlayerToRemove(null)}
      />
    </div>
  )
}

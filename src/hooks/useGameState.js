import { useState, useEffect, useMemo, useCallback } from 'react'

const STATE_KEY = 'skyjo_scorecard_state_v2'

function generateId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
}

function getInitialState() {
  try {
    const raw = localStorage.getItem(STATE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.players) && Array.isArray(parsed.rounds)) {
        return {
          phase: parsed.phase === 'playing' ? 'playing' : 'setup',
          players: parsed.players,
          rounds: parsed.rounds,
        }
      }
    }
  } catch {
    // ignore corrupted storage
  }
  return {
    phase: 'setup',
    players: [],
    rounds: [],
  }
}

function computeRoundEntries(rawScoresByPlayerId, revealerId) {
  const playerIds = Object.keys(rawScoresByPlayerId)
  const validScores = playerIds.map((id) => rawScoresByPlayerId[id])
  const lowestScore = Math.min(...validScores)
  const revealerScore = rawScoresByPlayerId[revealerId]
  const shouldDouble = revealerScore > lowestScore

  const entries = {}
  for (const id of playerIds) {
    const raw = rawScoresByPlayerId[id]
    const doubled = id === revealerId && shouldDouble
    entries[id] = {
      raw,
      final: doubled ? raw * 2 : raw,
      doubled,
    }
  }
  return entries
}

export function useGameState() {
  const [state, setState] = useState(getInitialState)

  // Ensure permanent dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark')
  }, [])

  // Persist game state
  useEffect(() => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state))
    } catch {
      // ignore
    }
  }, [state])

  // Compute totals per player
  const playerTotals = useMemo(() => {
    const totals = {}
    for (const player of state.players) {
      let sum = player.startingOffset || 0
      for (const round of state.rounds) {
        const entry = round.entries[player.id]
        if (entry) {
          sum += entry.final
        }
      }
      totals[player.id] = sum
    }
    return totals
  }, [state.players, state.rounds])

  // Compute ranked standings (lowest score = rank 1, ties share rank)
  const standings = useMemo(() => {
    const withTotals = state.players.map((p) => ({
      ...p,
      total: playerTotals[p.id] ?? 0,
    }))
    withTotals.sort((a, b) => a.total - b.total)

    let currentRank = 1
    return withTotals.map((p, idx) => {
      if (idx > 0 && p.total > withTotals[idx - 1].total) {
        currentRank = idx + 1
      }
      return { ...p, rank: currentRank }
    })
  }, [state.players, playerTotals])

  const gameIsOver = useMemo(() => {
    if (state.phase !== 'playing' || state.players.length === 0) return false
    return state.players.some((p) => (playerTotals[p.id] ?? 0) >= 100)
  }, [state.phase, state.players, playerTotals])

  const winners = useMemo(() => {
    if (!gameIsOver || standings.length === 0) return []
    const lowest = standings[0].total
    return standings.filter((p) => p.total === lowest)
  }, [gameIsOver, standings])

  const startGame = useCallback((names) => {
    const cleaned = names.map((n) => n.trim()).filter(Boolean)
    if (cleaned.length < 2) return
    const players = cleaned.map((name) => ({
      id: generateId(),
      name,
      startingOffset: 0,
      joinedAtRound: 0,
    }))
    setState({
      phase: 'playing',
      players,
      rounds: [],
    })
  }, [])

  const addRound = useCallback((rawScoresByPlayerId, revealerId) => {
    const entries = computeRoundEntries(rawScoresByPlayerId, revealerId)
    setState((prev) => ({
      ...prev,
      rounds: [
        ...prev.rounds,
        {
          id: generateId(),
          number: prev.rounds.length + 1,
          revealerId,
          entries,
        },
      ],
    }))
  }, [])

  const editRound = useCallback((roundId, rawScoresByPlayerId, revealerId) => {
    const entries = computeRoundEntries(rawScoresByPlayerId, revealerId)
    setState((prev) => ({
      ...prev,
      rounds: prev.rounds.map((r) =>
        r.id === roundId ? { ...r, revealerId, entries } : r
      ),
    }))
  }, [])

  const undoLastRound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      rounds: prev.rounds.slice(0, -1),
    }))
  }, [])

  const addPlayerMidGame = useCallback((name, startingMode) => {
    const trimmed = name.trim()
    if (!trimmed) return

    setState((prev) => {
        const totals = prev.players.map((p) => {
          let sum = p.startingOffset || 0
          for (const round of prev.rounds) {
            if (round.entries[p.id]) sum += round.entries[p.id].final
          }
          return sum
        })

        let startingOffset = 0
        if (totals.length > 0 && prev.rounds.length > 0) {
          if (startingMode === 'highest') {
            startingOffset = Math.max(...totals)
          } else if (startingMode === 'average') {
            startingOffset = Math.round(
              totals.reduce((acc, val) => acc + val, 0) / totals.length
            )
          }
        }

        const newPlayer = {
          id: generateId(),
          name: trimmed,
          startingOffset,
          joinedAtRound: prev.rounds.length,
        }

        return {
          ...prev,
          players: [...prev.players, newPlayer],
        }
      })
  }, [])

  const removePlayerMidGame = useCallback((playerId) => {
    setState((prev) => {
      if (prev.players.length <= 2) return prev
      return {
        ...prev,
        players: prev.players.filter((p) => p.id !== playerId),
      }
    })
  }, [])

  const resetGame = useCallback((keepPlayers = false) => {
    setState((prev) => {
      if (keepPlayers && prev.players.length >= 2) {
        return {
          phase: 'playing',
          players: prev.players.map((p) => ({
            ...p,
            startingOffset: 0,
            joinedAtRound: 0,
          })),
          rounds: [],
        }
      }
      return {
        phase: 'setup',
        players: [],
        rounds: [],
      }
    })
  }, [])

  return {
    phase: state.phase,
    players: state.players,
    rounds: state.rounds,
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
  }
}

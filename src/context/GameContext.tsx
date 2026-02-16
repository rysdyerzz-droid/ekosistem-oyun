import React, { createContext, useContext, useState, useCallback } from 'react'
import { GameController } from '../utils/GameController'
import { GameState, GameResult } from '../types'

interface GameContextType {
  gameState: GameState | null
  startGame: (groupCount: 2 | 3, groupNames: string[], timerEnabled?: boolean, timePerQuestion?: number) => void
  pauseGame: () => void
  endGame: () => GameResult | null
  nextQuestion: () => void
  handleAnswer: (groupId: string, answerId: string) => boolean
  getRemainingQuestionCount: () => number
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [controller] = useState(() => new GameController())
  const [gameState, setGameState] = useState<GameState | null>(null)

  const updateGameState = useCallback(() => {
    try {
      const state = controller.getCurrentState()
      setGameState(state)
    } catch (error) {
      // Oyun başlatılmamış
      setGameState(null)
    }
  }, [controller])

  const startGame = useCallback((
    groupCount: 2 | 3,
    groupNames: string[],
    timerEnabled: boolean = false,
    timePerQuestion?: number
  ) => {
    controller.startGame(groupCount, groupNames, timerEnabled, timePerQuestion)
    updateGameState()
  }, [controller, updateGameState])

  const pauseGame = useCallback(() => {
    controller.pauseGame()
    updateGameState()
  }, [controller, updateGameState])

  const endGame = useCallback((): GameResult | null => {
    try {
      const result = controller.endGame()
      updateGameState()
      return result
    } catch (error) {
      return null
    }
  }, [controller, updateGameState])

  const nextQuestion = useCallback(() => {
    controller.nextQuestion()
    updateGameState()
  }, [controller, updateGameState])

  const handleAnswer = useCallback((groupId: string, answerId: string): boolean => {
    const isCorrect = controller.handleAnswer(groupId, answerId)
    updateGameState()
    return isCorrect
  }, [controller, updateGameState])

  const getRemainingQuestionCount = useCallback((): number => {
    return controller.getRemainingQuestionCount()
  }, [controller])

  return (
    <GameContext.Provider
      value={{
        gameState,
        startGame,
        pauseGame,
        endGame,
        nextQuestion,
        handleAnswer,
        getRemainingQuestionCount
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export const useGame = (): GameContextType => {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within a GameProvider')
  }
  return context
}

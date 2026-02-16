import { useState } from 'react'
import { GameProvider, useGame } from './context/GameContext'
import { GameSetupScreen } from './components/GameSetupScreen'
import { QuestionDisplay } from './components/QuestionDisplay'
import { ScoreBoard } from './components/ScoreBoard'
import { GameControls } from './components/GameControls'

function GameContent() {
  const { gameState, startGame, nextQuestion, pauseGame, endGame, handleAnswer, getRemainingQuestionCount } = useGame()
  const [gameResult, setGameResult] = useState<any>(null)

  if (!gameState) {
    return <GameSetupScreen onStartGame={startGame} />
  }

  if (gameState.session.status === 'finished' || gameResult) {
    const result = gameResult || endGame()
    
    return (
      <div style={{ maxWidth: '800px', margin: '50px auto', padding: '20px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>🎉 Oyun Bitti! 🎉</h1>
        
        <div style={{ 
          backgroundColor: '#FFD700',
          padding: '30px',
          borderRadius: '15px',
          textAlign: 'center',
          marginBottom: '30px',
          border: '3px solid #FFA500'
        }}>
          <h2 style={{ margin: '0 0 10px 0' }}>🏆 Kazanan</h2>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#FFA500' }}>
            {result?.winner.groupName}
          </div>
          <div style={{ fontSize: '24px', marginTop: '10px' }}>
            {result?.winner.score} Puan
          </div>
        </div>

        <ScoreBoard groups={result?.allScores || []} highlightWinner={true} />

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '15px 30px',
              fontSize: '18px',
              fontWeight: 'bold',
              backgroundColor: '#4ECDC4',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Yeni Oyun Başlat
          </button>
        </div>
      </div>
    )
  }

  const handleAnswerSelect = (groupId: string, answerId: string) => {
    handleAnswer(groupId, answerId)
  }

  const handleNextQuestion = () => {
    const remaining = getRemainingQuestionCount()
    if (remaining === 0) {
      const result = endGame()
      setGameResult(result)
    } else {
      nextQuestion()
    }
  }

  const handleEndGame = () => {
    const result = endGame()
    setGameResult(result)
  }

  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#f0f0f0',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
          Ekosistem Bilgi Yarışması
        </h1>

        <div style={{ 
          display: 'grid',
          gridTemplateColumns: window.innerWidth > 768 ? '1fr 350px' : '1fr',
          gap: '20px',
          alignItems: 'start'
        }}>
          <div>
            {gameState.currentQuestion ? (
              <QuestionDisplay
                question={gameState.currentQuestion}
                onAnswerSelect={handleAnswerSelect}
                selectedAnswer={gameState.selectedAnswer}
                showCorrectAnswer={gameState.showCorrectAnswer}
                disabled={gameState.showCorrectAnswer}
                groups={gameState.session.groups}
              />
            ) : (
              <div style={{ 
                textAlign: 'center',
                padding: '50px',
                backgroundColor: '#fff',
                borderRadius: '10px'
              }}>
                <h2>Tüm sorular tamamlandı!</h2>
                <p>Oyunu bitirmek için "Oyunu Bitir" butonuna tıklayın.</p>
              </div>
            )}

            <GameControls
              onNextQuestion={handleNextQuestion}
              onPauseGame={pauseGame}
              onEndGame={handleEndGame}
              gameStatus={gameState.session.status}
              remainingQuestions={getRemainingQuestionCount()}
              showNextButton={gameState.showCorrectAnswer}
            />
          </div>

          <div>
            <ScoreBoard groups={gameState.leaderboard} />
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <GameProvider>
      <GameContent />
    </GameProvider>
  )
}

export default App

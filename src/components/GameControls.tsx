import React from 'react'

interface GameControlsProps {
  onNextQuestion: () => void
  onPauseGame: () => void
  onEndGame: () => void
  gameStatus: 'waiting' | 'active' | 'paused' | 'finished'
  remainingQuestions: number
  showNextButton: boolean
}

export const GameControls: React.FC<GameControlsProps> = ({
  onNextQuestion,
  onPauseGame,
  onEndGame,
  gameStatus,
  remainingQuestions,
  showNextButton
}) => {
  const buttonStyle: React.CSSProperties = {
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'all 0.3s',
    margin: '0 5px'
  }

  return (
    <div style={{
      backgroundColor: '#fff',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      marginTop: '20px'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
          Kalan Soru: {remainingQuestions}
        </div>
        <div style={{
          padding: '5px 15px',
          backgroundColor: gameStatus === 'active' ? '#4CAF50' : '#FFA500',
          color: 'white',
          borderRadius: '20px',
          fontSize: '14px'
        }}>
          {gameStatus === 'active' ? 'Aktif' : gameStatus === 'paused' ? 'Duraklatıldı' : 'Bitti'}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
        {showNextButton && gameStatus === 'active' && (
          <button
            onClick={onNextQuestion}
            style={{
              ...buttonStyle,
              backgroundColor: '#4ECDC4',
              color: 'white'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#45b8af'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#4ECDC4'}
          >
            Sonraki Soru →
          </button>
        )}

        {gameStatus === 'active' && (
          <button
            onClick={onPauseGame}
            style={{
              ...buttonStyle,
              backgroundColor: '#FFA500',
              color: 'white'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#ff9500'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#FFA500'}
          >
            ⏸ Duraklat
          </button>
        )}

        <button
          onClick={onEndGame}
          style={{
            ...buttonStyle,
            backgroundColor: '#f44336',
            color: 'white'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#da190b'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f44336'}
        >
          ⏹ Oyunu Bitir
        </button>
      </div>
    </div>
  )
}

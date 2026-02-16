import React from 'react'
import { GroupScore } from '../types'

interface ScoreBoardProps {
  groups: GroupScore[]
  highlightWinner?: boolean
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ groups, highlightWinner = false }) => {
  return (
    <div style={{ 
      backgroundColor: '#fff',
      borderRadius: '10px',
      padding: '20px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ marginBottom: '15px', textAlign: 'center' }}>Puan Tablosu</h3>
      
      <div>
        {groups.map((group, index) => {
          const isWinner = highlightWinner && index === 0
          
          return (
            <div
              key={group.groupId}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                marginBottom: '10px',
                backgroundColor: isWinner ? '#FFD700' : '#f5f5f5',
                borderRadius: '8px',
                border: isWinner ? '3px solid #FFA500' : 'none',
                transition: 'all 0.3s'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '50%',
                  backgroundColor: isWinner ? '#FFA500' : '#4ECDC4',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold'
                }}>
                  {group.rank}
                </div>
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '18px' }}>
                    {group.groupName}
                    {isWinner && ' 🏆'}
                  </div>
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    ✓ {group.correctAnswers} Doğru | ✗ {group.wrongAnswers} Yanlış
                  </div>
                </div>
              </div>
              
              <div style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: isWinner ? '#FFA500' : '#4ECDC4'
              }}>
                {group.score} puan
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

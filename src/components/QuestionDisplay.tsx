import React from 'react'
import { Question } from '../types'

interface QuestionDisplayProps {
  question: Question
  onAnswerSelect: (groupId: string, answerId: string) => void
  selectedAnswer: { groupId: string; answerId: string } | null
  showCorrectAnswer: boolean
  disabled: boolean
  groups: Array<{ id: string; name: string; color: string }>
}

export const QuestionDisplay: React.FC<QuestionDisplayProps> = ({
  question,
  onAnswerSelect,
  selectedAnswer,
  showCorrectAnswer,
  disabled,
  groups
}) => {
  const [selectedGroup, setSelectedGroup] = React.useState<string>('')

  const handleAnswerClick = (answerId: string) => {
    if (disabled || !selectedGroup) return
    onAnswerSelect(selectedGroup, answerId)
  }

  const getButtonStyle = (optionId: string) => {
    const baseStyle: React.CSSProperties = {
      width: '100%',
      padding: '15px',
      margin: '10px 0',
      fontSize: '16px',
      border: '2px solid #ddd',
      borderRadius: '8px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      backgroundColor: '#fff',
      textAlign: 'left',
      transition: 'all 0.3s'
    }

    if (showCorrectAnswer) {
      if (optionId === question.correctAnswerId) {
        return { ...baseStyle, backgroundColor: '#4CAF50', color: 'white', borderColor: '#4CAF50' }
      }
      if (selectedAnswer && optionId === selectedAnswer.answerId && optionId !== question.correctAnswerId) {
        return { ...baseStyle, backgroundColor: '#f44336', color: 'white', borderColor: '#f44336' }
      }
    }

    if (disabled) {
      return { ...baseStyle, opacity: 0.6 }
    }

    return baseStyle
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ 
        backgroundColor: '#f5f5f5', 
        padding: '20px', 
        borderRadius: '10px',
        marginBottom: '20px'
      }}>
        <div style={{ 
          display: 'inline-block',
          padding: '5px 15px',
          backgroundColor: '#4ECDC4',
          color: 'white',
          borderRadius: '20px',
          fontSize: '14px',
          marginBottom: '15px'
        }}>
          {question.topic}
        </div>
        <h2 style={{ margin: '10px 0', fontSize: '24px' }}>
          {question.text}
        </h2>
      </div>

      {!disabled && !selectedAnswer && (
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            Cevap verecek grubu seçin:
          </label>
          <select
            value={selectedGroup}
            onChange={(e) => setSelectedGroup(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '10px', 
              fontSize: '16px',
              borderRadius: '5px',
              border: '2px solid #ddd'
            }}
          >
            <option value="">Grup seçin...</option>
            {groups.map(group => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        {question.options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleAnswerClick(option.id)}
            disabled={disabled || !selectedGroup}
            style={getButtonStyle(option.id)}
          >
            {option.text}
          </button>
        ))}
      </div>

      {showCorrectAnswer && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#e8f5e9',
          borderRadius: '8px',
          borderLeft: '4px solid #4CAF50'
        }}>
          <strong>Doğru Cevap: </strong>
          {question.options.find(o => o.id === question.correctAnswerId)?.text}
        </div>
      )}
    </div>
  )
}

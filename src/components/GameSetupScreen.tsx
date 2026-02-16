import React, { useState } from 'react'

interface GameSetupScreenProps {
  onStartGame: (groupCount: 2 | 3, groupNames: string[]) => void
}

export const GameSetupScreen: React.FC<GameSetupScreenProps> = ({ onStartGame }) => {
  const [groupCount, setGroupCount] = useState<2 | 3>(2)
  const [groupNames, setGroupNames] = useState<string[]>(['', '', ''])
  const [error, setError] = useState<string>('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const names = groupNames.slice(0, groupCount)

    // Boş isim kontrolü
    if (names.some(name => name.trim() === '')) {
      setError('Tüm grup isimleri doldurulmalıdır')
      return
    }

    // Tekrar eden isim kontrolü
    const uniqueNames = new Set(names)
    if (uniqueNames.size !== names.length) {
      setError('Grup isimleri benzersiz olmalıdır')
      return
    }

    onStartGame(groupCount, names)
  }

  const handleGroupNameChange = (index: number, value: string) => {
    const newNames = [...groupNames]
    newNames[index] = value
    setGroupNames(newNames)
  }

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Ekosistem Bilgi Yarışması
      </h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            Grup Sayısı:
          </label>
          <select
            value={groupCount}
            onChange={(e) => setGroupCount(Number(e.target.value) as 2 | 3)}
            style={{ width: '100%', padding: '10px', fontSize: '16px' }}
          >
            <option value={2}>2 Grup</option>
            <option value={3}>3 Grup</option>
          </select>
        </div>

        {Array.from({ length: groupCount }).map((_, index) => (
          <div key={index} style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Grup {index + 1} İsmi:
            </label>
            <input
              type="text"
              value={groupNames[index]}
              onChange={(e) => handleGroupNameChange(index, e.target.value)}
              placeholder={`Grup ${index + 1}`}
              style={{ width: '100%', padding: '10px', fontSize: '16px' }}
            />
          </div>
        ))}

        {error && (
          <div style={{ color: 'red', marginBottom: '15px', padding: '10px', backgroundColor: '#ffe6e6', borderRadius: '5px' }}>
            {error}
          </div>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '15px',
            fontSize: '18px',
            fontWeight: 'bold',
            backgroundColor: '#4ECDC4',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Yarışmayı Başlat
        </button>
      </form>
    </div>
  )
}

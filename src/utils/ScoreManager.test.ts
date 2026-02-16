import { describe, it, expect, beforeEach } from 'vitest'
import fc from 'fast-check'
import { ScoreManager } from './ScoreManager'
import { Group } from '../types'

describe('ScoreManager', () => {
  const createTestGroups = (): Group[] => [
    { id: 'g1', name: 'Grup 1', score: 0, correctAnswers: 0, wrongAnswers: 0, color: '#FF0000' },
    { id: 'g2', name: 'Grup 2', score: 0, correctAnswers: 0, wrongAnswers: 0, color: '#00FF00' }
  ]

  // Feature: ecosystem-quiz-game, Property 7: Doğru Cevap Puanlama
  // Validates: Gereksinim 3.2
  describe('Özellik 7: Doğru Cevap Puanlama', () => {
    it('herhangi bir grup ve doğru cevap için, puan ekleme fonksiyonu çağrıldığında, grubun puanı önceki puandan daha yüksek olmalıdır', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 1, max: 100 }),
          (points) => {
            const groups = createTestGroups()
            const manager = new ScoreManager(groups)
            const groupId = 'g1'
            
            const initialScore = manager.getGroup(groupId)!.score
            manager.addPoints(groupId, points)
            const newScore = manager.getGroup(groupId)!.score
            
            expect(newScore).toBeGreaterThan(initialScore)
            expect(newScore).toBe(initialScore + points)
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  // Feature: ecosystem-quiz-game, Property 8: Yanlış Cevap Puanlama
  // Validates: Gereksinim 3.3
  describe('Özellik 8: Yanlış Cevap Puanlama', () => {
    it('herhangi bir grup ve yanlış cevap için, grubun puanı değişmemeli ve yanlış cevap sayısı 1 artmalıdır', () => {
      fc.assert(
        fc.property(
          fc.constantFrom('g1', 'g2'),
          (groupId) => {
            const groups = createTestGroups()
            const manager = new ScoreManager(groups)
            
            const initialScore = manager.getGroup(groupId)!.score
            const initialWrong = manager.getGroup(groupId)!.wrongAnswers
            
            // Yanlış cevap için puan ekleme (0 puan)
            manager.updateStatistics(groupId, false)
            
            const newScore = manager.getGroup(groupId)!.score
            const newWrong = manager.getGroup(groupId)!.wrongAnswers
            
            expect(newScore).toBe(initialScore)
            expect(newWrong).toBe(initialWrong + 1)
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  // Feature: ecosystem-quiz-game, Property 10: Puan Tablosu Sıralaması
  // Validates: Gereksinim 4.3
  describe('Özellik 10: Puan Tablosu Sıralaması', () => {
    it('herhangi bir grup puanları listesi için, puan tablosu bu grupları puanlarına göre azalan sırada göstermelidir', () => {
      const groups = createTestGroups()
      const manager = new ScoreManager(groups)
      
      // Rastgele puanlar ekle
      manager.addPoints('g1', 50)
      manager.addPoints('g2', 100)
      
      const leaderboard = manager.getLeaderboard()
      
      // İlk sırada en yüksek puan olmalı
      expect(leaderboard[0].score).toBeGreaterThanOrEqual(leaderboard[1].score)
      expect(leaderboard[0].score).toBe(100)
      expect(leaderboard[1].score).toBe(50)
    })

    it('property-based test: puan tablosu her zaman azalan sırada olmalı', () => {
      fc.assert(
        fc.property(
          fc.array(fc.integer({ min: 0, max: 200 }), { minLength: 2, maxLength: 3 }),
          (scores) => {
            const groups: Group[] = scores.map((score, i) => ({
              id: `g${i}`,
              name: `Grup ${i}`,
              score,
              correctAnswers: 0,
              wrongAnswers: 0,
              color: '#000000'
            }))
            
            const manager = new ScoreManager(groups)
            const leaderboard = manager.getLeaderboard()
            
            // Her eleman bir öncekinden küçük veya eşit olmalı
            for (let i = 0; i < leaderboard.length - 1; i++) {
              expect(leaderboard[i].score).toBeGreaterThanOrEqual(leaderboard[i + 1].score)
            }
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  // Feature: ecosystem-quiz-game, Property 11: İstatistik Takibi
  // Validates: Gereksinim 4.4
  describe('Özellik 11: İstatistik Takibi', () => {
    it('herhangi bir grup için, doğru cevap sayısı ve yanlış cevap sayısının toplamı, o grubun cevapladığı toplam soru sayısına eşit olmalıdır', () => {
      fc.assert(
        fc.property(
          fc.array(fc.boolean(), { minLength: 1, maxLength: 20 }),
          (answers) => {
            const groups = createTestGroups()
            const manager = new ScoreManager(groups)
            const groupId = 'g1'
            
            answers.forEach(isCorrect => {
              manager.updateStatistics(groupId, isCorrect)
            })
            
            const group = manager.getGroup(groupId)!
            const totalAnswered = group.correctAnswers + group.wrongAnswers
            
            expect(totalAnswered).toBe(answers.length)
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  // Feature: ecosystem-quiz-game, Property 12: Kazanan Belirleme
  // Validates: Gereksinim 4.5
  describe('Özellik 12: Kazanan Belirleme', () => {
    it('herhangi bir sonlanmış oyun oturumu için, kazanan grup en yüksek puana sahip grup olmalıdır', () => {
      fc.assert(
        fc.property(
          fc.array(fc.integer({ min: 0, max: 200 }), { minLength: 2, maxLength: 3 }),
          (scores) => {
            const groups: Group[] = scores.map((score, i) => ({
              id: `g${i}`,
              name: `Grup ${i}`,
              score,
              correctAnswers: 0,
              wrongAnswers: 0,
              color: '#000000'
            }))
            
            const manager = new ScoreManager(groups)
            const winner = manager.determineWinner()
            const maxScore = Math.max(...scores)
            
            expect(winner.score).toBe(maxScore)
          }
        ),
        { numRuns: 100 }
      )
    })
  })
})

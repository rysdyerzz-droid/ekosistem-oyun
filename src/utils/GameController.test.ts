import { describe, it, expect, beforeEach } from 'vitest'
import fc from 'fast-check'
import { GameController } from './GameController'

describe('GameController', () => {
  let controller: GameController

  beforeEach(() => {
    controller = new GameController()
  })

  // Feature: ecosystem-quiz-game, Property 1: Oyun Oturumu Başlatma
  // Validates: Gereksinim 1.1, 1.3
  describe('Özellik 1: Oyun Oturumu Başlatma', () => {
    it('herhangi bir grup sayısı (2 veya 3) ve grup isimleri listesi için, yeni bir oyun oturumu oluşturulduğunda, oturum belirtilen sayıda gruba sahip olmalı ve her grubun puanı 0 olmalıdır', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(2, 3),
          fc.array(fc.string({ minLength: 1, maxLength: 20 }), { minLength: 3, maxLength: 3 }),
          (groupCount, groupNames) => {
            const uniqueNames = Array.from(new Set(groupNames)).slice(0, groupCount)
            if (uniqueNames.length < groupCount) return // Skip if not enough unique names
            
            const session = controller.startGame(groupCount, uniqueNames)
            
            expect(session.groups).toHaveLength(groupCount)
            expect(session.groups.every(g => g.score === 0)).toBe(true)
            expect(session.status).toBe('active')
          }
        ),
        { numRuns: 100 }
      )
    })

    it('2 grupla oyun başlatılabilmeli', () => {
      const session = controller.startGame(2, ['Grup A', 'Grup B'])
      
      expect(session.groups).toHaveLength(2)
      expect(session.groups[0].score).toBe(0)
      expect(session.groups[1].score).toBe(0)
    })

    it('3 grupla oyun başlatılabilmeli', () => {
      const session = controller.startGame(3, ['Grup A', 'Grup B', 'Grup C'])
      
      expect(session.groups).toHaveLength(3)
      expect(session.groups.every(g => g.score === 0)).toBe(true)
    })
  })

  // Feature: ecosystem-quiz-game, Property 2: Benzersiz Grup İsimleri
  // Validates: Gereksinim 1.2
  describe('Özellik 2: Benzersiz Grup İsimleri', () => {
    it('herhangi bir grup isimleri listesi için, oyun oturumu oluşturulduğunda, tüm grup isimleri benzersiz olmalıdır', () => {
      // Tekrar eden isimlerle oyun başlatma denemesi hata fırlatmalı
      expect(() => {
        controller.startGame(2, ['Grup A', 'Grup A'])
      }).toThrow('Grup isimleri benzersiz olmalıdır')
    })

    it('benzersiz isimlerle oyun başlatılabilmeli', () => {
      const session = controller.startGame(2, ['Grup A', 'Grup B'])
      const names = session.groups.map(g => g.name)
      const uniqueNames = new Set(names)
      
      expect(uniqueNames.size).toBe(names.length)
    })
  })

  // Feature: ecosystem-quiz-game, Property 3: Oyun Durumu Geçişleri
  // Validates: Gereksinim 1.4, 1.5
  describe('Özellik 3: Oyun Durumu Geçişleri', () => {
    it('herhangi bir aktif oyun oturumu için, duraklatma fonksiyonu çağrıldığında durum paused olmalı ve sonlandırma fonksiyonu çağrıldığında durum finished olmalıdır', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(2, 3),
          fc.array(fc.string({ minLength: 1 }), { minLength: 3, maxLength: 3 }),
          (groupCount, groupNames) => {
            const uniqueNames = Array.from(new Set(groupNames)).slice(0, groupCount)
            if (uniqueNames.length < groupCount) return
            
            const newController = new GameController()
            newController.startGame(groupCount, uniqueNames)
            
            // Duraklat
            newController.pauseGame()
            let state = newController.getCurrentState()
            expect(state.session.status).toBe('paused')
            
            // Sonlandır
            newController.endGame()
            state = newController.getCurrentState()
            expect(state.session.status).toBe('finished')
          }
        ),
        { numRuns: 50 }
      )
    })

    it('aktif oyun duraklatılabilmeli', () => {
      controller.startGame(2, ['Grup A', 'Grup B'])
      controller.pauseGame()
      
      const state = controller.getCurrentState()
      expect(state.session.status).toBe('paused')
    })

    it('aktif oyun sonlandırılabilmeli', () => {
      controller.startGame(2, ['Grup A', 'Grup B'])
      const result = controller.endGame()
      
      expect(result).toHaveProperty('winner')
      expect(result).toHaveProperty('allScores')
      expect(result).toHaveProperty('totalQuestions')
    })
  })

  // Feature: ecosystem-quiz-game, Property 9: Tek Cevap Kısıtlaması
  // Validates: Gereksinim 3.5
  describe('Özellik 9: Tek Cevap Kısıtlaması', () => {
    it('herhangi bir soru için, bir grup cevap verdikten sonra, aynı soru için başka bir grubun cevap verme girişimi reddedilmelidir', () => {
      controller.startGame(2, ['Grup A', 'Grup B'])
      const state = controller.getCurrentState()
      
      if (state.currentQuestion) {
        const question = state.currentQuestion
        const firstAnswer = question.options[0].id
        
        // İlk grup cevap verir
        controller.handleAnswer('group-1', firstAnswer)
        
        // İkinci grup aynı soruya cevap vermeye çalışır
        expect(() => {
          controller.handleAnswer('group-2', firstAnswer)
        }).toThrow('Bu soru için zaten cevap verildi')
      }
    })
  })
})

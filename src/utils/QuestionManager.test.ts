import { describe, it, expect, beforeEach } from 'vitest'
import fc from 'fast-check'
import { QuestionManager } from './QuestionManager'

describe('QuestionManager', () => {
  let manager: QuestionManager

  beforeEach(() => {
    manager = new QuestionManager()
  })

  // Feature: ecosystem-quiz-game, Property 5: Soru Tekrarı Önleme
  // Validates: Gereksinim 2.5
  describe('Özellik 5: Soru Tekrarı Önleme', () => {
    it('herhangi bir oyun oturumu için, soru seçim fonksiyonu birden fazla kez çağrıldığında, seçilen tüm sorular benzersiz olmalıdır', () => {
      const usedQuestionIds: string[] = []
      const totalQuestions = manager.getTotalQuestionCount()
      
      // Tüm soruları seç
      for (let i = 0; i < totalQuestions; i++) {
        const question = manager.selectNextQuestion(usedQuestionIds)
        
        if (question) {
          // Soru daha önce seçilmemiş olmalı
          expect(usedQuestionIds).not.toContain(question.id)
          usedQuestionIds.push(question.id)
        }
      }
      
      // Tüm sorular benzersiz olmalı
      const uniqueIds = new Set(usedQuestionIds)
      expect(uniqueIds.size).toBe(usedQuestionIds.length)
    })

    it('property-based test: rastgele soru seçimleri benzersiz olmalı', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 1, max: 10 }),
          (selectCount) => {
            const usedIds: string[] = []
            const selectedIds: string[] = []
            
            for (let i = 0; i < selectCount; i++) {
              const question = manager.selectNextQuestion(usedIds)
              if (question) {
                expect(usedIds).not.toContain(question.id)
                usedIds.push(question.id)
                selectedIds.push(question.id)
              }
            }
            
            // Seçilen tüm sorular benzersiz olmalı
            const uniqueIds = new Set(selectedIds)
            expect(uniqueIds.size).toBe(selectedIds.length)
          }
        ),
        { numRuns: 100 }
      )
    })
  })

  // Feature: ecosystem-quiz-game, Property 15: Kalan Soru Hesaplama
  // Validates: Gereksinim 6.3
  describe('Özellik 15: Kalan Soru Hesaplama', () => {
    it('herhangi bir oyun oturumu için, kalan soru sayısı toplam soru sayısından kullanılan soru sayısının çıkarılmasına eşit olmalıdır', () => {
      fc.assert(
        fc.property(
          fc.array(fc.string(), { maxLength: 20 }),
          (usedIds) => {
            const totalCount = manager.getTotalQuestionCount()
            const remainingCount = manager.getRemainingQuestionCount(usedIds)
            
            expect(remainingCount).toBe(totalCount - usedIds.length)
          }
        ),
        { numRuns: 100 }
      )
    })

    it('başlangıçta kalan soru sayısı toplam soru sayısına eşit olmalı', () => {
      const totalCount = manager.getTotalQuestionCount()
      const remainingCount = manager.getRemainingQuestionCount([])
      
      expect(remainingCount).toBe(totalCount)
    })

    it('tüm sorular kullanıldığında kalan soru sayısı 0 olmalı', () => {
      const allQuestions = manager.loadQuestions()
      const allIds = allQuestions.map(q => q.id)
      const remainingCount = manager.getRemainingQuestionCount(allIds)
      
      expect(remainingCount).toBe(0)
    })
  })
})

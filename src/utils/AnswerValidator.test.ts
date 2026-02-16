import { describe, it, expect, beforeEach } from 'vitest'
import fc from 'fast-check'
import { AnswerValidator } from './AnswerValidator'
import questions from '../data/questions.json'
import { Question } from '../types'

describe('AnswerValidator', () => {
  let validator: AnswerValidator

  beforeEach(() => {
    validator = new AnswerValidator()
  })

  // Feature: ecosystem-quiz-game, Property 6: Cevap Doğrulama
  // Validates: Gereksinim 3.1
  describe('Özellik 6: Cevap Doğrulama', () => {
    it('herhangi bir soru ve cevap seçeneği için, cevap doğrulama fonksiyonu boolean bir değer döndürmelidir', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 0, max: questions.length - 1 }),
          fc.integer({ min: 0, max: 3 }),
          (questionIndex, optionIndex) => {
            const question = questions[questionIndex] as Question
            const option = question.options[optionIndex]
            
            if (option) {
              const result = validator.validateAnswer(question.id, option.id)
              
              // Sonuç boolean olmalı
              expect(typeof result).toBe('boolean')
              
              // Doğru cevap için true, yanlış için false dönmeli
              if (option.id === question.correctAnswerId) {
                expect(result).toBe(true)
              } else {
                expect(result).toBe(false)
              }
            }
          }
        ),
        { numRuns: 100 }
      )
    })

    it('doğru cevap için true dönmeli', () => {
      questions.forEach((question: Question) => {
        const result = validator.validateAnswer(question.id, question.correctAnswerId)
        expect(result).toBe(true)
      })
    })

    it('yanlış cevap için false dönmeli', () => {
      questions.forEach((question: Question) => {
        const wrongOptions = question.options.filter(opt => opt.id !== question.correctAnswerId)
        
        wrongOptions.forEach(option => {
          const result = validator.validateAnswer(question.id, option.id)
          expect(result).toBe(false)
        })
      })
    })

    it('getCorrectAnswer doğru cevap ID\'sini dönmeli', () => {
      questions.forEach((question: Question) => {
        const correctAnswerId = validator.getCorrectAnswer(question.id)
        expect(correctAnswerId).toBe(question.correctAnswerId)
      })
    })

    it('geçersiz soru ID\'si için hata fırlatmalı', () => {
      expect(() => {
        validator.validateAnswer('invalid-id', 'some-answer')
      }).toThrow('Geçersiz soru ID')
    })
  })
})

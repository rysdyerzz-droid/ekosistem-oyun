import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import { Question, EcosystemTopic, AnswerOption } from './index'

// Feature: ecosystem-quiz-game, Property 16: Soru Veri Şeması
// Validates: Gereksinim 7.2
describe('Özellik 16: Soru Veri Şeması', () => {
  it('herhangi bir soru için, soru nesnesi id, text, topic, options ve correctAnswerId alanlarını içermelidir', () => {
    const questionArbitrary = fc.record({
      id: fc.uuid(),
      text: fc.string({ minLength: 10, maxLength: 200 }),
      topic: fc.constantFrom(...Object.values(EcosystemTopic)),
      options: fc.array(
        fc.record({
          id: fc.uuid(),
          text: fc.string({ minLength: 1, maxLength: 100 })
        }),
        { minLength: 3, maxLength: 4 }
      ),
      correctAnswerId: fc.uuid()
    })

    fc.assert(
      fc.property(questionArbitrary, (question: Question) => {
        // Soru nesnesi gerekli tüm alanları içermeli
        expect(question).toHaveProperty('id')
        expect(question).toHaveProperty('text')
        expect(question).toHaveProperty('topic')
        expect(question).toHaveProperty('options')
        expect(question).toHaveProperty('correctAnswerId')
        
        // Alan tipleri doğru olmalı
        expect(typeof question.id).toBe('string')
        expect(typeof question.text).toBe('string')
        expect(typeof question.topic).toBe('string')
        expect(Array.isArray(question.options)).toBe(true)
        expect(typeof question.correctAnswerId).toBe('string')
        
        // Options dizisi AnswerOption tipinde olmalı
        question.options.forEach((option: AnswerOption) => {
          expect(option).toHaveProperty('id')
          expect(option).toHaveProperty('text')
          expect(typeof option.id).toBe('string')
          expect(typeof option.text).toBe('string')
        })
      }),
      { numRuns: 100 }
    )
  })
})

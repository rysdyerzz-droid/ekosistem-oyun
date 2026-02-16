import { describe, it, expect } from 'vitest'
import fc from 'fast-check'
import questions from './questions.json'
import { Question, EcosystemTopic } from '../types'

// Feature: ecosystem-quiz-game, Property 4: Soru Seçenek Sayısı
// Validates: Gereksinim 2.3
describe('Özellik 4: Soru Seçenek Sayısı', () => {
  it('herhangi bir soru için, cevap seçeneklerinin sayısı en az 3 ve en fazla 4 olmalıdır', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: questions.length - 1 }),
        (index) => {
          const question = questions[index] as Question
          const optionCount = question.options.length
          
          expect(optionCount).toBeGreaterThanOrEqual(3)
          expect(optionCount).toBeLessThanOrEqual(4)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('soru bankasındaki tüm sorular 3-4 seçenek içermeli', () => {
    questions.forEach((question: Question) => {
      expect(question.options.length).toBeGreaterThanOrEqual(3)
      expect(question.options.length).toBeLessThanOrEqual(4)
    })
  })
})

// Feature: ecosystem-quiz-game, Property 17: Konu Kategorileri
// Validates: Gereksinim 7.5
describe('Özellik 17: Konu Kategorileri', () => {
  const validTopics = Object.values(EcosystemTopic)

  it('herhangi bir soru için, sorunun topic alanı tanımlı ekosistem konularından biri olmalıdır', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: questions.length - 1 }),
        (index) => {
          const question = questions[index] as Question
          
          expect(validTopics).toContain(question.topic)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('soru bankasındaki tüm sorular geçerli konu kategorilerine sahip olmalı', () => {
    questions.forEach((question: Question) => {
      expect(validTopics).toContain(question.topic)
    })
  })

  it('soru bankası tüm konu kategorilerinden en az bir soru içermeli', () => {
    const topicsInBank = new Set(questions.map((q: Question) => q.topic))
    
    validTopics.forEach(topic => {
      expect(topicsInBank.has(topic)).toBe(true)
    })
  })
})

import { Question } from '../types'
import questionsData from '../data/questions.json'

export class AnswerValidator {
  private questions: Question[]

  constructor() {
    this.questions = questionsData as Question[]
  }

  // Seçilen cevabın doğruluğunu kontrol et
  validateAnswer(questionId: string, selectedAnswerId: string): boolean {
    const question = this.questions.find(q => q.id === questionId)
    
    if (!question) {
      throw new Error(`Geçersiz soru ID: ${questionId}`)
    }

    return question.correctAnswerId === selectedAnswerId
  }

  // Doğru cevabı getir
  getCorrectAnswer(questionId: string): string {
    const question = this.questions.find(q => q.id === questionId)
    
    if (!question) {
      throw new Error(`Geçersiz soru ID: ${questionId}`)
    }

    return question.correctAnswerId
  }
}

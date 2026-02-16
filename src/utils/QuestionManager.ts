import { Question, EcosystemTopic } from '../types'
import questionsData from '../data/questions.json'

export class QuestionManager {
  private questions: Question[]

  constructor() {
    this.questions = questionsData as Question[]
  }

  // Soru bankasını yükle
  loadQuestions(): Question[] {
    return this.questions
  }

  // Kullanılmamış rastgele soru seç
  selectNextQuestion(usedQuestionIds: string[]): Question | null {
    const availableQuestions = this.questions.filter(
      q => !usedQuestionIds.includes(q.id)
    )

    if (availableQuestions.length === 0) {
      return null
    }

    const randomIndex = Math.floor(Math.random() * availableQuestions.length)
    const question = availableQuestions[randomIndex]
    
    // Cevap seçeneklerini karıştır
    const shuffledOptions = [...question.options].sort(() => Math.random() - 0.5)
    
    return {
      ...question,
      options: shuffledOptions
    }
  }

  // Konuya göre soru filtrele
  filterByTopic(topic: EcosystemTopic): Question[] {
    return this.questions.filter(q => q.topic === topic)
  }

  // Kalan soru sayısını hesapla
  getRemainingQuestionCount(usedQuestionIds: string[]): number {
    return this.questions.length - usedQuestionIds.length
  }

  // Toplam soru sayısı
  getTotalQuestionCount(): number {
    return this.questions.length
  }
}

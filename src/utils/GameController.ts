import { GameSession, GameState, Group, Question, GameResult } from '../types'
import { QuestionManager } from './QuestionManager'
import { ScoreManager } from './ScoreManager'
import { AnswerValidator } from './AnswerValidator'

export class GameController {
  private session: GameSession | null = null
  private questionManager: QuestionManager
  private scoreManager: ScoreManager | null = null
  private answerValidator: AnswerValidator
  private currentQuestion: Question | null = null
  private selectedAnswer: { groupId: string; answerId: string } | null = null
  private showCorrectAnswer: boolean = false

  constructor() {
    this.questionManager = new QuestionManager()
    this.answerValidator = new AnswerValidator()
  }

  // Yeni oyun oturumu başlat
  startGame(groupCount: 2 | 3, groupNames: string[], timerEnabled: boolean = false, timePerQuestion?: number): GameSession {
    // Grup isimlerinin benzersiz olduğunu kontrol et
    const uniqueNames = new Set(groupNames)
    if (uniqueNames.size !== groupNames.length) {
      throw new Error('Grup isimleri benzersiz olmalıdır')
    }

    // Grupları oluştur
    const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1']
    const groups: Group[] = groupNames.slice(0, groupCount).map((name, index) => ({
      id: `group-${index + 1}`,
      name,
      score: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      color: colors[index]
    }))

    this.session = {
      id: `session-${Date.now()}`,
      groups,
      currentQuestionIndex: 0,
      usedQuestionIds: [],
      status: 'active',
      startTime: new Date(),
      timerEnabled,
      timePerQuestion
    }

    this.scoreManager = new ScoreManager(groups)
    this.loadNextQuestion()

    return this.session
  }

  // Oyunu duraklat
  pauseGame(): void {
    if (!this.session) {
      throw new Error('Oyun aktif değil')
    }
    this.session.status = 'paused'
  }

  // Oyunu sonlandır
  endGame(): GameResult {
    if (!this.session || !this.scoreManager) {
      throw new Error('Oyun aktif değil')
    }

    this.session.status = 'finished'
    this.session.endTime = new Date()

    const leaderboard = this.scoreManager.getLeaderboard()
    const winner = this.scoreManager.determineWinner()
    const duration = this.session.endTime.getTime() - this.session.startTime.getTime()

    return {
      winner,
      allScores: leaderboard,
      totalQuestions: this.session.usedQuestionIds.length,
      duration
    }
  }

  // Sonraki soruya geç
  nextQuestion(): void {
    if (!this.session) {
      throw new Error('Oyun aktif değil')
    }

    this.selectedAnswer = null
    this.showCorrectAnswer = false
    this.loadNextQuestion()
  }

  // Mevcut oyun durumunu getir
  getCurrentState(): GameState {
    if (!this.session || !this.scoreManager) {
      throw new Error('Oyun aktif değil')
    }

    return {
      session: this.session,
      currentQuestion: this.currentQuestion,
      selectedAnswer: this.selectedAnswer,
      showCorrectAnswer: this.showCorrectAnswer,
      leaderboard: this.scoreManager.getLeaderboard()
    }
  }

  // Cevap işleme mantığı
  handleAnswer(groupId: string, answerId: string): boolean {
    if (!this.session || !this.scoreManager || !this.currentQuestion) {
      throw new Error('Oyun aktif değil veya soru yok')
    }

    // Zaten cevap verildiyse reddet
    if (this.selectedAnswer) {
      throw new Error('Bu soru için zaten cevap verildi')
    }

    this.selectedAnswer = { groupId, answerId }
    
    // Cevabı doğrula
    const isCorrect = this.answerValidator.validateAnswer(this.currentQuestion.id, answerId)
    
    // İstatistikleri güncelle
    this.scoreManager.updateStatistics(groupId, isCorrect)
    
    // Doğruysa puan ekle
    if (isCorrect) {
      this.scoreManager.addPoints(groupId, 10)
    }

    this.showCorrectAnswer = true
    
    return isCorrect
  }

  // Sonraki soruyu yükle
  private loadNextQuestion(): void {
    if (!this.session) return

    const question = this.questionManager.selectNextQuestion(this.session.usedQuestionIds)
    
    if (question) {
      this.currentQuestion = question
      this.session.usedQuestionIds.push(question.id)
      this.session.currentQuestionIndex++
    } else {
      this.currentQuestion = null
    }
  }

  // Kalan soru sayısı
  getRemainingQuestionCount(): number {
    if (!this.session) return 0
    return this.questionManager.getRemainingQuestionCount(this.session.usedQuestionIds)
  }
}

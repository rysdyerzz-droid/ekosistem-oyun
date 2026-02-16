// Ekosistem konuları
export enum EcosystemTopic {
  ECOSYSTEM = 'ekosistem',
  ABIOTIC_FACTORS = 'abiyotik_faktörler',
  BIOTIC_FACTORS = 'biyotik_faktörler',
  ORGANISMS_AND_WATER = 'canlılar_ve_su',
  SOIL_AND_ORGANISMS = 'toprak_ve_canlılar',
  CONSUMERS = 'tüketiciler',
  DECOMPOSERS = 'ayrıştırıcılar',
  PRODUCERS = 'üreticiler'
}

// Cevap seçeneği
export interface AnswerOption {
  id: string
  text: string
}

// Soru
export interface Question {
  id: string
  text: string
  topic: EcosystemTopic
  options: AnswerOption[]
  correctAnswerId: string
  difficulty?: 'kolay' | 'orta' | 'zor'
}

// Grup
export interface Group {
  id: string
  name: string
  score: number
  correctAnswers: number
  wrongAnswers: number
  color: string
}

// Oyun oturumu
export interface GameSession {
  id: string
  groups: Group[]
  currentQuestionIndex: number
  usedQuestionIds: string[]
  status: 'waiting' | 'active' | 'paused' | 'finished'
  startTime: Date
  endTime?: Date
  timerEnabled: boolean
  timePerQuestion?: number
}

// Grup puanı
export interface GroupScore {
  groupId: string
  groupName: string
  score: number
  correctAnswers: number
  wrongAnswers: number
  rank: number
}

// Oyun durumu
export interface GameState {
  session: GameSession
  currentQuestion: Question | null
  selectedAnswer: {
    groupId: string
    answerId: string
  } | null
  showCorrectAnswer: boolean
  leaderboard: GroupScore[]
}

// Oyun sonucu
export interface GameResult {
  winner: GroupScore
  allScores: GroupScore[]
  totalQuestions: number
  duration: number
}

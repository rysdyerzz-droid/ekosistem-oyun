import { Group, GroupScore } from '../types'

export class ScoreManager {
  private groups: Map<string, Group>

  constructor(groups: Group[]) {
    this.groups = new Map(groups.map(g => [g.id, { ...g }]))
  }

  // Gruba puan ekle
  addPoints(groupId: string, points: number): void {
    const group = this.groups.get(groupId)
    if (!group) {
      throw new Error(`Geçersiz grup ID: ${groupId}`)
    }
    group.score += points
  }

  // Tüm grup puanlarını getir
  getAllScores(): GroupScore[] {
    return Array.from(this.groups.values()).map(group => ({
      groupId: group.id,
      groupName: group.name,
      score: group.score,
      correctAnswers: group.correctAnswers,
      wrongAnswers: group.wrongAnswers,
      rank: 0 // Rank will be calculated in getLeaderboard
    }))
  }

  // Sıralı puan tablosu oluştur
  getLeaderboard(): GroupScore[] {
    const scores = this.getAllScores()
    
    // Puana göre azalan sırada sırala
    scores.sort((a, b) => b.score - a.score)
    
    // Rank ata
    scores.forEach((score, index) => {
      score.rank = index + 1
    })
    
    return scores
  }

  // Kazanan grubu belirle
  determineWinner(): GroupScore {
    const leaderboard = this.getLeaderboard()
    return leaderboard[0]
  }

  // Doğru/yanlış cevap istatistiklerini güncelle
  updateStatistics(groupId: string, isCorrect: boolean): void {
    const group = this.groups.get(groupId)
    if (!group) {
      throw new Error(`Geçersiz grup ID: ${groupId}`)
    }

    if (isCorrect) {
      group.correctAnswers++
    } else {
      group.wrongAnswers++
    }
  }

  // Bir grubun bilgilerini getir
  getGroup(groupId: string): Group | undefined {
    return this.groups.get(groupId)
  }
}

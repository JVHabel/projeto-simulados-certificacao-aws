import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionResult } from './entities/session-result.entity';
import { QuestionResult } from './entities/question-result.entity';
import { CreateResultDto } from './dto/create-result.dto';

@Injectable()
export class ResultsService {
  constructor(
    @InjectRepository(SessionResult)
    private readonly sessionRepo: Repository<SessionResult>,
    @InjectRepository(QuestionResult)
    private readonly questionRepo: Repository<QuestionResult>,
  ) {}

  async create(dto: CreateResultDto): Promise<SessionResult> {
    const session = this.sessionRepo.create({
      userId: dto.userId,
      certification: dto.certification,
      mode: dto.mode,
      difficulty: dto.difficulty,
      totalQuestions: dto.totalQuestions,
      correctAnswers: dto.correctAnswers,
      scorePercent: dto.scorePercent,
      timeSpentSeconds: dto.timeSpentSeconds,
      questions: dto.questions.map((q) =>
        this.questionRepo.create({
          questionId: q.questionId,
          domain: q.domain,
          selectedAnswer: q.selectedAnswer,
          correctAnswer: q.correctAnswer,
          isCorrect: q.isCorrect,
        }),
      ),
    });

    return this.sessionRepo.save(session);
  }

  async findByUser(userId: string): Promise<SessionResult[]> {
    return this.sessionRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<SessionResult> {
    const session = await this.sessionRepo.findOneBy({ id });
    if (!session) {
      throw new NotFoundException(`Sessão #${id} não encontrada`);
    }
    return session;
  }

  async getStats(userId: string) {
    const sessions = await this.findByUser(userId);

    if (sessions.length === 0) {
      return { totalSessions: 0, averageScore: 0, byCertification: {} };
    }

    const byCert: Record<string, { sessions: number; avgScore: number }> = {};

    for (const s of sessions) {
      if (!byCert[s.certification]) {
        byCert[s.certification] = { sessions: 0, avgScore: 0 };
      }
      byCert[s.certification].sessions++;
      byCert[s.certification].avgScore += s.scorePercent;
    }

    for (const cert of Object.keys(byCert)) {
      byCert[cert].avgScore = Math.round(
        byCert[cert].avgScore / byCert[cert].sessions,
      );
    }

    const avgScore = Math.round(
      sessions.reduce((sum, s) => sum + s.scorePercent, 0) / sessions.length,
    );

    return {
      totalSessions: sessions.length,
      averageScore: avgScore,
      byCertification: byCert,
    };
  }

  async remove(id: number): Promise<void> {
    const session = await this.findOne(id);
    await this.sessionRepo.remove(session);
  }
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { SessionResult } from './session-result.entity';

@Entity('question_results')
export class QuestionResult {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  questionId: number;

  @Column()
  domain: string;

  @Column()
  selectedAnswer: number;

  @Column()
  correctAnswer: number;

  @Column()
  isCorrect: boolean;

  @ManyToOne(() => SessionResult, (session) => session.questions, {
    onDelete: 'CASCADE',
  })
  session: SessionResult;
}

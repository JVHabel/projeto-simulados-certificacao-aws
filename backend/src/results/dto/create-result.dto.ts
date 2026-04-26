import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsArray,
  IsBoolean,
  ValidateNested,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export class QuestionResultDto {
  @ApiProperty({ example: 42, description: 'ID da questão no banco de dados' })
  @IsNumber()
  questionId: number;

  @ApiProperty({ example: 'conceitos-cloud' })
  @IsString()
  domain: string;

  @ApiProperty({ example: 2, description: 'Índice da resposta selecionada' })
  @IsNumber()
  selectedAnswer: number;

  @ApiProperty({ example: 0, description: 'Índice da resposta correta' })
  @IsNumber()
  correctAnswer: number;

  @ApiProperty({ example: false })
  @IsBoolean()
  isCorrect: boolean;
}

export class CreateResultDto {
  @ApiProperty({ example: 'anon_abc123', description: 'ID anônimo do usuário' })
  @IsString()
  userId: string;

  @ApiProperty({ example: 'clf-c02' })
  @IsString()
  certification: string;

  @ApiProperty({ example: 'exam', enum: ['exam', 'review'] })
  @IsString()
  mode: string;

  @ApiProperty({ example: 'medium', enum: ['easy', 'medium', 'hard', 'all'] })
  @IsString()
  difficulty: string;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @Min(1)
  totalQuestions: number;

  @ApiProperty({ example: 7 })
  @IsNumber()
  @Min(0)
  correctAnswers: number;

  @ApiProperty({ example: 70.0 })
  @IsNumber()
  @Min(0)
  @Max(100)
  scorePercent: number;

  @ApiProperty({ example: 540, description: 'Tempo gasto em segundos', required: false })
  @IsNumber()
  timeSpentSeconds: number;

  @ApiProperty({ type: [QuestionResultDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuestionResultDto)
  questions: QuestionResultDto[];
}

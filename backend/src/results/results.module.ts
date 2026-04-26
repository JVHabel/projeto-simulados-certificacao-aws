import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResultsController } from './results.controller';
import { ResultsService } from './results.service';
import { SessionResult } from './entities/session-result.entity';
import { QuestionResult } from './entities/question-result.entity';

@Module({
  imports: [TypeOrmModule.forFeature([SessionResult, QuestionResult])],
  controllers: [ResultsController],
  providers: [ResultsService],
})
export class ResultsModule {}

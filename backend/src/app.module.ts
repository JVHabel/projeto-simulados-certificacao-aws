import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ResultsModule } from './results/results.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'simulados.db',
      autoLoadEntities: true,
      synchronize: true, // desabilitar em produção
    }),
    ResultsModule,
  ],
})
export class AppModule {}

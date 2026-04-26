import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiResponse } from '@nestjs/swagger';
import { ResultsService } from './results.service';
import { CreateResultDto } from './dto/create-result.dto';

@ApiTags('results')
@Controller('api')
export class ResultsController {
  constructor(private readonly resultsService: ResultsService) {}

  @Post('submit-results')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Registrar resultado de um simulado',
    description:
      'Recebe os dados completos de uma sessão de simulado (acertos, erros, tempo) e persiste no banco SQLite associado a um ID de usuário anônimo.',
  })
  @ApiResponse({ status: 201, description: 'Resultado registrado com sucesso.' })
  @ApiResponse({ status: 400, description: 'Dados inválidos no corpo da requisição.' })
  submitResults(@Body() dto: CreateResultDto) {
    return this.resultsService.create(dto);
  }

  @Get('results')
  @ApiOperation({ summary: 'Listar resultados de um usuário' })
  @ApiQuery({ name: 'userId', required: true, example: 'anon_abc123' })
  findByUser(@Query('userId') userId: string) {
    return this.resultsService.findByUser(userId);
  }

  @Get('results/stats')
  @ApiOperation({ summary: 'Estatísticas agregadas de um usuário' })
  @ApiQuery({ name: 'userId', required: true })
  getStats(@Query('userId') userId: string) {
    return this.resultsService.getStats(userId);
  }

  @Get('results/:id')
  @ApiOperation({ summary: 'Buscar resultado por ID da sessão' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.resultsService.findOne(id);
  }

  @Delete('results/:id')
  @ApiOperation({ summary: 'Deletar uma sessão de resultado' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.resultsService.remove(id);
  }
}

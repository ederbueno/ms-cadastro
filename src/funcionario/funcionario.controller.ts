import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { FuncionarioService } from './funcionario.service';
import { CriarFuncionarioDTO, AtualizarFuncionarioDTO } from './dto/funcionario.dto';

@Controller('funcionarios')
export class FuncionarioController {
  constructor(private readonly funcionarioService: FuncionarioService) {}

  /**
   * GET /funcionarios
   * Listar todos os funcionários
   */
  @Get()
  async listar() {
    return await this.funcionarioService.listar();
  }

  /**
   * GET /funcionarios/:id
   * Buscar funcionário por ID
   */
  @Get(':id')
  async buscarPorId(@Param('id') id: string) {
    return await this.funcionarioService.buscarPorId(id);
  }

  /**
   * POST /funcionarios
   * Criar novo funcionário
   */
  @Post()
  async criar(@Body() dto: CriarFuncionarioDTO) {
    return await this.funcionarioService.criar(dto);
  }

  /**
   * PATCH /funcionarios/:id
   * Atualizar funcionário
   */
  @Patch(':id')
  async atualizar(
    @Param('id') id: string,
    @Body() dto: AtualizarFuncionarioDTO,
  ) {
    return await this.funcionarioService.atualizar(id, dto);
  }

  /**
   * PATCH /funcionarios/:id/status
   * Atualizar status (ATIVO/INATIVO)
   */
  @Patch(':id/status')
  async atualizarStatus(
    @Param('id') id: string,
    @Body() dto: { status: 'ATIVO' | 'INATIVO' },
  ) {
    return await this.funcionarioService.atualizarStatus(id, dto.status);
  }

  /**
   * DELETE /funcionarios/:id
   * Deletar funcionário (soft delete)
   */
  @Delete(':id')
  async deletar(@Param('id') id: string) {
    return await this.funcionarioService.deletar(id);
  }
}

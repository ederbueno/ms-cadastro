import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ClienteService } from './cliente.service';
import { CriarClienteDTO, AtualizarClienteDTO } from './dto/cliente.dto';

@Controller('clientes')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  /**
   * GET /clientes
   * Listar todos os clientes
   */
  @Get()
  async listar() {
    return await this.clienteService.listar();
  }

  /**
   * GET /clientes/:id
   * Buscar cliente por ID
   */
  @Get(':id')
  async buscarPorId(@Param('id') id: string) {
    return await this.clienteService.buscarPorId(id);
  }

  /**
   * POST /clientes
   * Criar novo cliente
   */
  @Post()
  async criar(@Body() dto: CriarClienteDTO) {
    return await this.clienteService.criar(dto);
  }

  /**
   * PUT /clientes/:id
   * Atualizar cliente
   */
  @Patch(':id')
  async atualizar(@Param('id') id: string, @Body() dto: AtualizarClienteDTO) {
    return await this.clienteService.atualizar(id, dto);
  }

  /**
   * PATCH /clientes/:id/status
   * Atualizar status (ATIVO/INATIVO)
   */
  @Patch(':id/status')
  async atualizarStatus(
    @Param('id') id: string,
    @Body() dto: { status: 'ATIVO' | 'INATIVO' },
  ) {
    return await this.clienteService.atualizarStatus(id, dto.status);
  }

  /**
   * DELETE /clientes/:id
   * Deletar cliente (soft delete)
   */
  @Delete(':id')
  async deletar(@Param('id') id: string) {
    return await this.clienteService.deletar(id);
  }
}

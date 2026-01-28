import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { EmpresaService } from './empresa.service';
import { CriarEmpresaDTO, AtualizarEmpresaDTO } from './dto/empresa.dto';

@Controller('empresas')
export class EmpresaController {
  constructor(private readonly empresaService: EmpresaService) {}

  @Get()
  async listar() {
    return await this.empresaService.listar();
  }

  @Get(':id')
  async buscarPorId(@Param('id') id: string) {
    return await this.empresaService.buscarPorId(id);
  }

  @Post()
  async criar(@Body() dto: CriarEmpresaDTO) {
    return await this.empresaService.criar(dto);
  }

  @Patch(':id')
  async atualizar(@Param('id') id: string, @Body() dto: AtualizarEmpresaDTO) {
    return await this.empresaService.atualizar(id, dto);
  }

  @Delete(':id')
  async deletar(@Param('id') id: string) {
    return await this.empresaService.deletar(id);
  }
}

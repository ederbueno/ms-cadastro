import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { NFeConfigService } from './nfe-config.service';
import { CriarNFeConfigDTO, AtualizarNFeConfigDTO } from './dto/nfe-config.dto';

@Controller('nfe-config')
export class NFeConfigController {
  constructor(private readonly nfeConfigService: NFeConfigService) {}

  @Get()
  async listar() {
    return await this.nfeConfigService.listar();
  }

  @Get(':id')
  async buscarPorId(@Param('id') id: string) {
    return await this.nfeConfigService.buscarPorId(id);
  }

  @Post()
  async criar(@Body() dto: CriarNFeConfigDTO) {
    return await this.nfeConfigService.criar(dto);
  }

  @Patch(':id')
  async atualizar(@Param('id') id: string, @Body() dto: AtualizarNFeConfigDTO) {
    return await this.nfeConfigService.atualizar(id, dto);
  }

  @Delete(':id')
  async deletar(@Param('id') id: string) {
    return await this.nfeConfigService.deletar(id);
  }
}

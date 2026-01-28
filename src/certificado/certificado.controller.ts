import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { CertificadoService } from './certificado.service';
import { CriarCertificadoDTO, AtualizarCertificadoDTO } from './dto/certificado.dto';

@Controller('certificados')
export class CertificadoController {
  constructor(private readonly certificadoService: CertificadoService) {}

  @Get()
  async listar() {
    return await this.certificadoService.listar();
  }

  @Get(':id')
  async buscarPorId(@Param('id') id: string) {
    return await this.certificadoService.buscarPorId(id);
  }

  @Post()
  async criar(@Body() dto: CriarCertificadoDTO) {
    return await this.certificadoService.criar(dto);
  }

  @Patch(':id')
  async atualizar(@Param('id') id: string, @Body() dto: AtualizarCertificadoDTO) {
    return await this.certificadoService.atualizar(id, dto);
  }

  @Delete(':id')
  async deletar(@Param('id') id: string) {
    return await this.certificadoService.deletar(id);
  }
}

import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { EnderecoService } from './endereco.service';
import { CriarEnderecoDTO, AtualizarEnderecoDTO } from './dto/endereco.dto';

@Controller('enderecos')
export class EnderecoController {
  constructor(private readonly enderecoService: EnderecoService) {}

  @Get()
  async listar() {
    return await this.enderecoService.listar();
  }

  @Get(':id')
  async buscarPorId(@Param('id') id: string) {
    return await this.enderecoService.buscarPorId(id);
  }

  @Post()
  async criar(@Body() dto: CriarEnderecoDTO) {
    return await this.enderecoService.criar(dto);
  }

  @Patch(':id')
  async atualizar(@Param('id') id: string, @Body() dto: AtualizarEnderecoDTO) {
    return await this.enderecoService.atualizar(id, dto);
  }

  @Delete(':id')
  async deletar(@Param('id') id: string) {
    return await this.enderecoService.deletar(id);
  }
}

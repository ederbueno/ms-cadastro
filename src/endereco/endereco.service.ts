import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CriarEnderecoDTO, AtualizarEnderecoDTO } from './dto/endereco.dto';
import { Endereco } from '@prisma/client';

@Injectable()
export class EnderecoService {
  constructor(private prisma: PrismaService) {}

  async listar(): Promise<Endereco[]> {
    try {
      return await this.prisma.endereco.findMany({
        orderBy: { cidade: 'asc' },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao listar endereços');
    }
  }

  async buscarPorId(id: string): Promise<Endereco> {
    try {
      const endereco = await this.prisma.endereco.findUnique({
        where: { id },
      });

      if (!endereco) {
        throw new NotFoundException(`Endereço com ID ${id} não encontrado`);
      }

      return endereco;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao buscar endereço');
    }
  }

  async criar(dto: CriarEnderecoDTO): Promise<Endereco> {
    try {
      return await this.prisma.endereco.create({
        data: { ...dto },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao criar endereço');
    }
  }

  async atualizar(id: string, dto: AtualizarEnderecoDTO): Promise<Endereco> {
    try {
      await this.buscarPorId(id);
      return await this.prisma.endereco.update({
        where: { id },
        data: { ...dto },
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao atualizar endereço');
    }
  }

  async deletar(id: string): Promise<Endereco> {
    try {
      await this.buscarPorId(id);
      return await this.prisma.endereco.delete({
        where: { id },
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao deletar endereço');
    }
  }
}

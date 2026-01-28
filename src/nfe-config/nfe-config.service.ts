import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CriarNFeConfigDTO, AtualizarNFeConfigDTO } from './dto/nfe-config.dto';
import { NFeConfig } from '@prisma/client';

@Injectable()
export class NFeConfigService {
  constructor(private prisma: PrismaService) {}

  async listar(): Promise<NFeConfig[]> {
    try {
      return await this.prisma.nFeConfig.findMany({
        include: { empresa: true, certificado: true },
        orderBy: { criadoEm: 'desc' },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao listar configurações NFe');
    }
  }

  async buscarPorId(id: string): Promise<NFeConfig> {
    try {
      const config = await this.prisma.nFeConfig.findUnique({
        where: { id },
        include: { empresa: true, certificado: true },
      });

      if (!config) {
        throw new NotFoundException(`Configuração NFe com ID ${id} não encontrada`);
      }

      return config;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao buscar configuração NFe');
    }
  }

  async criar(dto: CriarNFeConfigDTO): Promise<NFeConfig> {
    try {
      const existente = await this.prisma.nFeConfig.findUnique({
        where: { empresaId: dto.empresaId },
      });
      if (existente) {
        throw new BadRequestException('Empresa já possui configuração NFe');
      }

      return await this.prisma.nFeConfig.create({
        data: {
          ambiente: dto.ambiente ?? 'HOMOLOGACAO',
          serie: dto.serie,
          numeroAtual: dto.numeroAtual ?? 0,
          naturezaOperacao: dto.naturezaOperacao,
          cscToken: dto.cscToken,
          cscId: dto.cscId,
          empresaId: dto.empresaId,
          certificadoId: dto.certificadoId,
        },
        include: { empresa: true, certificado: true },
      });
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException('Erro ao criar configuração NFe');
    }
  }

  async atualizar(id: string, dto: AtualizarNFeConfigDTO): Promise<NFeConfig> {
    try {
      await this.buscarPorId(id);

      return await this.prisma.nFeConfig.update({
        where: { id },
        data: {
          ambiente: dto.ambiente ?? undefined,
          serie: dto.serie ?? undefined,
          numeroAtual: dto.numeroAtual ?? undefined,
          naturezaOperacao: dto.naturezaOperacao ?? undefined,
          cscToken: dto.cscToken ?? undefined,
          cscId: dto.cscId ?? undefined,
          empresaId: dto.empresaId ?? undefined,
          certificadoId: dto.certificadoId ?? undefined,
        },
        include: { empresa: true, certificado: true },
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao atualizar configuração NFe');
    }
  }

  async deletar(id: string): Promise<NFeConfig> {
    try {
      await this.buscarPorId(id);
      return await this.prisma.nFeConfig.delete({
        where: { id },
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao deletar configuração NFe');
    }
  }
}

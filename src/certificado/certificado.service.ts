import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CriarCertificadoDTO, AtualizarCertificadoDTO } from './dto/certificado.dto';
import { CertificadoDigital } from '@prisma/client';

@Injectable()
export class CertificadoService {
  constructor(private prisma: PrismaService) {}

  async listar(): Promise<CertificadoDigital[]> {
    try {
      return await this.prisma.certificadoDigital.findMany({
        orderBy: { criadoEm: 'desc' },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao listar certificados');
    }
  }

  async buscarPorId(id: string): Promise<CertificadoDigital> {
    try {
      const certificado = await this.prisma.certificadoDigital.findUnique({
        where: { id },
      });

      if (!certificado) {
        throw new NotFoundException(`Certificado com ID ${id} não encontrado`);
      }

      return certificado;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao buscar certificado');
    }
  }

  async criar(dto: CriarCertificadoDTO): Promise<CertificadoDigital> {
    try {
      return await this.prisma.certificadoDigital.create({
        data: {
          nome: dto.nome,
          senha: dto.senha,
          arquivoBase64: dto.arquivoBase64,
          validoAte: dto.validoAte ? new Date(dto.validoAte) : null,
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao criar certificado');
    }
  }

  async atualizar(id: string, dto: AtualizarCertificadoDTO): Promise<CertificadoDigital> {
    try {
      await this.buscarPorId(id);
      return await this.prisma.certificadoDigital.update({
        where: { id },
        data: {
          nome: dto.nome,
          senha: dto.senha,
          arquivoBase64: dto.arquivoBase64,
          validoAte: dto.validoAte ? new Date(dto.validoAte) : null,
        },
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao atualizar certificado');
    }
  }

  async deletar(id: string): Promise<CertificadoDigital> {
    try {
      await this.buscarPorId(id);
      return await this.prisma.certificadoDigital.delete({
        where: { id },
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao deletar certificado');
    }
  }
}

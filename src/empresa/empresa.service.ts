import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CriarEmpresaDTO, AtualizarEmpresaDTO } from './dto/empresa.dto';
import { Empresa } from '@prisma/client';

@Injectable()
export class EmpresaService {
  constructor(private prisma: PrismaService) {}

  async listar(): Promise<Empresa[]> {
    try {
      return await this.prisma.empresa.findMany({
        where: { deletadoEm: null },
        orderBy: { criadoEm: 'desc' },
        include: { endereco: true, nfeConfig: true },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao listar empresas');
    }
  }

  async buscarPorId(id: string): Promise<Empresa> {
    try {
      const empresa = await this.prisma.empresa.findUnique({
        where: { id },
        include: { endereco: true, nfeConfig: true },
      });

      if (!empresa || empresa.deletadoEm !== null) {
        throw new NotFoundException(`Empresa com ID ${id} não encontrada`);
      }

      return empresa;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao buscar empresa');
    }
  }

  async criar(dto: CriarEmpresaDTO): Promise<Empresa> {
    try {
      const existente = await this.prisma.empresa.findUnique({
        where: { cnpj: dto.cnpj },
      });
      if (existente) {
        throw new BadRequestException(`Empresa com CNPJ ${dto.cnpj} já existe`);
      }

      const empresa = await this.prisma.empresa.create({
        data: {
          razaoSocial: dto.razaoSocial,
          nomeFantasia: dto.nomeFantasia,
          cnpj: dto.cnpj,
          inscricaoEstadual: dto.inscricaoEstadual,
          inscricaoMunicipal: dto.inscricaoMunicipal,
          regimeTributario: dto.regimeTributario,
          email: dto.email,
          telefone: dto.telefone,
          enderecoId: dto.enderecoId,
        },
        include: { endereco: true, nfeConfig: true },
      });

      return empresa;
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException('Erro ao criar empresa');
    }
  }

  async atualizar(id: string, dto: AtualizarEmpresaDTO): Promise<Empresa> {
    try {
      const empresa = await this.buscarPorId(id);

      if (dto.cnpj && dto.cnpj !== empresa.cnpj) {
        const existente = await this.prisma.empresa.findUnique({
          where: { cnpj: dto.cnpj },
        });
        if (existente) {
          throw new BadRequestException(`Empresa com CNPJ ${dto.cnpj} já existe`);
        }
      }

      const empresaAtualizada = await this.prisma.empresa.update({
        where: { id },
        data: {
          razaoSocial: dto.razaoSocial ?? empresa.razaoSocial,
          nomeFantasia: dto.nomeFantasia ?? empresa.nomeFantasia,
          cnpj: dto.cnpj ?? empresa.cnpj,
          inscricaoEstadual: dto.inscricaoEstadual ?? empresa.inscricaoEstadual,
          inscricaoMunicipal: dto.inscricaoMunicipal ?? empresa.inscricaoMunicipal,
          regimeTributario: dto.regimeTributario ?? empresa.regimeTributario,
          email: dto.email ?? empresa.email,
          telefone: dto.telefone ?? empresa.telefone,
          enderecoId: dto.enderecoId ?? empresa.enderecoId,
        },
        include: { endereco: true, nfeConfig: true },
      });

      return empresaAtualizada;
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException('Erro ao atualizar empresa');
    }
  }

  async deletar(id: string): Promise<Empresa> {
    try {
      await this.buscarPorId(id);

      return await this.prisma.empresa.update({
        where: { id },
        data: { deletadoEm: new Date() },
      });
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao deletar empresa');
    }
  }
}

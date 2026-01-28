import {
  Injectable,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CriarFuncionarioDTO, AtualizarFuncionarioDTO } from './dto/funcionario.dto';
import { Funcionario } from '@prisma/client';

@Injectable()
export class FuncionarioService {
  constructor(private prisma: PrismaService) {}

  /**
   * Listar todos os funcionários ativos
   */
  async listar(): Promise<Funcionario[]> {
    try {
      return await this.prisma.funcionario.findMany({
        where: {
          deletadoEm: null,
        },
        orderBy: {
          criadoEm: 'desc',
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao listar funcionários');
    }
  }

  /**
   * Buscar funcionário por ID
   */
  async buscarPorId(id: string): Promise<Funcionario> {
    try {
      const funcionario = await this.prisma.funcionario.findUnique({
        where: { id },
      });

      if (!funcionario || funcionario.deletadoEm !== null) {
        throw new NotFoundException(`Funcionário com ID ${id} não encontrado`);
      }

      return funcionario;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao buscar funcionário');
    }
  }

  /**
   * Buscar funcionário por CPF
   */
  async buscarPorDocumento(documento: string): Promise<Funcionario | null> {
    try {
      const funcionario = await this.prisma.funcionario.findUnique({
        where: { documento },
      });

      if (funcionario?.deletadoEm !== null) {
        return null;
      }

      return funcionario || null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Criar novo funcionário
   */
  async criar(dto: CriarFuncionarioDTO): Promise<Funcionario> {
    try {
      const funcionarioExistente = await this.buscarPorDocumento(dto.documento);
      if (funcionarioExistente) {
        throw new BadRequestException(
          `Funcionário com CPF ${dto.documento} já existe`,
        );
      }

      const funcionarioEmail = await this.prisma.funcionario.findUnique({
        where: { email: dto.email },
      });
      if (funcionarioEmail) {
        throw new BadRequestException(`Email ${dto.email} já está em uso`);
      }

      const funcionario = await this.prisma.funcionario.create({
        data: {
          nome: dto.nome,
          documento: dto.documento,
          email: dto.email,
          telefone: dto.telefone,
          cargo: dto.cargo,
          departamento: dto.departamento,
          salario: dto.salario,
          observacoes: dto.observacoes,
          status: 'ATIVO',
        },
      });

      return funcionario;
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException('Erro ao criar funcionário');
    }
  }

  /**
   * Atualizar funcionário
   */
  async atualizar(id: string, dto: AtualizarFuncionarioDTO): Promise<Funcionario> {
    try {
      const funcionario = await this.buscarPorId(id);

      if (dto.documento && dto.documento !== funcionario.documento) {
        const funcionarioExistente = await this.buscarPorDocumento(dto.documento);
        if (funcionarioExistente) {
          throw new BadRequestException(
            `Funcionário com CPF ${dto.documento} já existe`,
          );
        }
      }

      if (dto.email && dto.email !== funcionario.email) {
        const funcionarioEmail = await this.prisma.funcionario.findUnique({
          where: { email: dto.email },
        });
        if (funcionarioEmail) {
          throw new BadRequestException(`Email ${dto.email} já está em uso`);
        }
      }

      const funcionarioAtualizado = await this.prisma.funcionario.update({
        where: { id },
        data: {
          nome: dto.nome ?? funcionario.nome,
          documento: dto.documento ?? funcionario.documento,
          email: dto.email ?? funcionario.email,
          telefone: dto.telefone ?? funcionario.telefone,
          cargo: dto.cargo ?? funcionario.cargo,
          departamento: dto.departamento ?? funcionario.departamento,
          salario: dto.salario ?? funcionario.salario,
          observacoes: dto.observacoes ?? funcionario.observacoes,
          status: dto.status ?? funcionario.status,
        },
      });

      return funcionarioAtualizado;
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new InternalServerErrorException('Erro ao atualizar funcionário');
    }
  }

  /**
   * Deletar funcionário (soft delete)
   */
  async deletar(id: string): Promise<Funcionario> {
    try {
      await this.buscarPorId(id);

      const funcionario = await this.prisma.funcionario.update({
        where: { id },
        data: {
          deletadoEm: new Date(),
        },
      });

      return funcionario;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao deletar funcionário');
    }
  }

  /**
   * Atualizar status do funcionário
   */
  async atualizarStatus(
    id: string,
    status: 'ATIVO' | 'INATIVO',
  ): Promise<Funcionario> {
    try {
      await this.buscarPorId(id);

      const funcionario = await this.prisma.funcionario.update({
        where: { id },
        data: { status },
      });

      return funcionario;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao atualizar status');
    }
  }
}

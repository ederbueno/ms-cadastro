import {
  Injectable,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CriarClienteDTO, AtualizarClienteDTO } from './dto/cliente.dto';
import { Cliente } from '@prisma/client';

@Injectable()
export class ClienteService {
  constructor(private prisma: PrismaService) {}

  /**
   * Listar todos os clientes ativos
   */
  async listar(): Promise<Cliente[]> {
    try {
      return await this.prisma.cliente.findMany({
        where: {
          deletadoEm: null,
        },
        orderBy: {
          criadoEm: 'desc',
        },
      });
    } catch (error) {
      throw new InternalServerErrorException('Erro ao listar clientes');
    }
  }

  /**
   * Buscar cliente por ID
   */
  async buscarPorId(id: string): Promise<Cliente> {
    try {
      const cliente = await this.prisma.cliente.findUnique({
        where: { id },
      });

      if (!cliente || cliente.deletadoEm !== null) {
        throw new NotFoundException(`Cliente com ID ${id} não encontrado`);
      }

      return cliente;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao buscar cliente');
    }
  }

  /**
   * Buscar cliente por documento (CPF/CNPJ)
   */
  async buscarPorDocumento(documento: string): Promise<Cliente | null> {
    try {
      const cliente = await this.prisma.cliente.findUnique({
        where: { documento },
      });

      if (cliente?.deletadoEm !== null) {
        return null;
      }

      return cliente || null;
    } catch (error) {
      return null;
    }
  }

  /**
   * Criar novo cliente
   */
  async criar(dto: CriarClienteDTO): Promise<Cliente> {
    try {
      // Validar documento único
      const clienteExistente = await this.buscarPorDocumento(dto.documento);
      if (clienteExistente) {
        throw new BadRequestException(
          `Cliente com documento ${dto.documento} já existe`,
        );
      }

      // Validar email único
      const clienteEmail = await this.prisma.cliente.findUnique({
        where: { email: dto.email },
      });
      if (clienteEmail) {
        throw new BadRequestException(`Email ${dto.email} já está em uso`);
      }

      const cliente = await this.prisma.cliente.create({
        data: {
          tipo: dto.tipo,
          nome: dto.nome,
          nomeFantasia: dto.nomeFantasia,
          documento: dto.documento,
          email: dto.email,
          telefone: dto.telefone,
          telefoneComercial: dto.telefoneComercial,
          cep: dto.cep,
          logradouro: dto.logradouro,
          numero: dto.numero,
          complemento: dto.complemento,
          bairro: dto.bairro,
          cidade: dto.cidade,
          estado: dto.estado,
          observacoes: dto.observacoes,
          status: 'ATIVO',
        },
      });

      return cliente;
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      throw new InternalServerErrorException('Erro ao criar cliente');
    }
  }

  /**
   * Atualizar cliente
   */
  async atualizar(id: string, dto: AtualizarClienteDTO): Promise<Cliente> {
    try {
      // Verificar se cliente existe
      const cliente = await this.buscarPorId(id);

      // Se documento foi alterado, validar unicidade
      if (dto.documento && dto.documento !== cliente.documento) {
        const clienteExistente = await this.buscarPorDocumento(dto.documento);
        if (clienteExistente) {
          throw new BadRequestException(
            `Cliente com documento ${dto.documento} já existe`,
          );
        }
      }

      // Se email foi alterado, validar unicidade
      if (dto.email && dto.email !== cliente.email) {
        const clienteEmail = await this.prisma.cliente.findUnique({
          where: { email: dto.email },
        });
        if (clienteEmail) {
          throw new BadRequestException(`Email ${dto.email} já está em uso`);
        }
      }

      const clienteAtualizado = await this.prisma.cliente.update({
        where: { id },
        data: {
          tipo: dto.tipo ?? cliente.tipo,
          nome: dto.nome ?? cliente.nome,
          nomeFantasia: dto.nomeFantasia ?? cliente.nomeFantasia,
          documento: dto.documento ?? cliente.documento,
          email: dto.email ?? cliente.email,
          telefone: dto.telefone ?? cliente.telefone,
          telefoneComercial: dto.telefoneComercial ?? cliente.telefoneComercial,
          cep: dto.cep ?? cliente.cep,
          logradouro: dto.logradouro ?? cliente.logradouro,
          numero: dto.numero ?? cliente.numero,
          complemento: dto.complemento ?? cliente.complemento,
          bairro: dto.bairro ?? cliente.bairro,
          cidade: dto.cidade ?? cliente.cidade,
          estado: dto.estado ?? cliente.estado,
          observacoes: dto.observacoes ?? cliente.observacoes,
          status: dto.status ?? cliente.status,
        },
      });

      return clienteAtualizado;
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new InternalServerErrorException('Erro ao atualizar cliente');
    }
  }

  /**
   * Deletar cliente (soft delete)
   */
  async deletar(id: string): Promise<Cliente> {
    try {
      await this.buscarPorId(id);

      const cliente = await this.prisma.cliente.update({
        where: { id },
        data: {
          deletadoEm: new Date(),
        },
      });

      return cliente;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao deletar cliente');
    }
  }

  /**
   * Atualizar status do cliente
   */
  async atualizarStatus(
    id: string,
    status: 'ATIVO' | 'INATIVO',
  ): Promise<Cliente> {
    try {
      await this.buscarPorId(id);

      const cliente = await this.prisma.cliente.update({
        where: { id },
        data: { status },
      });

      return cliente;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException('Erro ao atualizar status');
    }
  }
}

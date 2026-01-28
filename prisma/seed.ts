import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de clientes...');

  // Limpar dados existentes
  await prisma.cliente.deleteMany();

  // Criar clientes de exemplo
  const clientes = await Promise.all([
    prisma.cliente.create({
      data: {
        tipo: 'FISICA',
        nome: 'João Silva Santos',
        documento: '12345678901',
        email: 'joao@example.com',
        telefone: '(11) 98765-4321',
        cep: '05892110',
        logradouro: 'Rua das Flores',
        numero: '123',
        complemento: 'Apto 45',
        bairro: 'Vila Mariana',
        cidade: 'São Paulo',
        estado: 'SP',
        status: 'ATIVO',
        observacoes: 'Cliente frequente',
      },
    }),
    prisma.cliente.create({
      data: {
        tipo: 'JURIDICA',
        nome: 'Tech Solutions LTDA',
        nomeFantasia: 'Tech Solutions',
        documento: '12345678000190',
        email: 'contato@techsolutions.com.br',
        telefone: '(11) 3456-7890',
        telefoneComercial: '(11) 3456-7891',
        cep: '05423100',
        logradouro: 'Avenida Paulista',
        numero: '1000',
        complemento: 'Sala 500',
        bairro: 'Bela Vista',
        cidade: 'São Paulo',
        estado: 'SP',
        status: 'ATIVO',
        observacoes: 'Grande cliente corporativo',
      },
    }),
    prisma.cliente.create({
      data: {
        tipo: 'FISICA',
        nome: 'Maria Oliveira Costa',
        documento: '98765432109',
        email: 'maria@example.com',
        telefone: '(21) 98765-4321',
        cep: '20040020',
        logradouro: 'Avenida Rio Branco',
        numero: '500',
        bairro: 'Centro',
        cidade: 'Rio de Janeiro',
        estado: 'RJ',
        status: 'ATIVO',
      },
    }),
  ]);

  console.log(`✅ Seed concluído! ${clientes.length} clientes criados.`);

  console.log('🌱 Iniciando seed de funcionários...');

  await prisma.funcionario.deleteMany();

  const funcionarios = await Promise.all([
    prisma.funcionario.create({
      data: {
        nome: 'Carlos Pereira',
        documento: '12345678910',
        email: 'carlos.pereira@empresa.com',
        telefone: '(11) 91234-5678',
        cargo: 'Vendas',
        departamento: 'Comercial',
        salario: 4200,
        status: 'ATIVO',
        observacoes: 'Supervisor de vendas',
      },
    }),
    prisma.funcionario.create({
      data: {
        nome: 'Ana Souza',
        documento: '10987654321',
        email: 'ana.souza@empresa.com',
        telefone: '(11) 99876-5432',
        cargo: 'Financeiro',
        departamento: 'Financeiro',
        salario: 3800,
        status: 'ATIVO',
      },
    }),
  ]);

  console.log(`✅ Seed concluído! ${funcionarios.length} funcionários criados.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

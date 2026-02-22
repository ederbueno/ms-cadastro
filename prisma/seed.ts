import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de empresas...');

  // Limpar dados existentes (ordem importa por FK)
  await prisma.nFeConfig.deleteMany();
  await prisma.certificadoDigital.deleteMany();
  await prisma.empresa.deleteMany();
  await prisma.endereco.deleteMany();

  const [enderecoA, enderecoB] = await Promise.all([
    prisma.endereco.create({
      data: {
        cep: '01310930',
        logradouro: 'Avenida Paulista',
        numero: '1578',
        complemento: '12o andar',
        bairro: 'Bela Vista',
        cidade: 'Sao Paulo',
        estado: 'SP',
      },
    }),
    prisma.endereco.create({
      data: {
        cep: '30140071',
        logradouro: 'Avenida Afonso Pena',
        numero: '1000',
        complemento: 'Sala 1201',
        bairro: 'Centro',
        cidade: 'Belo Horizonte',
        estado: 'MG',
      },
    }),
  ]);

  const [certA, certB] = await Promise.all([
    prisma.certificadoDigital.create({
      data: {
        nome: 'Certificado Homologacao A',
        senha: 'senha-demo-a',
        arquivoBase64: 'BASE64_FAKE_CERT_A',
        validoAte: new Date('2026-12-31T23:59:59Z'),
      },
    }),
    prisma.certificadoDigital.create({
      data: {
        nome: 'Certificado Homologacao B',
        senha: 'senha-demo-b',
        arquivoBase64: 'BASE64_FAKE_CERT_B',
        validoAte: new Date('2027-06-30T23:59:59Z'),
      },
    }),
  ]);

  const [empresaA, empresaB] = await Promise.all([
    prisma.empresa.create({
      data: {
        razaoSocial: 'ERP Demo LTDA',
        nomeFantasia: 'ERP Demo',
        cnpj: '12345678000199',
        inscricaoEstadual: '110042490114',
        regimeTributario: 'Simples Nacional',
        email: 'contato@erpdemo.com.br',
        telefone: '(11) 4000-1000',
        enderecoId: enderecoA.id,
      },
    }),
    prisma.empresa.create({
      data: {
        razaoSocial: 'Comercial Exemplo SA',
        nomeFantasia: 'Comercial Exemplo',
        cnpj: '98765432000155',
        inscricaoEstadual: '0623079040081',
        regimeTributario: 'Lucro Presumido',
        email: 'contato@comercialexemplo.com.br',
        telefone: '(31) 3500-2000',
        enderecoId: enderecoB.id,
      },
    }),
  ]);

  await Promise.all([
    prisma.nFeConfig.create({
      data: {
        ambiente: 'HOMOLOGACAO',
        serie: '1',
        numeroAtual: 1000,
        naturezaOperacao: 'Venda de mercadoria',
        cscId: '000001',
        cscToken: 'TOKEN-EXEMPLO-A',
        empresaId: empresaA.id,
        certificadoId: certA.id,
      },
    }),
    prisma.nFeConfig.create({
      data: {
        ambiente: 'HOMOLOGACAO',
        serie: '2',
        numeroAtual: 200,
        naturezaOperacao: 'Prestacao de servico',
        cscId: '000002',
        cscToken: 'TOKEN-EXEMPLO-B',
        empresaId: empresaB.id,
        certificadoId: certB.id,
      },
    }),
  ]);

  console.log('✅ Seed de empresas e NFeConfig concluido.');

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
    prisma.cliente.create({
      data: {
        tipo: 'FISICA',
        nome: 'Pedro Lima Rocha',
        documento: '11223344556',
        email: 'pedro@example.com',
        telefone: '(31) 91234-1122',
        cep: '30130010',
        logradouro: 'Rua da Bahia',
        numero: '150',
        bairro: 'Centro',
        cidade: 'Belo Horizonte',
        estado: 'MG',
        status: 'ATIVO',
      },
    }),
    prisma.cliente.create({
      data: {
        tipo: 'JURIDICA',
        nome: 'Distribuidora Minas EIRELI',
        nomeFantasia: 'Distribuidora Minas',
        documento: '45678912000177',
        email: 'vendas@distribuidoramg.com.br',
        telefone: '(31) 3333-2200',
        telefoneComercial: '(31) 3333-2211',
        cep: '30160011',
        logradouro: 'Avenida do Contorno',
        numero: '4100',
        bairro: 'Funcionarios',
        cidade: 'Belo Horizonte',
        estado: 'MG',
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
    prisma.funcionario.create({
      data: {
        nome: 'Bruna Almeida',
        documento: '44556677889',
        email: 'bruna.almeida@empresa.com',
        telefone: '(31) 98877-6655',
        cargo: 'Compras',
        departamento: 'Suprimentos',
        salario: 4100,
        status: 'ATIVO',
      },
    }),
    prisma.funcionario.create({
      data: {
        nome: 'Ricardo Nunes',
        documento: '99887766554',
        email: 'ricardo.nunes@empresa.com',
        telefone: '(11) 97700-2211',
        cargo: 'TI',
        departamento: 'Tecnologia',
        salario: 5200,
        status: 'ATIVO',
        observacoes: 'Administrador de sistemas',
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

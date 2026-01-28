-- CreateTable
CREATE TABLE "Empresa" (
    "id" TEXT NOT NULL,
    "razaoSocial" TEXT NOT NULL,
    "nomeFantasia" TEXT,
    "cnpj" TEXT NOT NULL,
    "inscricaoEstadual" TEXT,
    "inscricaoMunicipal" TEXT,
    "regimeTributario" TEXT,
    "email" TEXT,
    "telefone" TEXT,
    "enderecoId" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,
    "deletadoEm" TIMESTAMP(3),

    CONSTRAINT "Empresa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Endereco" (
    "id" TEXT NOT NULL,
    "cep" TEXT,
    "logradouro" TEXT,
    "numero" TEXT,
    "complemento" TEXT,
    "bairro" TEXT,
    "cidade" TEXT,
    "estado" TEXT,

    CONSTRAINT "Endereco_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificadoDigital" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "arquivoBase64" TEXT NOT NULL,
    "validoAte" TIMESTAMP(3),
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CertificadoDigital_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NFeConfig" (
    "id" TEXT NOT NULL,
    "ambiente" TEXT NOT NULL DEFAULT 'HOMOLOGACAO',
    "serie" TEXT,
    "numeroAtual" INTEGER NOT NULL DEFAULT 0,
    "naturezaOperacao" TEXT,
    "cscToken" TEXT,
    "cscId" TEXT,
    "empresaId" TEXT NOT NULL,
    "certificadoId" TEXT,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizadoEm" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NFeConfig_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Empresa_cnpj_key" ON "Empresa"("cnpj");

-- CreateIndex
CREATE UNIQUE INDEX "Empresa_enderecoId_key" ON "Empresa"("enderecoId");

-- CreateIndex
CREATE INDEX "Empresa_cnpj_idx" ON "Empresa"("cnpj");

-- CreateIndex
CREATE INDEX "Endereco_cep_idx" ON "Endereco"("cep");

-- CreateIndex
CREATE INDEX "Endereco_cidade_idx" ON "Endereco"("cidade");

-- CreateIndex
CREATE INDEX "Endereco_estado_idx" ON "Endereco"("estado");

-- CreateIndex
CREATE UNIQUE INDEX "NFeConfig_empresaId_key" ON "NFeConfig"("empresaId");

-- CreateIndex
CREATE UNIQUE INDEX "NFeConfig_certificadoId_key" ON "NFeConfig"("certificadoId");

-- CreateIndex
CREATE INDEX "NFeConfig_empresaId_idx" ON "NFeConfig"("empresaId");

-- AddForeignKey
ALTER TABLE "Empresa" ADD CONSTRAINT "Empresa_enderecoId_fkey" FOREIGN KEY ("enderecoId") REFERENCES "Endereco"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NFeConfig" ADD CONSTRAINT "NFeConfig_empresaId_fkey" FOREIGN KEY ("empresaId") REFERENCES "Empresa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NFeConfig" ADD CONSTRAINT "NFeConfig_certificadoId_fkey" FOREIGN KEY ("certificadoId") REFERENCES "CertificadoDigital"("id") ON DELETE SET NULL ON UPDATE CASCADE;

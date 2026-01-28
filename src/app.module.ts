import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClienteModule } from './cliente/cliente.module';
import { FuncionarioModule } from './funcionario/funcionario.module';
import { EmpresaModule } from './empresa/empresa.module';
import { EnderecoModule } from './endereco/endereco.module';
import { CertificadoModule } from './certificado/certificado.module';
import { NFeConfigModule } from './nfe-config/nfe-config.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [
    ClienteModule,
    FuncionarioModule,
    EmpresaModule,
    EnderecoModule,
    CertificadoModule,
    NFeConfigModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService],
})
export class AppModule {}

import { Module } from '@nestjs/common';
import { CertificadoService } from './certificado.service';
import { CertificadoController } from './certificado.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [CertificadoController],
  providers: [CertificadoService, PrismaService],
})
export class CertificadoModule {}

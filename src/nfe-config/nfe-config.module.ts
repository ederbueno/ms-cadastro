import { Module } from '@nestjs/common';
import { NFeConfigService } from './nfe-config.service';
import { NFeConfigController } from './nfe-config.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [NFeConfigController],
  providers: [NFeConfigService, PrismaService],
})
export class NFeConfigModule {}

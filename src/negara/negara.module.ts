import { Module } from '@nestjs/common';
import { NegaraController } from './negara.controller';
import { NegaraService } from './negara.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [NegaraController],
  providers: [NegaraService, PrismaService]
})
export class NegaraModule {}

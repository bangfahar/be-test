import { Module } from '@nestjs/common';
import { PronvsiController } from './pronvsi.controller';
import { PronvsiService } from './pronvsi.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [PronvsiController],
  providers: [PronvsiService, PrismaService]
})
export class PronvsiModule {}

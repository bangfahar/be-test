import { Module } from '@nestjs/common';
import { JabatanController } from './jabatan.controller';
import { JabatanService } from './jabatan.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [JabatanController],
  providers: [JabatanService, PrismaService]
})
export class JabatanModule {}

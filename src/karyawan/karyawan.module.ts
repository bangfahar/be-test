import { Module } from '@nestjs/common';
import { KaryawanController } from './karyawan.controller';
import { KaryawanService } from './karyawan.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [KaryawanController],
  providers: [KaryawanService, PrismaService]
})
export class KaryawanModule {}

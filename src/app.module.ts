import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { NegaraModule } from './negara/negara.module';
import { KotaModule } from './kota/kota.module';
import { PronvsiModule } from './pronvsi/pronvsi.module';
import { JabatanModule } from './jabatan/jabatan.module';
import { KaryawanModule } from './karyawan/karyawan.module';
import { CompanyModule } from './company/company.module';

@Module({
  imports: [AuthModule, NegaraModule, KotaModule, PronvsiModule, JabatanModule, KaryawanModule, CompanyModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

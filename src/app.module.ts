import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SupabaseModule } from './supabase/supabase.module'; // ruta según tu proyecto

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), // carga .env automáticamente
    SupabaseModule,
  ],
})
export class AppModule {}

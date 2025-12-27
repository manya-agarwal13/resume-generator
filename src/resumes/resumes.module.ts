import { Module } from '@nestjs/common';
import { ResumesController } from './resumes.controller';
import { ResumesService } from './resumes.service';

import { PrismaModule } from '../prisma/prisma.module';
import { GeneratorModule } from '../generator/generator.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    PrismaModule,     // ✅ Provides PrismaService
    GeneratorModule,  // ✅ Provides ResumeHtmlService
    AuthModule
  ],
  controllers: [ResumesController],
  providers: [ResumesService],
})
export class ResumesModule {}

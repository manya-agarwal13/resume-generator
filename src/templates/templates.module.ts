import { Module } from '@nestjs/common';
import { TemplatesService } from './templates.service';
import { TemplatesController } from './templates.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { GeneratorModule } from '../generator/generator.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [PrismaModule, GeneratorModule, AuthModule],
  controllers: [TemplatesController],
  providers: [TemplatesService],
})
export class TemplatesModule {}

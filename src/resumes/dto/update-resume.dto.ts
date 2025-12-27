import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UpdateResumeDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  data?: Record<string, any>;

  @IsOptional()
  @IsNumber()
  templateId?: number;
}

import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class CreateResumeDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  // JSON structure for resume sections
  @IsNotEmpty()
  data: Record<string, any>;

  @IsNumber()
  @IsNotEmpty()
    templateId: number;
    
      /**
   * Resume content (JSON structure)
   * Example:
   * {
   *   personalInfo: {},
   *   education: [],
   *   experience: []
   * }
   */
}

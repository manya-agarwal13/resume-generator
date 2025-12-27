import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ResumeHtmlService } from '../generator/resume-html/resume-html.service';

@Injectable()
export class TemplatesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly htmlService: ResumeHtmlService,
  ) {}

  /**
   * Generate HTML preview of a template using sample data
   */
  async previewTemplate(templateId: number): Promise<string> {
    const template = await this.prisma.template.findUnique({
      where: { id: templateId },
    });

    if (!template) {
      throw new NotFoundException('Template not found');
    }

    // Sample data for preview (no user data required)
    const sampleData = {
      personalInfo: {
        name: 'John Doe',
        email: 'john.doe@email.com',
        phone: '+91 9876543210',
      },
      summary: 'A motivated software developer with strong problem-solving skills.',
      skills: ['JavaScript', 'TypeScript', 'NestJS', 'Prisma'],
      experience: [],
      education: [],
    };

    return this.htmlService.generate(sampleData, template.html);
  }
}

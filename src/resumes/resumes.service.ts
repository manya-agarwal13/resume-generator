import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ResumeHtmlService } from '../generator/resume-html/resume-html.service';
import { CreateResumeDto } from './dto/create-resume.dto';
import { UpdateResumeDto } from './dto/update-resume.dto';

@Injectable()
export class ResumesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly htmlService: ResumeHtmlService,
  ) {}

  /**
   * Create a new resume for a user
   */
  async create(userId: string, dto: CreateResumeDto) {
    return this.prisma.resume.create({
      data: {
        title: dto.title,
        data: dto.data,
        templateId: dto.templateId,
        userId: parseInt(userId),
      },
    });
  }

  /**
   * Get all resumes of logged-in user
   */
  async findAll(userId: string) {
    return this.prisma.resume.findMany({
      where: { userId: parseInt(userId) },
      orderBy: { createdAt: 'desc' },
    });
    }
    
    /**
   * Get a single resume by ID
   */
  async findOne(id: number) {
    const resume = await this.prisma.resume.findUnique({
      where: { id },
    });

    if (!resume) {
      throw new NotFoundException('Resume not found');
    }

    return resume;
  }

  /**
   * Update resume (ownership enforced in controller/guard)
   */
  async update(resumeId: string, dto: UpdateResumeDto) {
    return this.prisma.resume.update({
      where: { id: parseInt(resumeId) },
      data: {
        ...dto,
      },
    });
    }
    
    /**
   * Delete resume
   */
  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.resume.delete({
      where: { id },
    });
  }

  /**
   * Generate HTML preview of resume
   */
  async generateHtml(resumeId: string): Promise<string> {
    const resume = await this.prisma.resume.findUnique({
      where: { id: parseInt(resumeId) },
    });

    if (!resume) {
      throw new NotFoundException('Resume not found');
    }

    const template = await this.prisma.template.findUnique({
      where: { id: resume.templateId },
    });

    if (!template) {
      throw new NotFoundException('Template not found');
    }

    return this.htmlService.generate(resume.data as Record<string, any>, template.html);
  }
}

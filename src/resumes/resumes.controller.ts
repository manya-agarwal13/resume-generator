import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Req,
  Param,
  Res,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import type { Response } from 'express';

import { ResumesService } from './resumes.service';
import { ResumePdfService } from '../generator/resume-pdf/resume-pdf.service';

import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { OwnershipGuard } from '../common/guards/ownership.guard';

import { CreateResumeDto } from './dto/create-resume.dto';
import { UpdateResumeDto } from './dto/update-resume.dto';

@ApiTags('Resumes')
@ApiBearerAuth()
@Controller('resumes')
@UseGuards(JwtAuthGuard)
export class ResumesController {
  constructor(
    private readonly resumesService: ResumesService,
    private readonly pdfService: ResumePdfService,
  ) {}

  /**
   * Create a new resume for logged-in user
   */
    @Post()
    @ApiOperation({ summary: 'Create a new resume' })
  @ApiResponse({ status: 201, description: 'Resume created successfully' })
  create(@Req() req: any, @Body() dto: CreateResumeDto) {
    return this.resumesService.create(req.user.id.toString(), dto);
  }

  /**
   * Get all resumes of logged-in user
   */
    @Get()
      @ApiOperation({ summary: 'Get all resumes for logged-in user' })
  findAll(@Req() req: any) {
    return this.resumesService.findAll(req.user.id.toString());
  }

  /**
   * Update a resume (ownership protected)
   */
  @Put(':id')
  @UseGuards(OwnershipGuard)
  update(
    @Param('id') id: string,
    @Body() dto: UpdateResumeDto,
  ) {
    return this.resumesService.update(id, dto);
  }

  /**
   * Preview resume as HTML (ownership protected)
   */
    @Get(':id/preview')
    @ApiOperation({ summary: 'Preview resume in browser (HTML)' })
  @ApiParam({ name: 'id', description: 'Resume ID' })
  @ApiResponse({ status: 200, description: 'HTML preview returned' })
  @UseGuards(OwnershipGuard)
  async preview(
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const html = await this.resumesService.generateHtml(id);

    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  }

  /**
   * Download resume as PDF (ownership protected)
   */
    @Get(':id/pdf')
    @ApiOperation({ summary: 'Download resume as PDF' })
    @ApiParam({ name: 'id', description: 'Resume ID' })
  @ApiResponse({ status: 200, description: 'PDF file downloaded' })
  @UseGuards(OwnershipGuard)
  async downloadPdf(
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const html = await this.resumesService.generateHtml(id);
    const pdf = await this.pdfService.generate(html);

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename=resume.pdf',
    });

    res.send(pdf);
  }
}

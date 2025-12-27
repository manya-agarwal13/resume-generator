import {
  Controller,
  Get,
  Param,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';

import { TemplatesService } from './templates.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('templates')
@UseGuards(JwtAuthGuard) // optional: remove if public
export class TemplatesController {
  constructor(private readonly templatesService: TemplatesService) {}

  /**
   * Preview resume template as HTML
   * GET /templates/:id/preview
   */
  @Get(':id/preview')
  async preview(
    @Param('id') id: string,
    @Res() res: Response,
  ) {
    const html = await this.templatesService.previewTemplate(Number(id));

    res.setHeader('Content-Type', 'text/html');
    res.send(html);
  }
}

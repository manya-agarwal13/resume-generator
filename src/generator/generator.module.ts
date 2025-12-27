import { Module } from '@nestjs/common';
import { ResumeHtmlService } from './resume-html/resume-html.service';
import { ResumePdfService } from './resume-pdf/resume-pdf.service';
import { TemplateEngineService } from './template-engine.service';

@Module({
  providers: [
    ResumeHtmlService,      // Generates resume HTML
    ResumePdfService,       // Converts HTML to PDF
    TemplateEngineService,  // Renders templates using Handlebars
  ],
  exports: [
    ResumeHtmlService,      // Used in ResumesService / TemplatesService
    ResumePdfService,       // Used for PDF download
    TemplateEngineService,  // ✅ Exported for reuse (important)
  ],
})
export class GeneratorModule {}

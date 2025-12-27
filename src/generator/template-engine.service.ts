import { Injectable } from '@nestjs/common';
import * as Handlebars from 'handlebars';

@Injectable()
export class TemplateEngineService {
  constructor() {
    // Register custom helpers when service is initialized
    this.registerHelpers();
  }

  /**
   * Register reusable Handlebars helpers
   * These helpers can be used inside HTML templates
   */
  private registerHelpers() {
    // Converts text to uppercase
    Handlebars.registerHelper('uppercase', (value: string) =>
      value?.toUpperCase(),
    );
  }

  /**
   * Render HTML template with dynamic data
   * @param templateHtml - HTML with Handlebars placeholders
   * @param data - Resume data (JSON)
   * @returns Rendered HTML string
   */
  render(templateHtml: string, data: any): string {
    const template = Handlebars.compile(templateHtml);
    return template(data);
  }
}

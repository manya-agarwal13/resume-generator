import { Injectable, InternalServerErrorException } from '@nestjs/common';
import * as puppeteer from 'puppeteer';

@Injectable()
export class ResumePdfService {

  /**
   * Generate PDF from HTML string
   */
  async generate(html: string): Promise<Buffer> {
    let browser: puppeteer.Browser | undefined;

    try {
      // Launch headless Chrome
      browser = await puppeteer.launch({
        headless: true,
        args: [
          '--no-sandbox',            // Required for cloud / Docker environments
          '--disable-setuid-sandbox',
        ],
      });

      // Open a new browser page
      const page = await browser.newPage();

      // Load HTML and wait until all assets (CSS, fonts) are loaded
      await page.setContent(html, {
        waitUntil: 'networkidle0',
      });

      // Generate PDF from the page
      const pdf = await page.pdf({
        format: 'A4',               // Standard resume size
        printBackground: true,      // Include background colors
        margin: {
          top: '20mm',
          bottom: '20mm',
          left: '15mm',
          right: '15mm',
        },
      });

      return Buffer.from(pdf);
    } catch (error) {
      // Handle PDF generation errors
      console.error('PDF generation failed:', error);
      throw new InternalServerErrorException('Unable to generate PDF');
    } finally {
      // Always close the browser to free resources
      if (browser) {
        await browser.close();
      }
    }
  }
}

// import { Injectable } from '@nestjs/common';

// interface Experience {
//   role: string;
//   company: string;
//   startDate: string;
//   endDate?: string;
//   description?: string;
// }

// interface Education {
//   degree: string;
//   institution: string;
//   year: string;
// }

// @Injectable()
// export class ResumeHtmlService {

//   generate(data: Record<string, any>, template: string): string {
//     let html = template;

//     // 🔹 Personal Info
//     html = this.replace(html, 'name', data.personalInfo?.name);
//     html = this.replace(html, 'email', data.personalInfo?.email);
//     html = this.replace(html, 'phone', data.personalInfo?.phone);
//     html = this.replace(html, 'summary', data.summary);

//     // 🔹 Skills
//     html = this.replaceList(
//       html,
//       'skills',
//       data.skills,
//       skill => `<li>${skill}</li>`,
//     );

//     // 🔹 Experience
//     html = this.replaceList(
//       html,
//       'experience',
//       data.experience,
//       (exp: Experience) => `
//         <div class="experience-item">
//           <h4>${exp.role} - ${exp.company}</h4>
//           <p>${exp.startDate} - ${exp.endDate || 'Present'}</p>
//           <p>${exp.description || ''}</p>
//         </div>
//       `,
//     );

//     // 🔹 Education
//     html = this.replaceList(
//       html,
//       'education',
//       data.education,
//       (edu: Education) => `
//         <div class="education-item">
//           <h4>${edu.degree}</h4>
//           <p>${edu.institution}</p>
//           <p>${edu.year}</p>
//         </div>
//       `,
//     );

//     return html;
//   }

//   /**
//    * Replace simple placeholders {{key}}
//    */
//   private replace(template: string, key: string, value?: string): string {
//     return template.replace(
//       new RegExp(`{{${key}}}`, 'g'),
//       value ?? '',
//     );
//   }

//   /**
//    * Replace array placeholders {{key}}
//    */
//   private replaceList<T>(
//     template: string,
//     key: string,
//     items: T[] | undefined,
//     renderer: (item: T) => string,
//   ): string {
//     if (!items || !items.length) {
//       return template.replace(new RegExp(`{{${key}}}`, 'g'), '');
//     }

//     const rendered = items.map(renderer).join('');
//     return template.replace(new RegExp(`{{${key}}}`, 'g'), rendered);
//   }
// }




import { Injectable } from '@nestjs/common';
import { TemplateEngineService } from '../template-engine.service';

@Injectable()
export class ResumeHtmlService {
  constructor(
    private readonly templateEngine: TemplateEngineService,
  ) {}

  /**
   * Generate final resume HTML
   * @param resumeData - Structured resume JSON data
   * @param templateHtml - HTML template with placeholders
   * @returns Rendered HTML string
   */
  generate(resumeData: any, templateHtml: string): string {
    // Use template engine to inject data into HTML template
    return this.templateEngine.render(templateHtml, resumeData);
  }
}

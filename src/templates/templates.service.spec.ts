import { Test, TestingModule } from '@nestjs/testing';
import { TemplatesService } from './templates.service';
import { PrismaService } from '../prisma/prisma.service';
import { ResumeHtmlService } from '../generator/resume-html/resume-html.service';

describe('TemplatesService', () => {
  let service: TemplatesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TemplatesService,

        // ✅ Mock PrismaService
        {
          provide: PrismaService,
          useValue: {
            template: {
              findUnique: jest.fn(),
            },
          },
        },

        // ✅ Mock ResumeHtmlService
        {
          provide: ResumeHtmlService,
          useValue: {
            generate: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<TemplatesService>(TemplatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

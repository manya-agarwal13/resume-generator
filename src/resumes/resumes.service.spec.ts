import { Test, TestingModule } from '@nestjs/testing';
import { ResumesService } from './resumes.service';
import { PrismaService } from '../prisma/prisma.service';
import { ResumeHtmlService } from '../generator/resume-html/resume-html.service';

describe('ResumesService', () => {
  let service: ResumesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ResumesService,

        // ✅ Mock PrismaService
        {
          provide: PrismaService,
          useValue: {
            resume: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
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

    service = module.get<ResumesService>(ResumesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

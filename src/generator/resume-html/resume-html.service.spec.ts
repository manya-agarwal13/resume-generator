import { Test, TestingModule } from '@nestjs/testing';
import { ResumeHtmlService } from './resume-html.service';
import { TemplateEngineService } from '../template-engine.service';

describe('ResumeHtmlService', () => {
  let service: ResumeHtmlService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ResumeHtmlService,

        // ✅ Mock TemplateEngineService
        {
          provide: TemplateEngineService,
          useValue: {
            render: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<ResumeHtmlService>(ResumeHtmlService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
